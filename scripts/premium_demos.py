#!/usr/bin/env python3
"""Audit, plan, and connect reviewed Mana Movement premium exercise demos."""
import argparse
import fcntl
import hashlib
import io
import json
from pathlib import Path
import re
import subprocess
import tempfile

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets/exercises/premium"
BRIDGE = ROOT / "mana_exercise_asset_bridge_100224.js"
PACKAGE = re.compile(r"(const PREMIUM_PACKAGES = Object\.freeze\(Object\.fromEntries\()(\[[\s\S]*?\])(\.map\(name =>)")

def canonical(name):
    return " ".join(re.sub(r"[^a-z0-9]+", " ", name.lower().replace("&", "and")).split())

def load_json(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))

def write_plan(path, entries):
    with Path(path).open("x", encoding="utf-8") as output:
        json.dump(entries, output, indent=2, ensure_ascii=False)
        output.write("\n")

def batch_entry(row, index):
    return {"name": row["name"], "equipment": row["equipment"],
            "athlete": ("male", "female")[index % 2], "review": None}

def digest(data):
    return hashlib.sha256(data).hexdigest()

def image_fingerprint(data, *, candidate=False):
    with Image.open(io.BytesIO(data)) as image:
        if image.format != "PNG" or image.n_frames != 1:
            raise ValueError("Expected a single PNG image")
        image.verify()
    with Image.open(io.BytesIO(data)) as image:
        image.load()
        pixels = image.convert("RGBA")
        width, height = pixels.size
        if candidate:
            if width % 2 or width < 640 or height < 400:
                raise ValueError("Canvas must be at least 640×400 with an even width")
            if pixels.getextrema()[3] != (255, 255):
                raise ValueError("Expected an opaque studio image")
            middle = width // 2
            if pixels.crop((0, 0, middle, height)).tobytes() == pixels.crop((middle, 0, width, height)).tobytes():
                raise ValueError("Start and finish are identical")
        return digest(f"{width}x{height}:".encode() + pixels.tobytes())

def inventory(library, bridge):
    records = {}
    for row in library:
        key = canonical(row["name"])
        if not key or key in records:
            raise ValueError(f"Duplicate or invalid library name: {row['name']}")
        records[key] = row
    if not records:
        raise ValueError("Supply a nonempty active exercise library export")
    match = PACKAGE.search(bridge)
    if not match:
        raise ValueError("Premium package list is missing")
    registered = json.loads(match[2])
    files = {}
    fingerprints = set()
    for path in sorted(ASSETS.iterdir()):
        if path.suffix.casefold() != ".png":
            continue
        key = canonical(path.stem)
        if key in files:
            raise ValueError(f"Duplicate premium filename: {path.name}")
        files[key] = path.name
        fingerprint = image_fingerprint(path.read_bytes())
        if fingerprint in fingerprints:
            raise ValueError(f"Duplicate premium artwork: {path.name}")
        fingerprints.add(fingerprint)
    if len({canonical(name) for name in registered}) != len(registered):
        raise ValueError("Duplicate premium registration")
    missing_files = [name for name in registered if files.get(canonical(name)) != name + ".png"]
    unknown = [name for name in registered if records.get(canonical(name), {}).get("name") != name]
    if missing_files or unknown:
        raise ValueError(f"Registry mismatch. Missing files: {missing_files}. Unknown names: {unknown}")
    registered_keys = {canonical(name) for name in registered}
    missing = [record for key, record in records.items() if key not in registered_keys and key not in files]
    unregistered = [name for key, name in files.items() if key not in registered_keys]
    return match, registered, missing, unregistered, fingerprints

def validate_batch(entries, missing, candidates, fingerprints):
    if not 1 <= len(entries) <= 20:
        raise ValueError("Supply up to 20 exercises in one batch")
    missing_by_name = {row["name"]: row for row in missing}
    seen = set()
    validated = []
    for index, entry in enumerate(entries):
        name = entry["name"]
        if name not in missing_by_name or name in seen or any(char in name for char in '/\\'):
            raise ValueError(f"Exercise is duplicated, already has artwork, or has an invalid filename: {name}")
        expected = batch_entry(missing_by_name[name], index)
        if any(entry[field] != expected[field] for field in ("equipment", "athlete")):
            raise ValueError(f"Equipment or athlete order mismatch: {name}")
        seen.add(name)
        filename = name + ".png"
        data = (candidates / filename).read_bytes()
        review = entry.get("review") or {}
        if review.get("sha256") != digest(data) or not str(review.get("notes") or "").strip():
            raise ValueError(f"Record the visual review notes and exact PNG SHA-256: {name}")
        fingerprint = image_fingerprint(data, candidate=True)
        if fingerprint in fingerprints:
            raise ValueError(f"Duplicate artwork: {name}")
        fingerprints.add(fingerprint)
        validated.append((name, filename, data))
    return validated

def connect(bridge, match, registered, validated):
    branch = subprocess.check_output(["git", "branch", "--show-current"], cwd=ROOT, text=True).strip()
    if not branch or branch in {"main", "master"}:
        raise ValueError("Connect demos on a separate review branch")
    lock_path = subprocess.check_output(
        ["git", "rev-parse", "--git-path", "premium-demo-connect.lock"], cwd=ROOT, text=True
    ).strip()
    with (ROOT / lock_path).open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        if BRIDGE.read_text(encoding="utf-8") != bridge:
            raise ValueError("Bridge changed. Validate the batch against the current inventory again.")
        install(bridge, match, registered, validated)

def install(bridge, match, registered, validated):
    names = registered + [name for name, _, _ in validated]
    replacement = json.dumps(names, ensure_ascii=False, indent=4)
    created = []
    try:
        for _, filename, data in validated:
            destination = ASSETS / filename
            with destination.open("xb") as output:
                created.append(destination)
                output.write(data)
        # Replace only the existing bridge list. The playback code stays intact.
        updated = bridge[:match.start(2)] + replacement + bridge[match.end(2):]
        if BRIDGE.read_text(encoding="utf-8") != bridge:
            raise ValueError("Bridge changed while the batch was being connected")
        with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=ROOT, delete=False) as output:
            temporary = Path(output.name)
            try:
                output.write(updated)
                output.flush()
                temporary.chmod(BRIDGE.stat().st_mode & 0o777)
                temporary.replace(BRIDGE)
            finally:
                temporary.unlink(missing_ok=True)
    except Exception:
        for path in created:
            path.unlink()
        raise

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["audit", "plan", "validate", "connect"])
    parser.add_argument("library", help="Active exercise library JSON export with name and equipment")
    parser.add_argument("--manifest", help="Batch JSON path")
    parser.add_argument("--candidates", type=Path, help="Folder containing candidate PNGs")
    parser.add_argument("--names", nargs="+", help="Optional exact names to prioritise when planning")
    args = parser.parse_args()
    library = load_json(args.library)
    bridge = BRIDGE.read_text(encoding="utf-8")
    match, registered, missing, unregistered, fingerprints = inventory(library, bridge)
    if args.action == "audit":
        print(json.dumps({"active": len(library), "registered": len(registered),
                          "unregistered_pngs": unregistered, "missing": missing}, indent=2))
        return
    if not args.manifest:
        parser.error("--manifest is required")
    if args.action == "plan":
        by_name = {row["name"]: row for row in missing if not any(char in row["name"] for char in '/\\')}
        names = args.names or sorted(by_name, key=str.casefold)[:20]
        if len(names) > 20 or len(set(names)) != len(names):
            parser.error("Plan up to 20 unique exercises at a time")
        if any(name not in by_name for name in names):
            parser.error("Choose exact library names without existing PNGs that can be used as filenames")
        write_plan(args.manifest, [batch_entry(by_name[name], i) for i, name in enumerate(names)])
        return
    if not args.candidates:
        parser.error("--candidates is required")
    validated = validate_batch(load_json(args.manifest), missing, args.candidates, fingerprints)
    if args.action == "connect":
        connect(bridge, match, registered, validated)
    print(f"{'Connected' if args.action == 'connect' else 'Validated'} {len(validated)} premium demos")

if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, KeyError) as error:
        raise SystemExit(str(error)) from error
