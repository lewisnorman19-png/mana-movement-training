
/*
 MANA MOVEMENT
 CLIENT EXERCISE ALTERNATIVES
 BUILD 100230

 COMPLETE FILE REPLACEMENT:
 mana_exercise_demo_layer_fix_100228.js

 SCOPE:
 - Mana Strength generated workouts
 - Coach-assigned workouts on CLIENT side
 - No Coach Program Builder changes
 - Preserves existing workout cards and inputs
 - Uses existing exercise demo system
 - Saves selected exercise in Coach workout logs
*/

(() => {
  "use strict";

  const BUILD = "100230";
  const ROOT_ID = "manaExerciseAlternatives100230";
  const STYLE_ID = "manaAlternativesStyle100230";

  if (window.MANA_EXERCISE_ALTERNATIVES?.build === BUILD) {
    return;
  }

  const ROOT = "assets/exercises/";

  /*
   Approved alternatives.

   Entries identify comparable movement patterns.
   The equipment may change, but the intended
   training movement should remain comparable.
  */

  const GROUPS = [
    [
      "Dumbbell Bench Press",
      "Bench Press",
      "Machine Chest Press"
    ],
    [
      "Incline Dumbbell Press",
      "Incline DB Press"
    ],
    [
      "Dumbbell Shoulder Press",
      "Machine Shoulder Press",
      "Shoulder Press"
    ],
    [
      "Dumbbell Front Squat",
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
      "Dumbbell Deadlift",
      "DB Deadlift",
      "Deadlift",
      "Trap Bar Deadlift"
    ],
    [
      "Dumbbell Romanian Deadlift",
      "DB Romanian Deadlift",
      "Romanian Deadlift",
      "Kettlebell Romanian Deadlift"
    ],
    [
      "Dumbbell Hip Thrust",
      "DB Hip Thrust",
      "Hip Thrust",
      "Glute Bridge"
    ],
    [
      "Dumbbell Calf Raise",
      "DB Calf Raise",
      "Standing Calf Raise",
      "Seated Calf Raise"
    ],
    [
      "Dumbbell Biceps Curl",
      "DB Biceps Curl",
      "Dumbbell Curl",
      "Biceps Curl",
      "Barbell Curl",
      "EZ Bar Curl",
      "Preacher Curl"
    ],
    [
      "Dumbbell Overhead Triceps Extension",
      "DB Overhead Triceps Extension",
      "Overhead Triceps Extension",
      "Cable Overhead Extension"
    ],
    [
      "One Arm Dumbbell Row",
      "One Arm DB Row",
      "Seated Cable Row",
      "Cable Row"
    ],
    [
      "Chest Supported Dumbbell Row",
      "Chest Supported DB Row",
      "Chest Supported Row"
    ],
    [
      "Dumbbell Lateral Raise",
      "DB Lateral Raise",
      "Lateral Raise",
      "Cable Lateral Raise"
    ],
    [
      "Dumbbell Reverse Lunge",
      "DB Reverse Lunge",
      "Reverse Lunge",
      "Kettlebell Reverse Lunge"
    ]
  ];

  /*
   Canonical exercise names.

   Historical abbreviations are retained
   as aliases rather than creating new exercises.
  */

  const CANONICAL = {
    "db front squat": "Dumbbell Front Squat",
    "db deadlift": "Dumbbell Deadlift",
    "db romanian deadlift": "Dumbbell Romanian Deadlift",
    "db hip thrust": "Dumbbell Hip Thrust",
    "db calf raise": "Dumbbell Calf Raise",
    "db biceps curl": "Dumbbell Biceps Curl",
    "db overhead triceps extension":
      "Dumbbell Overhead Triceps Extension",
    "db lateral raise": "Dumbbell Lateral Raise",
    "db reverse lunge": "Dumbbell Reverse Lunge",
    "one arm db row": "One Arm Dumbbell Row",
    "chest supported db row":
      "Chest Supported Dumbbell Row",
    "incline db press": "Incline Dumbbell Press"
  };

  const clean = value =>
    String(value || "")
      .trim()
      .replace(/\s+/g, " ");

  const key = value =>
    clean(value)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  function canonical(name) {
    return CANONICAL[key(name)] || clean(name);
  }

  function slug(name) {
    return key(name).replace(/\s+/g, "-");
  }

  /*
   Existing assets only.

   Do not manufacture URLs for unknown exercises.
   The bridge provides verified asset availability.
  */

  function assetFor(name) {
    const bridge = window.MANA_EXERCISE_ASSETS;
    const names = [
      name,
      canonical(name)
    ];

    for (const candidate of names) {
      const result = bridge?.resolve?.(candidate);

      if (result?.demo) return result.demo;
      if (result?.demoImage) return result.demoImage;
    }

    const visual = window.MANA_EXERCISE_VISUALS;

    for (const candidate of names) {
      const info = visual?.resolve?.(candidate);

      if (info?.demo) return info.demo;
      if (info?.demoImage) return info.demoImage;
    }

    return null;
  }

  /*
   Prefer equipment alternatives with verified demos.

   The original exercise always remains available.
  */

  function alternatives(name) {
    const original = canonical(name);
    const match = GROUPS.find(group =>
      group.some(item =>
        key(canonical(item)) === key(original)
      )
    );

    if (!match) return [original];

    const result = [original];

    for (const item of match) {
      const candidate = canonical(item);

      if (result.some(existing =>
        key(existing) === key(candidate)
      )) continue;

      if (!assetFor(item) && !assetFor(candidate)) {
        continue;
      }

      result.push(candidate);
    }

    return result;
  }

  const selections = new Map();

  function isCoachCard(card) {
    return card.hasAttribute("data-m1002-ex");
  }

  function cardId(card) {
    if (isCoachCard(card)) {
      return "coach:" + card.dataset.m1002Ex;
    }

    return "generated:" +
      (card.dataset.v64Exercise || "0");
  }

  function getOriginalName(card) {
    if (card.dataset.manaOriginalExercise) {
      return card.dataset.manaOriginalExercise;
    }

    const name = isCoachCard(card)
      ? card.querySelector(".mana-v64-name")
          ?.textContent
      : card.dataset.exerciseName ||
        card.querySelector(".mana-v64-name")
          ?.textContent;

    card.dataset.manaOriginalExercise =
      clean(name);

    return clean(name);
  }

  function getSelectedName(card) {
    return card.dataset.manaSelectedExercise ||
      getOriginalName(card);
  }

  function updateVisual(card, name) {
    const visuals = window.MANA_EXERCISE_VISUALS;
    const info = visuals?.resolve?.(name) || {};

    const existing = card.querySelector(
      ".m10111-target"
    );

    if (existing) {
      existing.remove();
    }

    if (isCoachCard(card)) {
      const target = card.querySelector(
        ".m1002-muscle-copy strong"
      );

      if (target) {
        target.textContent =
          info.target || "Target muscles";
      }

      const demo = card.querySelector(
        "[data-m1002-demo]"
      );

      if (demo) {
        demo.dataset.m1002Demo = name;
      }

      const img = card.querySelector(
        ".m1002-muscle-frame img"
      );

      const muscle = visuals?.muscleAssets?.[
        info.muscle || "fullbody"
      ];

      if (img && muscle) {
        img.src = muscle;
        img.alt = "Target muscles for " + name;
      }
    } else {
      const originalTarget = card.querySelector(
        ".mana-v64-target"
      );

      if (originalTarget) {
        originalTarget.dataset.manaPrescription =
          originalTarget.dataset.manaPrescription ||
          originalTarget.textContent.trim();
      }

      card.dataset.exerciseName = name;
      visuals?.refresh?.();
    }
  }

  function setExercise(card, name) {
    const original = getOriginalName(card);

    const approved = alternatives(original);

    const selected = approved.find(option =>
      key(option) === key(name)
    );

    if (!selected) return;

    const title = card.querySelector(
      ".mana-v64-name"
    );

    if (!title) return;

    card.dataset.manaSelectedExercise = selected;
    title.textContent = selected;

    selections.set(cardId(card), {
      original,
      selected
    });

    updateVisual(card, selected);

    const note = card.querySelector(
      "[data-mana-swap-status]"
    );

    if (note) {
      note.textContent =
        key(original) === key(selected)
          ? "Original prescribed exercise"
          : "Alternative selected for this workout";
    }

    const control = card.querySelector(
      "[data-mana-swap-select]"
    );

    if (control) {
      control.value = selected;
    }

    if (isCoachCard(card)) {
      card.dataset.manaSwapName = selected;
      card.dataset.manaPrescribedName = original;
    }

    window.dispatchEvent(
      new CustomEvent(
        "mana:exercise-alternative-changed",
        {
          detail: {
            original,
            selected,
            workoutType: isCoachCard(card)
              ? "coach"
              : "generated"
          }
        }
      )
    );
  }

  function createSelector(card) {
    if (card.querySelector(
      "[data-mana-swap-wrapper]"
    )) return;

    const name = getOriginalName(card);
    const choices = alternatives(name);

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
    button.dataset.manaSwapToggle = "1";
    button.setAttribute("aria-expanded", "false");
    button.textContent = "⇄ CHANGE EXERCISE  ⌄";

    const panel = document.createElement("div");

    panel.className = "mana-swap-panel";
    panel.hidden = true;

    const label = document.createElement("label");

    label.textContent = "Choose alternative equipment";

    const select = document.createElement("select");

    select.dataset.manaSwapSelect = "1";
    select.setAttribute(
      "aria-label",
      "Choose alternative exercise"
    );

    for (const choice of choices) {
      const option = document.createElement("option");

      option.value = choice;
      option.textContent = choice;

      select.appendChild(option);
    }

    const status = document.createElement("small");

    status.dataset.manaSwapStatus = "1";
    status.textContent =
      "Original prescribed exercise";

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
      setExercise(card, select.value);

      panel.hidden = true;

      button.setAttribute(
        "aria-expanded",
        "false"
      );
    });
  }

  /*
   Both exercise card systems use .mana-v64-card.

   Only client workout containers are scanned.
  */

  function refresh() {
    document.querySelectorAll(
      "#manaV64Exercises .mana-v64-card," +
      "#manaV1002CustomProgramModal " +
      ".mana-v64-card[data-m1002-ex]"
    ).forEach(createSelector);
  }

  /*
   Coach workout logging:
   retain the prescription and record the exercise
   actually chosen at the point the log is saved.

   This does not alter custom_program_exercises.
  */

  function applyCoachSelection(snapshot) {
    if (!snapshot ||
        !Array.isArray(snapshot.exercises)) {
      return snapshot;
    }

    const updated = {
      ...snapshot,
      exercises: snapshot.exercises.map(item => {
        const selection = selections.get(
          "coach:" + item.id
        );

        if (!selection) return item;

        return {
          ...item,
          name: selection.selected,
          prescribedName: selection.original,
          substituted:
            key(selection.selected) !==
            key(selection.original)
        };
      })
    };

    return updated;
  }

  /*
   Wrap only Coach workout log writes.

   Other Supabase tables and the Coach Builder
   use their existing implementations.
  */

  function installCoachSaveBridge() {
    const original = window.supabaseClient;

    if (typeof original !== "function") {
      return false;
    }

    if (original.manaSwapWrapped) {
      return true;
    }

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
              get(queryTarget, queryProperty) {
                if (queryProperty === "upsert") {
                  return function(data, options) {
                    const payload = Array.isArray(data)
                      ? data.map(applyCoachSelection)
                      : applyCoachSelection(data);

                    return queryTarget.upsert(
                      payload,
                      options
                    );
                  };
                }

                const value = Reflect.get(
                  queryTarget,
                  queryProperty,
                  queryTarget
                );

                return typeof value === "function"
                  ? value.bind(queryTarget)
                  : value;
              }
            });
          };
        }
      });
    };

    wrapped.manaSwapWrapped = true;

    window.supabaseClient = wrapped;
    return true;
  }

  function installStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `
      .mana-swap-wrapper {
        margin: 12px 0 16px;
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
        background: #242424;
        border: 0;
        color: #ff8925;
        font-size: 12px;
        font-weight: 900;
        letter-spacing: .04em;
        text-align: left;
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
        color: #aaa;
        font-size: 11px;
        line-height: 1.5;
        margin-top: 10px;
      }

      @media (max-width: 600px) {
        .mana-swap-wrapper {
          margin: 10px 0 14px;
        }

        .mana-swap-toggle {
          font-size: 11px;
        }

        .mana-swap-panel {
          padding: 11px;
        }
      }

      /* Existing demo layer protection */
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
    `;

    document.head.appendChild(style);
  }

  let refreshQueued = false;

  function scheduleRefresh() {
    if (refreshQueued) return;

    refreshQueued = true;

    requestAnimationFrame(() => {
      refreshQueued = false;
      refresh();
    });
  }

  function init() {
    installStyles();

    installCoachSaveBridge();

    const observer = new MutationObserver(
      mutations => {
        if (mutations.some(m =>
          Array.from(m.addedNodes).some(node =>
            node.nodeType === 1 &&
            (
              node.matches?.(".mana-v64-card") ||
              node.querySelector?.(
                ".mana-v64-card"
              )
            )
          )
        )) {
          scheduleRefresh();
        }
      }
    );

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
      alternatives,
      refresh,
      selections
    };

    console.info(
      "[Mana Movement] Exercise Alternatives",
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
