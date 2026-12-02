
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
