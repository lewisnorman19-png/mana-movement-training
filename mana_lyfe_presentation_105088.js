/* MANA MOVEMENT — ManaLyfe presentation bundle, build 105088.
 * Original source modules and execution order preserved.
 * Legacy sources retained for rollback; no data or tracking changes.
 */

/* SOURCE: mana_lyfe_targeted_finish_104600.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA LYFE TARGETED VISUAL FINISH
   BUILD 104600

   COMPLETE JAVASCRIPT FILE

   FIXES:
   - Silver borders on four Overview cards
   - White illustration frames
   - Remove top-right Profile button
   - Dark teal Support Chat card ONLY
   - White bottom navigation
   - Reset tab remains green

   PRESERVES:
   - Lyfe Sessions and saved records
   - Daily Routine
   - Reset breathing
   - Support Chat
   - Progress and Learning
   - Mana Strength and Mana28

   IMPORTANT:
   Load after 104580.
   Do NOT load the faulty 104590 file.
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104600";

  const SHELL_ID = "manaV83ProgramShell";
  const TITLE_ID = "manaV83Title";
  const TABS_ID = "manaV83Tabs";
  const CONTENT_ID = "manaV83Content";

  const STYLE_ID = "manaLyfeTargeted104600Style";
  const ACTIVE = "mana-lyfe-targeted-104600";
  const CHAT = "mana-lyfe-chat-card-104600";
  const RESET = "mana-lyfe-reset-tab-104600";
  const PROFILE = "mana-lyfe-profile-104600";

  if (window.MANA_LYFE_TARGETED_BUILD === BUILD) return;

  window.MANA_LYFE_TARGETED_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  function isLyfe() {
    const root = $(SHELL_ID);
    const title = $(TITLE_ID);

    if (!root || !title) return false;
    if (!root.classList.contains("open")) return false;

    const name = String(title.textContent || "")
      .replace(/\s+/g, " ")
      .trim()
      .toUpperCase();

    return name === "MANA LYFE" ||
           name === "MANA LIFE";
  }

  /* ============================================================
     STYLES — STRICTLY SCOPED TO MANA LYFE
     ============================================================ */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `

      /* ======================================
         REMOVE PROFILE
         ====================================== */

      #${SHELL_ID}.${ACTIVE}
      .${PROFILE} {
        display: none !important;
      }

      /* ======================================
         OVERVIEW CARD BACKGROUNDS AND BORDERS
         IMPORTANT: ONLY THESE FOUR CARDS
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .mana-v978-grid > .mana-v978-launch {
        background: #15171A !important;
        background-image: none !important;
        border: 1px solid #737B85 !important;
        border-radius: 17px !important;
        box-shadow: none !important;
        outline: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .mana-v978-grid > .mana-v978-launch::before {
        background: #FF7927 !important;
        background-image: none !important;
        border-color: transparent !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-icon {
        border: 1px solid #FFFFFF !important;
        background: #0B0D10 !important;
        box-shadow: none !important;
      }

      /* Text inside Overview cards */

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-title {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-text {
        color: #C1C6CE !important;
        -webkit-text-fill-color: #C1C6CE !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-label,
      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-arrow {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /* ======================================
         SUPPORT CHAT ONLY
         The class is assigned to the actual
         chat container by JavaScript.
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .${CHAT} {
        background:
          linear-gradient(
            145deg,
            #0D2429,
            #10272C
          ) !important;
        background-color: #0D2429 !important;
        border: 1px solid #27C6D7 !important;
        border-radius: 20px !important;
        box-shadow: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .${CHAT} h2,
      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .${CHAT} h3 {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .${CHAT} p {
        color: #C1D4D8 !important;
        -webkit-text-fill-color: #C1D4D8 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .${CHAT} .mana-v978-label,
      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .${CHAT} [class*="kicker"] {
        color: #27C6D7 !important;
        -webkit-text-fill-color: #27C6D7 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${CONTENT_ID}
      .${CHAT} button {
        background: #27C6D7 !important;
        background-image: none !important;
        color: #071317 !important;
        -webkit-text-fill-color: #071317 !important;
        border: 1px solid #27C6D7 !important;
        box-shadow: none !important;
      }

      /* ======================================
         BOTTOM TABS — WHITE
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} {
        background: #08090B !important;
        border-top: 1px solid #49515A !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .mana-v83-tab {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
        background: transparent !important;
        border: 1px solid transparent !important;
        box-shadow: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .mana-v83-tab * {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .mana-v83-tab::before {
        background: #737B85 !important;
        border-color: transparent !important;
      }

      /* Preserve detailed white artwork without
         turning its dark background solid white. */

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .mana-v83-tab img {
        filter: grayscale(1) brightness(1.8) !important;
        opacity: 1 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .mana-v83-tab.active {
        background: #20160F !important;
        border: 1px solid #FF7927 !important;
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .mana-v83-tab.active * {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .mana-v83-tab.active::before {
        background: #FF7927 !important;
      }

      /* ======================================
         RESET TAB — GREEN AT ALL TIMES
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .${RESET},
      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .${RESET} * {
        color: #36D483 !important;
        -webkit-text-fill-color: #36D483 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .${RESET}::before {
        background: #36D483 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .${RESET} img {
        filter:
          brightness(0)
          saturate(100%)
          invert(72%)
          sepia(48%)
          saturate(666%)
          hue-rotate(93deg)
          brightness(96%)
          contrast(89%) !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE}
      #${TABS_ID} .${RESET}.active {
        background: #143224 !important;
        border: 1px solid #36D483 !important;
      }

      /* ======================================
         MOBILE
         ====================================== */

      @media (max-width:600px) {
        html body
        #${SHELL_ID}.${ACTIVE}
        #${CONTENT_ID}
        .mana-v978-grid > .mana-v978-launch {
          border-radius: 15px !important;
        }
      }

    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     PROFILE — FIND ONLY THE HEADER BUTTON
     ============================================================ */

  function updateProfile(active) {
    const head = $(SHELL_ID)?.querySelector(
      ".mana-v83-head"
    );

    if (!head) return;

    head.querySelectorAll("button, a").forEach(button => {
      const label = String(
        button.textContent || ""
      ).trim().toUpperCase();

      const aria = String(
        button.getAttribute("aria-label") || ""
      ).toUpperCase();

      const isProfile =
        /\bPROFILE\b/.test(label) ||
        /\bPROFILE\b/.test(aria);

      if (isProfile) {
        button.classList.toggle(PROFILE, active);
      }
    });
  }

  /* ============================================================
     RESET — IDENTIFY EXISTING RESET NAV BUTTON
     ============================================================ */

  function updateResetTab(active) {
    const tabs = $(TABS_ID);
    if (!tabs) return;

    tabs.querySelectorAll(".mana-v83-tab").forEach(tab => {
      const text = String(
        tab.textContent || ""
      ).replace(/\s+/g, " ").trim().toUpperCase();

      const key = tab.dataset.v83Tab || "";

      const isReset =
        text === "RESET" ||
        key === "reset" ||
        (key === "reclaim" && text === "RESET");

      tab.classList.toggle(RESET, active && isReset);
    });
  }

  /* ============================================================
     SUPPORT CHAT — EXACT CARD DETECTION

     Find the "Need to talk something through?"
     heading, then select the smallest container
     containing that heading and its Open Chat button.

     Never select the Overview grid or launchpad.
     ============================================================ */

  function updateChat(active) {
    const content = $(CONTENT_ID);
    if (!content) return;

    content.querySelectorAll("." + CHAT).forEach(el => {
      el.classList.remove(CHAT);
    });

    if (!active) return;

    const headings = content.querySelectorAll(
      "h2, h3, h4, strong"
    );

    const target = Array.from(headings).find(el =>
      /need to talk something through/i.test(
        el.textContent || ""
      )
    );

    if (!target) return;

    let candidate = target.parentElement;

    while (
      candidate &&
      candidate !== content &&
      !candidate.classList.contains("mana-v978-launchpad")
    ) {
      const hasChatButton = Array.from(
        candidate.querySelectorAll("button, a")
      ).some(button =>
        /open chat/i.test(
          button.textContent || ""
        )
      );

      const includesGrid = Boolean(
        candidate.querySelector(".mana-v978-grid")
      );

      const isOverviewCard =
        candidate.classList.contains("mana-v978-launch");

      if (
        hasChatButton &&
        !includesGrid &&
        !isOverviewCard
      ) {
        candidate.classList.add(CHAT);
        return;
      }

      candidate = candidate.parentElement;
    }
  }

  /* ============================================================
     APPLY ONLY TO MANA LYFE
     ============================================================ */

  function apply() {
    const root = $(SHELL_ID);
    if (!root) return;

    const active = isLyfe();

    root.classList.toggle(ACTIVE, active);

    updateProfile(active);
    updateResetTab(active);

    if (active) {
      updateChat(true);
    }
  }

  /* ============================================================
     CONTROLLED REFRESH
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

    const root = $(SHELL_ID);

    if (root && window.MutationObserver) {
      const observer = new MutationObserver(schedule);

      // Observe newly rendered screens and navigation.
      // Do not observe attributes: our own classes change.

      observer.observe(root, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (!(event.target instanceof Element)) return;

        if (event.target.closest(
          "#manaV83Tabs, #manaV83ProgramShell"
        )) {
          schedule();
        }
      },
      true
    );

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    window.addEventListener("pageshow", schedule);

    console.log(
      "[ManaLyfe] Targeted finish ready — " + BUILD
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

/* SOURCE: mana_lyfe_overview_colours_104610.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — OVERVIEW COLOUR FINISH
   BUILD 104610

   COMPLETE JAVASCRIPT FILE

   FIXES:
   1. Four large Overview cards: white borders
   2. Small illustration frames: orange borders
   3. Top badge / yellow text: Mana orange

   PRESERVES:
   - Black Overview card backgrounds
   - Original white illustrations
   - Orange headings and links
   - Correct Support Chat styling
   - Runner and MANA LYFE header
   - Removed Profile button
   - White bottom tabs and green Reset
   - All functionality and saved data

   LOAD AFTER BUILD 104600
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104610";
  const STYLE_ID = "manaLyfeOverviewColours104610";

  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const ROOT =
    "#manaV83ProgramShell.mana-lyfe-targeted-104600";

  const CONTENT = "#manaV83Content";

  const WHITE = "#FFFFFF";
  const ORANGE = "#FF7927";
  const SILVER = "#C1C6CE";

  function install() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `

      /* ======================================
         LARGE OVERVIEW CARD BORDERS — WHITE
         ====================================== */

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-launchpad
      .mana-v978-grid
      > .mana-v978-launch {

        border: 1px solid ${WHITE} !important;
        border-color: ${WHITE} !important;

        background: #15171A !important;
        background-image: none !important;

        box-shadow: none !important;
        outline: none !important;
      }

      /* Preserve the small orange top accent. */

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-grid
      > .mana-v978-launch::before {

        background: ${ORANGE} !important;
        background-image: none !important;
      }

      /* ======================================
         SMALL ILLUSTRATION BOXES — ORANGE
         ====================================== */

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-launch
      .mana-v978-icon {

        border: 1px solid ${ORANGE} !important;

        border-top-color: ${ORANGE} !important;
        border-right-color: ${ORANGE} !important;
        border-bottom-color: ${ORANGE} !important;
        border-left-color: ${ORANGE} !important;

        background: #0B0D10 !important;
        background-image: none !important;

        box-shadow: none !important;
      }

      /* Keep white illustration artwork intact. */

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-icon img {

        opacity: 1 !important;
      }

      /* ======================================
         TOP BADGE — REMOVE OLD GOLD
         ====================================== */

      html body
      ${ROOT}
      ${CONTENT}
      #manaV1019ProgramBadge {

        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;

        border: 1px solid #59626C !important;

        background: #111317 !important;
        background-image: none !important;

        box-shadow: none !important;
      }

      /* ======================================
         TOP TEXT / KICKER — ORANGE
         ====================================== */

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-kicker {

        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      /* ======================================
         CARD LABELS / ACTIONS — ORANGE
         ====================================== */

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-label,

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-arrow {

        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      /* ======================================
         KEEP MAIN TITLES WHITE
         ====================================== */

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-title {

        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      /* ======================================
         KEEP DESCRIPTIONS SILVER
         ====================================== */

      html body
      ${ROOT}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-text {

        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

    `;

    document.head.appendChild(style);

    console.log(
      "[ManaLyfe] Overview colours ready — " + BUILD
    );
  }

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

/* SOURCE: mana_lyfe_border_fix_104620.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — OVERVIEW MOBILE REFINEMENT
   BUILD 104623

   COMPLETE FILE REPLACEMENT

   FILE:
   mana_lyfe_border_fix_104620.js

   FIXES:
   ------------------------------------------------------------
   1. Large Overview cards: clean white borders
   2. Small illustration frames: orange borders
   3. Remove decorative orange lines across card tops
   4. Keep original title sizes
   5. Keep original illustration sizes
   6. Make small orange labels more compact on mobile
   7. Give silver descriptions the full card width
   8. Keep two cards side by side on phones

   PRESERVES:
   ------------------------------------------------------------
   - Existing titles and typography
   - Original illustrations
   - Support Chat styling
   - Green Reset navigation
   - White navigation icons
   - Routine and Reset functionality
   - Mana Strength and Mana28
   - All saved data

   LOAD USING VERSION 104623
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104623";

  const STYLE_ID =
    "manaLyfeOverviewMobile104623";

  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const SHELL =
    "#manaV83ProgramShell.mana-lyfe-premium-104580";

  const CONTENT = "#manaV83Content";

  const WHITE = "#FFFFFF";
  const ORANGE = "#FF7927";
  const SILVER = "#C1C6CE";
  const CARD_BG = "#15171A";

  /* ============================================================
     INSTALL STYLES
     ============================================================ */

  function installStyles() {

    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `

      /* ======================================
         LARGE OVERVIEW CARDS
         ====================================== */

      html body
      ${SHELL}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-launch {

        border: 1.5px solid ${WHITE} !important;

        border-color: ${WHITE} !important;

        background: ${CARD_BG} !important;
        background-image: none !important;

        box-shadow: none !important;
      }

      /* Remove orange top stripes */

      html body
      ${SHELL}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-launch::before {

        display: none !important;
        content: none !important;

        background: none !important;
        background-image: none !important;
      }

      /* ======================================
         SMALL ILLUSTRATION FRAMES
         ====================================== */

      html body
      ${SHELL}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-launch
      .mana-v978-icon {

        border: 1.5px solid ${ORANGE} !important;

        border-color: ${ORANGE} !important;

        background: #0B0D10 !important;
        background-image: none !important;

        box-shadow: none !important;
      }

      /* Keep the original illustration artwork
         and its existing dimensions unchanged. */

      /* ======================================
         EXISTING COPY
         ====================================== */

      html body
      ${SHELL}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-copy {

        min-width: 0 !important;
      }

      html body
      ${SHELL}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-text {

        color: ${SILVER} !important;

        -webkit-text-fill-color:
          ${SILVER} !important;

        white-space: normal !important;
        overflow-wrap: break-word !important;
      }

      /* ======================================
         PHONE LAYOUT
         ====================================== */

      @media (max-width: 700px) {

        /* Keep two cards side by side */

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid {

          display: grid !important;

          grid-template-columns:
            repeat(2, minmax(0, 1fr)) !important;

          gap: 10px !important;
        }

        /* Stack artwork above the text */

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid
        .mana-v978-launch {

          display: flex !important;

          flex-direction: column !important;

          align-items: flex-start !important;

          justify-content: flex-start !important;

          gap: 10px !important;

          min-width: 0 !important;

          padding: 13px 11px !important;

          text-align: left !important;
        }

        /* Keep the existing illustration size.
           Only prevent it from shrinking. */

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid
        .mana-v978-icon {

          flex-shrink: 0 !important;

          align-self: flex-start !important;
        }

        /* Full-width copy container */

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid
        .mana-v978-copy {

          display: flex !important;

          flex-direction: column !important;

          align-items: flex-start !important;

          width: 100% !important;

          max-width: 100% !important;

          min-width: 0 !important;

          flex: 1 1 auto !important;
        }

        /* Compact orange category labels */

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid
        .mana-v978-label {

          font-size: 9px !important;

          line-height: 1.25 !important;

          letter-spacing: .04em !important;

          overflow-wrap: break-word !important;
        }

        /* IMPORTANT:
           No font-size, weight or line-height
           changes to .mana-v978-title.

           The approved title styling is retained.
        */

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid
        .mana-v978-title {

          max-width: 100% !important;

          white-space: normal !important;

          overflow-wrap: break-word !important;
        }

        /* Silver description uses full card width */

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid
        .mana-v978-text {

          display: block !important;

          width: 100% !important;

          max-width: 100% !important;

          min-width: 0 !important;

          margin-top: 9px !important;

          white-space: normal !important;

          overflow-wrap: break-word !important;
        }

        /* Orange action links */

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid
        .mana-v978-arrow {

          max-width: 100% !important;

          white-space: normal !important;

          overflow-wrap: break-word !important;
        }

      }

      /* ======================================
         SMALL PHONES
         ====================================== */

      @media (max-width: 380px) {

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid {

          gap: 8px !important;
        }

        html body
        ${SHELL}
        ${CONTENT}
        .mana-v978-grid
        .mana-v978-launch {

          padding: 11px 9px !important;
        }

        /* Titles and illustrations remain
           at their approved sizes. */

      }

      /* ======================================
         KEYBOARD ACCESSIBILITY
         ====================================== */

      html body
      ${SHELL}
      ${CONTENT}
      .mana-v978-grid
      .mana-v978-launch:focus-visible {

        outline: 2px solid ${ORANGE} !important;

        outline-offset: 3px !important;
      }

    `;

    document.head.appendChild(style);

    console.log(
      "[ManaLyfe] Overview mobile refinement — " +
      BUILD
    );
  }

  /* ============================================================
     INITIALISE
     ============================================================ */

  if (document.readyState === "loading") {

    document.addEventListener(
      "DOMContentLoaded",
      installStyles,
      { once: true }
    );

  } else {

    installStyles();

  }

})();

;

/* SOURCE: mana_lyfe_workouts_design_104632.js */
;
/* ============================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — WORKOUTS PREMIUM DESIGN
   BUILD 104632

   COMPLETE FILE: mana_lyfe_workouts_design_104632.js

   FIXES
   - Removes right-side completion tick
   - Keeps left completed number/tick orange
   - Restores workout whakataukī at bottom
   - Workout whakataukī styled orange
   - Green remains Reset only

   PRESERVES
   - Existing workout content
   - Week navigation
   - Completion state and saved data
   - Existing click handlers
   - Mana28 / Mana Strength / Daily Routine
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104632";
  const STYLE_ID = "manaLyfeWorkouts104632";
  const FOOTER_ID = "manaLyfeWorkoutWhakatauki104632";

  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;

  style.textContent = `
    /* ======================================
       MANA LYFE WORKOUTS — DESIGN TOKENS
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-root,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-session {

      --lyfe-orange: #FF7927;
      --lyfe-white: #FFFFFF;
      --lyfe-silver: #C1C6CE;
      --lyfe-surface: #15171A;
      --lyfe-surface-2: #211810;
      --lyfe-track: #383D44;
      --lyfe-border: #454B53;
    }

    /* ======================================
       WORKOUT PAGE INTRO
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-kicker,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-workout-category,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day-label {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-intro {
      border-bottom-color: #464B52 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-intro::after {
      background: #FF7927 !important;
      background-image: none !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-intro h2,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-week-title {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-intro p {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* ======================================
       FOUR-WEEK SELECTOR
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-weeks {
      background: #0A0B0D !important;
      border: 1px solid #454A51 !important;
      box-shadow: none !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-week {
      background: transparent !important;
      background-image: none !important;
      border: 1px solid transparent !important;
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
      box-shadow: none !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-week.active {
      background: #FF7927 !important;
      background-image: none !important;
      border-color: #FF7927 !important;
      color: #08090B !important;
      -webkit-text-fill-color: #08090B !important;
      box-shadow: none !important;
    }

    /* ======================================
       WEEK PROGRESS
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-week-progress {
      border: 1px solid #FF7927 !important;
      background: #20160F !important;
      background-image: none !important;
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    /* ======================================
       UNFINISHED WORKOUT CARDS
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day:not(.done) {
      border: 1px solid #FFFFFF !important;
      background: #15171A !important;
      background-image: none !important;
      box-shadow: none !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day::before {
      display: none !important;
      content: none !important;
      background: none !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day:not(.done) .mana-v980-number {
      border: 1px solid #FF7927 !important;
      background: #101216 !important;
      background-image: none !important;
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
      box-shadow: none !important;
    }

    /* ======================================
       COMPLETED WORKOUTS — ORANGE
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day.done {
      position: relative !important;
      border: 1.5px solid #FF7927 !important;
      border-color: #FF7927 !important;
      background: #211810 !important;
      background-image: none !important;
      box-shadow: none !important;
    }

    /* Left number / tick box */
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day.done .mana-v980-number {
      border: 1px solid #FF7927 !important;
      background: #FF7927 !important;
      background-image: none !important;
      color: #08090B !important;
      -webkit-text-fill-color: #08090B !important;
      box-shadow: none !important;
    }

    /* REMOVE right-side tick completely */
    html body.mana-lyfe-103170
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day.done::after,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day.done::after {
      display: none !important;
      content: none !important;
      background: none !important;
      border: 0 !important;
      box-shadow: none !important;
    }

    /* ======================================
       CARD HEADINGS AND DESCRIPTIONS
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-category,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day.done .mana-v980-category {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-title,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day.done .mana-v980-title {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-time {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-arrow {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    /* ======================================
       INDIVIDUAL WORKOUT SCREEN
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-back-week {
      background: #15171A !important;
      background-image: none !important;
      border: 1px solid #626973 !important;
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-workout-head {
      border-bottom-color: #454B53 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-workout-title {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-focus {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-duration {
      border: 1px solid #FF7927 !important;
      background: #20160F !important;
      background-image: none !important;
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    /* ======================================
       WORKOUT NOTES
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-note {
      border: 1px solid #535963 !important;
      background: #15171A !important;
      background-image: none !important;
      box-shadow: none !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-note::before {
      background: #FF7927 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-note-title {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-note-text {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* ======================================
       EXERCISES
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-exercises {
      border-top-color: #454B53 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-exercise {
      border-bottom-color: #454B53 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-exercise-name {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-exercise-detail {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* ======================================
       COMPLETE WORKOUT BUTTON
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-complete {
      background: #FF7927 !important;
      background-image: none !important;
      color: #08090B !important;
      -webkit-text-fill-color: #08090B !important;
      box-shadow: none !important;
    }

    /* ======================================
       SHARED FOOTER WHAKATAUKĪ
       If shared footer exists, make it orange.
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content #manaV985Whakatauki {
      display: block !important;
      visibility: visible !important;
      opacity: 1 !important;
      border-left: 3px solid #FF7927 !important;
      background: #15171A !important;
      background-image: none !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content #manaV985Whakatauki .mana-v985-footer-label {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content #manaV985Whakatauki strong {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content #manaV985Whakatauki span {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* ======================================
       FALLBACK WORKOUT WHAKATAUKĪ
       ====================================== */

    #${FOOTER_ID} {
      width: 100%;
      box-sizing: border-box;
      margin: 18px 0 28px;
      padding: 16px 17px;
      border-left: 3px solid #FF7927;
      border-radius: 0 15px 15px 0;
      background: linear-gradient(145deg,#151309,#0A0A0A);
    }

    #${FOOTER_ID} .mana-lyfe-workout-whakatauki-label {
      color: #FF7927;
      font-size: 9px;
      font-weight: 950;
      letter-spacing: .15em;
      text-transform: uppercase;
    }

    #${FOOTER_ID} strong {
      display: block;
      margin-top: 7px;
      color: #FF7927;
      font-size: 16px;
      font-weight: 900;
      line-height: 1.45;
    }

    #${FOOTER_ID} span {
      display: block;
      margin-top: 6px;
      color: #C1C6CE;
      font-size: 12px;
      line-height: 1.5;
    }

    /* ======================================
       ACCESSIBILITY
       ====================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-week:focus-visible,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-day:focus-visible,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-back-week:focus-visible,
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content .mana-v980-complete:focus-visible {
      outline: 2px solid #FF7927 !important;
      outline-offset: 3px !important;
    }

    /* ======================================
       MOBILE
       ====================================== */

    @media (max-width: 700px) {
      #manaV83ProgramShell.mana-lyfe-premium-104580
      #manaV83Content .mana-v980-week {
        min-width: 0 !important;
        padding: 0 3px !important;
      }

      #manaV83ProgramShell.mana-lyfe-premium-104580
      #manaV83Content .mana-v980-day,
      #manaV83ProgramShell.mana-lyfe-premium-104580
      #manaV83Content .mana-v980-copy {
        min-width: 0 !important;
      }

      #manaV83ProgramShell.mana-lyfe-premium-104580
      #manaV83Content .mana-v980-title {
        overflow-wrap: break-word !important;
      }
    }
  `;

  document.head.appendChild(style);

  function createFallbackWhakatauki() {
    const footer = document.createElement("div");
    footer.id = FOOTER_ID;

    footer.innerHTML = `
      <div class="mana-lyfe-workout-whakatauki-label">
        WHAKATAUKĪ
      </div>
      <strong>
        Mā te huruhuru te manu ka rere.
      </strong>
      <span>
        With feathers a bird can fly — small things build the strength to move forward.
      </span>
    `;

    return footer;
  }

  function ensureWorkoutWhakatauki() {
    const content = document.querySelector("#manaV83Content");
    if (!content) return;

    const title = document.getElementById("manaV83Title");
    const program = (title?.textContent || "").replace(/\s+/g,"").toUpperCase();
    if (program !== "MANALYFE" && program !== "MANALIFE") {
      content.querySelector("#" + FOOTER_ID)?.remove();
      return;
    }
    const existingSharedFooter = content.querySelector("#manaV985Whakatauki");
    if (existingSharedFooter) {
      content.querySelector("#" + FOOTER_ID)?.remove();
      existingSharedFooter.style.display = "block";
      existingSharedFooter.style.visibility = "visible";
      existingSharedFooter.style.opacity = "1";
      return;
    }

    const root = content.querySelector(".mana-v980-root");
    if (!root) return;

    const workoutCards = root.querySelectorAll(".mana-v980-day");
    if (workoutCards.length < 4) return;

    if (root.querySelector("#" + FOOTER_ID)) return;

    root.appendChild(createFallbackWhakatauki());
  }

  // Build 105096: observe only the program content, not the entire app.
  // The program shell is created lazily; tab-change events reconnect if needed.
  let observedWorkoutContent = null;
  let workoutFooterQueued = false;
  const observer = new MutationObserver(scheduleWorkoutFooter);

  function scheduleWorkoutFooter() {
    if (workoutFooterQueued) return;
    workoutFooterQueued = true;
    requestAnimationFrame(() => {
      workoutFooterQueued = false;
      ensureWorkoutWhakatauki();
    });
  }

  function connectWorkoutFooter() {
    const content = document.getElementById("manaV83Content");
    if (content !== observedWorkoutContent) {
      observer.disconnect();
      observedWorkoutContent = content;
      if (content) observer.observe(content, {
        childList: true,
        subtree: true
      });
    }
    scheduleWorkoutFooter();
  }

  window.addEventListener("mana:program-tab-change", connectWorkoutFooter);
  window.addEventListener("pageshow", connectWorkoutFooter);
  connectWorkoutFooter();

  console.log(
    "[ManaLyfe] Workouts polish " + BUILD
  );
})();

;

/* SOURCE: mana_lyfe_routine_tidy_104640.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — ROUTINE + RESET FINAL TIDY
   BUILD 104641

   COMPLETE FILE REPLACEMENT
   mana_lyfe_routine_tidy_104640.js

   FIXES:
   1. Keep single left-line whakatauki
   2. Hide duplicate bordered whakatauki
      in Daily Routine and Reset
   3. Reset Support Chat matches Overview:
      dark teal background, cyan border
   4. Support Chat button uses teal/cyan
   5. Reset button stays green

   PRESERVES:
   - Routine checklist and saved progress
   - Routine orange progress indicators
   - Workout styling and completion
   - Original whakatauki text
   - Reset breathing functionality
   - Support Chat click handler
   - Mana Strength and Mana28

   Visual styling only. No storage changes.
   ===================================================== */

(() => {
  "use strict";

  const BUILD = "104641";
  const STYLE_ID = "manaLyfeRoutineTidy104641";

  if (document.getElementById(STYLE_ID)) {
    return;
  }

  const style = document.createElement("style");
  style.id = STYLE_ID;

  style.textContent = `

    /* =====================================
       MANA LYFE COLOUR SYSTEM
       ===================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content {

      --lyfe-orange: #FF7927;
      --lyfe-white: #FFFFFF;
      --lyfe-silver: #C1C6CE;
      --lyfe-surface: #15171A;
      --lyfe-teal: #0D2429;
      --lyfe-cyan: #27C6D7;
    }

    /* =====================================
       DAILY ROUTINE INTRO
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-kicker {

      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-heading {

      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-intro {

      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       DAILY ROUTINE PROGRESS SUMMARY
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-summary {

      border: 1px solid #FFFFFF !important;
      border-radius: 18px !important;

      background: #15171A !important;
      background-image: none !important;

      box-shadow: none !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-count,

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-percent {

      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-track {

      background: #383D44 !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-fill {

      background: #FF7927 !important;
      background-image: none !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-date {

      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       DAILY ROUTINE HABIT CARDS
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-habit {

      border: 1px solid #FFFFFF !important;
      border-radius: 15px !important;

      background: #15171A !important;
      background-image: none !important;

      box-shadow: none !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-habit.done {

      border-color: #FF7927 !important;

      background: #201811 !important;
      background-image: none !important;
    }

    /* =====================================
       ORANGE CHECKBOXES
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-checkbox {

      accent-color: #FF7927 !important;
      cursor: pointer !important;
    }

    /* =====================================
       DAILY ROUTINE TEXT
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-name,

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-habit.done .ml140-name {

      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-detail {

      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       KEEP THE SINGLE LEFT-LINE WHAKATAUKI
       BOTH ROUTINE AND RESET
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaV985Whakatauki {

      border-left: 3px solid #FF7927 !important;

      background: #15171A !important;
      background-image: none !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaV985Whakatauki
    .mana-v985-footer-label {

      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaV985Whakatauki strong {

      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaV985Whakatauki span {

      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       REMOVE DUPLICATE BORDERED WHAKATAUKI

       The older Routine/Reset renderer adds
       .ml140-whakatauki.

       Hide only that older card.
       Keep the newer left-line footer.

       No other content is removed.
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeDailyRoutine103130
    .ml140-whakatauki,

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    .ml140-whakatauki {

      display: none !important;
    }

    /* =====================================
       RESET SUPPORT CHAT CARD

       MATCH THE OVERVIEW CHAT:
       DARK TEAL + CYAN BORDER

       Only the Support & Connection card.
       The Reset Now card is unaffected.
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    .ml140-reclaim-card.ml140-help {

      background:
        linear-gradient(
          145deg,
          #0D2429,
          #10272C
        ) !important;

      background-color: #0D2429 !important;

      border: 1px solid #27C6D7 !important;
      border-radius: 20px !important;

      box-shadow: none !important;
    }

    /* SUPPORT & CONNECTION heading */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    .ml140-help .ml140-card-title {

      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    /* Support Chat description */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    .ml140-help .ml140-card-text {

      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       SUPPORT CHAT BUTTON — TEAL/CYAN
       ===================================== */

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    #ml140OpenChat {

      background: #16414A !important;
      background-image: none !important;

      border: 1px solid #27C6D7 !important;

      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;

      box-shadow: none !important;
    }

    html body
    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    #ml140OpenChat:active {

      background: #205764 !important;
    }

    /* =====================================
       RESET NOW — GREEN UNCHANGED

       Preserve its existing colour, shape,
       breathing interaction and click handler.
       ===================================== */

    /* =====================================
       MOBILE — KEEP APPROVED SIZES
       ===================================== */

    @media (max-width: 600px) {

      html body
      #manaV83ProgramShell.mana-lyfe-premium-104580
      #manaV83Content
      #manaLyfeDailyRoutine103130
      .ml140-habit {

        gap: 12px !important;
      }

      html body
      #manaV83ProgramShell.mana-lyfe-premium-104580
      #manaV83Content
      #manaLyfeDailyRoutine103130
      .ml140-copy {

        min-width: 0 !important;
        flex: 1 1 auto !important;
      }

      html body
      #manaV83ProgramShell.mana-lyfe-premium-104580
      #manaV83Content
      #manaLyfeDailyRoutine103130
      .ml140-detail {

        overflow-wrap: break-word !important;
      }

      html body
      #manaV83ProgramShell.mana-lyfe-premium-104580
      #manaV83Content
      #manaLyfeReclaim103140
      .ml140-reclaim-card.ml140-help {

        border-radius: 17px !important;
      }

    }

  `;

  document.head.appendChild(style);

  console.log(
    "[ManaLyfe] Routine + Reset tidy " + BUILD
  );

})();

;

/* SOURCE: mana_lyfe_reset_colours_104650.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — RESET + CHAT FINAL COLOURS
   BUILD 104652

   COMPLETE FILE REPLACEMENT:
   mana_lyfe_reset_colours_104650.js

   FINISHES:
   - More Support heading orange
   - Support numbers and link borders orange
   - Selected Reset options orange
   - Completion summaries orange
   - Chat dark teal / cyan
   - Reset breathing circle remains green

   No data, navigation, chat or timer changes.
   Mana Strength and Mana28 unaffected.
   ===================================================== */

(() => {
  "use strict";

  const BUILD = "104652";
  const STYLE_ID = "manaLyfeResetColours104652";

  if (document.getElementById(STYLE_ID)) return;

  const style = document.createElement("style");
  style.id = STYLE_ID;

  style.textContent = `

    /* =====================================
       RESET ENTRY SCREEN
       ===================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140 .ml140-kicker {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140 .ml140-heading {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140 .ml140-intro {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    .ml140-reclaim-card:not(.ml140-help) {
      border: 1px solid #FFFFFF !important;
      background: #15171A !important;
      background-image: none !important;
      box-shadow: none !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    .ml140-reclaim-card:not(.ml140-help)
    .ml140-card-title {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content
    #manaLyfeReclaim103140
    .ml140-reclaim-card:not(.ml140-help)
    .ml140-card-text {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       MAIN RESET BUTTON — GREEN
       ===================================== */

    #manaV83ProgramShell.mana-lyfe-premium-104580
    #manaV83Content #ml140OpenReset {
      border-color: #55D98B !important;
      background: #164B30 !important;
      background-image: none !important;
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    /* =====================================
       GUIDED RESET HEADER
       ===================================== */

    #manaV936ResetModal .mana-v936-head-kicker,
    #manaV936ResetModal .mana-v936-step-kicker {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV936ResetModal .mana-v936-head-title,
    #manaV936ResetModal .mana-v936-step h2 {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV936ResetModal .mana-v936-head-sub,
    #manaV936ResetModal .mana-v936-step > p {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       RESET PROGRESS
       ===================================== */

    #manaV936ResetModal
    .mana-v936-progress-track {
      background: #383D44 !important;
    }

    #manaV936ResetModal
    .mana-v936-progress-fill {
      background: #FF7927 !important;
      background-image: none !important;
    }

    /* =====================================
       GUIDED RESET WHAKATAUKI
       ===================================== */

    #manaV936ResetModal
    #manaV937ResetWhakatauki {
      border-left: 4px solid #FF7927 !important;
      background: #15171A !important;
      background-image: none !important;
    }

    #manaV936ResetModal
    #manaV937ResetWhakatauki .mana-v937-label,
    #manaV936ResetModal
    #manaV937ResetWhakatauki strong {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV936ResetModal
    #manaV937ResetWhakatauki span {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       UNSELECTED RESET OPTIONS
       ===================================== */

    #manaV936ResetModal
    .mana-v936-option:not(.selected) {
      border: 1px solid #454B53 !important;
      background: #101216 !important;
      background-image: none !important;
    }

    #manaV936ResetModal
    .mana-v936-option:not(.selected) strong {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV936ResetModal
    .mana-v936-option span {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       SELECTED RESET OPTIONS — ORANGE
       ===================================== */

    html body #manaV936ResetModal
    .mana-v936-option.selected,
    html body #manaV936ResetModal
    [data-v936-emotion].selected,
    html body #manaV936ResetModal
    [data-v936-movement].selected,
    html body #manaV936ResetModal
    [data-v936-action].selected {
      border: 2px solid #FF7927 !important;
      border-color: #FF7927 !important;
      background: #392013 !important;
      background-image: none !important;
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
      box-shadow: none !important;
    }

    html body #manaV936ResetModal
    .mana-v936-option.selected strong,
    html body #manaV936ResetModal
    [data-v936-emotion].selected strong,
    html body #manaV936ResetModal
    [data-v936-movement].selected strong,
    html body #manaV936ResetModal
    [data-v936-action].selected strong {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    /* =====================================
       COMPLETION ACTIONS
       ===================================== */

    #manaV936ResetModal
    .mana-v936-primary:not(#manaV936BreathStart) {
      background: #FF7927 !important;
      background-image: none !important;
      color: #08090B !important;
      -webkit-text-fill-color: #08090B !important;
      box-shadow: none !important;
    }

    #manaV936ResetModal .mana-v936-secondary {
      border: 1px solid #626973 !important;
      background: #15171A !important;
      background-image: none !important;
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV936ResetModal .mana-v936-complete,
    #manaV936ResetModal .mana-v936-quote {
      border: 1px solid #FF7927 !important;
      background: #15171A !important;
      background-image: none !important;
    }

    #manaV936ResetModal
    .mana-v936-complete strong,
    #manaV936ResetModal .mana-v936-quote {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV936ResetModal .mana-v936-complete p {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* =====================================
       COMPLETION SUMMARY VALUES
       ===================================== */

    html body #manaV936ResetModal
    #manaV937ResetSummary
    .mana-v937-summary-item {
      background: #101216 !important;
      border: 1px solid #535963 !important;
      box-shadow: none !important;
    }

    html body #manaV936ResetModal
    #manaV937ResetSummary span {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    html body #manaV936ResetModal
    #manaV937ResetSummary strong {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    #manaV937ResetProgressCard
    .mana-v937-progress-kicker,
    #manaV937ResetProgressCard
    .mana-v937-reset-stat strong,
    #manaV937ResetProgressCard
    .mana-v937-last-reset strong {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    /* =====================================
       BREATHING CIRCLE — GREEN / WHITE
       ===================================== */

    #manaV936ResetModal #manaV936BreathStart {
      border-color: #55D98B !important;
      background: #164B30 !important;
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV936ResetModal
    #manaV936BreathStart .mrs-seconds,
    #manaV936ResetModal
    #manaV936BreathStart .mrs-phase,
    #manaV936ResetModal
    #manaV936BreathStart .mrs-complete {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    #manaV936ResetModal
    #manaV936BreathStart .mrs-instruction {
      color: #E0F5E8 !important;
      -webkit-text-fill-color: #E0F5E8 !important;
    }

    /* =====================================
       MANA LYFE SUPPORT CHAT — TEAL/CYAN
       ===================================== */

    html body
    #manaV95ChatModal.mana-v935-life-mode
    .mana-v950-header {
      background: #0D2429 !important;
      background-image: none !important;
      border-bottom: 1px solid #27C6D7 !important;
    }

    html body
    #manaV95ChatModal.mana-v935-life-mode
    .mana-v950-header-kicker {
      color: #27C6D7 !important;
      -webkit-text-fill-color: #27C6D7 !important;
    }

    html body
    #manaV95ChatModal.mana-v935-life-mode
    .mana-v950-header-title {
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    html body
    #manaV95ChatModal.mana-v935-life-mode
    .mana-v950-header-sub {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    html body
    #manaV95ChatModal.mana-v935-life-mode
    .mana-v950-compose {
      background: #0D2429 !important;
      background-image: none !important;
      border-top: 1px solid #27C6D7 !important;
    }

    html body
    #manaV95ChatModal.mana-v935-life-mode
    #manaV95Input {
      border-color: #535963 !important;
      background: #101216 !important;
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    html body
    #manaV95ChatModal.mana-v935-life-mode
    #manaV95Input:focus {
      border-color: #27C6D7 !important;
      outline: none !important;
      box-shadow:
        0 0 0 2px rgba(39,198,215,.14)
        !important;
    }

    html body
    #manaV95ChatModal.mana-v935-life-mode
    #manaV95Send {
      border: 1px solid #27C6D7 !important;
      background: #27C6D7 !important;
      background-image: none !important;
      color: #071B20 !important;
      -webkit-text-fill-color: #071B20 !important;
      box-shadow: none !important;
    }

    html body
    #manaV95ChatModal.mana-v935-life-mode
    .mana-v935-quick-btn {
      border-color: #27C6D7 !important;
      background: #16414A !important;
      background-image: none !important;
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
    }

    /* =====================================
       MORE SUPPORT — FINAL GOLD REMOVAL

       Exact section:
       #manaLyfeMoreSupport103140

       Only the ManaLyfe support contacts.
       Keep existing contact links functional.
       ===================================== */

    html body
    #manaLyfeMoreSupport103140 {
      border-top: 1px solid #454B53 !important;
      background: #08090B !important;
      color: #C1C6CE !important;
    }

    /* MORE SUPPORT heading */

    html body
    #manaLyfeMoreSupport103140 h3 {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    /* Description below the heading */

    html body
    #manaLyfeMoreSupport103140 p {
      color: #C1C6CE !important;
      -webkit-text-fill-color: #C1C6CE !important;
    }

    /* Lifeline, Beyond Blue and other links */

    html body
    #manaLyfeMoreSupport103140
    .ml140-link {
      border: 1px solid #FF7927 !important;
      background: #15171A !important;
      background-image: none !important;
      border-radius: 11px !important;
      color: #FFFFFF !important;
      -webkit-text-fill-color: #FFFFFF !important;
      box-shadow: none !important;
    }

    /* Phone numbers — orange, not yellow */

    html body
    #manaLyfeMoreSupport103140
    .ml140-link strong {
      color: #FF7927 !important;
      -webkit-text-fill-color: #FF7927 !important;
    }

    /* =====================================
       ACCESSIBLE FOCUS
       ===================================== */

    #manaV936ResetModal
    .mana-v936-option:focus-visible,
    #manaV936ResetModal
    .mana-v936-primary:focus-visible,
    #manaV936ResetModal
    .mana-v936-secondary:focus-visible {
      outline: 2px solid #FF7927 !important;
      outline-offset: 3px !important;
    }

    #manaV936ResetModal
    #manaV936BreathStart:focus-visible {
      outline: 2px solid #55D98B !important;
      outline-offset: 4px !important;
    }

    #manaLyfeMoreSupport103140
    .ml140-link:focus-visible {
      outline: 2px solid #FF7927 !important;
      outline-offset: 3px !important;
    }

  `;

  document.head.appendChild(style);

  console.log(
    "[ManaLyfe] Reset + Chat colour finish " + BUILD
  );

})();

;

/* SOURCE: mana_lyfe_learning_finish_104660.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — LEARNING FINAL COLOUR TIDY
   BUILD 104661

   COMPLETE FILE REPLACEMENT:
   mana_lyfe_learning_finish_104660.js

   FIXES:
   - Everyday Māori phrases orange
   - More Te Reo words and sentences orange
   - English translations silver
   - Learning arrows orange
   - Charcoal backgrounds
   - White/silver card borders

   PRESERVES:
   - All Learning content and translations
   - Existing accordion functionality
   - Original typography and spacing
   - Mobile layout
   - All other Mana Movement screens

   No data or navigation changes.
   ===================================================== */

(() => {
  "use strict";

  const BUILD = "104661";
  const STYLE_ID = "manaLyfeLearningFinish104661";
  const MORE_REO_CLASS = "mana-lyfe-more-reo-104661";

  if (document.getElementById(STYLE_ID)) return;

  const SHELL =
    "#manaV83ProgramShell.mana-lyfe-premium-104580";

  const CONTENT = "#manaV83Content";

  const ORANGE = "#FF7927";
  const WHITE = "#FFFFFF";
  const SILVER = "#C1C6CE";

  const style = document.createElement("style");
  style.id = STYLE_ID;

  style.textContent = `

    /* =====================================
       LEARNING PANELS
       ===================================== */

    ${SHELL} ${CONTENT}
    .mana-v984-panel {
      background: #15171A !important;
      background-image: none !important;
      border: 1px solid #626973 !important;
      box-shadow: none !important;
    }

    ${SHELL} ${CONTENT}
    .mana-v984-small-label {
      color: ${ORANGE} !important;
      -webkit-text-fill-color: ${ORANGE} !important;
    }

    /* =====================================
       TE REO MĀORI — EVERYDAY
       ===================================== */

    ${SHELL} ${CONTENT}
    .mana-v984-phrase {
      background: #090B0D !important;
      background-image: none !important;
      border: 1px solid #454B53 !important;
      box-shadow: none !important;
    }

    ${SHELL} ${CONTENT}
    .mana-v984-phrase strong {
      color: ${ORANGE} !important;
      -webkit-text-fill-color: ${ORANGE} !important;
    }

    ${SHELL} ${CONTENT}
    .mana-v984-phrase span {
      color: ${SILVER} !important;
      -webkit-text-fill-color: ${SILVER} !important;
    }

    /* =====================================
       LEARNING ACCORDIONS
       ===================================== */

    ${SHELL} ${CONTENT}
    .mana-v984-accordion {
      background: #15171A !important;
      background-image: none !important;
      border: 1px solid #626973 !important;
      box-shadow: none !important;
    }

    ${SHELL} ${CONTENT}
    .mana-v984-accordion > button strong {
      color: ${WHITE} !important;
      -webkit-text-fill-color: ${WHITE} !important;
    }

    ${SHELL} ${CONTENT}
    .mana-v984-accordion > button span {
      color: ${ORANGE} !important;
      -webkit-text-fill-color: ${ORANGE} !important;
    }

    ${SHELL} ${CONTENT}
    .mana-v984-accordion-body {
      color: ${SILVER} !important;
      -webkit-text-fill-color: ${SILVER} !important;
    }

    /* =====================================
       MORE TE REO — WORDS + SENTENCES

       Scope these rules to the specific
       More Te Reo panel, identified below.
       ===================================== */

    ${SHELL} ${CONTENT}
    .${MORE_REO_CLASS} {
      background: #15171A !important;
      border-color: #626973 !important;
    }

    ${SHELL} ${CONTENT}
    .${MORE_REO_CLASS}
    :is(
      strong,
      b,
      td:first-child,
      th:first-child,
      [class*="word"],
      [class*="maori"]
    ) {
      color: ${ORANGE} !important;
      -webkit-text-fill-color: ${ORANGE} !important;
    }

    ${SHELL} ${CONTENT}
    .${MORE_REO_CLASS}
    :is(
      td:nth-child(2),
      [class*="translation"],
      [class*="english"]
    ) {
      color: ${SILVER} !important;
      -webkit-text-fill-color: ${SILVER} !important;
    }

    /* Keep the section heading orange */

    ${SHELL} ${CONTENT}
    .${MORE_REO_CLASS}
    .mana-v984-small-label {
      color: ${ORANGE} !important;
      -webkit-text-fill-color: ${ORANGE} !important;
    }

    /* =====================================
       ACCESSIBILITY
       ===================================== */

    ${SHELL} ${CONTENT}
    .mana-v984-accordion > button:focus-visible {
      outline: 2px solid ${ORANGE} !important;
      outline-offset: 3px !important;
    }

  `;

  document.head.appendChild(style);

  /* =========================================
     IDENTIFY THE MORE TE REO SECTION

     Older Learning content may use a
     different panel class. Rather than
     changing every Learning card, identify
     this panel by its existing heading.

     No content is replaced or rewritten.
     ========================================= */

  function markMoreTeReo() {
    const shell = document.querySelector(SHELL);
    const content = document.querySelector(CONTENT);

    if (!shell || !content) return;

    const elements = content.querySelectorAll(
      "div, span, h2, h3, h4, p, strong"
    );

    for (const element of elements) {
      if (element.children.length > 0) continue;

      const heading = (element.textContent || "")
        .replace(/\s+/g, " ")
        .trim()
        .toUpperCase();

      if (
        !heading.includes("MORE TE REO") ||
        !heading.includes("WORDS")
      ) {
        continue;
      }

      const panel = element.closest(
        ".mana-v984-panel, " +
        "section, article, " +
        "[class*='panel'], " +
        "[class*='card']"
      ) || element.parentElement?.parentElement;

      if (
        !panel ||
        panel === content ||
        panel === shell ||
        !content.contains(panel)
      ) {
        continue;
      }

      panel.classList.add(MORE_REO_CLASS);
      break;
    }
  }

  /* =========================================
     INITIALISE AFTER CONTENT RENDERS
     ========================================= */

  let queued = false;

  function scheduleUpdate() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      markMoreTeReo();
    });
  }

  function init() {
    markMoreTeReo();

    const content =
      document.getElementById("manaV83Content");

    if (content) {
      const observer = new MutationObserver(
        scheduleUpdate
      );

      observer.observe(content, {
        childList: true,
        subtree: true
      });
    }

    console.log(
      "[ManaLyfe] Learning colours " + BUILD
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

;