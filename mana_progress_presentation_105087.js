/* MANA MOVEMENT — consolidated progress presentation modules, build 105087.
 * Original module boundaries, build guards and execution order retained.
 * No tracking or storage changes. Original files retained for rollback.
 */

/* SOURCE: mana_strength_progress_white_icons_104540.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA STRENGTH — WHITE PROGRESS ICONS
   BUILD 104540

   COMPLETE JAVASCRIPT FILE

   PURPOSE
   ------------------------------------------------------------
   - Match the Fuel icon illustrations
   - Add white icons to Strength Progress cards
   - Workouts: dumbbell
   - Protein: dumbbell
   - Calories: flame
   - Water: droplet
   - Recovery: moon
   - White icon frames and white artwork
   - Keep existing orange progress bars

   PRESERVES
   ------------------------------------------------------------
   - All Strength workout records
   - Workout completion percentages
   - Fuel and nutrition calculations
   - Recovery and water tracking
   - Body weight and Personal Bests
   - Exercise history
   - Daily / Weekly / Monthly controls
   - Mana28 and ManaLyfe

   VISUAL ONLY — NO STORAGE CHANGES

   LOAD AFTER STRENGTH PROGRESS BUILD 104380
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104540";

  const SHELL_ID = "manaV83ProgramShell";
  const CONTENT_ID = "manaV83Content";
  const ROOT_ID = "manaV993StrengthProgress";
  const STYLE_ID = "manaStrengthWhiteIcons104540Style";
  const ICON_CLASS = "mana-strength-white-icon-104540";

  const WHITE = "#FFFFFF";
  const ORANGE = "#FF7927";

  if (window.MANA_STRENGTH_WHITE_ICONS_BUILD === BUILD) {
    return;
  }

  window.MANA_STRENGTH_WHITE_ICONS_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  /* ============================================================
     CHECK STRENGTH PROGRESS IS OPEN
     ============================================================ */

  function strengthProgressOpen() {
    const shell = $(SHELL_ID);
    const root = $(ROOT_ID);

    if (!shell || !root) return false;

    if (!shell.classList.contains("open")) {
      return false;
    }

    const activeTab = shell.querySelector(
      '#manaV83Tabs .mana-v83-tab.active'
    )?.dataset?.v83Tab;

    return (
      activeTab === "progress" &&
      shell.contains(root)
    );
  }

  /* ============================================================
     EXACT FUEL ICON ARTWORK
     ============================================================ */

  function iconSvg(type) {
    let shape = "";

    switch (type) {

      case "calories":
        shape = `
          <path
            fill="currentColor"
            d="
              M27 3
              c2 8-5 10-2 17
              2 4 6 4 7 9
              1 6-3 12-9 13
              -8 2-16-4-16-13
              0-8 6-12 11-18
              0 6 3 8 5 9
              -1-8 5-11 4-17Z
            "
          />
        `;
        break;

      case "protein":
      case "workouts":
        shape = `
          <rect
            x="17" y="20"
            width="14" height="8" rx="3"
            fill="currentColor"
          />
          <rect
            x="9" y="14"
            width="6" height="20" rx="2"
            fill="currentColor"
          />
          <rect
            x="33" y="14"
            width="6" height="20" rx="2"
            fill="currentColor"
          />
          <rect
            x="4" y="18"
            width="4" height="12" rx="2"
            fill="currentColor"
          />
          <rect
            x="40" y="18"
            width="4" height="12" rx="2"
            fill="currentColor"
          />
        `;
        break;

      case "water":
        shape = `
          <path
            fill="currentColor"
            d="
              M24 4
              S10 20 10 30
              a14 14 0 0 0 28 0
              C38 20 24 4 24 4Z
            "
          />
        `;
        break;

      case "recovery":
        shape = `
          <path
            fill="currentColor"
            d="
              M34 35
              A16 16 0 0 1 19 9
              a17 17 0 1 0 15 26Z
            "
          />
        `;
        break;

      default:
        return "";
    }

    return `
      <svg
        viewBox="0 0 48 48"
        aria-hidden="true"
        focusable="false"
      >
        ${shape}
      </svg>
    `;
  }

  /* ============================================================
     WHITE ICON STYLING
     ============================================================ */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `

      /* ======================================
         STRENGTH METRIC LABEL LAYOUT
         ====================================== */

      html body
      #${SHELL_ID}
      #${ROOT_ID}
      .mana-v993-metric .mana-v993-metric-label {
        display: flex !important;
        align-items: center !important;
        flex-wrap: wrap !important;
        gap: 10px !important;
        color: #C1C6CE !important;
        -webkit-text-fill-color: #C1C6CE !important;
      }

      /* ======================================
         WHITE ICON FRAME
         ====================================== */

      html body
      #${SHELL_ID}
      #${ROOT_ID}
      .${ICON_CLASS} {
        box-sizing: border-box !important;
        display: grid !important;
        place-items: center !important;

        width: 39px !important;
        height: 39px !important;
        min-width: 39px !important;
        min-height: 39px !important;
        flex: 0 0 39px !important;

        padding: 7px !important;

        border: 1px solid ${WHITE} !important;
        border-radius: 12px !important;

        background: #101216 !important;
        background-image: none !important;
        box-shadow: none !important;

        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      /* ======================================
         WHITE FUEL ILLUSTRATIONS
         ====================================== */

      html body
      #${SHELL_ID}
      #${ROOT_ID}
      .${ICON_CLASS} svg {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        color: ${WHITE} !important;
        fill: ${WHITE} !important;
        opacity: 1 !important;
        filter: none !important;
      }

      html body
      #${SHELL_ID}
      #${ROOT_ID}
      .${ICON_CLASS} svg path,

      html body
      #${SHELL_ID}
      #${ROOT_ID}
      .${ICON_CLASS} svg rect {
        fill: ${WHITE} !important;
        stroke: none !important;
      }

      /* ======================================
         PRESERVE ORANGE PROGRESS INDICATORS
         ====================================== */

      html body
      #${SHELL_ID}
      #${ROOT_ID}
      .mana-v993-metrics .mana-v993-fill,

      html body
      #${SHELL_ID}
      #${ROOT_ID}
      .mana-v993-metrics .mp-water-fill {
        background: ${ORANGE} !important;
        background-image: none !important;
      }

      /* ======================================
         MOBILE
         ====================================== */

      @media(max-width:600px) {

        html body
        #${SHELL_ID}
        #${ROOT_ID}
        .${ICON_CLASS} {
          width: 35px !important;
          height: 35px !important;
          min-width: 35px !important;
          min-height: 35px !important;
          flex-basis: 35px !important;
          padding: 6px !important;
        }

        html body
        #${SHELL_ID}
        #${ROOT_ID}
        .mana-v993-metric .mana-v993-metric-label {
          gap: 8px !important;
        }

      }

    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     IDENTIFY THE EXISTING METRIC CARD
     ============================================================ */

  function metricType(label) {
    const value = String(label || "")
      .trim()
      .toUpperCase();

    if (value.startsWith("WORKOUT")) {
      return "workouts";
    }

    if (value.startsWith("PROTEIN")) {
      return "protein";
    }

    if (value.startsWith("CALORIE")) {
      return "calories";
    }

    if (value.startsWith("WATER")) {
      return "water";
    }

    if (
      value.startsWith("RECOVERY") ||
      value === "REST"
    ) {
      return "recovery";
    }

    return "";
  }

  /* ============================================================
     ADD ICONS TO EXISTING PROGRESS CARDS
     ============================================================ */

  function addIcons() {
    if (!strengthProgressOpen()) return;

    const progress = $(ROOT_ID);
    const grid = progress?.querySelector(
      ".mana-v993-metrics"
    );

    if (!grid) return;

    grid.querySelectorAll(
      ".mana-v993-metric"
    ).forEach(card => {
      const label = card.querySelector(
        ".mana-v993-metric-label"
      );

      if (!label) return;

      const type = metricType(
        label.textContent
      );

      if (!type) return;

      // Existing Strength Progress may rebuild the
      // cards when period filters change.
      // Only add one icon per card.

      const existing = label.querySelector(
        "." + ICON_CLASS
      );

      if (existing) return;

      const icon = document.createElement("span");

      icon.className = ICON_CLASS;
      icon.setAttribute("aria-hidden", "true");
      icon.innerHTML = iconSvg(type);

      label.prepend(icon);
    });
  }

  /* ============================================================
     SCHEDULE REFRESH
     ============================================================ */

  let pending = false;

  function schedule() {
    if (pending) return;

    pending = true;

    requestAnimationFrame(() => {
      pending = false;
      addIcons();
    });
  }

  /* ============================================================
     INITIALISATION
     ============================================================ */

  function init() {
    installStyles();
    addIcons();

    const content = $(CONTENT_ID);

    if (content && window.MutationObserver) {
      const observer = new MutationObserver(
        schedule
      );

      // Observe newly rendered cards.
      // Do not observe text or attribute changes.

      observer.observe(content, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target instanceof Element &&
          event.target.closest(
            "#manaV83Tabs, " +
            "[data-v993-period], " +
            "[data-v993-detail]"
          )
        ) {
          schedule();
        }
      },
      true
    );

    [
      "mana:program-tab-change",
      "mana:fuel-updated",
      "mana:recovery-updated",
      "mana:workout-progress-change",
      "pageshow"
    ].forEach(eventName => {
      window.addEventListener(eventName, schedule);
    });

    console.log(
      "[Mana Strength] White Progress icons ready — " +
      BUILD
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      {once: true}
    );
  } else {
    init();
  }

})();

;

/* SOURCE: mana28_progress_icons_css_104560.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA28 PROGRESS ICON FIX
   BUILD 104560

   COMPLETE JAVASCRIPT FILE

   FIX:
   - Add icons using CSS rather than inserting elements
   - Workouts: white dumbbell
   - Water: white water droplet
   - Recovery: white moon
   - Calories: white flame
   - Protein: white dumbbell
   - Orange icon borders
   - Retain all orange progress bars

   IMPORTANT:
   - No Progress card HTML is replaced
   - No changes to calculations
   - No changes to saved data
   - No changes to navigation
   - No changes to Mana Strength or ManaLyfe

   LOAD AFTER BUILD 104550
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104560";
  const STYLE_ID = "mana28ProgressIconsCSS104560";

  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const ORANGE = "#FF7927";
  const WHITE = "#FFFFFF";

  /* ============================================================
     EXACT FUEL ICON SHAPES
     ============================================================ */

  const SHAPES = {

    workouts: `
      <rect x="17" y="20" width="14"
            height="8" rx="3"/>
      <rect x="9" y="14" width="6"
            height="20" rx="2"/>
      <rect x="33" y="14" width="6"
            height="20" rx="2"/>
      <rect x="4" y="18" width="4"
            height="12" rx="2"/>
      <rect x="40" y="18" width="4"
            height="12" rx="2"/>
    `,

    water: `
      <path d="
        M24 4
        S10 20 10 30
        a14 14 0 0 0 28 0
        C38 20 24 4 24 4Z
      "/>
    `,

    recovery: `
      <path d="
        M34 35
        A16 16 0 0 1 19 9
        a17 17 0 1 0 15 26Z
      "/>
    `,

    calories: `
      <path d="
        M27 3
        c2 8-5 10-2 17
        2 4 6 4 7 9
        1 6-3 12-9 13
        -8 2-16-4-16-13
        0-8 6-12 11-18
        0 6 3 8 5 9
        -1-8 5-11 4-17Z
      "/>
    `,

    protein: `
      <rect x="17" y="20" width="14"
            height="8" rx="3"/>
      <rect x="9" y="14" width="6"
            height="20" rx="2"/>
      <rect x="33" y="14" width="6"
            height="20" rx="2"/>
      <rect x="4" y="18" width="4"
            height="12" rx="2"/>
      <rect x="40" y="18" width="4"
            height="12" rx="2"/>
    `
  };

  /* ============================================================
     TURN SVG ARTWORK INTO CSS BACKGROUND IMAGES
     ============================================================ */

  function iconURL(shape) {

    const svg = `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        fill="#FFFFFF"
      >
        ${shape}
      </svg>
    `;

    return (
      "data:image/svg+xml," +
      encodeURIComponent(svg)
    );
  }

  /* ============================================================
     IDENTIFY EXISTING CARD POSITIONS

     Original Mana28 Progress renderer:
     1. Workouts
     2. Water
     3. Recovery
     4. Calories
     5. Protein

     These are existing cards, not new cards.
     ============================================================ */

  const CARD_ICONS = [
    "workouts",
    "water",
    "recovery",
    "calories",
    "protein"
  ];

  /* ============================================================
     MAIN CSS — NO DOM MODIFICATIONS REQUIRED
     ============================================================ */

  function buildCSS() {

    const root = `
      html body
      #manaV83ProgramShell
      #manaV83Content
      .mana-v981-root
    `;

    let css = `

      /* ==========================================
         EXISTING MANA28 PROGRESS CARDS
         ========================================== */

      ${root}
      .mana-v981-card-head {
        display: flex !important;
        flex-direction: row !important;
        align-items: center !important;
        justify-content: flex-start !important;
        gap: 10px !important;
      }

      /* Older placeholder icons are intentionally
         hidden by previous visual updates. */

      ${root}
      .mana-v981-card-head
      > .mana-v981-icon {
        display: none !important;
      }

      /* Hide earlier injected icons, if present.
         The new icons use only CSS. */

      ${root}
      .mana28-progress-icon-104530,

      ${root}
      .mana-progress-icon-104550 {
        display: none !important;
      }

      /* ==========================================
         WHITE ARTWORK / ORANGE FRAMES
         ========================================== */

      ${root}
      .mana-v981-grid
      > .mana-v981-card
      .mana-v981-card-head::before {

        content: "" !important;

        box-sizing: border-box !important;

        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;

        width: 39px !important;
        height: 39px !important;

        min-width: 39px !important;
        min-height: 39px !important;

        flex: 0 0 39px !important;

        border: 1px solid ${ORANGE} !important;
        border-radius: 12px !important;

        background-color: #101216 !important;

        background-repeat: no-repeat !important;
        background-position: center !important;
        background-size: 25px 25px !important;

        box-shadow: none !important;
      }

      /* ==========================================
         LABELS
         ========================================== */

      ${root}
      .mana-v981-card
      .mana-v981-label {

        color: #C1C6CE !important;
        -webkit-text-fill-color: #C1C6CE !important;

        font-size: 10px !important;
        font-weight: 850 !important;

        letter-spacing: .1em !important;
      }

      /* ==========================================
         KEEP ALL PROGRESS BARS ORANGE
         ========================================== */

      ${root}
      .mana-v981-bar > span,

      ${root}
      .mana-v981-overall-bar > span {

        background: ${ORANGE} !important;
        background-image: none !important;
        box-shadow: none !important;
      }

      /* ==========================================
         MOBILE
         ========================================== */

      @media (max-width: 600px) {

        ${root}
        .mana-v981-grid
        > .mana-v981-card
        .mana-v981-card-head::before {

          width: 35px !important;
          height: 35px !important;

          min-width: 35px !important;
          min-height: 35px !important;

          flex-basis: 35px !important;

          background-size: 23px 23px !important;
        }
      }

    `;

    /* ==========================================================
       ASSIGN THE CORRECT FUEL ARTWORK TO EACH EXISTING CARD
       ========================================================== */

    CARD_ICONS.forEach((type, index) => {

      const position = index + 1;
      const image = iconURL(SHAPES[type]);

      css += `

        ${root}
        .mana-v981-grid
        > .mana-v981-card:nth-child(${position})
        .mana-v981-card-head::before {

          background-image:
            url("${image}") !important;

        }

      `;

    });

    return css;
  }

  /* ============================================================
     INSTALL THE STYLE ONCE
     ============================================================ */

  function install() {

    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;
    style.textContent = buildCSS();

    document.head.appendChild(style);

    window.MANA28_PROGRESS_ICONS_CSS_BUILD = BUILD;

    console.log(
      "[Mana28] CSS Progress icons installed — " +
      BUILD
    );
  }

  /* ============================================================
     START
     ============================================================ */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      install,
      { once: true }
    );

  } else {

    install();

  }

})();

;

/* SOURCE: mana_strength_progress_alignment_104570.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   STRENGTH PROGRESS ALIGNMENT
   BUILD 104570

   COMPLETE JAVASCRIPT FILE

   FIXES
   - Align Cardio and Core with other Progress cards
   - Give Cardio a white heart/activity icon
   - Give Core a white target icon
   - Match existing white icon frames
   - Consistent percentage and description spacing
   - Preserve all seven metric cards

   NO DATA OR TRACKING CHANGES
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104570";
  const STYLE_ID = "manaStrengthAlignment104570";
  const ROOT_ID = "manaV993StrengthProgress";
  const GRID_CLASS = "mana-v993-metrics";
  const ICON_CLASS = "mana-strength-align-icon-104570";

  if (window.MANA_STRENGTH_ALIGNMENT_BUILD === BUILD) {
    return;
  }

  window.MANA_STRENGTH_ALIGNMENT_BUILD = BUILD;

  /* ============================================================
     CARDIO AND CORE ICONS
     ============================================================ */

  const ICONS = {
    cardio: `
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <path
          d="M6 25h8l5-11 8 21 6-10h9"
          fill="none"
          stroke="currentColor"
          stroke-width="4"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    `,

    core: `
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24" cy="24" r="17"
          fill="none"
          stroke="currentColor"
          stroke-width="3.5"
        />
        <circle
          cx="24" cy="24" r="9"
          fill="none"
          stroke="currentColor"
          stroke-width="3.5"
        />
        <circle
          cx="24" cy="24" r="3.5"
          fill="currentColor"
        />
      </svg>
    `
  };

  /* ============================================================
     CSS
     ============================================================ */

  function installStyles() {
    if (document.getElementById(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      /* Strength Progress only. */

      html body #${ROOT_ID}
      .${GRID_CLASS} > .mana-v993-metric {
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;
        box-sizing: border-box !important;
      }

      /* Consistent heading alignment across all cards. */

      html body #${ROOT_ID}
      .mana-v993-metric-label {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        flex-wrap: nowrap !important;
        gap: 9px !important;
        min-height: 40px !important;
        line-height: 1.2 !important;
        text-align: center !important;
      }

      /* New white Cardio/Core frames. */

      html body #${ROOT_ID}
      .${ICON_CLASS} {
        box-sizing: border-box !important;
        display: grid !important;
        place-items: center !important;
        width: 39px !important;
        height: 39px !important;
        min-width: 39px !important;
        min-height: 39px !important;
        flex: 0 0 39px !important;
        padding: 7px !important;
        border: 1px solid #FFFFFF !important;
        border-radius: 12px !important;
        background: #101216 !important;
        color: #FFFFFF !important;
        box-shadow: none !important;
      }

      html body #${ROOT_ID}
      .${ICON_CLASS} svg {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        color: #FFFFFF !important;
        opacity: 1 !important;
      }

      /* Match values and descriptions across the row. */

      html body #${ROOT_ID}
      .mana-v993-metric-value {
        margin-top: 10px !important;
        line-height: 1.15 !important;
      }

      html body #${ROOT_ID}
      .mana-v993-metric-sub {
        margin-top: 7px !important;
        min-height: 30px !important;
        line-height: 1.4 !important;
      }

      /* Keep progress tracks aligned at card bottoms. */

      html body #${ROOT_ID}
      .mana-v993-metric .mana-v993-track {
        margin-top: auto !important;
        flex-shrink: 0 !important;
      }

      @media (max-width: 600px) {
        html body #${ROOT_ID}
        .mana-v993-metric-label {
          gap: 6px !important;
          min-height: 35px !important;
        }

        html body #${ROOT_ID}
        .${ICON_CLASS} {
          width: 35px !important;
          height: 35px !important;
          min-width: 35px !important;
          min-height: 35px !important;
          flex-basis: 35px !important;
          padding: 6px !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     ONLY ADD MISSING CARDIO AND CORE ICONS
     ============================================================ */

  function apply() {
    const root = document.getElementById(ROOT_ID);
    if (!root) return;

    const grid = root.querySelector("." + GRID_CLASS);
    if (!grid) return;

    grid.querySelectorAll(".mana-v993-metric").forEach(
      card => {
        const label = card.querySelector(
          ".mana-v993-metric-label"
        );

        if (!label) return;

        const text = label.textContent
          .trim()
          .toUpperCase();

        const type = /CARDIO/.test(text)
          ? "cardio"
          : /CORE/.test(text)
            ? "core"
            : "";

        if (!type) return;

        // Remove a decorative bullet from the label,
        // while preserving any existing child elements.

        Array.from(label.childNodes).forEach(node => {
          if (node.nodeType !== Node.TEXT_NODE) return;

          const clean = node.textContent.replace(
            /^[\s●•◉○]+/,
            ""
          );

          if (node.textContent !== clean) {
            node.textContent = clean;
          }
        });

        if (label.querySelector("." + ICON_CLASS)) {
          return;
        }

        const icon = document.createElement("span");
        icon.className = ICON_CLASS;
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML = ICONS[type];

        label.prepend(icon);
      }
    );
  }

  /* ============================================================
     STABLE SCHEDULER
     ============================================================ */

  let queued = false;

  function schedule() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      apply();
    });
  }

  /* ============================================================
     INITIALISE
     ============================================================ */

  function init() {
    installStyles();
    apply();

    const content = document.getElementById(
      "manaV83Content"
    );

    if (content && window.MutationObserver) {
      const observer = new MutationObserver(schedule);

      observer.observe(content, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;

      if (event.target.closest(
        "#manaV83Tabs, [data-v993-period]"
      )) {
        schedule();
      }
    }, true);

    [
      "mana:program-tab-change",
      "mana:workout-progress-change",
      "pageshow"
    ].forEach(name => {
      window.addEventListener(name, schedule);
    });

    console.log(
      "[Mana Strength] Progress alignment ready — " +
      BUILD
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      init,
      {once:true}
    );
  } else {
    init();
  }

})();

;