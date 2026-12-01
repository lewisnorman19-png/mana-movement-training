
/*
 MANA MOVEMENT
 CLIENT EXERCISE ALTERNATIVES
 VISUAL AND TIMER REPAIR
 BUILD 100232

 COMPLETE REPLACEMENT:
 mana_exercise_demo_layer_fix_100228.js

 - Preserves client exercise alternatives
 - Corrects primary muscle display
 - Removes visible elapsed-time panels
 - Preserves internal workout timing
 - Preserves workout card sets and reps
 - Does not modify Coach Program Builder
 - Flags incorrect bench-press demo artwork
*/

(() => {
  "use strict";

  const BUILD = "100232";
  const STYLE_ID = "manaExerciseRepair100232";

  if (
    window.MANA_EXERCISE_ALTERNATIVES?.build === BUILD
  ) {
    return;
  }

  const clean = value =>
    String(value || "")
      .replace(/\s+/g, " ")
      .trim();

  const key = value =>
    clean(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  /*
   Equipment alternatives.

   These are client-side substitutions only.
   The original coach prescription is retained.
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
      "Dumbbell Front Squat",
      "Front Squat",
      "Hack Squat",
      "Leg Press"
    ],
    [
      "Goblet Squat",
      "Kettlebell Goblet Squat"
    ],
    [
      "Dumbbell Deadlift",
      "Deadlift",
      "Trap Bar Deadlift"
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
      "Dumbbell Overhead Triceps Extension",
      "Overhead Triceps Extension",
      "Cable Overhead Extension"
    ],
    [
      "One Arm Dumbbell Row",
      "Seated Cable Row",
      "Chest Supported Row"
    ],
    [
      "Dumbbell Lateral Raise",
      "Cable Lateral Raise"
    ],
    [
      "Dumbbell Reverse Lunge",
      "Reverse Lunge",
      "Kettlebell Reverse Lunge"
    ]
  ];

  /*
   Naming aliases prevent DB and Dumbbell
   from being treated as different exercises.
  */

  const ALIASES = {
    "db bench press": "Dumbbell Bench Press",
    "dumbbell chest press": "Dumbbell Bench Press",
    "bench press": "Barbell Bench Press",
    "incline db press": "Incline Dumbbell Press",
    "db shoulder press": "Dumbbell Shoulder Press",
    "shoulder press": "Dumbbell Shoulder Press",
    "db front squat": "Dumbbell Front Squat",
    "db deadlift": "Dumbbell Deadlift",
    "conventional deadlift": "Deadlift",
    "db romanian deadlift":
      "Dumbbell Romanian Deadlift",
    "db hip thrust": "Dumbbell Hip Thrust",
    "db calf raise": "Dumbbell Calf Raise",
    "db biceps curl": "Dumbbell Curl",
    "dumbbell biceps curl": "Dumbbell Curl",
    "biceps curl": "Dumbbell Curl",
    "db overhead triceps extension":
      "Dumbbell Overhead Triceps Extension",
    "one arm db row": "One Arm Dumbbell Row",
    "db lateral raise": "Dumbbell Lateral Raise",
    "lateral raise": "Dumbbell Lateral Raise",
    "db reverse lunge": "Dumbbell Reverse Lunge"
  };

  function canonical(name) {
    return ALIASES[key(name)] || clean(name);
  }

  /*
   Known existing demo assets.

   This is not a complete exercise inventory.
   Unlisted alternatives are not offered.
  */

  const ASSETS = {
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
    "romanian deadlift":
      "romanian-deadlift-demo.png",
    "kettlebell romanian deadlift":
      "kettlebell-romanian-deadlift-demo.png",
    "hip thrust":
      "hip-thrust-demo.png",
    "glute bridge":
      "glute-bridge-demo.png",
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
    "cable lateral raise":
      "cable-lateral-raise-demo.png",
    "reverse lunge":
      "reverse-lunge-demo.png",
    "kettlebell reverse lunge":
      "kettlebell-reverse-lunge-demo.png"
  };

  function hasDemo(name) {
    return !!ASSETS[key(canonical(name))];
  }

  function alternatives(name) {
    const original = canonical(name);

    const group = GROUPS.find(items =>
      items.some(item =>
        key(canonical(item)) === key(original)
      )
    );

    if (!group) return [original];

    const result = [original];

    group.forEach(item => {
      const candidate = canonical(item);

      if (
        !result.some(value =>
          key(value) === key(candidate)
        ) &&
        hasDemo(candidate)
      ) {
        result.push(candidate);
      }
    });

    return result;
  }

  /*
   Muscle corrections.

   Use the existing Mana Movement illustrations
   and do not replace their artwork.
  */

  function muscleInfo(name) {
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
      /shoulder press|overhead press/.test(n)
    ) {
      return {
        muscle: "shoulders",
        target: "Shoulders + Triceps"
      };
    }

    if (/lateral raise/.test(n)) {
      return {
        muscle: "shoulders",
        target: "Lateral Deltoids"
      };
    }

    if (/row|pulldown|pull up/.test(n)) {
      return {
        muscle: "back",
        target: "Back + Lats"
      };
    }

    if (
      /biceps|barbell curl|dumbbell curl|ez bar curl|preacher curl/.test(n)
    ) {
      return {
        muscle: "biceps",
        target: "Biceps"
      };
    }

    if (
      /triceps|pressdown|skull crusher/.test(n)
    ) {
      return {
        muscle: "triceps",
        target: "Triceps"
      };
    }

    if (
      /squat|leg press|lunge/.test(n)
    ) {
      return {
        muscle: "quads",
        target: "Quadriceps + Glutes"
      };
    }

    if (
      /deadlift|hip thrust|glute bridge/.test(n)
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

    return null;
  }

  function installVisualResolver() {
    const api = window.MANA_EXERCISE_VISUALS;

    if (!api || typeof api.resolve !== "function") {
      return false;
    }

    if (api.manaRepair100232) return true;

    const original = api.resolve;

    api.resolve = function(name) {
      const result = original(name) || {};
      const correction = muscleInfo(name);

      return correction
        ? { ...result, ...correction }
        : result;
    };

    api.manaRepair100232 = true;
    return true;
  }

  /*
   Remove ALL visible elapsed-time panels.

   The underlying timer remains running so
   completed workout duration is still recorded.
  */

  function hideTimers() {
    const workout = document.getElementById(
      "manaStrengthV64Workout"
    );

    if (!workout) return;

    const timer = document.getElementById(
      "manaV64Timer"
    );

    const originalTimerCard = timer?.closest(
      ".mana-v64-stat"
    );

    if (originalTimerCard) {
      originalTimerCard.style.setProperty(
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

      const text = clean(label?.textContent);

      if (
        /^(elapsed time|workout time|time elapsed)$/i.test(text)
      ) {
        panel.style.setProperty(
          "display",
          "none",
          "important"
        );
      }
    });
  }

  /*
   Preserve the existing muscle image in
   the workout card.

   Update text and target illustration only
   when a genuine alternative is selected.
  */

  function updateCardVisual(card, name) {
    const api = window.MANA_EXERCISE_VISUALS;
    const correction = muscleInfo(name);
    const resolved = api?.resolve?.(name) || {};

    const muscle =
      correction?.muscle ||
      resolved.muscle;

    const target =
      correction?.target ||
      resolved.target;

    if (!muscle || !target) return;

    const image = api?.muscleAssets?.[muscle];

    if (card.hasAttribute("data-m1002-ex")) {
      const label = card.querySelector(
        ".m1002-muscle-copy strong"
      );

      if (label) label.textContent = target;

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

    const current = card.querySelector(
      ".m10111-target"
    );

    if (current) {
      const label = current.querySelector(
        ".m10111-target-name"
      );

      if (label) label.textContent = target;

      const img = current.querySelector("img");

      if (img && image && img.getAttribute("src") !== image) {
        img.src = image;
        img.alt = target;
      }

      current.dataset.manaExercise = name;
    }
  }

  const selections = new Map();

  function isCoach(card) {
    return card.hasAttribute("data-m1002-ex");
  }

  function originalName(card) {
    if (card.dataset.manaOriginalExercise) {
      return card.dataset.manaOriginalExercise;
    }

    const name = isCoach(card)
      ? card.querySelector(".mana-v64-name")
          ?.textContent
      : card.dataset.exerciseName ||
        card.querySelector(".mana-v64-name")
          ?.textContent;

    card.dataset.manaOriginalExercise = clean(name);
    return clean(name);
  }

  function selectionId(card) {
    return isCoach(card)
      ? "coach:" + card.dataset.m1002Ex
      : "generated:" + card.dataset.v64Exercise;
  }

  function selectExercise(card, name) {
    const original = originalName(card);

    const selected = alternatives(original).find(
      item => key(item) === key(name)
    );

    if (!selected) return;

    const heading = card.querySelector(
      ".mana-v64-name"
    );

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

    updateCardVisual(card, selected);

    const status = card.querySelector(
      "[data-mana-swap-status]"
    );

    if (status) {
      status.textContent =
        key(original) === key(selected)
          ? "Original exercise"
          : "Alternative selected";
    }

    window.dispatchEvent(
      new CustomEvent(
        "mana:exercise-alternative-changed",
        {
          detail: {
            original,
            selected,
            source: isCoach(card)
              ? "coach"
              : "generated"
          }
        }
      )
    );
  }

  function addSelector(card) {
    if (
      card.querySelector("[data-mana-swap-wrapper]")
    ) return;

    const original = originalName(card);
    const choices = alternatives(original);

    if (choices.length < 2) return;

    const target = card.querySelector(
      ".mana-v64-target"
    );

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

    target.insertAdjacentElement(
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
   Keep coach workout history linked to
   the exercise actually selected.

   Do not change assigned program rows.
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
                      if (
                        !Array.isArray(record?.exercises)
                      ) {
                        return record;
                      }

                      return {
                        ...record,
                        exercises:
                          record.exercises.map(item => {
                            const chosen = selections.get(
                              "coach:" + item.id
                            );

                            if (!chosen) return item;

                            return {
                              ...item,
                              name: chosen.selected,
                              prescribedName:
                                chosen.original,
                              substituted:
                                key(chosen.original) !==
                                key(chosen.selected)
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

                const value = Reflect.get(
                  q,
                  property,
                  q
                );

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
   Repair modal target text where the
   original demo engine reports Full Body.
  */

  function repairDemoLabels() {
    const modal = document.getElementById(
      "manaV970FormGuide"
    );

    if (!modal?.classList.contains("open")) {
      return;
    }

    const title = modal.querySelector(
      ".m10116-head h2, .m10116-head h3"
    );

    const name = clean(title?.textContent);

    const correction = muscleInfo(name);

    if (!correction) return;

    modal.querySelectorAll(
      ".m10116-head span, .m10116-head small"
    ).forEach(element => {
      if (
        clean(element.textContent).toLowerCase() ===
        "full body"
      ) {
        element.textContent = correction.target;
      }
    });
  }

  function installStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `
      /* Hide the original duration card */
      #manaStrengthV64Workout
      .mana-v64-stat:has(#manaV64Timer) {
        display: none !important;
      }

      /* Preserve progress, remove time */
      #manaStrengthV64Workout
      .mana-v64-summary {
        grid-template-columns:
          minmax(0, 1fr) !important;
      }

      /* Exercise alternative styling */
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

      /* Preserve original demo overlay */
      #manaExerciseVisualReview100226 {
        z-index: 2147483001 !important;
      }

      #manaV970FormGuide.open {
        z-index: 2147483500 !important;
        pointer-events: auto !important;
      }

      #manaV970FormGuide.open
      .m10116-guide {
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
    installVisualResolver();
    hideTimers();
    repairDemoLabels();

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

      if (name) updateCardVisual(card, name);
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
    installVisualResolver();
    installCoachSaveBridge();

    const observer = new MutationObserver(
      mutations => {
        const relevant = mutations.some(m =>
          [...m.addedNodes].some(node =>
            node.nodeType === 1
          ) ||
          m.type === "attributes"
        );

        if (relevant) scheduleRefresh();
      }
    );

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class"]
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
      alternatives,
      refresh,
      selections
    };

    console.info(
      "[Mana Movement] Exercise Repair",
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
