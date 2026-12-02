# Mana Movement premium demos

1. Create a review branch. Export the active exercise library as a JSON array of objects with exact `name` and `equipment` values from the same library the master registry uses. Save that export and all draft artwork outside the deployed site.
2. Install Pillow in your Python environment. Run the commands below from the repo root. Planning selects the first 20 eligible missing exercises alphabetically by default. Use `--names` followed by quoted exact names to prioritise a different batch. The final batch can be smaller.
3. Generate the candidates from the plan and the reference PNGs already in this directory. Work in a staging folder. Use the exercise's library equipment and coaching cue to describe both poses to the image generator. Keep the same athlete, viewpoint, scale, studio floor and equipment in both panels.
4. Inspect both halves of every candidate. Confirm the exercise, equipment, start and finish positions, joint alignment, stable contact points, consistent anatomy, athlete order, black kit, neutral grey studio and equal panel widths. Regenerate rejected poses. Set each passing entry's `review` to an object containing `notes` that describe the checked poses and `sha256` containing the file's SHA-256. The hash binds the review to the exact candidate.
5. Validate the full batch and connect it on the review branch. Open the exercise demo in the app to verify the alternating frames before merging. Commit the batch manifest with the PNGs and bridge change.

```sh
python scripts/premium_demos.py audit /tmp/exercise-library.json
python scripts/premium_demos.py plan /tmp/exercise-library.json --manifest /tmp/batch.json
python scripts/premium_demos.py validate /tmp/exercise-library.json --manifest /tmp/batch.json --candidates /tmp/candidates
python scripts/premium_demos.py connect /tmp/exercise-library.json --manifest /tmp/batch.json --candidates /tmp/candidates
```

Use this prompt for each exercise, filling in the bracketed details.

> Use the attached approved Mana Movement demo as the photography reference. Show a [male/female] athlete wearing plain black training apparel against a neutral grey studio background. Produce exactly two equal-width side-by-side panels, start on the left and finish on the right, with the seam at the centre. Show [start position] and [finish position] with [equipment]. Keep the athlete and all relevant equipment in frame. Use the same camera height, angle and distance for both phases. Use no text or labels.

Save each candidate as `<exact exercise library name>.png`. Names containing a path separator require a library naming decision before they can be produced as exact-name files. Keep legacy artwork and muscle illustrations outside this folder.
