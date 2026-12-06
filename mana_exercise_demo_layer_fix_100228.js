
/*
 MANA MOVEMENT
 CLIENT EXERCISE CARDS — BUILD 100237

 COMPLETE FILE REPLACEMENT:
 mana_exercise_demo_layer_fix_100228.js

 FIXES:
 1. Display exact exercise-library names
 2. Recognise DB / Dumbbell aliases
 3. Move coaching points into Demo / Form Guide
 4. Remove coaching points from workout cards

 PRESERVES:
 - Approved Supabase alternatives
 - Automated Mana Strength workouts
 - Client-side Coach Programs
 - Original muscle illustrations
 - Sets, weights, reps and completion
 - Visible timer removal
 - Existing demo image system

 Coach Builder remains unchanged.
*/

(() => {
  "use strict";

  const BUILD = "105136";
  const STYLE_ID = "mana-alternatives-100237";
  const GUIDE_ID = "manaV970FormGuide";

  if (
    window.MANA_EXERCISE_ALTERNATIVES?.build === BUILD
  ) return;

  const state = {
    links: new Map(),
    loading: null,
    ready: false
  };

  const clean = value =>
    String(value ?? "")
      .replace(/\s+/g, " ")
      .trim();

  const norm = value =>
    clean(value)
      .toLowerCase()
      .replace(/\bdb\b/g, "dumbbell")
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const registry = () =>
    window.MANA_EXERCISE_REGISTRY;

  const visuals = () =>
    window.MANA_EXERCISE_VISUALS;

  const library = () =>
    registry()?.all?.() || [];

  /*
   Match exercise names using the actual library.

   The registry also handles established aliases,
   including Incline DB Press.
  */

  function findExercise(name) {
    const n = norm(name);

    return library().find(record =>
      norm(record.name) === n
    ) || registry()?.resolve?.(name) || null;
  }

  function displayName(name) {
    return clean(findExercise(name)?.name || name)
      .replace(/\bDB\b/gi, "Dumbbell");
  }

  function isCoach(card) {
    return card.hasAttribute("data-m1002-ex");
  }

  /*
   Keep the prescribed exercise separate from
   the exercise currently displayed.

   This prevents changing the coach's program.
  */

  function originalName(card) {
    if (!card.dataset.manaOriginalExercise) {
      const name = isCoach(card)
        ? card.querySelector(".mana-v64-name")
            ?.textContent
        : card.dataset.exerciseName ||
          card.querySelector(".mana-v64-name")
            ?.textContent;

      card.dataset.manaOriginalExercise =
        clean(name);
    }

    return card.dataset.manaOriginalExercise;
  }

  function currentName(card) {
    return card.dataset.manaSelectedExercise ||
      originalName(card);
  }

  /*
   Approved alternatives come from Supabase.

   No movement matching or demo filename
   guessing is performed here.
  */

  async function loadLinks() {
    if (state.loading) return state.loading;

    state.loading = (async () => {
      if (!library().length) {
        await registry()?.load?.();
      }

      if (!library().length) {
        throw new Error(
          "Exercise library unavailable"
        );
      }

      if (
        typeof window.supabaseClient !== "function"
      ) {
        throw new Error(
          "Supabase client unavailable"
        );
      }

      const db = await window.supabaseClient();

      const { data, error } = await db
        .from("exercise_alternatives")
        .select(
          "exercise_id,alternative_exercise_id,priority"
        )
        .order("priority", {
          ascending: true
        });

      if (error) throw error;

      const byId = new Map(
        library().map(record => [
          String(record.id),
          record
        ])
      );

      const links = new Map();

      for (const link of data || []) {
        const from = byId.get(
          String(link.exercise_id)
        );

        const to = byId.get(
          String(link.alternative_exercise_id)
        );

        if (!from || !to) continue;

        const id = String(from.id);

        if (!links.has(id)) {
          links.set(id, []);
        }

        links.get(id).push(to);
      }

      state.links = links;
      state.ready = true;

      scheduleRefresh();
      return links;

    })()
      .catch(error => {
        state.ready = false;

        console.warn(
          "[Mana Alternatives]",
          error
        );

        return null;
      })
      .finally(() => {
        state.loading = null;
      });

    return state.loading;
  }

  function alternatives(name) {
    const record = findExercise(name);

    if (!record) return [clean(name)];

    const choices = state.links.get(
      String(record.id)
    ) || [];

    const seen = new Set([
      norm(record.name)
    ]);

    const names = [record.name];

    for (const choice of choices) {
      const k = norm(choice.name);

      if (seen.has(k)) continue;

      seen.add(k);
      names.push(choice.name);
    }

    return names;
  }

  /*
   Correct exercise headings.

   Only the displayed text is normalised.
   The original prescribed program name remains
   available for workout tracking.
  */

  function updateHeading(card) {
    const title = card.querySelector(
      ".mana-v64-name"
    );

    if (!title) return;

    const name = displayName(
      currentName(card)
    );

    if (title.textContent.trim() !== name) {
      title.textContent = name;
    }
  }

  /*
   Preserve existing muscle illustrations.
  */

  function muscleInfo(record) {
    if (!record) return null;

    const name = norm(record.name);
    const muscle = norm(record.primaryMuscle);

    if (
      /chest/.test(muscle) ||
      /bench press|chest press/.test(name)
    ) {
      return {
        muscle: "chest",
        target:
          /incline|upper chest/.test(
            name + " " + muscle
          )
            ? "Upper Chest + Triceps"
            : "Chest + Triceps"
      };
    }

    if (/shoulder|deltoid|rear delt/.test(muscle)) {
      return {
        muscle: "shoulders",
        target: "Shoulders"
      };
    }

    if (/back|lat|trap/.test(muscle)) {
      return {
        muscle: "back",
        target: "Back + Lats"
      };
    }

    if (/tricep/.test(muscle)) {
      return {
        muscle: "triceps",
        target: "Triceps"
      };
    }

    if (/quad|adductor|lower body/.test(muscle)) {
      return {
        muscle: "quads",
        target: "Quadriceps + Glutes"
      };
    }

    if (/hamstring|glute|posterior/.test(muscle)) {
      return {
        muscle: "posterior",
        target: clean(record.primaryMuscle)
      };
    }

    if (/calf/.test(muscle)) {
      return {
        muscle: "calves",
        target: "Calves"
      };
    }

    if (/bicep/.test(muscle)) {
      return {
        muscle: "biceps",
        target: "Biceps"
      };
    }

    if (/core|grip/.test(muscle)) return { muscle: "core", target: clean(record.primaryMuscle) };
    if (/full body|recovery/.test(muscle)) return { muscle: "fullbody", target: clean(record.primaryMuscle) };
    if (/hips/.test(muscle)) return { muscle: "posterior", target: clean(record.primaryMuscle) };
    return null;
  }

  function updateMuscle(card, record) {
    if (!record) return;

    const api = visuals();

    const info = muscleInfo(record) ||
      api?.resolve?.(record.name);

    if (!info) return;

    const label = info.target ||
      record.primaryMuscle ||
      "";

    const image = api?.muscleAssets?.[info.muscle] || api?.muscleAssets?.fullbody;

    if (isCoach(card)) {
      const text = card.querySelector(
        ".m1002-muscle-copy strong"
      );

      const picture = card.querySelector(
        ".m1002-muscle-frame img"
      );

      if (text && text.textContent !== label) text.textContent = label;

      if (picture && image) {
        if (picture.decoding !== "async") picture.decoding = "async";
        if (picture.getAttribute("src") !== image && !picture.getAttribute("src")?.startsWith(image + "?")) picture.src = image;
        if (picture.alt !== label) picture.alt = label;
      }

      const button = card.querySelector(
        "[data-m1002-demo]"
      );

      if (button) {
        button.dataset.m1002Demo =
          record.name;
      }

    } else {
      const area = card.querySelector(
        ".m10111-target"
      );

      if (!area) return;

      const text = area.querySelector(
        ".m10111-target-name"
      );

      const picture = area.querySelector(
        "img"
      );

      if (text && text.textContent !== label) text.textContent = label;

      if (picture && image) {
        if (picture.decoding !== "async") picture.decoding = "async";
        if (picture.getAttribute("src") !== image && !picture.getAttribute("src")?.startsWith(image + "?")) picture.src = image;
        if (picture.alt !== label) picture.alt = label;
      }

      area.dataset.manaExercise =
        record.name;
    }
  }

  /*
   COACHING POINTS

   These belong in the existing Demo / Form Guide,
   never underneath the client exercise card.
  */

  function coachingPoints(record) {
    const cue = clean(record?.coachingCue);

    if (!cue) return [];

    return (cue.match(/[^.!?]+[.!?]?/g) || [])
      .map(clean)
      .filter(Boolean)
      .slice(0, 5);
  }

  function updateGuide() {
    const modal = document.getElementById(
      GUIDE_ID
    );

    if (!modal?.classList.contains("open")) {
      return;
    }

    const title = modal.querySelector(
      ".m10116-title"
    );

    const list = modal.querySelector(
      ".m10116-coaching ul"
    );

    if (!title || !list) return;

    const record = findExercise(
      title.textContent
    );

    if (!record) return;

    const signature =
      String(record.id) + ":" +
      clean(record.coachingCue);

    if (
      list.dataset.manaCueSignature ===
      signature
    ) return;

    title.textContent = record.name;

    const points = coachingPoints(record);

    if (!points.length) return;

    /*
     Replace generic coaching cues with the
     exercise-specific library information.

     Leave demo image/player and Avoid section
     intact.
    */

    list.replaceChildren();

    for (const point of points) {
      const item = document.createElement(
        "li"
      );

      item.textContent = point;

      list.appendChild(item);
    }

    list.dataset.manaCueSignature =
      signature;

    const section = list.closest(
      ".m10116-coaching"
    );

    const heading = section?.querySelector(
      "h3"
    );

    if (heading) {
      heading.textContent =
        "Key Coaching Points";
    }
  }

  /*
   Select an alternative without rebuilding
   the card or resetting set inputs.
  */

  function choose(card, name) {
    const choices = alternatives(
      originalName(card)
    );

    const chosen = choices.find(choice =>
      norm(choice) === norm(name)
    );

    if (!chosen) return;

    const record = findExercise(chosen);

    if (!record) return;

    card.dataset.manaSelectedExercise =
      record.name;

    if (isCoach(card)) {
      card.dataset.manaSwapName =
        record.name;

      card.dataset.manaPrescribedName =
        originalName(card);
    } else {
      card.dataset.exerciseName =
        record.name;
    }

    updateHeading(card);
    updateMuscle(card, record);

    const status = card.querySelector(
      "[data-mana-swap-status]"
    );

    if (status) {
      status.textContent =
        norm(chosen) === norm(
          originalName(card)
        )
          ? "Original prescribed exercise"
          : "Alternative selected for this workout";
    }

    window.dispatchEvent(
      new CustomEvent(
        "mana:exercise-alternative-changed",
        {
          detail: {
            original: originalName(card),
            selected: record.name,
            workoutType: isCoach(card)
              ? "coach"
              : "generated"
          }
        }
      )
    );
  }

  /*
   Create and update each exercise card.

   Existing coaching boxes are removed.
   Only approved alternatives display a selector.
  */

  function updateCard(card) {
    const name = originalName(card);

    if (!name) return;

    updateHeading(card);

    /*
     Remove the old coaching box introduced
     by build 100235.
    */

    card.querySelectorAll(
      "[data-mana-coaching],.mana-swap-coaching"
    ).forEach(element => element.remove());

    const prescription = card.querySelector(
      ".mana-v64-target"
    );

    if (!prescription) return;

    const choices = alternatives(name);

    let wrapper = card.querySelector(
      "[data-mana-swap-wrapper]"
    );

    if (!wrapper) {
      wrapper = document.createElement(
        "div"
      );

      wrapper.className =
        "mana-swap-wrapper";

      wrapper.dataset.manaSwapWrapper =
        "1";

      const button = document.createElement(
        "button"
      );

      button.type = "button";
      button.className =
        "mana-swap-toggle";

      button.textContent =
        "⇄ CHANGE EXERCISE";

      button.setAttribute(
        "aria-expanded",
        "false"
      );

      const panel = document.createElement(
        "div"
      );

      panel.className = "mana-swap-panel";
      panel.hidden = true;

      const label = document.createElement(
        "label"
      );

      label.textContent =
        "Select available equipment";

      const select = document.createElement(
        "select"
      );

      select.dataset.manaSwapSelect = "1";

      select.setAttribute(
        "aria-label",
        "Choose alternative exercise"
      );

      const status = document.createElement(
        "small"
      );

      status.dataset.manaSwapStatus =
        "1";

      panel.append(
        label,
        select,
        status
      );

      wrapper.append(
        button,
        panel
      );

      prescription.insertAdjacentElement(
        "afterend",
        wrapper
      );

      button.addEventListener(
        "click",
        () => {
          panel.hidden = !panel.hidden;

          button.setAttribute(
            "aria-expanded",
            String(!panel.hidden)
          );
        }
      );

      select.addEventListener(
        "change",
        () => {
          choose(card, select.value);

          panel.hidden = true;

          button.setAttribute(
            "aria-expanded",
            "false"
          );
        }
      );
    }

    wrapper.hidden =
      choices.length < 2;

    const select = wrapper.querySelector(
      "select"
    );

    if (select && choices.length > 1) {
      const signature =
        choices.join("|");

      if (
        select.dataset.optionsSignature !==
        signature
      ) {
        select.replaceChildren();

        for (const choice of choices) {
          const option =
            document.createElement("option");

          option.value = choice;
          option.textContent = displayName(choice);

          select.appendChild(option);
        }

        select.dataset.optionsSignature =
          signature;
      }

      select.value =
        choices.find(choice =>
          norm(choice) === norm(
            currentName(card)
          )
        ) || choices[0];
    }

    const record = findExercise(
      currentName(card)
    );

    if (record) {
      updateMuscle(card, record);
    }
  }

  /*
   Preserve Coach Program workout logging.

   Store selected exercise and original prescribed
   name in the workout snapshot, not the program.
  */

  function installCoachSaveBridge() {
    const original = window.supabaseClient;

    if (
      typeof original !== "function" ||
      original.manaSwap236
    ) return;

    const wrapped = async function(...args) {
      const client = await original.apply(
        this,
        args
      );

      if (
        !client ||
        typeof client.from !== "function"
      ) return client;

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

          return table => {
            const query = target.from(table);

            if (
              table !== "coach_workout_logs"
            ) return query;

            return new Proxy(query, {
              get(q, field) {
                if (field !== "upsert") {
                  const value = Reflect.get(
                    q,
                    field,
                    q
                  );

                  return typeof value === "function"
                    ? value.bind(q)
                    : value;
                }

                return (input, options) => {
                  const update = snapshot => {
                    if (
                      !Array.isArray(
                        snapshot?.exercises
                      )
                    ) return snapshot;

                    const cards = [
                      ...document.querySelectorAll(
                        "#manaV1002CustomProgramModal [data-m1002-ex]"
                      )
                    ];

                    const byId = new Map(
                      cards.map(card => [
                        String(
                          card.dataset.m1002Ex
                        ),
                        card
                      ])
                    );

                    return {
                      ...snapshot,
                      exercises:
                        snapshot.exercises.map(
                          exercise => {
                            const card = byId.get(
                              String(exercise.id)
                            );

                            if (!card) {
                              return exercise;
                            }

                            const performed =
                              displayName(
                                currentName(card)
                              );

                            return {
                              ...exercise,
                              name: performed,
                              prescribedName:
                                originalName(card),
                              substituted:
                                norm(performed) !==
                                norm(originalName(card))
                            };
                          }
                        )
                    };
                  };

                  const payload =
                    Array.isArray(input)
                      ? input.map(update)
                      : update(input);

                  return q.upsert(
                    payload,
                    options
                  );
                };
              }
            });
          };
        }
      });
    };

    wrapped.manaSwap236 = true;
    window.supabaseClient = wrapped;
  }

  /*
   Keep original timer-hidden behaviour.
  */

  function hideTimers() {
    const workout =
      document.getElementById(
        "manaStrengthV64Workout"
      );

    if (!workout) return;

    workout.querySelectorAll(
      ".mana-v64-stat,.mana-v64-summary > div"
    ).forEach(panel => {
      const label = clean(
        panel.querySelector(
          "span,small,label"
        )?.textContent
      );

      if (
        panel.querySelector(
          "#manaV64Timer"
        ) ||
        /^(elapsed time|workout time|time elapsed)$/i
          .test(label)
      ) {
        panel.style.setProperty(
          "display",
          "none",
          "important"
        );
      }
    });
  }

  function installStyles() {
    if (
      document.getElementById(STYLE_ID)
    ) return;

    const style =
      document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `
      #manaStrengthV64Workout
      .mana-v64-stat:has(#manaV64Timer) {
        display: none !important;
      }

      #manaStrengthV64Workout
      .mana-v64-summary {
        grid-template-columns:
          minmax(0,1fr) !important;
      }

      .mana-swap-wrapper {
        margin: 12px 0;
        border: 1px solid #454545;
        border-radius: 12px;
        background: #171717;
        overflow: hidden;
      }

      .mana-swap-wrapper[hidden],
      .mana-swap-panel[hidden] {
        display: none !important;
      }

      .mana-swap-toggle {
        width: 100%;
        min-height: 44px;
        text-align: left;
        padding: 12px 14px;
        background: #242424;
        color: #FF7927;
        border: 0;
        font-size: 12px;
        font-weight: 800;
        cursor: pointer;
      }

      .mana-swap-panel {
        padding: 12px;
      }

      .mana-swap-panel label {
        display: block;
        color: #ddd;
        font-size: 12px;
        margin-bottom: 8px;
      }

      .mana-swap-panel select {
        width: 100%;
        min-height: 44px;
        padding: 9px;
        color: white;
        background: #252525;
        border: 1px solid #FF7927;
        border-radius: 9px;
      }

      .mana-swap-panel small {
        display: block;
        margin-top: 8px;
        color: #aaa;
        font-size: 11px;
      }

      #manaV970FormGuide.open {
        z-index: 2147483500 !important;
        pointer-events: auto !important;
      }

      /* Old card coaching box must not display */
      .mana-swap-coaching,
      [data-mana-coaching] {
        display: none !important;
      }
    `;

    document.head.appendChild(style);
  }

  /*
   Refresh only client-side exercise cards.
  */

  function refresh() {
    hideTimers();

    document.querySelectorAll(
      "#manaV64Exercises .mana-v64-card," +
      "#manaV1002CustomProgramModal " +
      ".mana-v64-card[data-m1002-ex]"
    ).forEach(updateCard);

    updateGuide();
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
    installCoachSaveBridge();

    const observer = new MutationObserver(
      mutations => {
        const changed = mutations.some(
          mutation =>
            [...mutation.addedNodes].some(
              node =>
                node.nodeType === 1 &&
                (
                  node.matches?.(
                    ".mana-v64-card,.m10116-guide"
                  ) ||
                  node.querySelector?.(
                    ".mana-v64-card,.m10116-guide"
                  )
                )
            )
        );

        if (changed) {
          scheduleRefresh();
        }
      }
    );

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    [
      "mana:exercise-registry-ready",
      "mana:program-tab-change",
      "mana:strength-synced"
    ].forEach(name => {
      window.addEventListener(
        name,
        () => {
          scheduleRefresh();
          if (!state.ready || name === "mana:exercise-registry-ready") void loadLinks();
        }
      );
    });

    /*
     Refresh the Form Guide when the Demo
     button opens its existing modal.
    */

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "[data-m1002-demo]," +
            ".mana-v64-demo," +
            "[data-mana-demo]"
          )
        ) {
          requestAnimationFrame(
            scheduleRefresh
          );
        }
      }
    );

    window.addEventListener(
      "mana:logout",
      () => {
        state.links.clear();
        state.ready = false;
      }
    );

    refresh();
    void loadLinks();

    window.MANA_EXERCISE_ALTERNATIVES = {
      build: BUILD,
      alternatives,
      refresh,
      reload: loadLinks,
      get ready() {
        return state.ready;
      }
    };

    console.info(
      "[Mana Movement] Exercise Cards",
      BUILD
    );
  }

  if (
    document.readyState === "loading"
  ) {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      { once: true }
    );
  } else {
    init();
  }
})();
