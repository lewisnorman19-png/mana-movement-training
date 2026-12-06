/* MANA MOVEMENT — shared exercise library and asset architecture, build 105094.
 * Original module boundaries, public APIs, guards and execution order retained.
 * Registry, asset paths, premium packages and audit tools preserved verbatim.
 * Exercise alternatives and workout logging bridge remain separate.
 * Original sources retained for rollback.
 */

/* SOURCE: mana_exercise_master_registry_100222.js */
;

/*
 MANA MOVEMENT — MASTER EXERCISE REGISTRY
 COMPLETE BUILD 100222

 Phase 1 (safe/read-only): one canonical lookup for both workout systems.
 - Reads active exercise_library records from the existing Supabase client
 - Resolves explicitly approved historical/automated name aliases
 - Uses existing image_url references, without inventing demo assets
 - Exposes consistent canonical IDs, names, groups, equipment and demo paths
 - Does NOT modify programs, workouts, database, or existing visual functions
*/
(() => {
  "use strict";
  if (window.MANA_EXERCISE_REGISTRY?.build === "100222") return;

  const BUILD = "100222";
  const normalize = value => String(value || "")
    .toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, " ").trim()
    .replace(/\s+/g, " ");
  const slug = value => normalize(value).replace(/ /g, "-");

  // Historical generator names that have an established database equivalent.
  // Do not map other names by guessing: unresolved names must remain visible.
  const ALIASES = Object.freeze({
    "90 90": "90 Hip Rotation",
    "90 90 hip rotation": "90 Hip Rotation",
    "90 90 hip switch": "90 Hip Rotation",
    "90 90 hip switches": "90 Hip Rotation",
    "deadlift": "Conventional Deadlift",
    "incline db press": "Incline Dumbbell Press",
    "shoulder press": "Dumbbell Shoulder Press",
    "leg curl": "Lying Hamstring Curl",
    "calf raise": "Standing Calf Raise",
    "db lateral raise": "Lateral Raise",
    "biceps curl": "Dumbbell Curl",
    "triceps pressdown": "Cable Triceps Pressdown",
    "db romanian deadlift": "Dumbbell Romanian Deadlift",
    "db shoulder press": "Dumbbell Shoulder Press",
    "one arm db row": "One Arm Dumbbell Row",
    "chest supported db row": "Chest Supported Row",
    "db reverse lunge": "Reverse Lunge",
    "db rear delt fly": "Rear Delt Fly",
    "db biceps curl": "Dumbbell Curl",
    "db dead bug": "Dead Bug",
    "incline push up": "Incline Push Up",
    "push up": "Push Up",
    "step up": "Step Up",
    "seated leg curl": "Seated Hamstring Curl",
    "lying leg curl": "Lying Hamstring Curl",
    "cable row": "Cable Row",
    "dumbbell bench press": "Dumbbell Bench Press"
  });

  let byName = new Map();
  let byId = new Map();
  let list = [];
  let pending = null;
  let updatedAt = 0;
  let lastError = "";

  function canonicalKey(name) {
    const source = normalize(name);
    return normalize(ALIASES[source] || source);
  }

  function recordView(row) {
    const name = String(row.name || "").trim();
    const image = typeof row.image_url === "string"
      ? row.image_url.trim() : "";
    const video = typeof row.video_url === "string"
      ? row.video_url.trim() : "";

    // Existing .png files are image-backed demos, not video URLs.
    const defaultVisual =
      window.MANA_EXERCISE_VISUALS?.resolve?.(name) || {};

    return Object.freeze({
      id: row.id,
      name,
      category: row.category || "",
      primaryMuscle: defaultVisual.match ? defaultVisual.target : (row.primary_muscle || ""),
      equipment: row.equipment || "",
      difficulty: row.difficulty || "",
      demoImage: image || null,
      videoUrl: video || null,
      muscleAsset:
        window.MANA_EXERCISE_VISUALS?.muscleAssets?.[
          defaultVisual.muscle || "fullbody"
        ] || null,
      muscleLabel:
        defaultVisual.target || row.primary_muscle || "Full Body",
      coachingCue:
        row.coaching_cue || defaultVisual.cue || "",
      defaultSets: row.default_sets,
      defaultReps: row.default_reps,
      defaultRestSeconds: row.default_rest_seconds
    });
  }

  async function load(options = {}) {
    const force = !!options.force;
    if (pending) return pending;

    if (
      !force &&
      list.length &&
      Date.now() - updatedAt < 60000
    ) {
      return list.slice();
    }

    pending = (async () => {
      try {
        if (typeof window.supabaseClient !== "function") {
          throw new Error("Supabase client isn't available");
        }

        const db = await window.supabaseClient();

        // No writes: the coach builder already reads this same table.
        const response = await db
          .from("exercise_library")
          .select(
            "id,name,category,primary_muscle,equipment," +
            "difficulty,image_url,video_url,coaching_cue," +
            "default_sets,default_reps,default_rest_seconds"
          )
          .eq("is_active", true)
          .order("name");

        if (response.error) throw response.error;

        const nextByName = new Map();
        const nextById = new Map();
        const next = [];

        for (const row of response.data || []) {
          if (!row?.name) continue;

          const key = normalize(row.name);
          if (nextByName.has(key)) continue;

          const record = recordView(row);
          nextByName.set(key, record);
          nextById.set(String(record.id), record);
          next.push(record);
        }

        byName = nextByName;
        byId = nextById;
        list = next;
        updatedAt = Date.now();
        lastError = "";

        window.dispatchEvent(
          new CustomEvent("mana:exercise-registry-ready", {
            detail: {
              build: BUILD,
              count: list.length
            }
          })
        );

        return list.slice();
      } catch (error) {
        lastError = String(error?.message || error);

        window.dispatchEvent(
          new CustomEvent("mana:exercise-registry-error", {
            detail: { message: lastError }
          })
        );

        throw error;
      } finally {
        pending = null;
      }
    })();

    return pending;
  }

  function resolve(nameOrId) {
    if (nameOrId === null || nameOrId === undefined) {
      return null;
    }

    const key = String(nameOrId);

    return (
      byId.get(key) ||
      byName.get(canonicalKey(key)) ||
      null
    );
  }

  function audit(names = []) {
    const matched = [];
    const unmatched = [];

    for (const name of names) {
      const result = resolve(name);

      if (result) {
        matched.push({
          original: name,
          canonical: result.name,
          id: result.id
        });
      } else {
        unmatched.push(String(name));
      }
    }

    return {
      total: names.length,
      matched,
      unmatched
    };
  }

  function stats() {
    return {
      build: BUILD,
      count: list.length,
      withDemoImage:
        list.filter(x => x.demoImage).length,
      withoutDemoImage:
        list.filter(x => !x.demoImage).length,
      aliases: Object.keys(ALIASES).length,
      loadedAt:
        updatedAt
          ? new Date(updatedAt).toISOString()
          : null,
      error: lastError
    };
  }

  window.MANA_EXERCISE_REGISTRY = Object.freeze({
    build: BUILD,
    load,
    all: () => list.slice(),
    resolve,
    audit,
    stats,
    normalize,
    aliases: ALIASES
  });

  window.addEventListener("mana:logout", () => {
    byName = new Map();
    byId = new Map();
    list = [];
    updatedAt = 0;
    lastError = "";
  });

  // Load once so the lookup is ready for both workflows.
  const begin = () => load().catch(err =>
    console.warn(
      "[Mana Registry] Couldn't load library:",
      err.message
    )
  );

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      begin,
      { once: true }
    );
  } else {
    begin();
  }
})();

;

/* SOURCE: mana_exercise_library_integration_100223.js */
;

/*
 MANA MOVEMENT — SHARED EXERCISE LIBRARY INTEGRATION
 COMPLETE BUILD 100223

 REQUIRES (already installed):
   mana_exercise_master_registry_100222.js
   v10_11_universal_exercise_visuals_101100.js

 Phase 2 — backward-compatible integration:
 - Coach Builder already reads the canonical exercise_library table.
 - Automated program names resolve to the same canonical registry IDs.
 - Original program names, saved programs and workout logs stay unchanged.
 - Shared visual lookup resolves known aliases to existing muscle mappings.
 - Shared demo entry points use the canonical name when a demo image exists.
 - Missing exercises are reported, never silently invented or substituted.
 - Does not touch Progress, workout inputs, set completion or Supabase rows.
*/
(() => {
  "use strict";

  const BUILD = "100223";
  const API_KEY = "MANA_EXERCISE_INTEGRATION";
  if (window[API_KEY]?.build === BUILD) return;

  const PROGRAM_KEY = "mana-strength-v62-program";
  let originalResolve = null;
  let originalOpenDemo = null;
  let attachedVisuals = null;
  let ready = false;
  let latest = null;
  let lastError = "";

  const registry = () => window.MANA_EXERCISE_REGISTRY || null;
  const clean = value => String(value ?? "").replace(/\s+/g, " ").trim();

  function resolve(nameOrId) {
    try {
      return registry()?.resolve?.(nameOrId) || null;
    } catch (_) {
      return null;
    }
  }

  function equivalentName(value) {
    const record = resolve(value);
    return record?.name || clean(value);
  }

  function visualFor(name) {
    const record = resolve(name);
    const original = typeof originalResolve === "function"
      ? originalResolve(name)
      : {};
    if (!record) return original || {};

    // The original system knows the target-muscle illustrations.
    // Use its canonical result for aliases, but preserve correct original rules.
    const canonical = typeof originalResolve === "function"
      ? originalResolve(record.name)
      : {};
    const isAlias = clean(name).toLowerCase() !== record.name.toLowerCase();
    const base = isAlias && canonical ? canonical : original;
    return {
      ...(base || {}),
      name: clean(name) || record.name,
      canonicalName: record.name,
      exerciseId: record.id,
      demo: record.demoImage || base?.demo || null,
      // Preserve existing muscle focus where defined; otherwise use DB metadata.
      target: base?.target && base.target !== "Full Body"
        ? base.target
        : (record.muscleLabel || record.primaryMuscle || base?.target || "Full Body"),
      cue: record.coachingCue || base?.cue || ""
    };
  }

  function demoFor(name, ...rest) {
    const record = resolve(name);
    // The existing player creates the Start/Finish frames from the PNG asset.
    // Only redirect known aliases when a matching canonical demo is linked.
    const chosen = record?.demoImage ? record.name : name;
    if (typeof originalOpenDemo === "function") {
      return originalOpenDemo(chosen, ...rest);
    }
    return undefined;
  }

  function attachVisuals() {
    const api = window.MANA_EXERCISE_VISUALS;
    if (!api || typeof api.resolve !== "function" ||
        typeof api.openDemo !== "function") return false;
    if (attachedVisuals === api && api.resolve === visualFor) return true;

    // Guard against wrapping our own function twice during app re-renders.
    if (api.resolve === visualFor && api.openDemo === demoFor) {
      attachedVisuals = api;
      return true;
    }

    originalResolve = api.resolve;
    originalOpenDemo = api.openDemo;
    api.resolve = visualFor;
    api.openDemo = demoFor;
    window.openManaExerciseGuide = demoFor;
    attachedVisuals = api;
    return true;
  }

  function automatedProgram() {
    try {
      const raw = window.localStorage.getItem(PROGRAM_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return Array.isArray(data?.sessions) ? data : null;
    } catch (_) {
      return null;
    }
  }

  function programLinks(program = automatedProgram()) {
    if (!program?.sessions || !Array.isArray(program.sessions)) {
      return { total: 0, matched: [], missing: [], sessions: [] };
    }

    const matched = [];
    const missing = [];
    const sessions = [];

    for (let dayIndex = 0; dayIndex < program.sessions.length; dayIndex++) {
      const day = program.sessions[dayIndex];
      const title = clean(day?.[0] || `Day ${dayIndex + 1}`);
      const exercises = Array.isArray(day?.[1]) ? day[1] : [];
      const mapped = [];

      for (let i = 0; i < exercises.length; i++) {
        const entry = exercises[i];
        const name = clean(Array.isArray(entry) ? entry[0] : entry?.name);
        if (!name) continue;
        const record = resolve(name);
        const link = {
          day: dayIndex + 1,
          position: i + 1,
          workout: title,
          originalName: name,
          canonicalName: record?.name || null,
          exerciseId: record?.id ?? null,
          demoImage: record?.demoImage || null,
          prescription: Array.isArray(entry) ? entry[1] : null
        };
        mapped.push(link);
        (record ? matched : missing).push(link);
      }
      sessions.push({ day: dayIndex + 1, name: title, exercises: mapped });
    }
    return {
      total: matched.length + missing.length,
      matched,
      missing,
      sessions
    };
  }

  function refresh() {
    latest = programLinks();
    window.dispatchEvent(new CustomEvent("mana:exercise-integration-updated", {
      detail: {
        build: BUILD,
        total: latest.total,
        matched: latest.matched.length,
        missing: latest.missing.length
      }
    }));
    return latest;
  }

  function stats() {
    const link = latest || programLinks();
    const r = registry();
    return {
      build: BUILD,
      registryReady: ready,
      registryCount: r?.stats?.().count || 0,
      coachBuilderSource: "exercise_library (Supabase)",
      visualAdapter: !!(attachedVisuals &&
        attachedVisuals.resolve === visualFor),
      autoProgramExercises: link.total,
      autoProgramMatched: link.matched.length,
      autoProgramUnmatched: link.missing.length,
      error: lastError
    };
  }

  async function initialize() {
    const r = registry();
    if (!r?.load || !r?.resolve) {
      lastError = "Master registry 100222 is missing";
      return;
    }
    attachVisuals();
    try {
      await r.load();
      ready = true;
      lastError = "";
      refresh();
    } catch (err) {
      ready = false;
      lastError = String(err?.message || err);
      console.warn("[Mana Exercise Integration] Registry load:", lastError);
    }
  }

  window[API_KEY] = Object.freeze({
    build: BUILD,
    resolve,
    canonicalName: equivalentName,
    visualFor,
    openDemo: demoFor,
    automatedProgram,
    programLinks,
    refresh,
    stats
  });

  window.addEventListener("mana:strength-program-built", refresh);
  window.addEventListener("mana:strength-synced", refresh);
  window.addEventListener("mana:exercise-registry-ready", () => {
    ready = true;
    attachVisuals();
    refresh();
  });
  window.addEventListener("mana:logout", () => {
    ready = false;
    latest = null;
  });

  // The visual API initializes on DOMContentLoaded. Retry once after page setup.
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize, { once: true });
  } else {
    void initialize();
  }
  window.setTimeout(() => {
    attachVisuals();
    if (!ready) void initialize();
  }, 900);
})();

;

/* SOURCE: mana_exercise_asset_bridge_100224.js */
;

/*
 MANA MOVEMENT — GITHUB EXERCISE ASSET BRIDGE
 COMPLETE BUILD 100239

 FULL REPLACEMENT:
 mana_exercise_asset_bridge_100224.js

 Adds eight verified band exercise demo PNGs:
 - Band Row
 - Band Pulldown
 - Band Shoulder Press
 - Band Biceps Curl
 - Band Triceps Pressdown
 - Band Lateral Raise
 - Band Pull Apart
 - Band Romanian Deadlift

 Preserves all existing exercise demos,
 muscle illustrations, automated/coach workouts,
 sets, reps, saved programs and Progress.
*/
(() => {
  "use strict";

  const BUILD = "105084";

  if (window.MANA_EXERCISE_ASSETS?.build === BUILD) {
    return;
  }

  const ROOT = "assets/exercises/";

  const DEMOS = new Set(`ab-wheel-rollout
arnold-press
assisted-pull-up
back-squat
band-biceps-curl
band-chest-press
band-lateral-raise
band-pull-apart
band-pulldown
band-romanian-deadlift
band-row
band-shoulder-press
band-triceps-pressdown
barbell-row
bench-press
biceps-curl
bird-dog
box-squat
bulgarian-split-squat
cable-chest-fly
cable-crunch
cable-hip-abduction
cable-kickback
cable-lateral-raise
cable-overhead-extension
cable-row
calf-raise
chest-supported-dumbbell-row
chest-supported-row
chin-up
close-grip-bench-press
db-lateral-raise
dead-bug
deadlift
decline-db-press
dip
double-kettlebell-front-squat
double-kettlebell-shoulder-press
dumbbell-bench-press
dumbbell-lunge
ez-bar-curl
face-pull
front-raise
front-squat
glute-bridge
glute-ham-raise
goblet-squat
good-morning
hack-squat
hammer-curl
hanging-leg-raise
hip-abduction
hip-adduction
hip-thrust
incline-db-press
incline-dumbbell-press
kettlebell-bent-over-row
kettlebell-deadlift
kettlebell-farmer-carry
kettlebell-floor-press
kettlebell-front-rack-carry
kettlebell-glute-bridge
kettlebell-goblet-squat
kettlebell-halo
kettlebell-hammer-curl
kettlebell-high-pull
kettlebell-overhead-triceps-extension
kettlebell-pullover
kettlebell-reverse-lunge
kettlebell-romanian-deadlift
kettlebell-split-squat
kettlebell-standing-calf-raise
kettlebell-suitcase-carry
kettlebell-sumo-deadlift
kettlebell-swing
landmine-press
lat-pulldown
lateral-raise
leg-curl
leg-extension
leg-press
lying-leg-curl
machine-chest-press
machine-shoulder-press
neutral-grip-lat-pulldown
one-arm-dumbbell-row
overhead-triceps-extension
pec-deck
plank
preacher-curl
pull-up
push-up
rear-delt-fly
rear-foot-elevated-split-squat
reverse-fly
reverse-lunge
romanian-deadlift
russian-twist
seated-cable-row
seated-calf-raise
seated-leg-curl
shoulder-press
side-plank
single-arm-kettlebell-floor-press
single-arm-kettlebell-press
single-arm-kettlebell-row
single-leg-rdl
skull-crusher
smith-machine-squat
standing-calf-raise
step-up
sumo-deadlift
t-bar-row
triceps-pressdown
upright-row
walking-lunge
wide-grip-seated-row`.trim().split(/\s+/));

  const MUSCLE_FILES = Object.freeze({
    chest: "muscle-chest.png",
    back: "muscle-back.png",
    shoulders: "muscle-shoulders.png",
    triceps: "muscle-triceps.png",
    quads: "muscle-quads.png",
    posterior: "muscle-glutes-hamstrings.png",
    calves: "muscle-calves.png",
    biceps: "muscle-biceps.png",
    core: "muscle-core.png",
    fullbody: "muscle-full-body.svg"
  });

  const DEMO_ALIASES = Object.freeze({
    "conventional-deadlift": "deadlift",
    "cable-triceps-pressdown": "triceps-pressdown",
    "lying-hamstring-curl": "lying-leg-curl",
    "seated-hamstring-curl": "seated-leg-curl",
    "dumbbell-lateral-raise": "db-lateral-raise",
    "incline-dumbbell-bench-press": "incline-dumbbell-press"
  });

  // Premium packages take precedence. The general legacy index is for inventory.
  const PREMIUM_PACKAGES = Object.freeze(Object.fromEntries([
    "Dumbbell Bench Press",
    "Incline Dumbbell Press",
    "Dumbbell Shoulder Press",
    "Lateral Raise",
    "One Arm Dumbbell Row",
    "Dumbbell Curl",
    "Dumbbell Romanian Deadlift",
    "Goblet Squat",
    "Barbell Row",
    "Bench Press",
    "Cable Triceps Pressdown",
    "Conventional Deadlift",
    "Lat Pulldown",
    "Leg Press",
    "Back Squat",
    "Bodyweight Squat",
    "Push Up",
    "Hammer Curl",
    "Glute Bridge",
    "Front Raise",
    "Split Squat",
    "Dumbbell Shrug",
    "Incline Push Up",
    "Barbell Curl",
    "Reverse Lunge",
    "DB Calf Raise",
    "Bird Dog",
    "Barbell Shoulder Press",
    "DB Split Squat",
    "Dumbbell Chest Fly",
    "Dead Bug",
    "Dumbbell Incline Curl",
    "Child Pose",
    "Barbell Shrug",
    "Dumbbell Glute Bridge",
    "DB Deadlift",
    "Bulgarian Split Squat",
    "Chest Supported Row",
    "Dumbbell Step Up",
    "Dumbbell Concentration Curl",
    "Dumbbell Lateral Lunge",
    "DB Floor Press",
    "DB Hip Thrust",
    "DB Overhead Triceps Extension",
    "Kettlebell Goblet Squat",
    "Romanian Deadlift",
    "Dumbbell Walking Lunge",
    "Kettlebell Deadlift",
    "Dumbbell Seated Calf Raise",
    "Neutral Grip Dumbbell Bench Press",
    "Single Leg Calf Raise",
    "Dumbbell Triceps Kickback",
    "Hip Flexor Stretch",
    "Dumbbell Bent Over Row",
    "Single Leg Hip Hinge",
    "Single Arm Dumbbell Shoulder Press",
    "Bench Dip",
    "Dumbbell Preacher Curl",
    "Open Book",
    "Kettlebell Hammer Curl",
    "Decline Push Up",
    "Pull Up",
    "Side Plank",
    "Parallel Bar Dip",
    "Hip Hinge",
    "Incline Barbell Bench Press",
    "Front Squat",
    "Kettlebell Sumo Deadlift",
    "Box Squat",
    "Good Morning",
    "Hamstring Stretch",
    "Farmer Carry",
    "Calf Stretch",
    "Dumbbell Spider Curl",
    "Barbell Floor Press",
    "Ab Wheel Rollout",
    "Arnold Press",
    "Band Biceps Curl",
    "Band Pull Apart",
    "Band Good Morning",
    "Band Lateral Raise",
    "Band Romanian Deadlift",
    "Band Shoulder Press",
    "Barbell Front Raise",
    "Barbell Split Squat",
    "Barbell Standing Calf Raise",
    "Barbell Reverse Lunge",
    "Chin Up",
    "Close Grip Push-Up",
    "EZ Bar Curl",
    "DB Front Squat",
    "Seated Barbell Shoulder Press",
    "Dumbbell Single Leg Romanian Deadlift",
    "Kettlebell Bent Over Row",
    "Incline Dumbbell Rear Delt Fly",
    "Inverted Row",
    "Double Kettlebell Front Squat",
    "Kettlebell Front Rack Carry",
    "Incline Dumbbell Chest Fly",
    "Suitcase Carry",
    "Hamstring Walkout",
    "Pike Push-Up",
    "Hanging Leg Raise",
    "Single Arm Dumbbell Bench Press",
    "Plank",
    "Band Row",
    "Weighted Push Up",
    "Box Jump",
    "Barbell Lateral Lunge",
    "EZ Bar Skull Crusher",
    "Barbell Bulgarian Split Squat",
    "Barbell Walking Lunge",
    "Barbell Step Up",
    "Band Goblet Squat",
    "Seated Calf Raise",
    "Leg Extension",
    "Lying Hamstring Curl",
    "Machine Chest Press",
    "Machine Shoulder Press",
    "Face Pull",
    "Tempo Squat",
    "Kettlebell Windmill",
    "Cable Biceps Curl",
    "Barbell Skull Crusher",
    "Straight Arm Cable Pulldown",
    "Trap Bar Deadlift",
    "Dumbbell Skull Crusher",
    "Zercher Squat",
    "Double Kettlebell Shoulder Press",
    "Cable Row",
    "Sliding Leg Curl",
    "Dumbbell Seal Row",
    "Thoracic Rotation",
    "Prone Row",
    "Rear Delt Fly",
    "Close Grip Lat Pulldown",
    "Hip Adduction",
    "Machine Seated Row",
    "Hip Abduction",
    "Hack Squat",
    "Machine Biceps Curl",
    "Machine Lateral Raise",
    "Single Leg Extension",
    "Smith Machine Squat",
    "Decline Dumbbell Bench Press",
    "Single Arm Cable Triceps Pressdown",
    "Leg Press Calf Raise",
    "Pendlay Row",
    "Machine Rear Delt Fly",
    "Landmine Press",
    "Cable Hammer Curl",
    "Wide Grip Lat Pulldown",
    "Incline Machine Chest Press",
    "Machine Chest Fly",
    "Barbell Seal Row",
    "Band Chest Press",
    "Smith Machine Incline Press",
    "Band Triceps Pressdown",
    "Smith Machine Romanian Deadlift",
    "Safety Bar Squat",
    "Smith Machine Split Squat",
    "Cable Front Raise",
    "Smith Machine Standing Calf Raise",
    "Single Arm Band Row",
    "Single Arm Cable Lateral Raise",
    "Band Pulldown",
    "Cable Kickback",
    "Machine Hip Thrust",
    "Single Leg Leg Press",
    "Cable Crunch",
    "Single Arm Cable Chest Press",
    "DB Pullover",
    "Decline Barbell Bench Press",
    "Barbell Reverse Curl",
    "Russian twist",
    "Barbell Glute Bridge",
    "Kettlebell Floor Press",
    "Dumbbell Squeeze Press",
    "Close Grip Bench Press",
    "Cable Chest Fly",
    "Hip Thrust",
    "Cable Pull Through",
    "Cable Wood Chop",
    "45 Degree Back Extension",
    "Machine Preacher Curl",
    "Standing Cable Chest Press",
    "Prone Lat Pull",
    "Kettlebell Halo",
    "Kettlebell Swing",
    "Kettlebell Pullover",
    "Kettlebell Clean",
    "Seated Cable Row",
    "Single Arm Lat Pulldown",
    "Single Arm Cable Row",
    "Pallof Press",
    "Cable Overhead Triceps Extension",
    "Cable Preacher Curl",
    "Cable Shrug",
    "Cable Rear Delt Fly",
    "Resistance Band Chest Fly",
    "Resistance Band Face Pull",
    "Resistance Band Leg Curl",
    "Reverse Snow Angel",
    "Step Up",
    "Walking Lunge",
    "Wall Lateral Press",
    "Self Resisted Curl",
    "Neutral Grip Pull Up",
    "Weighted Pull Up",
    "Medicine Ball Slam",
    "Battle Ropes",
    "Smith Machine Bench Press",
    "Smith Machine Bulgarian Split Squat",
    "Smith Machine Reverse Lunge",
    "Standing Calf Raise",
    "Assault Bike",
    "Assisted Pull Up",
    "Barbell Single Leg Romanian Deadlift",
    "Belt Squat",
    "Breathing Reset",
    "Cable Hip Abduction",
    "Cable Hip Adduction",
    "Cable Lateral Raise",
    "Decline Machine Chest Press",
    "EZ Bar Preacher Curl",
    "Glute Ham Raise",
    "High to Low Cable Fly",
    "Incline Machine Chest Fly",
    "Incline Treadmill Walk",
    "Kettlebell High Pull",
    "Kettlebell Snatch",
    "Kettlebell Turkish Get Up",
    "Low to High Cable Fly",
    "Machine Chest Supported Row",
    "Machine Dip",
    "Machine Shrug",
    "Machine Triceps Extension",
    "Overhead Triceps Extension",
    "Reverse Hyperextension",
    "Rower",
    "Seated Hamstring Curl",
    "Single Arm Machine Row",
    "Single Leg Lying Hamstring Curl",
    "Single Leg Seated Hamstring Curl",
    "Sled Push",
    "Smith Machine Decline Press",
    "Stationary Bike",
    "T Bar Row",
    "Treadmill Walk",
    "90 Hip Rotation"
].map(name => [name, ROOT + "premium/" + encodeURIComponent(name + ".png")])));

  // These generator exercises can appear in saved workouts without a catalog ID.
  // Their premium artwork is stored separately from the active catalog pack.
  const WORKOUT_KETTLEBELL_DEMOS = new Set([
    "kettlebell-romanian-deadlift",
    "single-arm-kettlebell-floor-press",
    "single-arm-kettlebell-press",
    "single-arm-kettlebell-row",
    "kettlebell-reverse-lunge",
    "kettlebell-split-squat",
    "kettlebell-glute-bridge",
    "kettlebell-standing-calf-raise",
    "kettlebell-overhead-triceps-extension",
    "kettlebell-farmer-carry",
    "kettlebell-suitcase-carry"
  ]);

  const clean = value =>
    String(value ?? "")
      .replace(/\s+/g, " ")
      .trim();

  const slug = value =>
    clean(value)
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const reg = () =>
    window.MANA_EXERCISE_REGISTRY;

  const visuals = () =>
    window.MANA_EXERCISE_VISUALS;

  const hasDemo = value =>
    DEMOS.has(value);

  const pathForSlug = value =>
    hasDemo(value)
      ? ROOT + value + "-demo.png"
      : null;

  function lookup(value) {
    const record =
      reg()?.resolve?.(value) || null;

    const candidates = [
      slug(value),
      record ? slug(record.name) : ""
    ];

    for (const base of candidates) {
      if (!base) continue;

      const name = hasDemo(base)
        ? base
        : DEMO_ALIASES[base];

      if (name && hasDemo(name)) {
        return {
          requested: clean(value),
          id: record?.id ?? null,
          canonicalName:
            record?.name || clean(value),
          slug: name,
          path: pathForSlug(name),
          exact: name === base,
          muscleImage:
            record?.muscleAsset || null,
          target:
            record?.muscleLabel ||
            record?.primaryMuscle ||
            "Full Body"
        };
      }
    }

    return {
      requested: clean(value),
      id: record?.id ?? null,
      canonicalName:
        record?.name || clean(value),
      slug: null,
      path: null,
      exact: false,
      muscleImage:
        record?.muscleAsset || null,
      target:
        record?.muscleLabel ||
        record?.primaryMuscle ||
        "Full Body"
    };
  }

  function packageFor(value) {
    const record = reg()?.resolve?.(value) || null;
    const paired = record && PREMIUM_PACKAGES[record.name];
    if (paired) return { format: "paired", path: paired, status: "test" };
    const premium = record ? PREMIUM_PACKAGES[String(record.id)] : null;
    if (premium?.start && premium?.finish) {
      return { format: "separate", start: premium.start, finish: premium.finish, status: "reviewed" };
    }
    const workoutSlug = slug(record?.name ?? value);
    if (WORKOUT_KETTLEBELL_DEMOS.has(workoutSlug)) {
      return { format: "paired", path: ROOT + "premium/workouts/" + workoutSlug + ".png", status: "reviewed" };
    }
    return null;
  }

  function inventory() {
    const all =
      reg()?.all?.() || [];

    const matched = [];
    const missing = [];

    for (const record of all) {
      const result = lookup(record.name);

      if (result.path) {
        matched.push(result);
      } else {
        missing.push(result);
      }
    }

    const used = new Set(
      matched.map(x => x.slug)
    );

    return {
      records: all.length,
      linked: matched.length,
      missing,
      matched,
      availableDemos: DEMOS.size,
      unclaimedDemoSlugs:
        [...DEMOS].filter(
          x => !used.has(x)
        ),
      muscleFiles: {
        ...MUSCLE_FILES
      }
    };
  }

  let delegatedOpen = null;
  let attachedAPI = null;

  function openDemo(name, ...args) {
    const chosen = reg()?.resolve?.(name)?.name || name;

    if (
      typeof delegatedOpen === "function"
    ) {
      return delegatedOpen(
        chosen,
        ...args
      );
    }

    return undefined;
  }

  function attach() {
    const api = visuals();

    if (
      !api ||
      typeof api.openDemo !== "function"
    ) {
      return false;
    }

    if (
      api.muscleAssets?.fullbody ===
      ROOT + "muscle-full-body.png"
    ) {
      api.muscleAssets.fullbody =
        ROOT + MUSCLE_FILES.fullbody;
    }

    if (api.openDemo === openDemo) {
      return true;
    }

    delegatedOpen = api.openDemo;
    attachedAPI = api;

    api.openDemo = openDemo;

    window.openManaExerciseGuide =
      openDemo;

    return true;
  }

  function stats() {
    const inv = inventory();

    return {
      build: BUILD,
      registryCount: inv.records,
      demoFiles: DEMOS.size,
      matchedToFiles: inv.linked,
      missingFileMatches:
        inv.missing.length,
      demoAdapter: !!(
        attachedAPI &&
        attachedAPI.openDemo === openDemo
      ),
      missingMuscleIllustrations: [],
      testPremiumPackages: Object.keys(PREMIUM_PACKAGES).length,
      unmatchedNames:
        inv.missing.map(
          x => x.canonicalName
        )
    };
  }

  window.MANA_EXERCISE_ASSETS =
    Object.freeze({
      build: BUILD,
      lookup,
      packageFor,
      inventory,
      stats,
      openDemo,
      attach,
      demoSlugs: () => [...DEMOS],
      muscleFiles: MUSCLE_FILES
    });

  const start = () => {
    attach();

    if (
      reg()?.all?.()?.length
    ) {
      console.info(
        "[Mana Assets]",
        BUILD,
        stats()
      );
    }
  };

  window.addEventListener(
    "mana:exercise-registry-ready",
    start
  );

  if (
    document.readyState === "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      start,
      { once: true }
    );
  } else {
    start();
  }

  window.setTimeout(
    attach,
    1000
  );
})();

;

/* SOURCE: mana_exercise_consolidation_100225.js */
;

/*
 MANA MOVEMENT — EXERCISE CONSOLIDATION AUDIT
 COMPLETE BUILD 100225

 Requires 100222, 100223, 100224 (in that order).
 Reads the existing master registry and verified GitHub asset index.
 Preserves all workouts, save data, logging, visuals and demo playback.
 An opt-in on-screen audit reports name and demo gaps, with no console needed.
 Does not replace a demo with an unverified or different-equipment movement.
*/
(() => {
  "use strict";
  const BUILD = "100225";
  if (window.MANA_EXERCISE_CONSOLIDATION?.build === BUILD) return;

  // Exact source names from the four automated equipment libraries in v6.2.
  const AUTOMATED = Object.freeze({
    "Full gym": ["Back Squat","Front Squat","Romanian Deadlift","Deadlift","Bench Press","Incline DB Press","Seated Cable Row","Chest Supported Row","Shoulder Press","Lat Pulldown","Leg Press","Hip Thrust","Walking Lunge","Leg Curl","Calf Raise","DB Lateral Raise","Rear Delt Fly","Biceps Curl","Triceps Pressdown","Cable Crunch","Plank"],
    "Dumbbells": ["Goblet Squat","DB Front Squat","DB Romanian Deadlift","DB Deadlift","DB Floor Press","Incline DB Press","One Arm DB Row","Chest Supported DB Row","DB Shoulder Press","DB Pullover","DB Split Squat","DB Hip Thrust","DB Reverse Lunge","DB Calf Raise","DB Lateral Raise","DB Rear Delt Fly","DB Biceps Curl","DB Overhead Triceps Extension","DB Dead Bug","Plank"],
    "Home basics": ["Band Goblet Squat","Tempo Squat","Band Romanian Deadlift","Band Good Morning","Push-Up","Band Chest Press","Band Row","Single Arm Band Row","Band Shoulder Press","Band Pulldown","Step-Up","Glute Bridge","Reverse Lunge","Sliding Leg Curl","Standing Calf Raise","Band Lateral Raise","Band Pull Apart","Band Biceps Curl","Band Triceps Pressdown","Dead Bug","Plank"],
    "Bodyweight": ["Bodyweight Squat","Tempo Squat","Single Leg Hip Hinge","Hip Hinge","Push-Up","Incline Push-Up","Prone Row","Reverse Snow Angel","Pike Push-Up","Prone Lat Pull","Split Squat","Glute Bridge","Reverse Lunge","Hamstring Walkout","Single Leg Calf Raise","Wall Lateral Press","Self Resisted Curl","Close Grip Push-Up","Dead Bug","Plank"]
  });

  // Verified name equivalences only; no substitutions between equipment types.
  const ALIASES = Object.freeze({
    "deadlift": "Conventional Deadlift",
    "incline db press": "Incline Dumbbell Press",
    "leg curl": "Lying Hamstring Curl",
    "calf raise": "Standing Calf Raise",
    "db romanian deadlift": "Dumbbell Romanian Deadlift",
    "db shoulder press": "Dumbbell Shoulder Press",
    "one arm db row": "One Arm Dumbbell Row",
    "chest supported db row": "Chest Supported Row",
    "db reverse lunge": "Reverse Lunge",
    "db rear delt fly": "Rear Delt Fly",
    "db biceps curl": "Dumbbell Curl",
    "db dead bug": "Dead Bug",
    "biceps curl": "Dumbbell Curl",
    "triceps pressdown": "Cable Triceps Pressdown"
  });

  const norm = v => String(v ?? "").trim().toLowerCase()
    .replace(/&/g,"and").replace(/[^a-z0-9]+/g," ")
    .replace(/\s+/g," ").trim();
  const reg = () => window.MANA_EXERCISE_REGISTRY;
  const assets = () => window.MANA_EXERCISE_ASSETS;
  const allNames = () => [...new Set(Object.values(AUTOMATED).flat())];
  const safe = value => String(value ?? "").replace(/[&<>"']/g,
    c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"})[c]);

  function resolve(name) {
    const source = String(name ?? "").trim();
    const direct = reg()?.resolve?.(source);
    if (direct) return direct;
    const alias = ALIASES[norm(source)];
    return alias ? reg()?.resolve?.(alias) || null : null;
  }

  function audit() {
    const records = reg()?.all?.() || [];
    const index = assets()?.inventory?.() || {};
    const names = allNames();
    const automated = names.map(name => {
      const record = resolve(name);
      const demo = assets()?.lookup?.(record?.name || name);
      return {
        original: name,
        canonical: record?.name || null,
        id: record?.id ?? null,
        demo: demo?.path || null,
        status: record ? "matched" : "missing"
      };
    });
    const notInMaster = automated.filter(x => !x.id);
    const withoutDemo = records.filter(record =>
      !assets()?.lookup?.(record.name)?.path
    ).map(record => record.name);
    const unclaimed = index.unclaimedDemoSlugs || [];
    return {
      build: BUILD,
      masterCount: records.length,
      automatedNameCount: names.length,
      automatedMatched: automated.length - notInMaster.length,
      automatedUnmatched: notInMaster,
      demoFileCount: index.availableDemos || 0,
      masterDemoMatched: records.length - withoutDemo.length,
      masterWithoutDemo: withoutDemo,
      unclaimedDemos: unclaimed,
      automated,
      allMatched: notInMaster.length === 0 && withoutDemo.length === 0
    };
  }

  const PANEL_ID = "manaExerciseConsolidation100225";
  function close() {
    document.getElementById(PANEL_ID)?.remove();
  }
  function show() {
    close();
    const data = audit();
    const panel = document.createElement("div");
    panel.id = PANEL_ID;
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Exercise consolidation report");
    panel.style.cssText = "position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.89);display:flex;align-items:center;justify-content:center;padding:15px;box-sizing:border-box";
    const missing = (title, items) => `<section style="margin-top:18px"><strong style="color:#ff8126">${safe(title)} (${items.length})</strong><div style="color:#ddd;font-size:13px;line-height:1.7;margin-top:7px">${items.length ? items.map(x => `<span style="display:inline-block;background:#202126;border:1px solid #444;border-radius:7px;padding:3px 8px;margin:3px">${safe(x)}</span>`).join("") : "None"}</div></section>`;
    panel.innerHTML = `<div style="width:min(850px,100%);max-height:90vh;overflow:auto;box-sizing:border-box;background:#141518;color:white;border:1px solid #666;border-radius:16px;padding:20px;font-family:Arial,sans-serif">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:15px"><div><small style="color:#ff8126;font-weight:900">MANA MOVEMENT • BUILD ${BUILD}</small><h2 style="margin:7px 0">Master Exercise Audit</h2></div><button data-close style="border:1px solid #ff8126;border-radius:9px;color:white;background:#211810;padding:11px 17px;cursor:pointer;font-weight:bold">CLOSE ×</button></div>
      <p style="color:#bbb;font-size:13px">Read-only report. Your workouts, completed sessions, saved programs and Progress are unchanged.</p>
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:15px">${[["Master exercises",data.masterCount],["Automated names",data.automatedNameCount],["Automated names matched",data.automatedMatched],["Master demos matched",data.masterDemoMatched],["GitHub demo files",data.demoFileCount],["Unmatched automated names",data.automatedUnmatched.length]].map(([label,n])=>`<div style="border:1px solid #49515c;border-radius:10px;padding:12px"><small style="color:#aaa">${label}</small><div style="font-size:26px;font-weight:bold;color:#ff8126">${n}</div></div>`).join("")}</div>
      ${missing("Automated names not in master library",data.automatedUnmatched.map(x=>x.original))}
      ${missing("Master exercises without an existing matching demo",data.masterWithoutDemo)}
      ${missing("Existing demo files not yet linked to master",data.unclaimedDemos.map(x=>x+"-demo.png"))}
      <p style="font-size:12px;color:#aaa;margin-top:20px">Name matching does not guarantee illustration quality. Check Start and Finish frames in the live client.</p></div>`;
    panel.addEventListener("click", e => {
      if (e.target === panel || e.target.closest("[data-close]")) close();
    });
    document.body.appendChild(panel);
    return data;
  }

  window.MANA_EXERCISE_CONSOLIDATION = Object.freeze({
    build: BUILD,
    audit,
    show,
    close,
    resolve,
    automatedNames: allNames,
    automatedLibraries: AUTOMATED
  });
  console.info("[Mana Exercise Consolidation]", BUILD, "ready");
})();

;

/* SOURCE: mana_exercise_visual_review_100226.js */
;

/*
 MANA MOVEMENT — EXERCISE VISUAL REVIEW
 COMPLETE BUILD 100226

 Requires master registry 100222 and asset bridge 100224.
 Read-only preview of existing actual GitHub demos.
 No fake or substituted artwork, no database writes,
 no changes to workouts.
*/
(() => {
  "use strict";

  const BUILD = "100226";
  const KEY = "MANA_EXERCISE_VISUAL_REVIEW";
  const ID = "manaExerciseVisualReview100226";

  if (window[KEY]?.build === BUILD) return;

  const registry = () => window.MANA_EXERCISE_REGISTRY;
  const assets = () => window.MANA_EXERCISE_ASSETS;

  const esc = input => String(input ?? "").replace(
    /[&<>"']/g,
    x => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[x]
  );

  const slug = input => String(input ?? "")
    .toLowerCase()
    .trim()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  let filter = "all";
  let search = "";
  let selected = null;

  function entries() {
    return (registry()?.all?.() || []).map(record => {
      const match = assets()?.lookup?.(record.name) || {};

      return {
        id: record.id,
        name: record.name,
        group:
          record.primaryMuscle ||
          record.muscleLabel ||
          "Unspecified",
        equipment: record.equipment || "Unspecified",
        demo: match.path || null,
        expected:
          "assets/exercises/" +
          slug(record.name) +
          "-demo.png"
      };
    });
  }

  function stats() {
    const all = entries();

    return {
      build: BUILD,
      exercises: all.length,
      matched: all.filter(x => x.demo).length,
      missing: all.filter(x => !x.demo).length,
      demoFiles: assets()?.demoSlugs?.().length || 0,
      noSubstitutions: true
    };
  }

  function close() {
    document.getElementById(ID)?.remove();
    document.removeEventListener("keydown", onKey);
  }

  function onKey(event) {
    if (event.key === "Escape") close();
  }

  function render() {
    const root = document.getElementById(ID);
    if (!root) return;

    const all = entries();

    const visible = all.filter(x => {
      const ok =
        filter === "all" ||
        (filter === "ready" ? !!x.demo : !x.demo);

      const q = search.toLowerCase();

      return ok &&
        `${x.name} ${x.group} ${x.equipment}`
          .toLowerCase()
          .includes(q);
    });

    const s = stats();

    const grid = root.querySelector(
      "[data-review-grid]"
    );

    root.querySelector(
      "[data-review-count]"
    ).textContent =
      `${s.exercises} exercises • ` +
      `${s.matched} demo matches • ` +
      `${s.missing} missing • ` +
      `${s.demoFiles} GitHub demo files`;

    root.querySelectorAll(
      "[data-review-filter]"
    ).forEach(btn => {
      const active =
        btn.dataset.reviewFilter === filter;

      btn.style.background =
        active ? "#28180e" : "#17181c";

      btn.style.borderColor =
        active ? "#ff8126" : "#4a515d";
    });

    grid.innerHTML = visible.length
      ? visible.map(x => `
        <button
          type="button"
          data-review-id="${esc(x.id)}"
          style="
            display:flex;
            flex-direction:column;
            text-align:left;
            gap:8px;
            background:#191a1e;
            color:#fff;
            border:1px solid #4a515d;
            border-radius:12px;
            padding:10px;
            min-width:0;
            cursor:pointer;
          "
        >
          <div style="
            aspect-ratio:1.45;
            width:100%;
            border-radius:9px;
            background:#090909;
            overflow:hidden;
            display:flex;
            align-items:center;
            justify-content:center;
          ">
            ${
              x.demo
                ? `<img
                    loading="lazy"
                    src="${esc(x.demo)}"
                    alt="${esc(x.name)} demonstration"
                    style="
                      width:100%;
                      height:100%;
                      object-fit:contain;
                    "
                  >`
                : `<span style="
                    color:#aeb4bb;
                    font-size:12px;
                    padding:10px;
                    text-align:center;
                  ">DEMO NEEDED</span>`
            }
          </div>

          <strong style="
            font-size:13px;
            line-height:1.3;
          ">${esc(x.name)}</strong>

          <small style="color:#adb3bf">
            ${esc(x.group)} • ${esc(x.equipment)}
          </small>

          <small style="
            font-weight:bold;
            color:${x.demo ? "#ff8126" : "#e6b75a"};
          ">
            ${x.demo ? "VIEW DEMO" : "VIEW MISSING ASSET"}
          </small>
        </button>
      `).join("")
      : `<p style="color:#bbb">
           No matching exercises.
         </p>`;

    const detail = root.querySelector(
      "[data-review-detail]"
    );

    const item = all.find(
      x => String(x.id) === String(selected)
    );

    if (!item) {
      detail.innerHTML = `
        <p style="margin:0;color:#aab0bb">
          Select an exercise to inspect its
          demonstration or required filename.
        </p>
      `;
      return;
    }

    detail.innerHTML = `
      <div style="
        display:flex;
        justify-content:space-between;
        align-items:start;
        gap:10px;
        margin-bottom:12px;
      ">
        <div>
          <strong style="font-size:18px">
            ${esc(item.name)}
          </strong>
          <p style="color:#aaa;margin:5px 0">
            ${esc(item.group)} • ${esc(item.equipment)}
          </p>
        </div>

        <button
          type="button"
          data-review-clear
          style="
            background:transparent;
            color:white;
            border:1px solid #555;
            padding:7px;
            border-radius:8px;
            cursor:pointer;
          "
        >CLEAR</button>
      </div>

      ${
        item.demo
          ? `
            <img
              src="${esc(item.demo)}"
              alt="Start and finish demonstration for ${esc(item.name)}"
              style="
                width:100%;
                max-height:390px;
                object-fit:contain;
                background:#050505;
                border-radius:10px;
                border:1px solid #444;
              "
            >
            <p style="font-size:12px;color:#b4b8c0">
              Existing GitHub Start/Finish artwork.
              Inspect both frames for correct
              equipment and technique.
            </p>
          `
          : `
            <div style="
              padding:22px;
              background:#0b0b0b;
              border-radius:10px;
              text-align:center;
              color:#e6b75a;
            ">
              No verified matching demo exists
              in the current asset index.
            </div>
          `
      }

      <p style="
        color:#aaa;
        font-size:12px;
        overflow-wrap:anywhere;
      ">
        <strong style="color:#fff">
          ${item.demo ? "Existing file" : "Proposed filename"}:
        </strong>
        ${esc(item.demo || item.expected)}
      </p>

      ${
        item.demo
          ? `
            <button
              data-review-open="${esc(item.id)}"
              style="
                background:#26170e;
                border:1px solid #ff8126;
                border-radius:9px;
                padding:10px;
                color:white;
                font-weight:bold;
                cursor:pointer;
              "
            >
              OPEN ORIGINAL DEMO PLAYER
            </button>
          `
          : `
            <p style="
              font-size:12px;
              color:#b4b8c0;
            ">
              A proper Start/Finish image must be
              created and added to GitHub before
              connecting this exercise.
            </p>
          `
      }
    `;
  }

  async function show() {
    close();

    if (!registry()?.all?.()?.length) {
      try {
        await registry()?.load?.();
      } catch (error) {
        console.warn(
          "[Mana Visual Review] Library load:",
          error
        );
      }
    }

    const root = document.createElement("div");
    root.id = ID;

    root.setAttribute(
      "role",
      "dialog"
    );

    root.setAttribute(
      "aria-label",
      "Mana exercise visual review"
    );

    root.style.cssText = `
      position:fixed;
      inset:0;
      z-index:2147483001;
      background:rgba(0,0,0,.92);
      color:#fff;
      font-family:Arial,sans-serif;
      padding:12px;
      box-sizing:border-box;
      display:flex;
      align-items:center;
      justify-content:center;
    `;

    root.innerHTML = `
      <div style="
        max-width:1150px;
        width:100%;
        max-height:96vh;
        display:flex;
        flex-direction:column;
        background:#111216;
        border:1px solid #545a63;
        border-radius:15px;
        overflow:hidden;
      ">
        <header style="
          padding:15px 17px;
          border-bottom:1px solid #42464e;
          display:flex;
          justify-content:space-between;
          gap:12px;
          align-items:center;
        ">
          <div>
            <small style="
              font-weight:bold;
              color:#ff8126;
            ">
              MANA MOVEMENT • BUILD ${BUILD}
            </small>

            <h2 style="margin:5px 0">
              Exercise Visual Review
            </h2>

            <small
              data-review-count
              style="color:#bec2c8"
            ></small>
          </div>

          <button
            data-review-close
            style="
              background:#28180e;
              border:1px solid #ff8126;
              color:#fff;
              border-radius:9px;
              padding:10px 13px;
              cursor:pointer;
            "
          >
            CLOSE ×
          </button>
        </header>

        <div style="
          padding:10px 16px;
          display:flex;
          gap:8px;
          flex-wrap:wrap;
          align-items:center;
          border-bottom:1px solid #34383f;
        ">
          <button
            data-review-filter="all"
            style="
              background:#17181c;
              border:1px solid #555;
              color:white;
              border-radius:8px;
              padding:9px;
              cursor:pointer;
            "
          >ALL</button>

          <button
            data-review-filter="ready"
            style="
              background:#17181c;
              border:1px solid #555;
              color:white;
              border-radius:8px;
              padding:9px;
              cursor:pointer;
            "
          >WITH DEMOS</button>

          <button
            data-review-filter="missing"
            style="
              background:#17181c;
              border:1px solid #555;
              color:white;
              border-radius:8px;
              padding:9px;
              cursor:pointer;
            "
          >MISSING DEMOS</button>

          <input
            data-review-search
            type="search"
            placeholder="Search name, muscle or equipment"
            aria-label="Search exercises"
            style="
              flex:1;
              min-width:160px;
              background:#090a0c;
              border:1px solid #525864;
              border-radius:8px;
              color:white;
              padding:10px;
              font:inherit;
            "
          >
        </div>

        <div style="
          display:grid;
          grid-template-columns:
            minmax(0,1.4fr) minmax(250px,1fr);
          gap:0;
          min-height:0;
          flex:1;
          overflow:auto;
        ">
          <div style="
            overflow:auto;
            min-height:180px;
            max-height:70vh;
            padding:12px;
            border-right:1px solid #393d45;
          ">
            <div
              data-review-grid
              style="
                display:grid;
                grid-template-columns:
                  repeat(auto-fill,minmax(145px,1fr));
                gap:9px;
              "
            ></div>
          </div>

          <aside
            data-review-detail
            style="
              padding:15px;
              overflow:auto;
              max-height:70vh;
            "
          ></aside>
        </div>
      </div>
    `;

    root.addEventListener("click", event => {
      const btn = event.target.closest("button");

      if (
        event.target === root ||
        btn?.hasAttribute("data-review-close")
      ) {
        return close();
      }

      if (btn?.hasAttribute("data-review-clear")) {
        selected = null;
        return render();
      }

      if (btn?.hasAttribute("data-review-filter")) {
        filter = btn.dataset.reviewFilter;
        return render();
      }

      if (btn?.hasAttribute("data-review-id")) {
        selected = btn.dataset.reviewId;
        return render();
      }

      if (btn?.hasAttribute("data-review-open")) {
        const item = entries().find(
          x => String(x.id) === btn.dataset.reviewOpen
        );

        if (item?.demo) {
          window.MANA_EXERCISE_ASSETS?.openDemo?.(
            item.name
          );
        }
      }
    });

    root.querySelector(
      "[data-review-search]"
    ).addEventListener("input", event => {
      search = event.target.value;
      render();
    });

    document.body.appendChild(root);
    document.addEventListener("keydown", onKey);

    render();
    return stats();
  }

  window[KEY] = Object.freeze({
    build: BUILD,
    entries,
    stats,
    show,
    close
  });

  console.info(
    "[Mana Visual Review]",
    BUILD,
    "ready"
  );
})();

;