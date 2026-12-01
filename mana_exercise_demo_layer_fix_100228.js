
/*
 MANA MOVEMENT
 CLIENT EXERCISE ALTERNATIVES + VISUAL REPAIR
 BUILD 100231

 COMPLETE REPLACEMENT FILE:
 mana_exercise_demo_layer_fix_100228.js

 - Fixes incorrectly mapped target muscles
 - Preserves original Mana muscle illustrations
 - Removes visible elapsed workout timer
 - Preserves Change Exercise controls
 - Supports generated and client Coach workouts
 - Keeps Coach Builder unchanged
 - Preserves sets, reps and exercise logging
*/

(() => {
  "use strict";

  const BUILD = "100231";
  const STYLE_ID = "manaExerciseRepair100231";

  if (
    window.MANA_EXERCISE_ALTERNATIVES?.build === BUILD
  ) return;

  const ROOT = "assets/exercises/";

  const clean = value =>
    String(value || "").trim().replace(/\s+/g, " ");

  const key = value =>
    clean(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  /*
   Keep approved equipment alternatives separate
   from naming aliases.
  */

  const GROUPS = [
    [
      "Dumbbell Bench Press",
      "Barbell Bench Press",
      "Machine Chest Press"
    ],
    [
      "Incline Dumbbell Press",
      "Incline Barbell Bench Press"
    ],
    [
      "Dumbbell Shoulder Press",
      "Machine Shoulder Press"
    ],
    [
      "DB Front Squat",
      "Front Squat",
      "Hack Squat",
      "Leg Press"
    ],
    [
      "Goblet Squat",
      "Kettlebell Goblet Squat"
    ],
    [
      "DB Deadlift",
      "Deadlift",
      "Trap Bar Deadlift"
    ],
    [
      "DB Romanian Deadlift",
      "Romanian Deadlift",
      "Kettlebell Romanian Deadlift"
    ],
    [
      "DB Hip Thrust",
      "Hip Thrust",
      "Glute Bridge"
    ],
    [
      "DB Calf Raise",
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
      "DB Overhead Triceps Extension",
      "Overhead Triceps Extension",
      "Cable Overhead Extension"
    ],
    [
      "One Arm Dumbbell Row",
      "Seated Cable Row",
      "Chest Supported Row"
    ],
    [
      "DB Lateral Raise",
      "Lateral Raise",
      "Cable Lateral Raise"
    ],
    [
      "DB Reverse Lunge",
      "Reverse Lunge",
      "Kettlebell Reverse Lunge"
    ]
  ];

  const ALIASES = {
    "db bench press": "Dumbbell Bench Press",
    "dumbbell chest press": "Dumbbell Bench Press",
    "bench press": "Barbell Bench Press",
    "incline db press": "Incline Dumbbell Press",
    "db shoulder press": "Dumbbell Shoulder Press",
    "shoulder press": "Dumbbell Shoulder Press",
    "dumbbell front squat": "DB Front Squat",
    "dumbbell deadlift": "DB Deadlift",
    "conventional deadlift": "Deadlift",
    "dumbbell romanian deadlift": "DB Romanian Deadlift",
    "dumbbell hip thrust": "DB Hip Thrust",
    "dumbbell calf raise": "DB Calf Raise",
    "dumbbell biceps curl": "Dumbbell Curl",
    "db biceps curl": "Dumbbell Curl",
    "biceps curl": "Dumbbell Curl",
    "dumbbell overhead triceps extension":
      "DB Overhead Triceps Extension",
    "one arm db row": "One Arm Dumbbell Row",
    "db lateral raise": "Lateral Raise",
    "dumbbell lateral raise": "Lateral Raise",
    "dumbbell reverse lunge": "DB Reverse Lunge"
  };

  function canonical(name) {
    return ALIASES[key(name)] || clean(name);
  }

  /*
   Use only verified demo filenames already
   present in the GitHub exercise asset folder.
  */

  const DEMO_FILES = {
    "dumbbell bench press":
      "dumbbell-bench-press-demo.png",
    "barbell bench press":
      "bench-press-demo.png",
    "machine chest press":
      "machine-chest-press-demo.png",
    "incline dumbbell press":
      "incline-dumbbell-press-demo.png",
    "dumbbell shoulder press":
      "shoulder-press-demo.png",
    "machine shoulder press":
      "machine-shoulder-press-demo.png",
    "db front squat":
      "db-front-squat-demo.png",
    "front squat":
      "front-squat-demo.png",
    "hack squat":
      "hack-squat-demo.png",
    "leg press":
      "leg-press-demo.png",
    "goblet squat":
      "goblet-squat-demo.png",
    "kettlebell goblet squat":
      "kettlebell-goblet-squat-demo.png",
    "deadlift":
      "deadlift-demo.png",
    "trap bar deadlift":
      "trap-bar-deadlift-demo.png",
    "db romanian deadlift":
      "romanian-deadlift-demo.png",
    "romanian deadlift":
      "romanian-deadlift-demo.png",
    "kettlebell romanian deadlift":
      "kettlebell-romanian-deadlift-demo.png",
    "hip thrust":
      "hip-thrust-demo.png",
    "glute bridge":
      "glute-bridge-demo.png",
    "db calf raise":
      "db-calf-raise-demo.png",
    "standing calf raise":
      "standing-calf-raise-demo.png",
    "seated calf raise":
      "seated-calf-raise-demo.png",
    "dumbbell curl":
      "biceps-curl-demo.png",
    "barbell curl":
      "barbell-curl-demo.png",
    "ez bar curl":
      "ez-bar-curl-demo.png",
    "preacher curl":
      "preacher-curl-demo.png",
    "db overhead triceps extension":
      "db-overhead-triceps-extension-demo.png",
    "overhead triceps extension":
      "overhead-triceps-extension-demo.png",
    "cable overhead extension":
      "cable-overhead-extension-demo.png",
    "one arm dumbbell row":
      "one-arm-dumbbell-row-demo.png",
    "seated cable row":
      "seated-cable-row-demo.png",
    "chest supported row":
      "chest-supported-row-demo.png",
    "lateral raise":
      "lateral-raise-demo.png",
    "cable lateral raise":
      "cable-lateral-raise-demo.png",
    "reverse lunge":
      "reverse-lunge-demo.png",
    "kettlebell reverse lunge":
      "kettlebell-reverse-lunge-demo.png"
  };

  /*
   Correct the primary muscle groups.

   Original Mana Movement muscle image assets
   are reused, not replaced.
  */

  function correctMuscle(name) {
    const n = key(canonical(name));

    if (/incline.*press/.test(n)) {
      return {
        muscle: "chest",
        target: "Upper Chest + Triceps"
      };
    }

    if (
      /bench press|chest press|floor press/.test(n)
    ) {
      return {
        muscle: "chest",
        target: "Chest + Triceps"
      };
    }

    if (/fly|pec deck/.test(n)) {
      return {
        muscle: "chest",
        target: "Chest"
      };
    }

    if (
      /shoulder press|overhead press|arnold press/.test(n)
    ) {
      return {
        muscle: "shoulders",
        target: "Shoulders + Triceps"
      };
    }

    if (/lateral raise|front raise/.test(n)) {
      return {
        muscle: "shoulders",
        target: "Shoulders"
      };
    }

    if (
      /row|pulldown|pull up|chin up/.test(n)
    ) {
      return {
        muscle: "back",
        target: "Back + Lats"
      };
    }

    if (/curl/.test(n) && !/leg|hamstring/.test(n)) {
      return {
        muscle: "biceps",
        target: "Biceps"
      };
    }

    if (/triceps|pressdown|skull crusher/.test(n)) {
      return {
        muscle: "triceps",
        target: "Triceps"
      };
    }

    if (
      /squat|leg press|leg extension|lunge/.test(n)
    ) {
      return {
        muscle: "quads",
        target: "Quadriceps + Glutes"
      };
    }

    if (
      /deadlift|hip thrust|glute bridge|leg curl/.test(n)
    ) {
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

    if (
      /plank|crunch|dead bug|russian twist/.test(n)
    ) {
      return {
        muscle: "core",
        target: "Core"
      };
    }

    return null;
  }

  function installVisualFix() {
    const api = window.MANA_EXERCISE_VISUALS;

    if (!api || typeof api.resolve !== "function") {
      return false;
    }

    if (api.manaTargetRepair100231) return true;

    const originalResolve = api.resolve;

    api.resolve = function(name) {
      const result = originalResolve(name) || {};
      const correction = correctMuscle(name);

      return correction
        ? { ...result, ...correction }
        : result;
    };

    api.manaTargetRepair100231 = true;

    return true;
  }

  /*
   IMPORTANT:
   Never fabricate a demo path for a missing asset.
  */

  function hasDemo(name) {
    return !!DEMO_FILES[key(canonical(name))];
  }

  function alternatives(original) {
    const current = canonical(original);

    const group = GROUPS.find(items =>
      items.some(item =>
        key(canonical(item)) === key(current)
      )
    );

    if (!group) return [current];

    return [
      current,
      ...group
        .map(canonical)
        .filter((name, index, all) =>
          all.findIndex(x => key(x) === key(name)) === index
        )
        .filter(name =>
          key(name) !== key(current) && hasDemo(name)
        )
    ];
  }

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

  function updateTarget(card, name) {
    const api = window.MANA_EXERCISE_VISUALS;
    const info = api?.resolve?.(name) || {};
    const correction = correctMuscle(name);

    const muscle = correction?.muscle ||
      info.muscle || "fullbody";

    const target = correction?.target ||
      info.target || "Full Body";

    const image = api?.muscleAssets?.[muscle];

    if (isCoach(card)) {
      const text = card.querySelector(
        ".m1002-muscle-copy strong"
      );

      if (text) text.textContent = target;

      const img = card.querySelector(
        ".m1002-muscle-frame img"
      );

      if (img && image) {
        img.src = image;
        img.alt = target;
      }

      const demo = card.querySelector(
        "[data-m1002-demo]"
      );

      if (demo) demo.dataset.m1002Demo = name;

      return;
    }

    const old = card.querySelector(".m10111-target");

    if (old) old.remove();

    const heading = card.querySelector(".mana-v64-name");

    if (!heading) return;

    const block = document.createElement("div");

    block.className = "m10111-target";
    block.dataset.manaExercise = name;

    const imageHTML = image
      ? `<div class="m10111-image">
          <img src="${image}" alt="${target}">
        </div>`
      : "";

    block.innerHTML = `
      ${imageHTML}
      <div class="m10111-copy">
        <span class="m10111-kicker">
          PRIMARY TARGET
        </span>
        <strong class="m10111-target-name">
          ${target}
        </strong>
        <span class="m10111-note">
          Mana Movement muscle focus
        </span>
      </div>
    `;

    heading.insertAdjacentElement("afterend", block);
  }

  /*
   Client exercise selection.

   Do not alter prescribed set count,
   reps, rest or workout structure.
  */

  const selections = new Map();

  function selectionId(card) {
    return isCoach(card)
      ? "coach:" + card.dataset.m1002Ex
      : "generated:" + card.dataset.v64Exercise;
  }

  function selectExercise(card, selected) {
    const original = originalName(card);

    if (!alternatives(original).some(
      item => key(item) === key(selected)
    )) return;

    const heading = card.querySelector(".mana-v64-name");

    if (!heading) return;

    heading.textContent = selected;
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

    updateTarget(card, selected);

    const status = card.querySelector(
      "[data-mana-swap-status]"
    );

    if (status) {
      status.textContent =
        key(canonical(original)) === key(selected)
          ? "Original exercise"
          : "Alternative selected";
    }

    window.dispatchEvent(
      new CustomEvent("mana:exercise-alternative-changed", {
        detail: {
          original,
          selected,
          source: isCoach(card) ? "coach" : "generated"
        }
      })
    );
  }

  function addSelector(card) {
    if (card.querySelector("[data-mana-swap-wrapper]")) {
      return;
    }

    const original = originalName(card);
    const choices = alternatives(original);

    if (choices.length < 2) return;

    const target = card.querySelector(".mana-v64-target");

    if (!target) return;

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
      "Choose alternative exercise"
    );

    choices.forEach(name => {
      const option = document.createElement("option");

      option.value = name;
      option.textContent = name;

      select.appendChild(option);
    });

    const status = document.createElement("small");
    status.dataset.manaSwapStatus = "1";
    status.textContent = "Original exercise";

    panel.append(label, select, status);
    wrapper.append(button, panel);

    target.insertAdjacentElement("afterend", wrapper);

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
      button.setAttribute("aria-expanded", "false");
    });
  }

  /*
   The app's previous coach save bridge is retained
   in purpose: write the actual exercise performed.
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
              target, property, target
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
                              key(selected.original) !==
                              key(selected.selected)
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
   Fix visible workout layout without stopping
   internal workout-duration recording.
  */

  function installStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      #manaStrengthV64Workout
      .mana-v64-stat:has(#manaV64Timer) {
        display: none !important;
      }

      #manaStrengthV64Workout
      .mana-v64-summary {
        grid-template-columns: 1fr !important;
      }

      .mana-swap-wrapper {
        margin: 12px 0 15px;
        border: 1px solid #494949;
        border-radius: 13px;
        background: #171717;
        overflow: hidden;
      }

      .mana-swap-toggle {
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
        color: #fff;
        font-size: 14px;
      }

      .mana-swap-panel small {
        display: block;
        color: #aaa;
        font-size: 11px;
        margin-top: 10px;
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

  function refresh() {
    installVisualFix();

    document.querySelectorAll(
      "#manaV64Exercises .mana-v64-card," +
      "#manaV1002CustomProgramModal " +
      ".mana-v64-card[data-m1002-ex]"
    ).forEach(card => {
      addSelector(card);

      const name = card.dataset.manaSelectedExercise ||
        card.dataset.exerciseName ||
        card.querySelector(".mana-v64-name")?.textContent;

      if (name) updateTarget(card, name);
    });
  }

  let scheduled = false;

  function scheduleRefresh() {
    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      refresh();
    });
  }

  function init() {
    installStyles();
    installVisualFix();
    installCoachSaveBridge();

    /*
     Refresh when the app creates new
     workout cards.
    */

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

    window.addEventListener("mana:logout", () => {
      selections.clear();
    });

    refresh();

    window.MANA_EXERCISE_ALTERNATIVES = {
      build: BUILD,
      refresh,
      alternatives,
      selections
    };

    console.info(
      "[Mana Movement] Client Exercise Visual Repair",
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
