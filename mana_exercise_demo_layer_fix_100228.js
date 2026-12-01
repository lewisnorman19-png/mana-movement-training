
/*
 MANA MOVEMENT
 CLIENT EXERCISE ALTERNATIVES
 BUILD 100234

 COMPLETE FILE REPLACEMENT

 - Dumbbell / Barbell / Machine alternatives
 - Match against existing exercise library
 - Case-insensitive names and DB aliases
 - Preserve incline, flat and decline angles
 - Every eligible exercise card
 - Automated and Coach client workouts
 - Existing muscle illustrations preserved
 - Existing demo system preserved
 - Hide visible elapsed time
 - Keep Coach Program Builder unchanged
*/

(() => {
  "use strict";

  const BUILD = "100234";
  const STYLE_ID = "manaAlternatives100234";

  if (
    window.MANA_EXERCISE_ALTERNATIVES?.build === BUILD
  ) return;

  const $ = id => document.getElementById(id);

  const clean = value =>
    String(value || "").replace(/\s+/g, " ").trim();

  const normalise = value =>
    clean(value)
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/\bdb\b/g, "dumbbell")
      .replace(/\brdl\b/g, "romanian deadlift")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const registry = () =>
    window.MANA_EXERCISE_REGISTRY;

  const visuals = () =>
    window.MANA_EXERCISE_VISUALS;

  const assetBridge = () =>
    window.MANA_EXERCISE_ASSETS;

  /*
   Actual exercise library is the source of truth.

   We display original database names rather than
   generating names for exercises that may not exist.
  */

  function library() {
    try {
      return registry()?.all?.() || [];
    } catch (_) {
      return [];
    }
  }

  function findExercise(name) {
    const n = normalise(name);

    return library().find(item =>
      normalise(item.name) === n
    ) || registry()?.resolve?.(name) || null;
  }

  /*
   Determine exercise equipment.

   Generic Bench Press is treated as Barbell,
   while machine-specific names take priority.
  */

  function equipment(name, record = {}) {
    const n = normalise(name);
    const e = normalise(record.equipment);

    if (/machine|smith|lever|plate loaded/.test(n)) {
      return "Machine";
    }

    if (/dumbbell/.test(n)) {
      return "Dumbbell";
    }

    if (/barbell|olympic bar/.test(n)) {
      return "Barbell";
    }

    if (/machine|smith|lever|plate loaded/.test(e)) {
      return "Machine";
    }

    if (/dumbbell/.test(e)) {
      return "Dumbbell";
    }

    if (/barbell/.test(e)) {
      return "Barbell";
    }

    if (/^(incline |decline )?bench press$/.test(n)) {
      return "Barbell";
    }

    if (/^back squat$|^front squat$/.test(n)) {
      return "Barbell";
    }

    return "";
  }

  /*
   Preserve the prescribed bench angle.

   Unspecified chest presses are classified as
   flat; they cannot replace incline or decline.
  */

  function angle(name) {
    const n = normalise(name);

    if (/\bincline\b/.test(n)) return "incline";
    if (/\bdecline\b/.test(n)) return "decline";

    return "flat";
  }

  /*
   Identify comparable movement families.

   Exercises must share a movement pattern,
   not merely work the same muscle group.
  */

  function movement(name) {
    const n = normalise(name);

    if (
      /bench press|chest press/.test(n) &&
      !/shoulder/.test(n)
    ) return "chest-press";

    if (
      /shoulder press|overhead press|military press/.test(n)
    ) return "shoulder-press";

    if (/lateral raise|side raise/.test(n)) {
      return "lateral-raise";
    }

    if (/front raise/.test(n)) {
      return "front-raise";
    }

    if (/romanian deadlift/.test(n)) {
      return "romanian-deadlift";
    }

    if (/deadlift/.test(n)) {
      return "deadlift";
    }

    if (/hip thrust/.test(n)) {
      return "hip-thrust";
    }

    if (/calf raise/.test(n)) {
      return "calf-raise";
    }

    if (/chest supported.*row/.test(n)) {
      return "chest-supported-row";
    }

    if (/one arm.*row|single arm.*row/.test(n)) {
      return "single-arm-row";
    }

    if (/seated.*row|cable row|machine row/.test(n)) {
      return "seated-row";
    }

    if (/bicep.*curl|barbell curl|dumbbell curl/.test(n)) {
      return "biceps-curl";
    }

    if (/hammer curl/.test(n)) {
      return "hammer-curl";
    }

    if (/overhead.*triceps.*extension/.test(n)) {
      return "overhead-triceps";
    }

    if (/triceps.*pressdown|triceps.*pushdown/.test(n)) {
      return "triceps-pressdown";
    }

    if (/front squat/.test(n)) {
      return "front-squat";
    }

    if (/back squat/.test(n)) {
      return "back-squat";
    }

    if (/leg press/.test(n)) {
      return "leg-press";
    }

    if (/leg extension/.test(n)) {
      return "leg-extension";
    }

    if (/lying.*leg curl|lying.*hamstring curl/.test(n)) {
      return "lying-leg-curl";
    }

    if (/seated.*leg curl|seated.*hamstring curl/.test(n)) {
      return "seated-leg-curl";
    }

    return "";
  }

  /*
   Certain movement names are legitimately
   different expressions of the same movement.
  */

  function compatibleMovement(a, b) {
    if (!a || !b) return false;

    return a === b;
  }

  /*
   Preserve original training intent.

   Chest pressing must keep its angle.
   Other exercise families are matched
   to their own movement pattern.
  */

  function compatible(original, candidate) {
    const a = movement(original.name);
    const b = movement(candidate.name);

    if (!compatibleMovement(a, b)) return false;

    const ea = equipment(original.name, original);
    const eb = equipment(candidate.name, candidate);

    if (!ea || !eb || ea === eb) return false;

    if (
      a === "chest-press" &&
      angle(original.name) !== angle(candidate.name)
    ) {
      return false;
    }

    return true;
  }

  /*
   Return exact existing exercise-library names.

   Capitalisation is preserved in the UI,
   but matching ignores capitalisation.
  */

  function alternatives(name) {
    const originalRecord = findExercise(name);

    const original = originalRecord || {
      name: clean(name),
      equipment: ""
    };

    const originalName = original.name;
    const results = [originalName];

    const seen = new Set([
      normalise(originalName)
    ]);

    if (
      !movement(originalName) ||
      !equipment(originalName, original)
    ) return results;

    for (const candidate of library()) {
      if (!compatible(original, candidate)) continue;

      const n = normalise(candidate.name);

      if (seen.has(n)) continue;

      seen.add(n);
      results.push(candidate.name);
    }

    const order = {
      Dumbbell: 0,
      Barbell: 1,
      Machine: 2
    };

    const first = results.shift();

    results.sort((a, b) => {
      const ea = equipment(a, findExercise(a) || {});
      const eb = equipment(b, findExercise(b) || {});

      return (
        (order[ea] ?? 9) -
        (order[eb] ?? 9)
      );
    });

    return [first, ...results];
  }

  /*
   Correct target muscles only where the
   existing resolver needs help.

   Use original Mana muscle illustrations.
  */

  function muscleInfo(name) {
    const n = normalise(name);

    if (/incline.*chest press|incline.*bench press/.test(n)) {
      return {
        muscle: "chest",
        target: "Upper Chest + Triceps"
      };
    }

    if (/bench press|chest press/.test(n)) {
      return {
        muscle: "chest",
        target: "Chest + Triceps"
      };
    }

    if (/shoulder press|overhead press/.test(n)) {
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

    if (/front raise/.test(n)) {
      return {
        muscle: "shoulders",
        target: "Front Deltoids"
      };
    }

    if (/row/.test(n)) {
      return {
        muscle: "back",
        target: "Back + Lats"
      };
    }

    if (/romanian deadlift/.test(n)) {
      return {
        muscle: "posterior",
        target: "Hamstrings + Glutes"
      };
    }

    if (/hip thrust/.test(n)) {
      return {
        muscle: "posterior",
        target: "Glutes"
      };
    }

    if (/squat|leg press|leg extension/.test(n)) {
      return {
        muscle: "quads",
        target: "Quadriceps + Glutes"
      };
    }

    if (/calf raise/.test(n)) {
      return {
        muscle: "calves",
        target: "Calves"
      };
    }

    if (/triceps|pressdown/.test(n)) {
      return {
        muscle: "triceps",
        target: "Triceps"
      };
    }

    if (/curl/.test(n)) {
      return {
        muscle: "biceps",
        target: "Biceps"
      };
    }

    return null;
  }

  function installVisualResolver() {
    const api = visuals();

    if (!api?.resolve || api.manaAlternativeResolver234) {
      return;
    }

    const original = api.resolve.bind(api);

    api.resolve = name => {
      const result = original(name) || {};
      const correction = muscleInfo(name);

      return correction
        ? { ...result, ...correction }
        : result;
    };

    api.manaAlternativeResolver234 = true;
  }

  /*
   Identify each independent workout card.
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
   Update the selected exercise's muscle image
   and demo reference without rebuilding its
   sets/reps table.
  */

  function updateVisual(card, name) {
    const api = visuals();
    const info = api?.resolve?.(name) || {};
    const correction = muscleInfo(name);

    const muscle = correction?.muscle || info.muscle;
    const target = correction?.target || info.target;

    if (!muscle || !target) return;

    const image = api?.muscleAssets?.[muscle];

    if (isCoach(card)) {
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

      if (demo) {
        demo.dataset.m1002Demo = name;
      }

      return;
    }

    const targetCard = card.querySelector(
      ".m10111-target"
    );

    if (!targetCard) {
      api?.refresh?.();
      return;
    }

    const label = targetCard.querySelector(
      ".m10111-target-name"
    );

    if (label) label.textContent = target;

    const img = targetCard.querySelector("img");

    if (img && image) {
      if (!img.src.includes(image.split("/").pop())) {
        img.src = image;
      }

      img.alt = target;
    }

    targetCard.dataset.manaExercise = name;
  }

  /*
   Exercise selection applies only to this
   client's current workout card.

   The original coach prescription is retained.
  */

  function selectExercise(card, choice) {
    const original = originalName(card);
    const options = alternatives(original);

    const selected = options.find(name =>
      normalise(name) === normalise(choice)
    );

    if (!selected) return;

    const title = card.querySelector(
      ".mana-v64-name"
    );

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

    updateVisual(card, selected);

    const status = card.querySelector(
      "[data-mana-swap-status]"
    );

    if (status) {
      status.textContent =
        normalise(original) === normalise(selected)
          ? "Original prescribed exercise"
          : "Alternative selected for this workout";
    }

    window.dispatchEvent(
      new CustomEvent(
        "mana:exercise-alternative-changed",
        {
          detail: {
            original,
            selected,
            workoutType:
              isCoach(card) ? "coach" : "generated"
          }
        }
      )
    );
  }

  /*
   Place Change Exercise directly below the
   prescription on EVERY eligible card.
  */

  function addSelector(card) {
    if (
      card.querySelector("[data-mana-swap-wrapper]")
    ) return;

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
   The coach workout log records the exercise
   actually performed and the original prescription.

   No changes to the Coach Program Builder.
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
                          const chosen = selections.get(
                            "coach:" + item.id
                          );

                          if (!chosen) return item;

                          return {
                            ...item,
                            name: chosen.selected,
                            prescribedName: chosen.original,
                            substituted:
                              normalise(chosen.original) !==
                              normalise(chosen.selected)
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
   Remove visible workout timer panels.
   Keep internal timing used for completed logs.
  */

  function hideElapsedTime() {
    const workout = $("manaStrengthV64Workout");

    if (!workout) return;

    workout.querySelectorAll(
      ".mana-v64-stat, .mana-v64-summary > div"
    ).forEach(panel => {
      const label = panel.querySelector(
        "span, small, label"
      );

      const text = clean(label?.textContent);

      if (
        /^(elapsed time|workout time|time elapsed)$/i
          .test(text) ||
        panel.querySelector("#manaV64Timer")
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
   Keep the existing demo player and muscle
   artwork. Do not replace original PNGs.
  */

  function repairDemoLabel() {
    const modal = $("manaV970FormGuide");

    if (!modal?.classList.contains("open")) return;

    const heading = modal.querySelector(
      ".m10116-head h2, .m10116-head h3"
    );

    const name = clean(heading?.textContent);
    const info = muscleInfo(name);

    if (!info) return;

    modal.querySelectorAll(
      ".m10116-head span, .m10116-head small"
    ).forEach(item => {
      if (normalise(item.textContent) === "full body") {
        item.textContent = info.target;
      }
    });
  }

  function installStyles() {
    if ($(STYLE_ID)) return;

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
   Refresh all exercise cards.

   Re-check on registry load so the actual
   exercise library is available before
   building substitution selectors.
  */

  function refresh() {
    installVisualResolver();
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

      if (name) updateVisual(card, name);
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
    installVisualResolver();
    installCoachSaveBridge();

    const observer = new MutationObserver(mutations => {
      if (mutations.some(m =>
        [...m.addedNodes].some(node =>
          node.nodeType === 1 &&
          (
            node.matches?.(".mana-v64-card") ||
            node.querySelector?.(".mana-v64-card")
          )
        )
      )) {
        scheduleRefresh();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    [
      "mana:exercise-registry-ready",
      "mana:program-tab-change",
      "mana:strength-synced"
    ].forEach(eventName => {
      window.addEventListener(
        eventName,
        scheduleRefresh
      );
    });

    window.addEventListener("mana:logout", () => {
      selections.clear();
    });

    void registry()?.load?.().then(
      scheduleRefresh,
      () => {}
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
