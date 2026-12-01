
/*
 MANA MOVEMENT — CLIENT EXERCISE CARDS
 COMPLETE REPLACEMENT:
 mana_exercise_demo_layer_fix_100228.js

 BUILD 100235

 Approved alternatives are read from Supabase
 exercise_alternatives.

 Only client-side automated and assigned
 Coach workout cards are changed.

 No demo images or Coach Builder records
 are edited.
*/

(() => {
  "use strict";

  const BUILD = "100235";
  const STYLE = "mana-alternatives-css-100235";

  if (
    window.MANA_EXERCISE_ALTERNATIVES?.build === BUILD
  ) return;

  const state = {
    links: new Map(),
    loading: null,
    ready: false
  };

  const clean = x =>
    String(x ?? "")
      .replace(/\s+/g, " ")
      .trim();

  const norm = x =>
    clean(x)
      .toLowerCase()
      .replace(/\bdb\b/g, "dumbbell")
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const reg = () =>
    window.MANA_EXERCISE_REGISTRY;

  const vis = () =>
    window.MANA_EXERCISE_VISUALS;

  const records = () =>
    reg()?.all?.() || [];

  const exact = name =>
    records().find(r =>
      norm(r.name) === norm(name)
    ) ||
    reg()?.resolve?.(name) ||
    null;

  const original = card => {
    if (!card.dataset.manaOriginalExercise) {
      card.dataset.manaOriginalExercise = clean(
        card.hasAttribute("data-m1002-ex")
          ? card.querySelector(".mana-v64-name")
              ?.textContent
          : card.dataset.exerciseName ||
            card.querySelector(".mana-v64-name")
              ?.textContent
      );
    }

    return card.dataset.manaOriginalExercise;
  };

  const isCoach = card =>
    card.hasAttribute("data-m1002-ex");

  const selected = card =>
    card.dataset.manaSelectedExercise ||
    original(card);

  /*
   Read approved database links.

   These are actual exercise IDs, not guessed
   names or inferred demo filenames.
  */

  async function loadLinks() {
    if (state.loading) return state.loading;

    state.loading = (async () => {
      if (!reg()?.all?.()?.length) {
        await reg()?.load?.();
      }

      if (!records().length) {
        throw new Error(
          "Exercise library not loaded"
        );
      }

      if (
        typeof window.supabaseClient !== "function"
      ) {
        throw new Error("Supabase unavailable");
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

      const map = new Map();

      const byId = new Map(
        records().map(r => [
          String(r.id),
          r
        ])
      );

      (data || []).forEach(link => {
        const from = byId.get(
          String(link.exercise_id)
        );

        const to = byId.get(
          String(link.alternative_exercise_id)
        );

        if (
          !from ||
          !to ||
          !from.name ||
          !to.name
        ) return;

        if (!map.has(String(from.id))) {
          map.set(String(from.id), []);
        }

        map.get(String(from.id)).push(to);
      });

      state.links = map;
      state.ready = true;

      refresh();

      return map;

    })()
      .catch(err => {
        console.warn(
          "[Mana Alternatives] Reading approved links:",
          err
        );

        state.ready = false;
        return null;
      })
      .finally(() => {
        state.loading = null;
      });

    return state.loading;
  }

  /*
   Return exact library exercise names.

   DB/Dumbbell and capitalisation differences
   are recognised when looking up records.
  */

  function alternatives(name) {
    const first = exact(name);

    if (!first) {
      return [clean(name)];
    }

    const choices =
      state.links.get(String(first.id)) || [];

    const seen = new Set([
      norm(first.name)
    ]);

    return [
      first.name,
      ...choices
        .filter(item => {
          const k = norm(item.name);

          if (seen.has(k)) return false;

          seen.add(k);
          return true;
        })
        .map(item => item.name)
    ];
  }

  /*
   Correct muscle information.

   Existing Mana Movement muscle illustrations
   remain the visual source.
  */

  function muscleInfo(record) {
    const name = norm(record?.name);
    const m = norm(record?.primaryMuscle);

    if (
      /upper chest|chest/.test(m) ||
      /bench press|chest press|chest fly/.test(name)
    ) {
      return {
        muscle: "chest",
        label:
          /incline|upper chest/.test(name + " " + m)
            ? "Upper Chest + Triceps"
            : "Chest + Triceps"
      };
    }

    if (/shoulder|deltoid/.test(m)) {
      return {
        muscle: "shoulders",
        label: "Shoulders"
      };
    }

    if (/back|lat/.test(m)) {
      return {
        muscle: "back",
        label: "Back + Lats"
      };
    }

    if (/tricep/.test(m)) {
      return {
        muscle: "triceps",
        label: "Triceps"
      };
    }

    if (/quad/.test(m)) {
      return {
        muscle: "quads",
        label: "Quads + Glutes"
      };
    }

    if (/hamstring|glute|posterior/.test(m)) {
      return {
        muscle: "posterior",
        label: clean(record.primaryMuscle)
      };
    }

    if (/calf/.test(m)) {
      return {
        muscle: "calves",
        label: "Calves"
      };
    }

    if (/bicep/.test(m)) {
      return {
        muscle: "biceps",
        label: "Biceps"
      };
    }

    return null;
  }

  function updateArtwork(card, record) {
    if (!record) return;

    const resolved =
      vis()?.resolve?.(record.name) || {};

    const inferred = muscleInfo(record);

    const muscle =
      inferred?.muscle ||
      resolved.muscle;

    const target =
      inferred?.label ||
      resolved.target ||
      record.primaryMuscle ||
      "";

    const picture =
      vis()?.muscleAssets?.[muscle];

    if (isCoach(card)) {
      const label = card.querySelector(
        ".m1002-muscle-copy strong"
      );

      const image = card.querySelector(
        ".m1002-muscle-frame img"
      );

      if (label) {
        label.textContent = target;
      }

      if (image && picture) {
        image.src = picture;
        image.alt = target;
      }

      const demo = card.querySelector(
        "[data-m1002-demo]"
      );

      if (demo) {
        demo.dataset.m1002Demo =
          record.name;
      }

    } else {
      const area = card.querySelector(
        ".m10111-target"
      );

      const label = area?.querySelector(
        ".m10111-target-name"
      );

      const image = area?.querySelector("img");

      if (label) {
        label.textContent = target;
      }

      if (image && picture) {
        image.src = picture;
        image.alt = target;
      }

      if (area) {
        area.dataset.manaExercise =
          record.name;
      }
    }
  }

  /*
   Key Coaching Points.

   Uses existing exercise_library coaching_cue
   data, displayed as readable points.
  */

  function updateCues(card, record) {
    const area = card.querySelector(
      "[data-mana-coaching]"
    );

    if (!area) return;

    area.replaceChildren();

    const cue = clean(record?.coachingCue);

    if (!cue) {
      area.hidden = true;
      return;
    }

    area.hidden = false;

    const label =
      document.createElement("strong");

    label.textContent =
      "KEY COACHING POINTS";

    const list =
      document.createElement("ul");

    cue
      .match(/[^.!?]+[.!?]?/g)
      ?.map(s => clean(s))
      .filter(Boolean)
      .slice(0, 4)
      .forEach(point => {
        const li =
          document.createElement("li");

        li.textContent = point;

        list.appendChild(li);
      });

    area.append(label, list);
  }

  /*
   Change exercise without rebuilding the
   workout card or removing entered set data.
  */

  function choose(card, name) {
    const options = alternatives(
      original(card)
    );

    const chosen = options.find(n =>
      norm(n) === norm(name)
    );

    if (!chosen) return;

    const title = card.querySelector(
      ".mana-v64-name"
    );

    if (!title) return;

    const record = exact(chosen);

    title.textContent = chosen;

    card.dataset.manaSelectedExercise =
      chosen;

    if (isCoach(card)) {
      card.dataset.manaSwapName = chosen;
      card.dataset.manaPrescribedName =
        original(card);

    } else {
      card.dataset.exerciseName = chosen;
    }

    updateArtwork(card, record);
    updateCues(card, record);

    const status = card.querySelector(
      "[data-mana-swap-status]"
    );

    if (status) {
      status.textContent =
        norm(chosen) === norm(original(card))
          ? "Original prescribed exercise"
          : "Alternative selected for this workout";
    }

    window.dispatchEvent(
      new CustomEvent(
        "mana:exercise-alternative-changed",
        {
          detail: {
            original: original(card),
            selected: chosen,
            workoutType: isCoach(card)
              ? "coach"
              : "generated"
          }
        }
      )
    );
  }

  /*
   Add a selector to each client workout card
   with approved alternatives.

   Standalone exercises do not show the menu.
  */

  function addCard(card) {
    const prescription = card.querySelector(
      ".mana-v64-target"
    );

    if (!prescription) return;

    const name = original(card);

    if (!name) return;

    const choices = alternatives(name);

    let wrapper = card.querySelector(
      "[data-mana-swap-wrapper]"
    );

    if (!wrapper) {
      wrapper =
        document.createElement("div");

      wrapper.className =
        "mana-swap-wrapper";

      wrapper.dataset.manaSwapWrapper = "1";

      const button =
        document.createElement("button");

      button.type = "button";

      button.className =
        "mana-swap-toggle";

      button.textContent =
        "⇄ CHANGE EXERCISE";

      button.setAttribute(
        "aria-expanded",
        "false"
      );

      const panel =
        document.createElement("div");

      panel.className =
        "mana-swap-panel";

      panel.hidden = true;

      const label =
        document.createElement("label");

      label.textContent =
        "Select available equipment";

      const select =
        document.createElement("select");

      select.setAttribute(
        "aria-label",
        "Alternative exercise"
      );

      select.dataset.manaSwapSelect = "1";

      const status =
        document.createElement("small");

      status.dataset.manaSwapStatus = "1";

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

      button.addEventListener("click", () => {
        panel.hidden = !panel.hidden;

        button.setAttribute(
          "aria-expanded",
          String(!panel.hidden)
        );
      });

      select.addEventListener("change", () => {
        choose(card, select.value);

        panel.hidden = true;

        button.setAttribute(
          "aria-expanded",
          "false"
        );
      });
    }

    wrapper.hidden = choices.length < 2;

    const select =
      wrapper.querySelector("select");

    if (choices.length > 1 && select) {
      const signature =
        choices.join("|");

      if (
        select.dataset.optionsSignature !==
        signature
      ) {
        select.replaceChildren();

        choices.forEach(n => {
          const option =
            document.createElement("option");

          option.value = n;
          option.textContent = n;

          select.appendChild(option);
        });

        select.dataset.optionsSignature =
          signature;
      }

      select.value =
        choices.find(n =>
          norm(n) === norm(selected(card))
        ) ||
        choices[0];
    }

    let cues = card.querySelector(
      "[data-mana-coaching]"
    );

    if (!cues) {
      cues =
        document.createElement("div");

      cues.className =
        "mana-swap-coaching";

      cues.dataset.manaCoaching = "1";

      wrapper.insertAdjacentElement(
        "afterend",
        cues
      );
    }

    updateCues(
      card,
      exact(selected(card))
    );
  }

  /*
   Hide visible elapsed-time panels.

   Internal workout timing remains unchanged.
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
      if (
        panel.querySelector("#manaV64Timer") ||
        /^(elapsed time|workout time|time elapsed)$/i
          .test(
            clean(
              panel.querySelector(
                "span,small,label"
              )?.textContent
            )
          )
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
   Coach Program workout log connection.

   Only completed/in-progress workout snapshots
   are updated, not the prescribed program.
  */

  function installCoachSaveBridge() {
    const existing = window.supabaseClient;

    if (
      typeof existing !== "function" ||
      existing.manaAlternatives235 ||
      existing.manaSwapWrapped
    ) return;

    const wrapped = async function(...args) {
      const client = await existing.apply(
        this,
        args
      );

      if (
        !client ||
        typeof client.from !== "function"
      ) return client;

      return new Proxy(client, {
        get(target, prop) {
          if (prop !== "from") {
            const value = Reflect.get(
              target,
              prop,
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
                  const update = item => {
                    if (
                      !Array.isArray(item?.exercises)
                    ) return item;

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
                      ...item,
                      exercises:
                        item.exercises.map(ex => {
                          const card = byId.get(
                            String(ex.id)
                          );

                          if (
                            !card ||
                            !card.dataset.manaSelectedExercise
                          ) return ex;

                          return {
                            ...ex,
                            name:
                              card.dataset.manaSelectedExercise,
                            prescribedName:
                              original(card),
                            substituted:
                              norm(selected(card)) !==
                              norm(original(card))
                          };
                        })
                    };
                  };

                  return q.upsert(
                    Array.isArray(input)
                      ? input.map(update)
                      : update(input),
                    options
                  );
                };
              }
            });
          };
        }
      });
    };

    wrapped.manaAlternatives235 = true;

    window.supabaseClient = wrapped;
  }

  function installStyles() {
    if (
      document.getElementById(STYLE)
    ) return;

    const style =
      document.createElement("style");

    style.id = STYLE;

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
        color: #ff8925;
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
        border: 1px solid #ff8925;
        border-radius: 9px;
      }

      .mana-swap-panel small {
        display: block;
        margin-top: 8px;
        color: #aaa;
        font-size: 11px;
      }

      .mana-swap-coaching {
        border: 1px solid #3c3c3c;
        border-radius: 12px;
        padding: 12px;
        margin: 10px 0;
        color: #ddd;
        background: #161616;
      }

      .mana-swap-coaching[hidden] {
        display: none !important;
      }

      .mana-swap-coaching strong {
        font-size: 11px;
        color: #ff8925;
        letter-spacing: .04em;
      }

      .mana-swap-coaching ul {
        margin: 8px 0 0;
        padding-left: 18px;
      }

      .mana-swap-coaching li {
        font-size: 12px;
        line-height: 1.5;
        margin: 5px 0;
      }

      #manaV970FormGuide.open {
        z-index: 2147483500 !important;
        pointer-events: auto !important;
      }
    `;

    document.head.appendChild(style);
  }

  function refresh() {
    hideTimers();

    document.querySelectorAll(
      "#manaV64Exercises .mana-v64-card," +
      "#manaV1002CustomProgramModal " +
      ".mana-v64-card[data-m1002-ex]"
    ).forEach(addCard);
  }

  let queued = false;

  function schedule() {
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

    const observer =
      new MutationObserver(mutations => {
        if (
          mutations.some(m =>
            [...m.addedNodes].some(node =>
              node.nodeType === 1 &&
              (
                node.matches?.(".mana-v64-card") ||
                node.querySelector?.(
                  ".mana-v64-card"
                )
              )
            )
          )
        ) schedule();
      });

    observer.observe(
      document.body,
      {
        childList: true,
        subtree: true
      }
    );

    [
      "mana:exercise-registry-ready",
      "mana:program-tab-change",
      "mana:strength-synced"
    ].forEach(name => {
      window.addEventListener(
        name,
        () => {
          schedule();
          void loadLinks();
        }
      );
    });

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
      "[Mana Movement] Approved alternatives",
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
