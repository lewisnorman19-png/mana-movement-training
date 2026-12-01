
/*
 MANA MOVEMENT
 CLIENT EXERCISE ALTERNATIVES
 COMPLETE REPLACEMENT — BUILD 100233

 FILE:
 mana_exercise_demo_layer_fix_100228.js

 Client-side only:
 - Automated Mana Strength workouts
 - Coach-assigned client workouts

 Includes:
 - Alternative selectors on every eligible card
 - DB / Dumbbell naming compatibility
 - Verified demo asset matching
 - Correct muscle highlights
 - Correct demo selection
 - Elapsed-time panel removal
 - Workout set / rep preservation
 - Coach workout substitution logging

 Coach Program Builder is NOT modified.
*/

(() => {
  "use strict";

  const BUILD = "100233";
  const STYLE_ID = "manaAlternativesStyle100233";
  const ROOT = "assets/exercises/";

  if (window.MANA_EXERCISE_ALTERNATIVES?.build === BUILD) {
    return;
  }

  const norm = value =>
    String(value || "")
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const clean = value =>
    String(value || "").replace(/\s+/g, " ").trim();

  /*
   Naming aliases.

   Existing program names are retained.
   These mappings are for exercise matching only.
  */

  const ALIASES = {
    "db bench press": "dumbbell bench press",
    "db chest press": "dumbbell bench press",
    "incline db press": "incline dumbbell press",
    "incline dumbbell bench press":
      "incline dumbbell press",
    "decline db press": "decline dumbbell press",
    "db shoulder press": "dumbbell shoulder press",
    "shoulder press": "dumbbell shoulder press",
    "db lateral raise": "dumbbell lateral raise",
    "lateral raise": "dumbbell lateral raise",
    "db front squat": "dumbbell front squat",
    "db deadlift": "dumbbell deadlift",
    "conventional deadlift": "deadlift",
    "db romanian deadlift":
      "dumbbell romanian deadlift",
    "db hip thrust": "dumbbell hip thrust",
    "db calf raise": "dumbbell calf raise",
    "db biceps curl": "dumbbell curl",
    "dumbbell biceps curl": "dumbbell curl",
    "biceps curl": "dumbbell curl",
    "db overhead triceps extension":
      "dumbbell overhead triceps extension",
    "one arm db row": "one arm dumbbell row",
    "chest supported db row":
      "chest supported dumbbell row",
    "db reverse lunge": "dumbbell reverse lunge",
    "db rear delt fly": "rear delt fly",
    "db pullover": "dumbbell pullover",
    "db floor press": "dumbbell floor press",
    "db split squat": "dumbbell split squat",
    "lying hamstring curl": "lying leg curl",
    "seated hamstring curl": "seated leg curl",
    "cable triceps pressdown": "triceps pressdown",
    "standing calf raise": "standing calf raise"
  };

  function canonical(name) {
    const n = norm(name);
    return ALIASES[n] || n;
  }

  /*
   Approved movement groups.

   Each group contains reasonable substitutions,
   rather than every exercise using similar muscles.

   Keep the original name when saved in the
   coach's prescribed program.
  */

  const GROUPS = [
    [
      "Bench Press",
      "Dumbbell Bench Press",
      "Machine Chest Press"
    ],
    [
      "Incline Dumbbell Press",
      "Machine Chest Press",
      "Bench Press"
    ],
    [
      "Decline Dumbbell Press",
      "Dumbbell Bench Press",
      "Machine Chest Press"
    ],
    [
      "Dumbbell Shoulder Press",
      "Machine Shoulder Press",
      "Arnold Press"
    ],
    [
      "Dumbbell Lateral Raise",
      "Cable Lateral Raise"
    ],
    [
      "Dumbbell Front Squat",
      "Front Squat",
      "Hack Squat",
      "Leg Press"
    ],
    [
      "Back Squat",
      "Hack Squat",
      "Leg Press"
    ],
    [
      "Goblet Squat",
      "Kettlebell Goblet Squat",
      "Leg Press"
    ],
    [
      "Dumbbell Deadlift",
      "Deadlift",
      "Trap Bar Deadlift",
      "Kettlebell Deadlift"
    ],
    [
      "Dumbbell Romanian Deadlift",
      "Romanian Deadlift",
      "Kettlebell Romanian Deadlift"
    ],
    [
      "Dumbbell Hip Thrust",
      "Hip Thrust",
      "Glute Bridge"
    ],
    [
      "Dumbbell Calf Raise",
      "Standing Calf Raise",
      "Seated Calf Raise"
    ],
    [
      "Dumbbell Curl",
      "Barbell Curl",
      "EZ Bar Curl",
      "Preacher Curl"
    ],
    [
      "Hammer Curl",
      "Kettlebell Hammer Curl",
      "Dumbbell Curl"
    ],
    [
      "Dumbbell Overhead Triceps Extension",
      "Overhead Triceps Extension",
      "Cable Overhead Extension"
    ],
    [
      "Triceps Pressdown",
      "Cable Overhead Extension",
      "Overhead Triceps Extension"
    ],
    [
      "Skull Crusher",
      "Overhead Triceps Extension",
      "Triceps Pressdown"
    ],
    [
      "One Arm Dumbbell Row",
      "Seated Cable Row",
      "Cable Row",
      "Chest Supported Row"
    ],
    [
      "Chest Supported Dumbbell Row",
      "Chest Supported Row",
      "Seated Cable Row"
    ],
    [
      "Barbell Row",
      "Seated Cable Row",
      "Chest Supported Row"
    ],
    [
      "Cable Row",
      "Seated Cable Row",
      "Chest Supported Row"
    ],
    [
      "Lat Pulldown",
      "Neutral Grip Lat Pulldown",
      "Assisted Pull Up"
    ],
    [
      "Cable Chest Fly",
      "Pec Deck",
      "Reverse Fly"
    ],
    [
      "Dumbbell Reverse Lunge",
      "Reverse Lunge",
      "Kettlebell Reverse Lunge"
    ],
    [
      "Dumbbell Split Squat",
      "Kettlebell Split Squat",
      "Bulgarian Split Squat"
    ],
    [
      "Leg Curl",
      "Lying Leg Curl",
      "Seated Leg Curl"
    ]
  ];

  /*
   Only show alternatives whose demo files are
   confirmed by the existing asset bridge or
   this explicit legacy filename map.
  */

  const LEGACY_ASSETS = {
    "bench press": "bench-press",
    "dumbbell bench press": "dumbbell-bench-press",
    "machine chest press": "machine-chest-press",
    "incline dumbbell press": "incline-dumbbell-press",
    "decline dumbbell press": "decline-db-press",
    "dumbbell shoulder press": "shoulder-press",
    "machine shoulder press": "machine-shoulder-press",
    "arnold press": "arnold-press",
    "dumbbell lateral raise": "db-lateral-raise",
    "cable lateral raise": "cable-lateral-raise",
    "dumbbell front squat": "db-front-squat",
    "front squat": "front-squat",
    "back squat": "back-squat",
    "hack squat": "hack-squat",
    "leg press": "leg-press",
    "goblet squat": "goblet-squat",
    "kettlebell goblet squat": "kettlebell-goblet-squat",
    "dumbbell deadlift": "deadlift",
    "deadlift": "deadlift",
    "trap bar deadlift": "trap-bar-deadlift",
    "kettlebell deadlift": "kettlebell-deadlift",
    "dumbbell romanian deadlift": "romanian-deadlift",
    "romanian deadlift": "romanian-deadlift",
    "kettlebell romanian deadlift":
      "kettlebell-romanian-deadlift",
    "dumbbell hip thrust": "hip-thrust",
    "hip thrust": "hip-thrust",
    "glute bridge": "glute-bridge",
    "dumbbell calf raise": "db-calf-raise",
    "standing calf raise": "standing-calf-raise",
    "seated calf raise": "seated-calf-raise",
    "dumbbell curl": "biceps-curl",
    "barbell curl": "barbell-curl",
    "ez bar curl": "ez-bar-curl",
    "preacher curl": "preacher-curl",
    "hammer curl": "hammer-curl",
    "kettlebell hammer curl": "kettlebell-hammer-curl",
    "dumbbell overhead triceps extension":
      "db-overhead-triceps-extension",
    "overhead triceps extension":
      "overhead-triceps-extension",
    "cable overhead extension":
      "cable-overhead-extension",
    "triceps pressdown": "triceps-pressdown",
    "skull crusher": "skull-crusher",
    "one arm dumbbell row": "one-arm-dumbbell-row",
    "seated cable row": "seated-cable-row",
    "cable row": "cable-row",
    "chest supported row": "chest-supported-row",
    "chest supported dumbbell row":
      "chest-supported-dumbbell-row",
    "barbell row": "barbell-row",
    "lat pulldown": "lat-pulldown",
    "neutral grip lat pulldown":
      "neutral-grip-lat-pulldown",
    "assisted pull up": "assisted-pull-up",
    "cable chest fly": "cable-chest-fly",
    "pec deck": "pec-deck",
    "reverse fly": "reverse-fly",
    "dumbbell reverse lunge": "reverse-lunge",
    "reverse lunge": "reverse-lunge",
    "kettlebell reverse lunge": "kettlebell-reverse-lunge",
    "dumbbell split squat": "db-split-squat",
    "kettlebell split squat": "kettlebell-split-squat",
    "bulgarian split squat": "bulgarian-split-squat",
    "leg curl": "leg-curl",
    "lying leg curl": "lying-leg-curl",
    "seated leg curl": "seated-leg-curl"
  };

  function demoSlug(name) {
    const bridge = window.MANA_EXERCISE_ASSETS;
    const result = bridge?.lookup?.(name);

    if (result?.path) {
      return result.slug;
    }

    return LEGACY_ASSETS[canonical(name)] || null;
  }

  /*
   A filename match is not proof the artwork
   is biomechanically correct.
  */

  function alternatives(name) {
    const original = canonical(name);
    const matches = GROUPS.filter(group =>
      group.some(item =>
        canonical(item) === original
      )
    );

    if (!matches.length) return [clean(name)];

    const output = [clean(name)];
    const used = new Set([original]);

    for (const group of matches) {
      for (const option of group) {
        const k = canonical(option);

        if (used.has(k)) continue;
        if (!demoSlug(option)) continue;

        used.add(k);
        output.push(option);
      }
    }

    return output;
  }

  /*
   Correct muscles without modifying
   original Mana illustration PNGs.
  */

  function muscleInfo(name) {
    const n = canonical(name);

    if (/incline.*press/.test(n)) {
      return {
        muscle: "chest",
        target: "Upper Chest + Triceps"
      };
    }

    if (/bench press|chest press|floor press/.test(n)) {
      return {
        muscle: "chest",
        target: "Chest + Triceps"
      };
    }

    if (/fly|pec deck/.test(n) && !/reverse/.test(n)) {
      return {
        muscle: "chest",
        target: "Chest"
      };
    }

    if (/lateral raise|shoulder press|arnold press/.test(n)) {
      return {
        muscle: "shoulders",
        target: "Shoulders"
      };
    }

    if (/row|pulldown|pull up/.test(n)) {
      return {
        muscle: "back",
        target: "Back + Lats"
      };
    }

    if (/triceps|pressdown|skull crusher/.test(n)) {
      return {
        muscle: "triceps",
        target: "Triceps"
      };
    }

    if (/curl/.test(n) && !/leg|hamstring/.test(n)) {
      return {
        muscle: "biceps",
        target: "Biceps"
      };
    }

    if (/squat|leg press|lunge/.test(n)) {
      return {
        muscle: "quads",
        target: "Quadriceps + Glutes"
      };
    }

    if (/deadlift|hip thrust|glute bridge|leg curl/.test(n)) {
      return {
        muscle: "posterior",
        target: "Glutes + Hamstrings"
      };
    }

    if (/calf raise/.test(n)) {
      return {
        muscle: "calves",
        target: "Calves"
      };
    }

    return null;
  }

  function installResolver() {
    const api = window.MANA_EXERCISE_VISUALS;

    if (!api?.resolve || api.manaSwapResolver233) {
      return;
    }

    const original = api.resolve.bind(api);

    api.resolve = name => {
      const resolved = original(name) || {};
      const correction = muscleInfo(name);

      return correction
        ? { ...resolved, ...correction }
        : resolved;
    };

    api.manaSwapResolver233 = true;
  }

  /*
   Workout-card identification.
  */

  function isCoach(card) {
    return card.hasAttribute("data-m1002-ex");
  }

  function originalName(card) {
    if (card.dataset.manaOriginalExercise) {
      return card.dataset.manaOriginalExercise;
    }

    const name = isCoach(card)
      ? card.querySelector(".mana-v64-name")?.textContent
      : card.dataset.exerciseName ||
        card.querySelector(".mana-v64-name")?.textContent;

    card.dataset.manaOriginalExercise = clean(name);
    return clean(name);
  }

  const selections = new Map();

  function selectionId(card) {
    return isCoach(card)
      ? "coach:" + card.dataset.m1002Ex
      : "generated:" + card.dataset.v64Exercise;
  }

  /*
   Update the existing target illustration.
   Never replace it with a generic full-body image.
  */

  function updateMuscle(card, name) {
    const api = window.MANA_EXERCISE_VISUALS;
    const info = muscleInfo(name) || api?.resolve?.(name);

    if (!info) return;

    const image = api?.muscleAssets?.[info.muscle];

    if (isCoach(card)) {
      const label = card.querySelector(
        ".m1002-muscle-copy strong"
      );

      if (label) label.textContent = info.target;

      const img = card.querySelector(
        ".m1002-muscle-frame img"
      );

      if (img && image) {
        img.src = image;
        img.alt = info.target;
      }

      const demo = card.querySelector("[data-m1002-demo]");
      if (demo) demo.dataset.m1002Demo = name;

      return;
    }

    const current = card.querySelector(".m10111-target");

    if (!current) {
      api?.refresh?.();
      return;
    }

    const label = current.querySelector(
      ".m10111-target-name"
    );

    if (label) label.textContent = info.target;

    const img = current.querySelector("img");

    if (img && image) {
      const currentPath = img.getAttribute("src") || "";

      if (!currentPath.startsWith(image)) {
        img.src = image;
      }

      img.alt = info.target;
    }

    current.dataset.manaExercise = name;
  }

  /*
   Set selected exercise.

   All weight/reps fields remain in the DOM.
   The existing card is not rebuilt.
  */

  function selectExercise(card, choice) {
    const original = originalName(card);

    const selected = alternatives(original).find(name =>
      canonical(name) === canonical(choice)
    );

    if (!selected) return;

    const title = card.querySelector(".mana-v64-name");

    if (!title) return;

    title.textContent = selected;

    card.dataset.manaSelectedExercise = selected;

    selections.set(selectionId(card), {
      original,
      selected
    });

    if (isCoach(card)) {
      card.dataset.manaSwapName = selected;
      card.dataset.manaPrescribedName = original;
    } else {
      card.dataset.exerciseName = selected;
    }

    updateMuscle(card, selected);

    const status = card.querySelector(
      "[data-mana-swap-status]"
    );

    if (status) {
      status.textContent =
        canonical(original) === canonical(selected)
          ? "Original exercise"
          : "Alternative selected for this workout";
    }

    window.dispatchEvent(
      new CustomEvent(
        "mana:exercise-alternative-changed",
        {
          detail: {
            original,
            selected,
            source: isCoach(card) ? "coach" : "generated"
          }
        }
      )
    );
  }

  /*
   Install one selector on EACH eligible card.
  */

  function addSelector(card) {
    if (card.querySelector("[data-mana-swap-wrapper]")) {
      return;
    }

    const original = originalName(card);
    const choices = alternatives(original);

    if (choices.length < 2) return;

    const prescription = card.querySelector(
      ".mana-v64-target"
    );

    if (!prescription) return;

    const wrapper = document.createElement("div");

    wrapper.className = "mana-swap-wrapper";
    wrapper.dataset.manaSwapWrapper = "1";

    const button = document.createElement("button");

    button.type = "button";
    button.className = "mana-swap-toggle";
    button.textContent = "⇄ CHANGE EXERCISE";
    button.setAttribute("aria-expanded", "false");

    const panel = document.createElement("div");

    panel.className = "mana-swap-panel";
    panel.hidden = true;

    const label = document.createElement("label");

    label.textContent = "Choose alternative equipment";

    const select = document.createElement("select");

    select.setAttribute(
      "aria-label",
      "Choose an alternative exercise"
    );

    for (const name of choices) {
      const option = document.createElement("option");

      option.value = name;
      option.textContent = name;

      select.appendChild(option);
    }

    const status = document.createElement("small");

    status.dataset.manaSwapStatus = "1";
    status.textContent = "Original prescribed exercise";

    panel.append(label, select, status);
    wrapper.append(button, panel);

    prescription.insertAdjacentElement(
      "afterend",
      wrapper
    );

    button.addEventListener("click", () => {
      panel.hidden = !panel.hidden;

      button.setAttribute(
        "aria-expanded",
        String(!panel.hidden)
      );
    });

    select.addEventListener("change", () => {
      selectExercise(card, select.value);

      panel.hidden = true;

      button.setAttribute(
        "aria-expanded",
        "false"
      );
    });
  }

  /*
   Preserve client Coach workout log data.

   The completed movement is recorded separately
   from the prescribed exercise.
  */

  function installCoachSaveBridge() {
    const original = window.supabaseClient;

    if (typeof original !== "function") return;

    if (original.manaSwapWrapped) return;

    const wrapped = async function(...args) {
      const client = await original.apply(this, args);

      if (!client || typeof client.from !== "function") {
        return client;
      }

      return new Proxy(client, {
        get(target, property) {
          if (property !== "from") {
            const value = Reflect.get(
              target,
              property,
              target
            );

            return typeof value === "function"
              ? value.bind(target)
              : value;
          }

          return function(table) {
            const query = target.from(table);

            if (table !== "coach_workout_logs") {
              return query;
            }

            return new Proxy(query, {
              get(q, property) {
                if (property === "upsert") {
                  return function(data, options) {
                    const update = record => {
                      if (!Array.isArray(record?.exercises)) {
                        return record;
                      }

                      return {
                        ...record,
                        exercises: record.exercises.map(item => {
                          const selected = selections.get(
                            "coach:" + item.id
                          );

                          if (!selected) return item;

                          return {
                            ...item,
                            name: selected.selected,
                            prescribedName: selected.original,
                            substituted:
                              canonical(selected.original) !==
                              canonical(selected.selected)
                          };
                        })
                      };
                    };

                    const payload = Array.isArray(data)
                      ? data.map(update)
                      : update(data);

                    return q.upsert(payload, options);
                  };
                }

                const value = Reflect.get(q, property, q);

                return typeof value === "function"
                  ? value.bind(q)
                  : value;
              }
            });
          };
        }
      });
    };

    wrapped.manaSwapWrapped = true;

    window.supabaseClient = wrapped;
  }

  /*
   Remove visible elapsed-time cards only.

   Workout duration remains internally tracked
   by the original workout system.
  */

  function hideElapsedTime() {
    const workout = document.getElementById(
      "manaStrengthV64Workout"
    );

    if (!workout) return;

    const timer = document.getElementById(
      "manaV64Timer"
    );

    const card = timer?.closest(".mana-v64-stat");

    if (card) {
      card.style.setProperty(
        "display",
        "none",
        "important"
      );
    }

    workout.querySelectorAll(
      ".mana-v64-stat, .mana-v64-summary > div"
    ).forEach(panel => {
      const label = panel.querySelector(
        "span, small, label"
      );

      if (/^(elapsed time|workout time|time elapsed)$/i
        .test(clean(label?.textContent))) {
        panel.style.setProperty(
          "display",
          "none",
          "important"
        );
      }
    });
  }

  /*
   Demo title correction for recognized presses.
   Does not change or substitute original artwork.
  */

  function repairDemoLabel() {
    const modal = document.getElementById(
      "manaV970FormGuide"
    );

    if (!modal?.classList.contains("open")) return;

    const title = modal.querySelector(
      ".m10116-head h2, .m10116-head h3"
    );

    const name = clean(title?.textContent);

    const info = muscleInfo(name);

    if (!info) return;

    modal.querySelectorAll(
      ".m10116-head span, .m10116-head small"
    ).forEach(el => {
      if (norm(el.textContent) === "full body") {
        el.textContent = info.target;
      }
    });
  }

  function installStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `
      #manaStrengthV64Workout
      .mana-v64-stat:has(#manaV64Timer) {
        display: none !important;
      }

      #manaStrengthV64Workout
      .mana-v64-summary {
        grid-template-columns: minmax(0,1fr) !important;
      }

      .mana-swap-wrapper {
        margin: 12px 0 15px;
        border: 1px solid #494949;
        border-radius: 13px;
        background: #171717;
        overflow: hidden;
      }

      .mana-swap-toggle {
        display: block;
        width: 100%;
        min-height: 46px;
        padding: 12px 15px;
        text-align: left;
        background: #242424;
        border: 0;
        color: #ff8925;
        font-size: 12px;
        font-weight: 900;
        cursor: pointer;
      }

      .mana-swap-panel {
        padding: 13px;
      }

      .mana-swap-panel[hidden] {
        display: none !important;
      }

      .mana-swap-panel label {
        display: block;
        color: #ddd;
        font-size: 12px;
        font-weight: 750;
        margin-bottom: 9px;
      }

      .mana-swap-panel select {
        width: 100%;
        min-height: 46px;
        padding: 10px;
        border: 1px solid #ff8925;
        border-radius: 9px;
        background: #252525;
        color: white;
        font-size: 14px;
      }

      .mana-swap-panel small {
        display: block;
        margin-top: 10px;
        color: #aaa;
        font-size: 11px;
      }

      #manaExerciseVisualReview100226 {
        z-index: 2147483001 !important;
      }

      #manaV970FormGuide.open {
        z-index: 2147483500 !important;
        pointer-events: auto !important;
      }

      #manaV970FormGuide.open .m10116-guide {
        pointer-events: auto !important;
      }

      @media(max-width:600px) {
        .mana-swap-wrapper {
          margin: 10px 0 14px;
        }

        .mana-swap-panel {
          padding: 11px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /*
   Scan ALL client exercise cards.
   Does not depend on the current carousel page.
  */

  function refresh() {
    installResolver();
    hideElapsedTime();
    repairDemoLabel();

    document.querySelectorAll(
      "#manaV64Exercises .mana-v64-card," +
      "#manaV1002CustomProgramModal " +
      ".mana-v64-card[data-m1002-ex]"
    ).forEach(card => {
      addSelector(card);

      const name =
        card.dataset.manaSelectedExercise ||
        card.dataset.exerciseName ||
        card.querySelector(".mana-v64-name")
          ?.textContent;

      if (name) updateMuscle(card, name);
    });
  }

  let queued = false;

  function scheduleRefresh() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      refresh();
    });
  }

  function init() {
    installStyles();
    installResolver();
    installCoachSaveBridge();

    const observer = new MutationObserver(mutations => {
      const relevant = mutations.some(m =>
        [...m.addedNodes].some(node =>
          node.nodeType === 1 &&
          (
            node.matches?.(".mana-v64-card") ||
            node.querySelector?.(".mana-v64-card")
          )
        )
      );

      if (relevant) scheduleRefresh();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    window.addEventListener(
      "mana:program-tab-change",
      scheduleRefresh
    );

    window.addEventListener(
      "mana:strength-synced",
      scheduleRefresh
    );

    window.addEventListener(
      "mana:logout",
      () => selections.clear()
    );

    refresh();

    window.MANA_EXERCISE_ALTERNATIVES = {
      build: BUILD,
      refresh,
      alternatives,
      selections
    };

    console.info(
      "[Mana Movement] Client Alternatives",
      BUILD
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      { once: true }
    );
  } else {
    init();
  }
})();
