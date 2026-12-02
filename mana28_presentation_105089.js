/* MANA MOVEMENT — Mana28 presentation bundle, build 105089.
 * Original source module boundaries and execution order retained.
 * Fuel/progress synchronization remains separate. Legacy sources retained for rollback.
 */

/* SOURCE: mana28_overview_orange_104410.js */
;

/* ============================================================
   MANA MOVEMENT — MANA28 OVERVIEW
   BUILD 104412

   COMPLETE REPLACEMENT:
   mana28_overview_orange_104410.js

   Order:
   1. Four Overview tiles
   2. 28-day Progress
   3. Coach Chat

   Uses existing Coach Chat and completion storage.
   No changes to other programs or database.
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104412";
  const STYLE_ID = "mana28-overview-orange-104412-style";
  const BAR_ID = "mana28-overview-orange-104410-progress";
  const CHAT_ID = "mana28OverviewCoachChat104411";
  const PROGRAM_KEY = "mana-v973-mana28-state";
  const TOTAL_DAYS = 28;

  if (window.MANA28_OVERVIEW_ORANGE_BUILD === BUILD) {
    return;
  }

  window.MANA28_OVERVIEW_ORANGE_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  function isMana28Overview() {
    const shell = $("manaV83ProgramShell");
    const title = String(
      $("manaV83Title")?.textContent || ""
    ).trim().toUpperCase();

    const selected = document.querySelector(
      "#manaV83Tabs .mana-v83-tab.active"
    )?.dataset?.v83Tab;

    return Boolean(
      shell?.classList.contains("open") &&
      /^MANA\s*28\b/.test(title) &&
      selected === "overview"
    );
  }

  function progressData() {
    let state = {};

    try {
      state = JSON.parse(
        localStorage.getItem(PROGRAM_KEY) || "{}"
      ) || {};
    } catch (_) {
      state = {};
    }

    const raw = Array.isArray(state.completed)
      ? state.completed
      : [];

    const completedDays = [
      ...new Set(
        raw.map(Number).filter(
          day =>
            Number.isInteger(day) &&
            day >= 1 &&
            day <= TOTAL_DAYS
        )
      )
    ];

    const count = completedDays.length;
    const percentage = Math.round(
      count / TOTAL_DAYS * 100
    );

    const day = count === 0
      ? 1
      : Math.max(...completedDays);

    return { count, percentage, day };
  }

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      /* Existing four-tile Overview */

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-grid {
        display:grid!important;
        grid-template-columns:
          repeat(2,minmax(0,1fr))!important;
        gap:12px!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-launch {
        min-width:0!important;
        min-height:150px!important;
        padding:15px 12px!important;
        display:flex!important;
        flex-direction:column!important;
        align-items:flex-start!important;
        gap:9px!important;
        background:#15171A!important;
        background-image:none!important;
        border:1px solid #4C5157!important;
        border-radius:17px!important;
        box-shadow:none!important;
        color:#FFFFFF!important;
        text-align:left!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-launch::before {
        background:linear-gradient(
          90deg,transparent,#FF7927,transparent
        )!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-icon {
        width:43px!important;
        height:43px!important;
        flex:0 0 43px!important;
        border-radius:12px!important;
        border:1px solid #FF7927!important;
        background:rgba(255,121,39,.12)!important;
        color:#FF9A58!important;
        -webkit-text-fill-color:#FF9A58!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-copy {
        width:100%!important;
        min-width:0!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-label {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font-size:10px!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-title {
        margin-top:5px!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font-size:clamp(16px,4vw,21px)!important;
        line-height:1.16!important;
        overflow-wrap:anywhere;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-text {
        display:none!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-arrow {
        margin-top:8px!important;
        color:#FF9A58!important;
        -webkit-text-fill-color:#FF9A58!important;
        font-size:10px!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-intro {
        border-color:#343A42!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-intro::after {
        background:#FF7927!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-kicker {
        color:#FF9A58!important;
        -webkit-text-fill-color:#FF9A58!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-intro h2 {
        color:#FFFFFF!important;
      }

      #manaV83Content
      .mana28-orange-overview
      .mana-v978-intro p {
        color:#BFC5CD!important;
      }

      /* 28-day progress — first full-width card */

      #${BAR_ID} {
        box-sizing:border-box;
        width:100%;
        margin:16px 0 8px;
        padding:17px 18px;
        border-radius:18px;
        background:#15171A;
        border:1px solid #4C5157;
        box-shadow:0 10px 24px rgba(0,0,0,.15);
        color:#FFFFFF;
      }

      #${BAR_ID} .mana28-progress-top {
        display:flex;
        justify-content:space-between;
        align-items:flex-start;
        gap:14px;
      }

      #${BAR_ID} .mana28-progress-eyebrow {
        display:block;
        font-size:11px;
        font-weight:850;
        letter-spacing:.11em;
        color:#C1C6CE;
      }

      #${BAR_ID} .mana28-progress-day {
        display:block;
        margin-top:5px;
        font-size:19px;
        line-height:1.2;
        font-weight:850;
      }

      #${BAR_ID} .mana28-progress-percent {
        color:#FF892F;
        font-size:26px;
        font-weight:900;
        line-height:1;
        font-variant-numeric:tabular-nums;
      }

      #${BAR_ID} .mana28-progress-track {
        height:10px;
        width:100%;
        margin-top:16px;
        border-radius:999px;
        background:#383C42;
        overflow:hidden;
      }

      #${BAR_ID} .mana28-progress-fill {
        height:100%;
        width:0%;
        border-radius:inherit;
        background:linear-gradient(
          90deg,#F46A20,#FF9A45
        );
        transition:width .24s ease-out;
      }

      #${BAR_ID} .mana28-progress-foot {
        display:flex;
        justify-content:space-between;
        flex-wrap:wrap;
        gap:8px;
        margin-top:10px;
        font-size:11px;
        color:#C1C6CE;
      }

      /* Coach Chat — directly below Progress */

      #manaV83Content
      .mana28-orange-overview
      #${CHAT_ID} {
        display:flex!important;
        flex-direction:row!important;
        align-items:center!important;
        gap:16px!important;
        width:100%!important;
        min-width:0!important;
        min-height:110px!important;
        margin:14px 0 8px!important;
        padding:17px 20px!important;
        border:1px solid #20CDD4!important;
        border-radius:20px!important;
        background:#102024!important;
        background-image:none!important;
        box-shadow:none!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        text-align:left!important;
        cursor:pointer!important;
        box-sizing:border-box!important;
      }

      #${CHAT_ID} .mana28-chat-icon {
        display:grid!important;
        place-items:center!important;
        width:54px!important;
        height:54px!important;
        flex:0 0 54px!important;
        border:1px solid #20CDD4!important;
        border-radius:15px!important;
        color:#20CDD4!important;
        font:900 26px/1 system-ui,sans-serif!important;
      }

      #${CHAT_ID} .mana28-chat-copy {
        display:flex!important;
        flex-direction:column!important;
        flex:1!important;
        min-width:0!important;
        gap:4px!important;
      }

      #${CHAT_ID} .mana28-chat-label {
        color:#20CDD4!important;
        font:900 11px/1.2 system-ui,sans-serif!important;
        letter-spacing:.13em!important;
      }

      #${CHAT_ID} .mana28-chat-title {
        color:#FFFFFF!important;
        font:900 22px/1.15 system-ui,sans-serif!important;
      }

      #${CHAT_ID} .mana28-chat-description {
        color:#C1C6CE!important;
        font:500 13px/1.45 system-ui,sans-serif!important;
      }

      #${CHAT_ID} .mana28-chat-arrow {
        margin-left:auto!important;
        color:#20CDD4!important;
        font:900 25px/1 system-ui,sans-serif!important;
      }

      #${CHAT_ID}:focus-visible {
        outline:2px solid #20CDD4!important;
        outline-offset:3px!important;
      }

      @media(max-width:430px) {
        #manaV83Content
        .mana28-orange-overview
        .mana-v978-grid {
          gap:9px!important;
        }

        #manaV83Content
        .mana28-orange-overview
        .mana-v978-launch {
          min-height:131px!important;
          padding:12px 10px!important;
        }

        #manaV83Content
        .mana28-orange-overview
        .mana-v978-icon {
          width:38px!important;
          height:38px!important;
          flex-basis:38px!important;
        }

        #manaV83Content
        .mana28-orange-overview
        #${CHAT_ID} {
          padding:14px!important;
          gap:11px!important;
          min-height:100px!important;
        }

        #${CHAT_ID} .mana28-chat-icon {
          width:43px!important;
          height:43px!important;
          flex-basis:43px!important;
          font-size:23px!important;
        }

        #${CHAT_ID} .mana28-chat-title {
          font-size:19px!important;
        }

        #${CHAT_ID} .mana28-chat-description {
          font-size:11px!important;
        }

        #${BAR_ID} {
          padding:15px;
        }

        #${BAR_ID} .mana28-progress-day {
          font-size:17px;
        }
      }

      @media(prefers-reduced-motion:reduce) {
        #${BAR_ID} .mana28-progress-fill {
          transition:none;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function createProgressCard() {
    const section = document.createElement("section");
    section.id = BAR_ID;

    section.setAttribute(
      "aria-label",
      "Mana28 challenge completion"
    );

    section.innerHTML = `
      <div class="mana28-progress-top">
        <div>
          <span class="mana28-progress-eyebrow">
            YOUR 28-DAY PROGRESS
          </span>
          <strong
            class="mana28-progress-day"
            data-m28-day
          >Day 1 of 28</strong>
        </div>

        <strong
          class="mana28-progress-percent"
          data-m28-pct
        >0%</strong>
      </div>

      <div
        class="mana28-progress-track"
        role="progressbar"
        aria-label="Completed Mana28 program days"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
      >
        <div
          class="mana28-progress-fill"
          data-m28-fill
        ></div>
      </div>

      <div class="mana28-progress-foot">
        <span data-m28-count>
          0 of 28 days completed
        </span>
        <span>MOVE WITH PURPOSE</span>
      </div>
    `;

    return section;
  }

  function updateProgress(card) {
    const {count, percentage, day} = progressData();

    const setText = (selector, value) => {
      const el = card.querySelector(selector);
      if (el && el.textContent !== value) {
        el.textContent = value;
      }
    };

    setText("[data-m28-day]", `Day ${day} of 28`);
    setText("[data-m28-pct]", `${percentage}%`);
    setText(
      "[data-m28-count]",
      `${count} of 28 days completed`
    );

    const bar = card.querySelector(
      '[role="progressbar"]'
    );

    if (
      bar &&
      bar.getAttribute("aria-valuenow") !==
        String(percentage)
    ) {
      bar.setAttribute(
        "aria-valuenow",
        String(percentage)
      );
    }

    const fill = card.querySelector(
      "[data-m28-fill]"
    );

    if (
      fill &&
      fill.style.width !== `${percentage}%`
    ) {
      fill.style.width = `${percentage}%`;
    }
  }

  function createChatCard() {
    const button = document.createElement("button");
    button.id = CHAT_ID;
    button.type = "button";

    button.setAttribute(
      "aria-label",
      "Open Coach Chat"
    );

    button.innerHTML = `
      <span
        class="mana28-chat-icon"
        aria-hidden="true"
      >☏</span>

      <span class="mana28-chat-copy">
        <span class="mana28-chat-label">
          COACHING
        </span>

        <span class="mana28-chat-title">
          Chat
        </span>

        <span class="mana28-chat-description">
          Message your coach, ask questions
          and get ongoing support.
        </span>
      </span>

      <span
        class="mana28-chat-arrow"
        aria-hidden="true"
      >›</span>
    `;

    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();

      if (
        typeof window.openManaStrengthClientChat ===
        "function"
      ) {
        window.openManaStrengthClientChat();
      } else {
        console.warn(
          "[Mana28] Coach Chat unavailable."
        );
        window.alert(
          "Coach Chat is not available. Please reload and try again."
        );
      }
    });

    return button;
  }

  /* ========================================
     OVERVIEW REFRESH

     The only layout change is the order:
     grid → Progress → Chat.
     ======================================== */

  function refresh() {
    if (!isMana28Overview()) return;

    const holder = $("manaV83Content");

    const launchpad = holder?.querySelector(
      ".mana-v978-launchpad"
    );

    const grid = launchpad?.querySelector(
      ".mana-v978-grid"
    );

    if (!launchpad || !grid) return;

    launchpad.classList.add(
      "mana28-orange-overview"
    );

    let progress = launchpad.querySelector(
      `#${BAR_ID}`
    );

    if (!progress) {
      progress = createProgressCard();
    }

    if (progress.previousElementSibling !== grid) {
      grid.insertAdjacentElement(
        "afterend",
        progress
      );
    }

    let chat = launchpad.querySelector(
      `#${CHAT_ID}`
    );

    if (!chat) {
      chat = createChatCard();
    }

    if (chat.previousElementSibling !== progress) {
      progress.insertAdjacentElement(
        "afterend",
        chat
      );
    }

    updateProgress(progress);
  }

  let refreshTimer = null;

  function refreshSoon() {
    if (refreshTimer !== null) return;

    refreshTimer = setTimeout(() => {
      refreshTimer = null;
      refresh();
    }, 90);
  }

  function init() {
    installStyles();
    refreshSoon();

    const holder = $("manaV83Content");

    if (holder && window.MutationObserver) {
      const observer = new MutationObserver(
        refreshSoon
      );

      observer.observe(holder, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (!(event.target instanceof Element)) {
          return;
        }

        if (
          event.target.closest(
            "#manaV83Tabs," +
            "#manaV80Mana28," +
            "#manaV83Content"
          )
        ) {
          refreshSoon();
        }
      },
      true
    );

    window.addEventListener(
      "storage",
      event => {
        if (event.key === PROGRAM_KEY) {
          refreshSoon();
        }
      }
    );

    window.addEventListener(
      "mana:program-tab-change",
      refreshSoon
    );

    console.log(
      "[Mana28 Overview] Progress above Coach Chat " +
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

;

/* SOURCE: mana28_full_visual_tidy_104420.js */
;

/* ============================================================
   MANA MOVEMENT
   MANA28 — COMPLETE VISUAL TIDY
   BUILD 104420

   FULL JAVASCRIPT FILE

   PURPOSE
   - Tidy headings across all five Mana28 screens
   - Match approved black/orange/white/silver identity
   - Remove Profile from Mana28 header
   - Make bottom navigation icons and labels white
   - Orange highlight for active navigation
   - Preserve existing overview and progress bar
   - Preserve existing workouts, Fuel and progress data
   - Do not affect Mana Strength or ManaLyfe

   Load AFTER mana28_overview_orange_104410.js
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104420";
  const STYLE_ID = "mana28VisualTidyStyle104420";
  const SHELL_ID = "manaV83ProgramShell";
  const CONTENT_ID = "manaV83Content";
  const TITLE_ID = "manaV83Title";
  const TABS_ID = "manaV83Tabs";

  if (window.MANA28_VISUAL_TIDY_BUILD === BUILD) {
    return;
  }

  window.MANA28_VISUAL_TIDY_BUILD = BUILD;

  const CLASS_NAME = "mana28-visual-tidy-104420";

  const COLOURS = {
    black: "#08090B",
    surface: "#15171A",
    surface2: "#1A1D21",
    orange: "#FF7927",
    orangeLight: "#FF9854",
    white: "#FFFFFF",
    silver: "#C1C6CE",
    muted: "#9DA4AD",
    border: "#444B53"
  };

  function getShell() {
    return document.getElementById(SHELL_ID);
  }

  function getContent() {
    return document.getElementById(CONTENT_ID);
  }

  function getTitle() {
    return document.getElementById(TITLE_ID);
  }

  function isMana28() {
    const shell = getShell();
    const title = getTitle();

    if (!shell || !title) return false;

    const titleText = String(
      title.textContent || ""
    ).trim().toUpperCase();

    return (
      shell.classList.contains("open") &&
      /^MANA\s*28\b/.test(titleText)
    );
  }

  function currentTab() {
    return (
      document.querySelector(
        "#" + TABS_ID + " .mana-v83-tab.active"
      )?.dataset?.v83Tab || ""
    );
  }

  /* ============================================================
     INSTALL SCOPED STYLES
     ============================================================ */

  function installStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `

      /* =========================================
         MANA28 COLOUR FOUNDATION
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME} {
        --mana28-orange: ${COLOURS.orange};
        --mana28-white: ${COLOURS.white};
        --mana28-silver: ${COLOURS.silver};
        --mana28-surface: ${COLOURS.surface};
      }

      #${SHELL_ID}.${CLASS_NAME} .mana-v83-shell {
        background: ${COLOURS.black} !important;
        color: ${COLOURS.white} !important;
      }

      /* =========================================
         TOP HEADER
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME} .mana-v83-head {
        align-items: center !important;
        gap: 12px !important;
        margin-bottom: 25px !important;
      }

      #${SHELL_ID}.${CLASS_NAME} .mana-v83-brand-wrap {
        min-width: 0 !important;
        flex: 1 1 auto !important;
        gap: 13px !important;
      }

      #${SHELL_ID}.${CLASS_NAME} .mana-v83-mark {
        border-color: ${COLOURS.orange} !important;
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        background: ${COLOURS.black} !important;
      }

      #${SHELL_ID}.${CLASS_NAME} .mana-v83-kicker {
        color: ${COLOURS.orangeLight} !important;
        -webkit-text-fill-color: ${COLOURS.orangeLight} !important;
        font-size: 10px !important;
        font-weight: 850 !important;
        letter-spacing: .14em !important;
      }

      #${SHELL_ID}.${CLASS_NAME} #${TITLE_ID} {
        margin: 3px 0 0 !important;
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-size: clamp(23px, 5vw, 29px) !important;
        font-weight: 900 !important;
        line-height: 1.12 !important;
        letter-spacing: -.025em !important;
      }

      #${SHELL_ID}.${CLASS_NAME} .mana-v83-sub {
        margin-top: 5px !important;
        color: ${COLOURS.silver} !important;
        -webkit-text-fill-color: ${COLOURS.silver} !important;
        font-size: 12px !important;
        font-weight: 550 !important;
        line-height: 1.4 !important;
      }

      /* Hide only Profile controls identified by this script. */

      #${SHELL_ID}.${CLASS_NAME} .mana28-hide-profile-104420 {
        display: none !important;
      }

      /* Keep the existing Home / Overview back button. */

      #${SHELL_ID}.${CLASS_NAME} #manaV83Back {
        flex: 0 0 auto !important;
        min-height: 41px !important;
        padding: 0 13px !important;
        border-radius: 13px !important;
        border: 1px solid ${COLOURS.border} !important;
        background: #141619 !important;
        background-image: none !important;
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-weight: 750 !important;
        font-size: 12px !important;
      }

      /* =========================================
         OVERVIEW HEADING
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-intro {
        margin-bottom: 22px !important;
        padding-bottom: 17px !important;
        border-bottom: 1px solid ${COLOURS.border} !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-intro::after {
        background: ${COLOURS.orange} !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-kicker {
        color: ${COLOURS.orangeLight} !important;
        -webkit-text-fill-color: ${COLOURS.orangeLight} !important;
        letter-spacing: .14em !important;
        font-weight: 900 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-intro h2 {
        margin: 7px 0 8px !important;
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-size: clamp(25px, 5vw, 33px) !important;
        font-weight: 900 !important;
        line-height: 1.13 !important;
        letter-spacing: -.035em !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-intro p {
        max-width: 540px !important;
        margin: 0 !important;
        color: ${COLOURS.silver} !important;
        -webkit-text-fill-color: ${COLOURS.silver} !important;
        font-size: 13px !important;
        font-weight: 450 !important;
        line-height: 1.5 !important;
      }

      /* =========================================
         ALL MANA28 CONTENT HEADINGS
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME}
      #${CONTENT_ID} h1 {
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-size: clamp(25px, 5vw, 32px) !important;
        font-weight: 900 !important;
        line-height: 1.15 !important;
        letter-spacing: -.025em !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${CONTENT_ID} h2 {
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-size: clamp(23px, 4.5vw, 30px) !important;
        font-weight: 850 !important;
        line-height: 1.18 !important;
        letter-spacing: -.025em !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${CONTENT_ID} h3 {
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-size: clamp(18px, 4vw, 23px) !important;
        font-weight: 800 !important;
        line-height: 1.22 !important;
        letter-spacing: -.015em !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${CONTENT_ID} h4 {
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-size: 16px !important;
        font-weight: 800 !important;
        line-height: 1.3 !important;
      }

      /* =========================================
         OVERVIEW CARD HEADINGS
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch .mana-v978-label {
        color: ${COLOURS.silver} !important;
        -webkit-text-fill-color: ${COLOURS.silver} !important;
        font-size: 10px !important;
        font-weight: 850 !important;
        letter-spacing: .1em !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch .mana-v978-title {
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-size: clamp(16px, 4vw, 21px) !important;
        font-weight: 850 !important;
        line-height: 1.2 !important;
        letter-spacing: -.015em !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch .mana-v978-arrow {
        color: ${COLOURS.orangeLight} !important;
        -webkit-text-fill-color: ${COLOURS.orangeLight} !important;
      }

      /* =========================================
         WORKOUTS — HEADING TREATMENT
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME}
      #${CONTENT_ID} .mana-v980-title,
      #${SHELL_ID}.${CLASS_NAME}
      #${CONTENT_ID} .mana-v980-day-title {
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-weight: 850 !important;
        line-height: 1.2 !important;
      }

      /* =========================================
         GENERIC SECTION CARDS
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v83-card {
        background: ${COLOURS.surface} !important;
        border-color: ${COLOURS.border} !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v83-card h2,
      #${SHELL_ID}.${CLASS_NAME}
      .mana-v83-card h3 {
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v83-card p {
        color: ${COLOURS.silver} !important;
      }

      /* =========================================
         FIVE-TAB BOTTOM NAVIGATION
         WHITE ICONS AND WHITE LABELS
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} {
        background: rgba(5, 6, 8, .98) !important;
        border-top: 1px solid ${COLOURS.border} !important;
        backdrop-filter: blur(12px) !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab {
        color: ${COLOURS.white} !important;
        -webkit-text-fill-color: ${COLOURS.white} !important;
        font-weight: 750 !important;
        background: transparent !important;
        background-image: none !important;
        text-shadow: none !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab:not(.active)::before {
        background: ${COLOURS.silver} !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active {
        color: ${COLOURS.orange} !important;
        -webkit-text-fill-color: ${COLOURS.orange} !important;
        background: transparent !important;
        background-image: none !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active::before {
        background: ${COLOURS.orange} !important;
      }

      /* Existing icon images — white when inactive. */

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab:not(.active) img {
        filter: grayscale(1) brightness(0) invert(1) !important;
        opacity: 1 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab:not(.active) svg {
        color: ${COLOURS.white} !important;
        stroke: ${COLOURS.white} !important;
        filter: grayscale(1) brightness(0) invert(1) !important;
        opacity: 1 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab:not(.active) svg * {
        stroke: ${COLOURS.white} !important;
      }

      /* Active icon remains orange. */

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active img {
        filter: grayscale(1) brightness(0)
                saturate(100%) invert(54%)
                sepia(92%) saturate(1700%)
                hue-rotate(341deg) brightness(105%)
                contrast(103%) !important;
        opacity: 1 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active svg {
        color: ${COLOURS.orange} !important;
        stroke: ${COLOURS.orange} !important;
        filter: none !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active svg * {
        stroke: ${COLOURS.orange} !important;
      }

      /* =========================================
         BUTTON FOCUS ACCESSIBILITY
         ========================================= */

      #${SHELL_ID}.${CLASS_NAME}
      button:focus-visible {
        outline: 2px solid ${COLOURS.orange} !important;
        outline-offset: 3px !important;
      }

      /* =========================================
         MOBILE FINISH
         ========================================= */

      @media (max-width: 600px) {

        #${SHELL_ID}.${CLASS_NAME}
        .mana-v83-head {
          gap: 9px !important;
          margin-bottom: 19px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        .mana-v83-brand-wrap {
          gap: 9px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        .mana-v83-mark {
          width: 43px !important;
          height: 43px !important;
          flex-basis: 43px !important;
          font-size: 29px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        #${TITLE_ID} {
          font-size: 23px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        .mana-v83-sub {
          font-size: 11px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        .mana-v83-back {
          min-height: 38px !important;
          padding: 0 9px !important;
          font-size: 11px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        .mana-v978-intro h2 {
          font-size: 26px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        #${TABS_ID} .mana-v83-tab {
          font-size: 10px !important;
        }

      }

    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     HEADER PROFILE BUTTON
     ============================================================ */

  function updateProfileButton(shell, enabled) {
    if (!shell) return;

    const header = shell.querySelector(".mana-v83-head");
    if (!header) return;

    const controls = header.querySelectorAll(
      "button, a, [role='button']"
    );

    controls.forEach(control => {
      if (control.id === "manaV83Back") return;

      const text = String(
        control.textContent || ""
      ).trim().toLowerCase();

      const aria = String(
        control.getAttribute("aria-label") || ""
      ).trim().toLowerCase();

      const label = text + " " + aria;

      if (/\bprofile\b/.test(label)) {
        control.classList.toggle(
          "mana28-hide-profile-104420",
          enabled
        );
      }
    });
  }

  /* ============================================================
     OVERVIEW TEXT TIDY
     ============================================================ */

  function tidyOverviewText() {
    if (currentTab() !== "overview") {
      return;
    }

    const content = getContent();
    if (!content) return;

    const intro = content.querySelector(
      ".mana-v978-intro"
    );

    if (!intro) return;

    const heading = intro.querySelector("h2");
    const paragraph = intro.querySelector("p");

    if (heading) {
      const original = heading.textContent.trim();

      if (
        original === "Your Mana 28 Hub" ||
        original === "Your 28-Day Journey"
      ) {
        if (heading.textContent !== "Your 28-Day Journey") {
          heading.textContent = "Your 28-Day Journey";
        }
      }
    }

    if (paragraph) {
      const original = paragraph.textContent.trim();

      if (
        original ===
        "Everything important in one place. Choose where you want to go next." ||
        original ===
        "Train. Fuel. Recover. Build momentum."
      ) {
        if (
          paragraph.textContent !==
          "Train. Fuel. Recover. Build momentum."
        ) {
          paragraph.textContent =
            "Train. Fuel. Recover. Build momentum.";
        }
      }
    }
  }

  /* ============================================================
     HEADER COPY
     ============================================================ */

  function tidyHeader() {
    const title = getTitle();
    const sub = document.getElementById("manaV83Sub");

    if (title) {
      const value = title.textContent.trim();

      // Preserve the program identifier for existing routing.

      if (
        value === "MANA28" ||
        value === "MANA 28"
      ) {
        if (value !== "MANA 28") {
          title.textContent = "MANA 28";
        }
      }
    }

    if (sub) {
      const oldText = sub.textContent.trim();

      if (
        oldText === "28 Days to Move With Purpose" ||
        oldText === "28 Days. Build Momentum."
      ) {
        if (
          oldText !== "28 Days. Build Momentum."
        ) {
          sub.textContent = "28 Days. Build Momentum.";
        }
      }
    }
  }

  /* ============================================================
     APPLY ONLY TO MANA28
     ============================================================ */

  function apply() {
    const shell = getShell();

    if (!shell) return;

    const active = isMana28();

    shell.classList.toggle(
      CLASS_NAME,
      active
    );

    updateProfileButton(shell, active);

    if (!active) {
      return;
    }

    tidyHeader();
    tidyOverviewText();
  }

  /* ============================================================
     CONTROLLED REFRESH
     ============================================================ */

  let pending = false;

  function schedule() {
    if (pending) return;

    pending = true;

    requestAnimationFrame(() => {
      pending = false;
      apply();
    });
  }

  /* ============================================================
     STARTUP
     ============================================================ */

  function init() {
    installStyles();
    apply();

    const shell = getShell();

    if (shell && window.MutationObserver) {
      const observer = new MutationObserver(schedule);

      observer.observe(shell, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["class"]
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "#manaV83Tabs, " +
            "#manaV83ProgramShell, " +
            "#manaV80Mana28"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    window.addEventListener(
      "pageshow",
      schedule
    );

    window.MANA28_VISUAL_TIDY_BUILD = BUILD;

    console.log(
      "[Mana Movement] Mana28 visual tidy ready — " +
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

;

/* SOURCE: mana28_header_tabs_refine_104430.js */
;
/* ============================================================
   MANA MOVEMENT
   MANA28 — HEADER + TABS REFINE
   BUILD 104430

   FULL JAVASCRIPT FILE

   PURPOSE
   - Replace the top-left M with the runner mark
   - Make header title read MANA (orange) + 28 (white)
   - Rebuild the bottom tabs so they display correctly
   - Make Overview icon borders white, not orange
   - Keep existing functionality intact
   - Do not affect Mana Strength or Mana Lyfe

   Load AFTER:
   1. mana28_overview_orange_104410.js
   2. mana28_full_visual_tidy_104420.js
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104430";
  const STYLE_ID = "mana28HeaderTabsRefine104430Style";
  const SHELL_ID = "manaV83ProgramShell";
  const TITLE_ID = "manaV83Title";
  const TABS_ID = "manaV83Tabs";
  const MARK_CLASS = "mana-v83-mark";
  const WRAP_CLASS = "mana28-refine-104430";

  if (window.MANA28_HEADER_TABS_REFINE_BUILD === BUILD) {
    return;
  }

  window.MANA28_HEADER_TABS_REFINE_BUILD = BUILD;

  function shell() {
    return document.getElementById(SHELL_ID);
  }

  function titleEl() {
    return document.getElementById(TITLE_ID);
  }

  function isMana28() {
    const root = shell();
    const title = titleEl();

    if (!root || !title) return false;

    const value = String(title.textContent || "")
      .trim()
      .toUpperCase();

    return (
      root.classList.contains("open") &&
      /^MANA\s*28\b/.test(value)
    );
  }

  function installStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      /* ======================================================
         SCOPE
         ====================================================== */

      #${SHELL_ID}.${WRAP_CLASS} {
        --mana28-orange: #FF7927;
        --mana28-orange-light: #FF9854;
        --mana28-white: #FFFFFF;
        --mana28-silver: #C1C6CE;
        --mana28-border: #444B53;
        --mana28-surface: #15171A;
        --mana28-surface-2: #111317;
        --mana28-black: #08090B;
      }

      /* ======================================================
         HEADER MARK — RUNNER INSTEAD OF M
         ====================================================== */

      #${SHELL_ID}.${WRAP_CLASS} .${MARK_CLASS} {
        display: grid !important;
        place-items: center !important;
        overflow: hidden !important;
        background: var(--mana28-black) !important;
        border: 2px solid var(--mana28-orange) !important;
      }

      #${SHELL_ID}.${WRAP_CLASS} .mana28-runner-mark {
        width: 28px;
        height: 28px;
        display: block;
        color: var(--mana28-white);
      }

      #${SHELL_ID}.${WRAP_CLASS} .mana28-runner-mark svg {
        width: 100%;
        height: 100%;
        display: block;
      }

      /* ======================================================
         HEADER TITLE — MANA ORANGE / 28 WHITE
         ====================================================== */

      #${SHELL_ID}.${WRAP_CLASS} #${TITLE_ID} {
        display: flex !important;
        align-items: baseline !important;
        gap: 8px !important;
        flex-wrap: wrap !important;
      }

      #${SHELL_ID}.${WRAP_CLASS} #${TITLE_ID} .mana28-title-mana {
        color: var(--mana28-orange) !important;
        -webkit-text-fill-color: var(--mana28-orange) !important;
      }

      #${SHELL_ID}.${WRAP_CLASS} #${TITLE_ID} .mana28-title-28 {
        color: var(--mana28-white) !important;
        -webkit-text-fill-color: var(--mana28-white) !important;
      }

      /* ======================================================
         OVERVIEW ICON BORDERS — WHITE
         ====================================================== */

      #${SHELL_ID}.${WRAP_CLASS}
      .mana-v978-launch .mana-v978-icon {
        border: 1px solid var(--mana28-white) !important;
        background: rgba(255,255,255,.05) !important;
        box-shadow: none !important;
      }

      /* Preserve orange artwork feel inside overview icons. */
      #${SHELL_ID}.${WRAP_CLASS}
      .mana-v978-launch .mana-v978-icon svg,
      #${SHELL_ID}.${WRAP_CLASS}
      .mana-v978-launch .mana-v978-icon img {
        filter: none !important;
      }

      /* ======================================================
         BOTTOM TABS — CLEAN MANA28 TAB SYSTEM
         ====================================================== */

      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} {
        background: rgba(5,6,8,.98) !important;
        border-top: 1px solid var(--mana28-border) !important;
        backdrop-filter: blur(14px) !important;
      }

      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab {
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 6px !important;
        min-height: 56px !important;
        padding: 6px 4px !important;
        border: 0 !important;
        background: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
        text-shadow: none !important;
        color: var(--mana28-white) !important;
        -webkit-text-fill-color: var(--mana28-white) !important;
        font-size: 11px !important;
        font-weight: 800 !important;
      }

      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab::before {
        display: none !important;
        content: none !important;
      }

      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab.active {
        color: var(--mana28-orange) !important;
        -webkit-text-fill-color: var(--mana28-orange) !important;
      }

      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab .mana28-tab-icon {
        width: 22px;
        height: 22px;
        display: block;
        color: currentColor;
        flex: 0 0 auto;
      }

      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab .mana28-tab-icon svg {
        width: 100%;
        height: 100%;
        display: block;
        stroke: currentColor;
        fill: none;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
      }

      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab .mana28-tab-label {
        display: block;
        font-size: 11px;
        font-weight: 800;
        line-height: 1.1;
        letter-spacing: 0;
        color: currentColor;
        -webkit-text-fill-color: currentColor;
      }

      /* Hide any old icon assets inside buttons after we rebuild them. */
      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab img:not(.mana28-keep),
      #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab > svg:not(.mana28-keep) {
        display: none !important;
      }

      /* ======================================================
         MOBILE
         ====================================================== */

      @media (max-width: 600px) {
        #${SHELL_ID}.${WRAP_CLASS} .mana28-runner-mark {
          width: 24px;
          height: 24px;
        }

        #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab {
          gap: 5px !important;
          font-size: 10px !important;
        }

        #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab .mana28-tab-icon {
          width: 20px;
          height: 20px;
        }

        #${SHELL_ID}.${WRAP_CLASS} #${TABS_ID} .mana-v83-tab .mana28-tab-label {
          font-size: 10px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function runnerMarkup() {
    return `
      <span class="mana28-runner-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" role="img" aria-hidden="true">
          <defs>
            <filter id="mana28RunnerGlow104430" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="1.2" result="blur"></feGaussianBlur>
              <feMerge>
                <feMergeNode in="blur"></feMergeNode>
                <feMergeNode in="SourceGraphic"></feMergeNode>
              </feMerge>
            </filter>
          </defs>
          <g fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path d="M23.5 8.2c2.4.4 3.8 1.1 5 2.1" stroke="#FF7927" stroke-width="1.8" opacity=".9"/>
            <path d="M21.3 5.5c2.8.2 5 .9 7.1 2.4" stroke="#FF9854" stroke-width="1.6" opacity=".8"/>
            <circle cx="19.8" cy="6.4" r="2.4" fill="#FFFFFF" stroke="none"/>
            <path d="M18.7 8.9l-3.1 4.1 4.2 2.4 2.9 4.7" stroke="#FFFFFF" stroke-width="2.4" filter="url(#mana28RunnerGlow104430)"/>
            <path d="M16.3 12.1l-4.1-.5-2.6 3.6" stroke="#FFFFFF" stroke-width="2.2"/>
            <path d="M19.1 15.2l-4.4 4.5-4.2.9" stroke="#FFFFFF" stroke-width="2.2"/>
            <path d="M22.4 19.8l3.2 4.9" stroke="#FFFFFF" stroke-width="2.2"/>
          </g>
        </svg>
      </span>
    `;
  }

  function titleMarkup() {
    return `
      <span class="mana28-title-mana">MANA</span>
      <span class="mana28-title-28">28</span>
    `;
  }

  function tabLabel(key) {
    switch (key) {
      case "overview": return "Overview";
      case "program": return "Workouts";
      case "fuel": return "Fuel";
      case "progress": return "Progress";
      case "learn": return "Learning";
      default: return "";
    }
  }

  function tabIcon(key) {
    switch (key) {
      case "overview":
        return `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="4" width="6" height="6" rx="1"></rect>
            <rect x="14" y="4" width="6" height="6" rx="1"></rect>
            <rect x="4" y="14" width="6" height="6" rx="1"></rect>
            <rect x="14" y="14" width="6" height="6" rx="1"></rect>
          </svg>
        `;
      case "program":
        return `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 9h3"></path>
            <path d="M18 9h3"></path>
            <path d="M6 7v4"></path>
            <path d="M18 7v4"></path>
            <path d="M8 6h8"></path>
            <path d="M8 12h8"></path>
            <path d="M3 15h3"></path>
            <path d="M18 15h3"></path>
            <path d="M6 13v4"></path>
            <path d="M18 13v4"></path>
            <path d="M8 12h8"></path>
            <path d="M8 18h8"></path>
          </svg>
        `;
      case "fuel":
        return `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 13h14c0 4.3-3.2 6.5-7 6.5S5 17.3 5 13Z"></path>
            <path d="M8 10c1.1-1.7 2.2-1.9 3.4 0"></path>
            <path d="M12.6 8c1-1.6 2.3-1.8 3.6 0"></path>
            <path d="M11.5 4.8c1.4 1.1 1.4 2.4 0 3.6"></path>
          </svg>
        `;
      case "progress":
        return `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 18V11"></path>
            <path d="M10 18V8"></path>
            <path d="M15 18V5"></path>
            <path d="M20 18V2.8"></path>
            <path d="M3 18h19"></path>
          </svg>
        `;
      case "learn":
        return `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 5.5h6.2c1.6 0 2.8.7 3.8 1.8 1-1.1 2.2-1.8 3.8-1.8H19v12.2h-4.2c-1.4 0-2.6.6-3.8 1.8-1.2-1.2-2.4-1.8-3.8-1.8H5Z"></path>
            <path d="M12 7.3v12"></path>
          </svg>
        `;
      default:
        return `
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8"></circle>
          </svg>
        `;
    }
  }

  function replaceRunnerMark() {
    const root = shell();
    if (!root) return;

    const mark = root.querySelector("." + MARK_CLASS);
    if (!mark) return;

    if (!mark.dataset.originalMarkup104430) {
      mark.dataset.originalMarkup104430 = mark.innerHTML;
    }

    if (mark.dataset.runnerApplied104430 === "true") {
      return;
    }

    mark.innerHTML = runnerMarkup();
    mark.dataset.runnerApplied104430 = "true";
  }

  function restoreMark() {
    const root = shell();
    if (!root) return;

    const mark = root.querySelector("." + MARK_CLASS);
    if (!mark) return;

    if (
      mark.dataset.originalMarkup104430 &&
      mark.dataset.runnerApplied104430 === "true"
    ) {
      mark.innerHTML = mark.dataset.originalMarkup104430;
      mark.dataset.runnerApplied104430 = "false";
    }
  }

  function updateHeaderTitle() {
    const title = titleEl();
    if (!title) return;

    if (title.dataset.titleStyled104430 === "true") {
      return;
    }

    title.innerHTML = titleMarkup();
    title.dataset.titleStyled104430 = "true";
  }

  function rebuildTabs() {
    const holder = document.getElementById(TABS_ID);
    if (!holder) return;

    const buttons = holder.querySelectorAll(".mana-v83-tab[data-v83-tab]");

    buttons.forEach(button => {
      const key = button.dataset.v83Tab || "";
      const label = tabLabel(key);

      if (!label) return;

      if (button.dataset.mana28TabBuilt104430 === key) {
        return;
      }

      button.innerHTML = `
        <span class="mana28-tab-icon" aria-hidden="true">
          ${tabIcon(key)}
        </span>
        <span class="mana28-tab-label">${label}</span>
      `;

      button.setAttribute("aria-label", label);
      button.dataset.mana28TabBuilt104430 = key;
    });
  }

  function apply() {
    const root = shell();
    if (!root) return;

    const active = isMana28();

    root.classList.toggle(WRAP_CLASS, active);

    if (!active) {
      restoreMark();
      return;
    }

    replaceRunnerMark();
    updateHeaderTitle();
    rebuildTabs();
  }

  let pending = false;

  function schedule() {
    if (pending) return;

    pending = true;

    requestAnimationFrame(() => {
      pending = false;
      apply();
    });
  }

  function init() {
    installStyles();
    apply();

    const root = shell();

    if (root && window.MutationObserver) {
      const observer = new MutationObserver(schedule);
      observer.observe(root, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ["class"]
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "#manaV83Tabs, #manaV83ProgramShell, #manaV80Mana28"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener("mana:program-tab-change", schedule);
    window.addEventListener("pageshow", schedule);

    console.log(
      "[Mana Movement] Mana28 header + tabs refine ready — " + BUILD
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

/* SOURCE: mana28_brand_icons_final_104440.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA28 — BRAND + ICON REFINEMENT
   BUILD 104440

   COMPLETE JAVASCRIPT FILE

   CHANGES:
   1. Use the approved Mana Strength runner logo
   2. MANA white / 28 orange
   3. Restore premium Overview icon illustrations
   4. White borders on Overview icon frames
   5. Restore bottom navigation illustrations
   6. White inactive icons / orange active icons
   7. Match Mana Strength active navigation styling

   PRESERVES:
   - All existing navigation and click handlers
   - Mana28 workouts and 28-day completion records
   - Fuel, water and recovery
   - Progress and Learning
   - Existing orange challenge progress bar
   - Mana Strength and ManaLyfe

   LOAD AFTER BUILD 104430
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104440";

  const STYLE_ID = "mana28BrandIcons104440Style";
  const CLASS_NAME = "mana28-brand-icons-104440";

  const SHELL_ID = "manaV83ProgramShell";
  const CONTENT_ID = "manaV83Content";
  const TITLE_ID = "manaV83Title";
  const TABS_ID = "manaV83Tabs";

  const RUNNER = "ui/mana-runner-logo.png";

  const ASSETS = {
    program: "ui/tab-workout.png",
    fuel: "ui/tab-fuel.png",
    progress: "ui/tab-progress.png",
    learn: "ui/tab-learning.png"
  };

  const LABELS = {
    overview: "Overview",
    program: "Workouts",
    fuel: "Fuel",
    progress: "Progress",
    learn: "Learning"
  };

  if (window.MANA28_BRAND_ICONS_BUILD === BUILD) {
    return;
  }

  window.MANA28_BRAND_ICONS_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  function shell() {
    return $(SHELL_ID);
  }

  function isMana28() {
    const root = shell();
    const title = $(TITLE_ID);

    if (!root || !title) return false;

    return (
      root.classList.contains("open") &&
      /^MANA\s*28\b/i.test(
        (title.textContent || "").trim()
      )
    );
  }

  function currentTab() {
    return document.querySelector(
      "#" + TABS_ID + " .mana-v83-tab.active"
    )?.dataset?.v83Tab || "";
  }

  /* ============================================================
     STYLES
     ============================================================ */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `

      /* ======================================
         BRAND HEADER
         ====================================== */

      #${SHELL_ID}.${CLASS_NAME} .mana-v83-mark {
        width: 66px !important;
        height: 52px !important;
        flex: 0 0 66px !important;
        display: grid !important;
        place-items: center !important;
        overflow: visible !important;
        border: 0 !important;
        background: transparent !important;
        box-shadow: none !important;
        padding: 0 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana28-approved-runner {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        object-fit: contain !important;
        border: 0 !important;
        background: transparent !important;
        filter: none !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TITLE_ID} {
        display: flex !important;
        align-items: baseline !important;
        gap: 7px !important;
        flex-wrap: nowrap !important;
        white-space: nowrap !important;
        font-weight: 900 !important;
        letter-spacing: -.025em !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TITLE_ID} .mana28-title-mana {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TITLE_ID} .mana28-title-28 {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /* ======================================
         OVERVIEW ICON ILLUSTRATIONS
         ====================================== */

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch .mana-v978-icon {
        display: grid !important;
        place-items: center !important;
        width: 44px !important;
        height: 44px !important;
        flex: 0 0 44px !important;
        border: 1px solid #FFFFFF !important;
        border-radius: 12px !important;
        background: #0C0D10 !important;
        background-image: none !important;
        box-shadow: none !important;
        overflow: hidden !important;
        padding: 5px !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch .mana-v978-icon img {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        max-width: 100% !important;
        max-height: 100% !important;
        object-fit: contain !important;
        filter: none !important;
        opacity: 1 !important;
      }

      /* Keep original artwork colours. */

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch {
        background: #15171A !important;
        border: 1px solid #555C65 !important;
        box-shadow: none !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch .mana-v978-title {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch .mana-v978-label {
        color: #C1C6CE !important;
        -webkit-text-fill-color: #C1C6CE !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      .mana-v978-launch .mana-v978-arrow {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /* ======================================
         BOTTOM NAVIGATION FOUNDATION
         ====================================== */

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} {
        display: grid !important;
        grid-template-columns:
          repeat(5,minmax(0,1fr)) !important;
        gap: 4px !important;
        background: rgba(8,9,11,.98) !important;
        border-top: 1px solid #464D55 !important;
        box-shadow: none !important;
        padding: 6px 5px
          calc(6px + env(safe-area-inset-bottom))
          !important;
        z-index: 24500 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab {
        min-width: 0 !important;
        min-height: 73px !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        gap: 5px !important;
        padding: 6px 3px !important;
        border: 1px solid transparent !important;
        border-radius: 13px !important;
        background: transparent !important;
        background-image: none !important;
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
        font-weight: 800 !important;
        text-align: center !important;
        box-shadow: none !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab::before {
        display: block !important;
        content: "" !important;
        width: 6px !important;
        height: 6px !important;
        min-height: 6px !important;
        margin: 0 auto 3px !important;
        border: 0 !important;
        border-radius: 50% !important;
        background: #69727D !important;
        flex: 0 0 6px !important;
      }

      /* ======================================
         ACTIVE TAB
         ====================================== */

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active {
        background: #20160F !important;
        background-image: none !important;
        border: 1px solid #FF7927 !important;
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active::before {
        background: #FF7927 !important;
      }

      /* ======================================
         TAB ICONS
         ====================================== */

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana28-nav-art {
        display: grid !important;
        place-items: center !important;
        width: 28px !important;
        height: 28px !important;
        flex: 0 0 28px !important;
        margin: 0 auto !important;
        padding: 0 !important;
        background: transparent !important;
        border: 0 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana28-nav-art img {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        object-fit: contain !important;
        border: 0 !important;
        box-shadow: none !important;
        opacity: 1 !important;
        filter:
          grayscale(1)
          brightness(0)
          invert(1) !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active
      .mana28-nav-art img {
        filter:
          brightness(0)
          saturate(100%)
          invert(56%)
          sepia(84%)
          saturate(1242%)
          hue-rotate(342deg)
          brightness(105%)
          contrast(101%) !important;
      }

      /* The simple Overview grid symbol. */

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana28-nav-overview svg {
        display: block !important;
        width: 24px !important;
        height: 24px !important;
        fill: none !important;
        stroke: #FFFFFF !important;
        stroke-width: 1.8 !important;
        stroke-linecap: round !important;
        stroke-linejoin: round !important;
        filter: none !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab.active
      .mana28-nav-overview svg {
        stroke: #FF7927 !important;
      }

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana28-nav-label {
        display: block !important;
        font-size: 11px !important;
        font-weight: 800 !important;
        line-height: 1.1 !important;
        color: inherit !important;
        -webkit-text-fill-color: inherit !important;
        text-shadow: none !important;
        white-space: nowrap !important;
      }

      /* ======================================
         KEYBOARD ACCESSIBILITY
         ====================================== */

      #${SHELL_ID}.${CLASS_NAME}
      #${TABS_ID} .mana-v83-tab:focus-visible {
        outline: 2px solid #FF7927 !important;
        outline-offset: 2px !important;
      }

      /* ======================================
         MOBILE
         ====================================== */

      @media(max-width:600px) {

        #${SHELL_ID}.${CLASS_NAME}
        .mana-v83-mark {
          width: 53px !important;
          height: 45px !important;
          flex-basis: 53px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        #${TITLE_ID} {
          font-size: 23px !important;
          gap: 5px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        #${TABS_ID} {
          gap: 2px !important;
          padding-left: 3px !important;
          padding-right: 3px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        #${TABS_ID} .mana-v83-tab {
          min-height: 67px !important;
          padding: 5px 2px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        #${TABS_ID} .mana28-nav-art {
          width: 25px !important;
          height: 25px !important;
          flex-basis: 25px !important;
        }

        #${SHELL_ID}.${CLASS_NAME}
        #${TABS_ID} .mana28-nav-label {
          font-size: 10px !important;
        }

      }
    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     RUNNER — EXISTING MANA STRENGTH ASSET
     ============================================================ */

  function applyRunner() {
    const root = shell();
    if (!root) return;

    const mark = root.querySelector(".mana-v83-mark");
    if (!mark) return;

    if (mark.dataset.mana28Approved104440 === "true") {
      return;
    }

    // Keep the original mark for restoration when
    // switching to a different Mana program.

    if (!mark.hasAttribute("data-mana28-original-104440")) {
      mark.setAttribute(
        "data-mana28-original-104440",
        mark.innerHTML
      );
    }

    const img = document.createElement("img");

    img.className = "mana28-approved-runner";
    img.src = RUNNER;
    img.alt = "";
    img.setAttribute("aria-hidden", "true");

    mark.replaceChildren(img);

    mark.dataset.mana28Approved104440 = "true";
  }

  function restoreRunner() {
    const root = shell();
    const mark = root?.querySelector(".mana-v83-mark");

    if (!mark) return;

    if (mark.dataset.mana28Approved104440 !== "true") {
      return;
    }

    const original = mark.getAttribute(
      "data-mana28-original-104440"
    );

    if (original !== null) {
      mark.innerHTML = original;
    }

    mark.dataset.mana28Approved104440 = "false";
  }

  /* ============================================================
     HEADER — MANA WHITE / 28 ORANGE
     ============================================================ */

  function applyTitle() {
    const title = $(TITLE_ID);

    if (!title) return;

    const expected = "MANA 28";

    if (title.textContent.trim() !== expected) {
      return;
    }

    if (
      title.querySelector(".mana28-final-title-104440")
    ) {
      return;
    }

    title.innerHTML = `
      <span class="mana28-title-mana mana28-final-title-104440">
        MANA
      </span>
      <span class="mana28-title-28">
        28
      </span>
    `;
  }

  /* ============================================================
     OVERVIEW ICONS — RESTORE APPROVED ASSETS
     ============================================================ */

  function restoreOverviewIcons() {
    if (currentTab() !== "overview") return;

    const content = $(CONTENT_ID);
    if (!content) return;

    content.querySelectorAll(
      ".mana-v978-launch[data-v978-tab]"
    ).forEach(card => {
      const tab = card.dataset.v978Tab;
      const asset = ASSETS[tab];

      if (!asset) return;

      const frame = card.querySelector(
        ".mana-v978-icon"
      );

      if (!frame) return;

      const image = frame.querySelector(
        "img.mana28-approved-icon-104440"
      );

      if (image && image.getAttribute("src") === asset) {
        return;
      }

      const img = document.createElement("img");
      img.className = "mana28-approved-icon-104440";
      img.src = asset;
      img.alt = "";
      img.setAttribute("aria-hidden", "true");

      frame.replaceChildren(img);
    });
  }

  /* ============================================================
     BOTTOM NAV — USE APPROVED ILLUSTRATIONS
     ============================================================ */

  function overviewSVG() {
    return `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.4"></rect>
        <rect x="14" y="3" width="7" height="7" rx="1.4"></rect>
        <rect x="3" y="14" width="7" height="7" rx="1.4"></rect>
        <rect x="14" y="14" width="7" height="7" rx="1.4"></rect>
      </svg>
    `;
  }

  function navIcon(key) {
    if (key === "overview") {
      return `
        <span class="mana28-nav-art mana28-nav-overview"
              aria-hidden="true">
          ${overviewSVG()}
        </span>
      `;
    }

    const asset = ASSETS[key];

    if (!asset) return "";

    return `
      <span class="mana28-nav-art" aria-hidden="true">
        <img src="${asset}" alt="">
      </span>
    `;
  }

  function restoreBottomIcons() {
    const holder = $(TABS_ID);
    if (!holder) return;

    holder.querySelectorAll(
      ".mana-v83-tab[data-v83-tab]"
    ).forEach(button => {
      const key = button.dataset.v83Tab;

      if (!Object.prototype.hasOwnProperty.call(
        LABELS, key
      )) {
        return;
      }

      // Buttons are recreated by the existing app
      // when the selected tab changes.
      // We change their contents, never their handlers.

      if (
        button.dataset.mana28Nav104440 === key &&
        button.querySelector(".mana28-nav-art")
      ) {
        return;
      }

      const art = navIcon(key);

      button.innerHTML = `
        ${art}
        <span class="mana28-nav-label">
          ${LABELS[key]}
        </span>
      `;

      button.setAttribute("aria-label", LABELS[key]);
      button.dataset.mana28Nav104440 = key;
    });
  }

  /* ============================================================
     RESTORE OTHER PROGRAMS
     ============================================================ */

  function removeMana28NavigationArtwork() {
    const holder = $(TABS_ID);
    if (!holder) return;

    // Navigation is normally rebuilt by the original
    // program shell when programs switch.
    // Never change another program's labels or handlers.

    holder.querySelectorAll(
      ".mana-v83-tab[data-mana28-nav104440]"
    ).forEach(button => {
      const art = button.querySelector(
        ".mana28-nav-art"
      );

      const label = button.dataset.v83Tab;

      if (!art) return;

      art.remove();

      const text = button.querySelector(
        ".mana28-nav-label"
      );

      if (text) {
        text.replaceWith(
          document.createTextNode(
            label === "learn" ? "Learn" :
            label === "program" ? "Workouts" :
            label === "fuel" ? "Fuel" :
            label === "progress" ? "Progress" :
            "Overview"
          )
        );
      }

      delete button.dataset.mana28Nav104440;
    });
  }

  /* ============================================================
     APPLY
     ============================================================ */

  function apply() {
    const root = shell();

    if (!root) return;

    const active = isMana28();

    root.classList.toggle(CLASS_NAME, active);

    if (!active) {
      restoreRunner();
      removeMana28NavigationArtwork();
      return;
    }

    applyRunner();
    applyTitle();
    restoreOverviewIcons();
    restoreBottomIcons();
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
     INITIALISATION
     ============================================================ */

  function init() {
    installStyles();

    apply();

    const root = shell();

    if (root && window.MutationObserver) {
      const observer = new MutationObserver(schedule);

      // Respond to program and tab changes.
      // Do not observe attribute changes here because
      // our own class changes should not trigger loops.

      observer.observe(root, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "#manaV83Tabs, " +
            "#manaV83ProgramShell, " +
            "#manaV80Mana28"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    window.addEventListener(
      "pageshow",
      schedule
    );

    console.log(
      "[Mana Movement] Mana28 approved brand and icons ready — " +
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

;

/* SOURCE: mana28_workouts_restore_104450.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA28 WORKOUT RESTORATION
   BUILD 104450

   COMPLETE JAVASCRIPT FILE

   FIXES:
   - Restore recognition of the MANA 28 program
   - Restore the existing four-week workout renderer
   - Keep MANA white and 28 orange in the header
   - Preserve the approved runner and Overview artwork
   - Preserve existing bottom navigation

   DOES NOT CHANGE:
   - Workout exercises or schedules
   - Completed workout records
   - Fuel, calories, protein or water
   - Recovery or Learning
   - Mana Strength or ManaLyfe

   ROOT CAUSE:
   Earlier header scripts placed line breaks and spaces
   between MANA and 28 inside the actual title text.

   The original workout engine reads title.textContent
   and expects the exact prefix "MANA 28".

   This file restores that exact text while retaining
   separate coloured header spans.

   LOAD AFTER BUILD 104440
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104450";

  const SHELL_ID = "manaV83ProgramShell";
  const TITLE_ID = "manaV83Title";
  const TABS_ID = "manaV83Tabs";

  const STYLE_ID = "mana28WorkoutRestoreStyle104450";

  const FIXED_CLASS = "mana28-title-restored-104450";

  if (window.MANA28_WORKOUT_RESTORE_BUILD === BUILD) {
    return;
  }

  window.MANA28_WORKOUT_RESTORE_BUILD = BUILD;

  function getShell() {
    return document.getElementById(SHELL_ID);
  }

  function getTitle() {
    return document.getElementById(TITLE_ID);
  }

  function isMana28() {
    const shell = getShell();
    const title = getTitle();

    if (!shell || !title) return false;

    if (!shell.classList.contains("open")) {
      return false;
    }

    const value = String(
      title.textContent || ""
    ).replace(/\s+/g, " ").trim().toUpperCase();

    return value === "MANA 28";
  }

  /* ============================================================
     STYLING — SAME APPROVED COLOURS
     ============================================================ */

  function installStyles() {
    if (document.getElementById(STYLE_ID)) {
      return;
    }

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `
      #${SHELL_ID} #${TITLE_ID}.${FIXED_CLASS} {
        display: flex !important;
        align-items: baseline !important;
        flex-wrap: nowrap !important;
        gap: 0 !important;
        white-space: nowrap !important;
        font-weight: 900 !important;
        letter-spacing: -.025em !important;
      }

      #${SHELL_ID} #${TITLE_ID}.${FIXED_CLASS}
      .mana28-final-title-104440 {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      #${SHELL_ID} #${TITLE_ID}.${FIXED_CLASS}
      .mana28-title-28 {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      #${SHELL_ID} #${TITLE_ID}.${FIXED_CLASS}
      span {
        font: inherit !important;
        letter-spacing: inherit !important;
        line-height: inherit !important;
      }
    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     RESTORE EXACT PROGRAM IDENTIFIER
     ============================================================ */

  function restoreTitle() {
    if (!isMana28()) {
      return false;
    }

    const title = getTitle();

    if (!title) {
      return false;
    }

    // The original JavaScript depends on this exact value.
    const EXPECTED = "MANA 28";

    // The first span contains a single trailing space.
    // This makes textContent exactly "MANA 28".
    // No newlines or extra spaces are inserted.

    const first = title.querySelector(
      ".mana28-final-title-104440"
    );

    const second = title.querySelector(
      ".mana28-title-28"
    );

    if (
      title.textContent === EXPECTED &&
      first &&
      second
    ) {
      title.classList.add(FIXED_CLASS);
      return false;
    }

    const mana = document.createElement("span");

    mana.className =
      "mana28-title-mana mana28-final-title-104440";

    mana.textContent = "MANA ";

    const number = document.createElement("span");

    number.className = "mana28-title-28";

    number.textContent = "28";

    title.replaceChildren(mana, number);

    title.classList.add(FIXED_CLASS);

    // Keep compatibility with the previous header modules.
    title.dataset.titleStyled104430 = "true";

    return true;
  }

  /* ============================================================
     RESTORE WORKOUT RENDERING
     ============================================================ */

  let repairNotificationSent = false;

  function repair() {
    if (!isMana28()) {
      repairNotificationSent = false;
      return;
    }

    const changed = restoreTitle();

    if (changed && !repairNotificationSent) {
      repairNotificationSent = true;

      // The existing program engine listens to this event.
      // It will redraw the appropriate tab using its own
      // workout schedule and existing completion records.

      window.dispatchEvent(
        new CustomEvent("mana:program-tab-change")
      );
    }
  }

  /* ============================================================
     SCHEDULED REFRESH
     ============================================================ */

  let queued = false;

  function schedule() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      repair();
    });
  }

  /* ============================================================
     INITIALISATION
     ============================================================ */

  function init() {
    installStyles();

    repair();

    const shell = getShell();

    if (shell && window.MutationObserver) {
      const observer = new MutationObserver(() => {
        schedule();
      });

      observer.observe(shell, {
        childList: true,
        subtree: true
      });
    }

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "#manaV83Tabs, " +
            "#manaV83ProgramShell, " +
            "#manaV80Mana28"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener(
      "pageshow",
      schedule
    );

    console.log(
      "[Mana28] Workout title compatibility restored — " +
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

;

/* SOURCE: mana28_complete_colour_finish_104460.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA28 COMPLETE COLOUR FINISH
   BUILD 104460

   COMPLETE JAVASCRIPT FILE

   FEATURES:
   - Workouts: orange, white and silver
   - Overview: white illustration borders
   - Fuel: consistent Mana28 presentation
   - Progress: orange progress indicators
   - Learning: orange and silver styling
   - Bottom navigation: white illustrated icons
   - Active navigation: Mana orange
   - Preserve the approved Mana Movement runner

   PRESERVES:
   - All 28 scheduled workout days
   - Existing completion records
   - Fuel meals and daily targets
   - Calories, protein and water
   - Recovery history
   - Progress calculations
   - All existing navigation handlers
   - Mana Strength and ManaLyfe

   LOAD AFTER BUILD 104450
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104460";

  const SHELL = "manaV83ProgramShell";
  const CONTENT = "manaV83Content";
  const TABS = "manaV83Tabs";
  const TITLE = "manaV83Title";

  const STYLE = "mana28ColourFinish104460Style";
  const CLASS = "mana28-colour-finish-104460";

  const ORANGE = "#FF7927";
  const ORANGE_LIGHT = "#FF9854";
  const WHITE = "#FFFFFF";
  const SILVER = "#C1C6CE";
  const BORDER = "#656D77";
  const SURFACE = "#15171A";

  const ICONS = {
    program: "ui/tab-workout.png",
    fuel: "ui/tab-fuel.png",
    progress: "ui/tab-progress.png",
    learn: "ui/tab-learning.png"
  };

  const LABELS = {
    overview: "Overview",
    program: "Workouts",
    fuel: "Fuel",
    progress: "Progress",
    learn: "Learning"
  };

  if (window.MANA28_COLOUR_FINISH_BUILD === BUILD) {
    return;
  }

  window.MANA28_COLOUR_FINISH_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  function root() {
    return $(SHELL);
  }

  function isMana28() {
    const s = root();
    const title = $(TITLE);

    if (!s || !title) return false;
    if (!s.classList.contains("open")) return false;

    return /^MANA\s*28\b/i.test(
      (title.textContent || "").trim()
    );
  }

  function activeTab() {
    return document.querySelector(
      "#" + TABS + " .mana-v83-tab.active"
    )?.dataset?.v83Tab || "";
  }

  /* ============================================================
     INSTALL COMPLETE MANA28 STYLE SYSTEM
     ============================================================ */

  function installStyles() {
    if ($(STYLE)) return;

    const style = document.createElement("style");
    style.id = STYLE;

    style.textContent = `

      /* ======================================
         MANA28 FOUNDATION
         ====================================== */

      #${SHELL}.${CLASS} {
        --m28-orange: ${ORANGE};
        --m28-white: ${WHITE};
        --m28-silver: ${SILVER};
        --m28-border: ${BORDER};
        --m28-surface: ${SURFACE};
      }

      #${SHELL}.${CLASS}
      .mana-v83-shell {
        background: #08090B !important;
        color: ${WHITE} !important;
      }

      /* ======================================
         SHARED HEADINGS
         ====================================== */

      #${SHELL}.${CLASS}
      #${CONTENT} h1,
      #${SHELL}.${CLASS}
      #${CONTENT} h2,
      #${SHELL}.${CLASS}
      #${CONTENT} h3 {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      #${SHELL}.${CLASS}
      .mana-v980-kicker,
      #${SHELL}.${CLASS}
      .mana-v981-kicker,
      #${SHELL}.${CLASS}
      .mana-v985-kicker,
      #${SHELL}.${CLASS}
      .mana-v978-kicker,
      #${SHELL}.${CLASS}
      .m1022-kicker {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      /* ======================================
         OVERVIEW
         ====================================== */

      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v978-launch {
        background: ${SURFACE} !important;
        background-image: none !important;
        border: 1px solid #656D77 !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v978-launch .mana-v978-icon {
        border: 1px solid ${WHITE} !important;
        background: #0B0D10 !important;
        box-shadow: none !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v978-launch .mana-v978-icon img {
        filter: none !important;
        opacity: 1 !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v978-label {
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v978-title {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v978-arrow {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #manaV1019ProgramBadge {
        color: ${SILVER} !important;
        border-color: ${BORDER} !important;
        background: #111317 !important;
      }

      #${SHELL}.${CLASS}
      .mana-v978-intro::after {
        background: ${ORANGE} !important;
      }

      /* ======================================
         WORKOUTS — WEEK SELECTORS
         ====================================== */

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-intro::after {
        background: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-weeks {
        border: 1px solid ${BORDER} !important;
        background: #08090B !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-week {
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
        background: transparent !important;
        box-shadow: none !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-week.active {
        background: ${ORANGE} !important;
        background-image: none !important;
        color: #08090B !important;
        -webkit-text-fill-color: #08090B !important;
        box-shadow: none !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-week-title {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-week-progress {
        background: #171A1F !important;
        border: 1px solid ${BORDER} !important;
        color: ${ORANGE_LIGHT} !important;
        -webkit-text-fill-color: ${ORANGE_LIGHT} !important;
      }

      /* ======================================
         WORKOUT CARDS
         ====================================== */

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-day {
        background: ${SURFACE} !important;
        background-image: none !important;
        border: 1px solid ${BORDER} !important;
        color: ${WHITE} !important;
        box-shadow: none !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-day::before {
        background: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-number {
        background: #191C21 !important;
        background-image: none !important;
        border: 1px solid ${BORDER} !important;
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      /* Completed workouts:
         No more green. Orange completion indicator. */

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-day.done {
        background: #19160F !important;
        background-image: none !important;
        border: 1px solid ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-day.done
      .mana-v980-number {
        background: #271A10 !important;
        background-image: none !important;
        border: 1px solid ${ORANGE} !important;
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-category,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-workout-category {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-title,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-workout-title,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-exercise-name {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-time,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-focus,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-exercise-detail {
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-arrow,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-back-week {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      /* Workout details and notes */

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-workout-head {
        border-bottom-color: ${BORDER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-duration {
        border-color: ${BORDER} !important;
        background: ${SURFACE} !important;
        color: ${ORANGE_LIGHT} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-note {
        background: ${SURFACE} !important;
        background-image: none !important;
        border-color: ${BORDER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-note::before {
        background: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-note-title {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-note-text {
        color: ${SILVER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v980-complete {
        background: ${ORANGE} !important;
        background-image: none !important;
        color: #08090B !important;
        -webkit-text-fill-color: #08090B !important;
        box-shadow: none !important;
      }

      /* ======================================
         FUEL — PRESERVE EXISTING MECHANICS
         ====================================== */

      #${SHELL}.${CLASS}
      #${CONTENT}
      .m1022-hero {
        border-bottom-color: ${BORDER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .m1022-hero h2 {
        color: ${WHITE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .m1022-hero p {
        color: ${SILVER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .m1022-card {
        border-color: ${BORDER} !important;
      }

      /* Keep the original meal illustrations,
         selection ticks and nutrition progress. */

      /* ======================================
         PROGRESS — ORANGE, WHITE, SILVER
         ====================================== */

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-head {
        border-bottom-color: ${BORDER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-head::after {
        background: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-kicker {
        color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-head p {
        color: ${SILVER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-periods {
        background: #08090B !important;
        border-color: ${BORDER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-period {
        background: transparent !important;
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
        border: 1px solid transparent !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-period.active {
        background: #25180F !important;
        background-image: none !important;
        border: 1px solid ${ORANGE} !important;
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-overall,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-card {
        background: ${SURFACE} !important;
        background-image: none !important;
        border-color: ${BORDER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-overall::before {
        background: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-overall-label {
        color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-overall-value,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-value {
        color: ${WHITE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-overall-value span {
        color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-overall-sub,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-sub,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-period-detail,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-label {
        color: ${SILVER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-overall-bar span,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-bar span {
        background: ${ORANGE} !important;
        background-image: none !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-overall-bar,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-bar {
        background: #353A40 !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-icon {
        border-color: ${BORDER} !important;
        background: #1B1E23 !important;
        color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-message {
        border-color: ${BORDER} !important;
        background: ${SURFACE} !important;
        color: ${SILVER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-message::before {
        background: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v981-message strong {
        color: ${ORANGE} !important;
      }

      /* ======================================
         LEARNING
         ====================================== */

      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v927-learn-item,
      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v985-learn-card,
      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v985-learn-button {
        border: 1px solid ${BORDER} !important;
        background: ${SURFACE} !important;
        background-image: none !important;
        box-shadow: none !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v927-learn-open,
      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v985-kicker,
      #${SHELL}.${CLASS}
      #${CONTENT}
      .mana-v985-learn-button > span:last-child {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v927-learn-body {
        color: ${SILVER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v985-head {
        border-bottom-color: ${BORDER} !important;
      }

      #${SHELL}.${CLASS}
      #${CONTENT} .mana-v985-head::after {
        background: ${ORANGE} !important;
      }

      /* ======================================
         BOTTOM NAVIGATION
         MATCH MANA STRENGTH
         ====================================== */

      #${SHELL}.${CLASS}
      #${TABS} {
        background: #08090B !important;
        border-top: 1px solid #464D55 !important;
      }

      #${SHELL}.${CLASS}
      #${TABS} .mana-v83-tab {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
        background: transparent !important;
        border: 1px solid transparent !important;
        box-shadow: none !important;
      }

      #${SHELL}.${CLASS}
      #${TABS} .mana-v83-tab.active {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
        background: #20160F !important;
        border: 1px solid ${ORANGE} !important;
      }

      #${SHELL}.${CLASS}
      #${TABS} .mana-v83-tab::before {
        background: #69727D !important;
      }

      #${SHELL}.${CLASS}
      #${TABS} .mana-v83-tab.active::before {
        background: ${ORANGE} !important;
      }

      /* Important compatibility fix:
         Older build 104430 hides tab images.
         Our approved images use mana28-keep
         to prevent that old rule applying. */

      html body
      #${SHELL}.${CLASS}
      #${TABS}
      button.mana-v83-tab
      .mana28-nav-art img.mana28-keep {
        display: block !important;
        visibility: visible !important;
        width: 100% !important;
        height: 100% !important;
        max-width: none !important;
        max-height: none !important;
        object-fit: contain !important;
        opacity: 1 !important;
        filter:
          grayscale(1)
          brightness(0)
          invert(1) !important;
      }

      html body
      #${SHELL}.${CLASS}
      #${TABS}
      button.mana-v83-tab.active
      .mana28-nav-art img.mana28-keep {
        filter:
          brightness(0)
          saturate(100%)
          invert(56%)
          sepia(84%)
          saturate(1242%)
          hue-rotate(342deg)
          brightness(105%)
          contrast(101%) !important;
      }

      #${SHELL}.${CLASS}
      #${TABS}
      .mana28-nav-art {
        display: grid !important;
        place-items: center !important;
        width: 28px !important;
        height: 28px !important;
        margin: 0 auto !important;
        overflow: visible !important;
      }

      #${SHELL}.${CLASS}
      #${TABS} .mana28-nav-label {
        color: inherit !important;
        -webkit-text-fill-color: inherit !important;
        font-weight: 800 !important;
        font-size: 11px !important;
      }

      #${SHELL}.${CLASS}
      #${TABS} .mana28-nav-overview svg,
      #${SHELL}.${CLASS}
      #${TABS} .mana28-nav-overview svg * {
        stroke: currentColor !important;
        fill: none !important;
      }

      /* ======================================
         MOBILE
         ====================================== */

      @media(max-width:600px) {

        #${SHELL}.${CLASS}
        #${TABS} .mana28-nav-art {
          width: 24px !important;
          height: 24px !important;
        }

        #${SHELL}.${CLASS}
        #${TABS} .mana28-nav-label {
          font-size: 10px !important;
        }

      }

    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     BOTTOM NAVIGATION — RESTORE IMAGES
     ============================================================ */

  function restoreIcons() {
    if (!isMana28()) return;

    const holder = $(TABS);
    if (!holder) return;

    holder.querySelectorAll(
      ".mana-v83-tab[data-v83-tab]"
    ).forEach(button => {

      const key = button.dataset.v83Tab;

      if (!(key in LABELS)) return;

      if (key === "overview") {
        // Preserve the existing working Overview SVG.
        return;
      }

      const file = ICONS[key];

      if (!file) return;

      let art = button.querySelector(
        ".mana28-nav-art"
      );

      if (!art) {
        art = document.createElement("span");
        art.className = "mana28-nav-art";
        art.setAttribute("aria-hidden", "true");

        button.prepend(art);
      }

      let image = art.querySelector("img");

      if (!image) {
        image = document.createElement("img");
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        art.replaceChildren(image);
      }

      // Make the image immune to the older
      // 104430 rule that hid all other images.
      image.classList.add("mana28-keep");

      if (image.getAttribute("src") !== file) {
        image.setAttribute("src", file);
      }

      button.dataset.mana28Nav104440 = key;
    });
  }

  /* ============================================================
     FUEL HEADER / SCROLL RESTORATION
     ============================================================ */

  function restoreFuelHeading() {
    if (!isMana28()) return;
    if (activeTab() !== "fuel") return;

    const holder = $(CONTENT);
    if (!holder) return;

    const fuel = holder.querySelector(
      "#manaV1015Fuel"
    );

    if (!fuel) return;

    const hero = fuel.querySelector(
      ".m1022-hero"
    );

    if (!hero) return;

    // Fuel already has a MANA 28 • FUEL kicker.
    // Keep it visible and avoid duplicating headers.

    const kicker = hero.querySelector(
      ".m1022-kicker"
    );

    if (
      kicker &&
      kicker.textContent.trim() !== "MANA 28 • FUEL"
    ) {
      kicker.textContent = "MANA 28 • FUEL";
    }
  }

  function resetFuelScroll() {
    if (!isMana28()) return;
    if (activeTab() !== "fuel") return;

    const s = root();

    // Return to the top only when the user
    // explicitly enters Fuel.
    // Do not reset scroll during meal selection.

    if (s) s.scrollTop = 0;

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });
  }

  /* ============================================================
     APPLY VISUAL FINISH
     ============================================================ */

  function apply() {
    const s = root();

    if (!s) return;

    const active = isMana28();

    s.classList.toggle(CLASS, active);

    if (!active) return;

    restoreIcons();
    restoreFuelHeading();
  }

  /* ============================================================
     SCHEDULER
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
     INITIALISATION
     ============================================================ */

  function init() {
    installStyles();
    apply();

    const s = root();

    if (s && window.MutationObserver) {
      const observer = new MutationObserver(
        schedule
      );

      observer.observe(s, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener(
      "click",
      event => {

        const clickedTab = event.target.closest(
          "#" + TABS +
          " .mana-v83-tab"
        );

        if (clickedTab) {
          const enteringFuel =
            clickedTab.dataset.v83Tab === "fuel" &&
            isMana28();

          schedule();

          if (enteringFuel) {
            setTimeout(resetFuelScroll, 180);
          }

          return;
        }

        if (
          event.target.closest(
            "#manaV80Mana28, #manaV83Back"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    window.addEventListener(
      "pageshow",
      schedule
    );

    console.log(
      "[Mana Movement] Mana28 complete colour finish ready — " +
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

;

/* SOURCE: mana28_final_screen_corrections_104470.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA28 FINAL SCREEN CORRECTIONS
   BUILD 104470

   COMPLETE JAVASCRIPT FILE

   FIXES
   ------------------------------------------------------------
   1. Overview illustration frames: white borders
   2. Remove unnecessary Overview orange card accents
   3. Whakatauki: Mana orange instead of gold
   4. Fuel: restore header visibility on entry
   5. Bottom navigation: correct missing illustrated icons
   6. Progress: remove purple heading artwork

   PRESERVES
   ------------------------------------------------------------
   - All existing Mana28 workouts
   - Saved workout completion records
   - Four-week workout schedule
   - Fuel meals and calculations
   - Protein, calories, water and recovery
   - 28-day progress tracking
   - All original navigation handlers
   - Mana Strength and ManaLyfe

   LOAD AFTER BUILD 104460
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104470";
  const SHELL_ID = "manaV83ProgramShell";
  const CONTENT_ID = "manaV83Content";
  const TITLE_ID = "manaV83Title";
  const TABS_ID = "manaV83Tabs";

  const STYLE_ID = "mana28Corrections104470Style";
  const ACTIVE_CLASS = "mana28-corrections-104470";

  const ORANGE = "#FF7927";
  const WHITE = "#FFFFFF";
  const SILVER = "#C1C6CE";

  const ICONS = {
    program: "ui/tab-workout.png",
    fuel: "ui/tab-fuel.png",
    progress: "ui/tab-progress.png",
    learn: "ui/tab-learning.png"
  };

  const LABELS = {
    overview: "Overview",
    program: "Workouts",
    fuel: "Fuel",
    progress: "Progress",
    learn: "Learning"
  };

  if (window.MANA28_CORRECTIONS_BUILD === BUILD) {
    return;
  }

  window.MANA28_CORRECTIONS_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  function shell() {
    return $(SHELL_ID);
  }

  function isMana28() {
    const root = shell();
    const title = $(TITLE_ID);

    if (!root || !title) return false;
    if (!root.classList.contains("open")) return false;

    return /^MANA\s*28\b/i.test(
      String(title.textContent || "")
        .replace(/\s+/g, " ")
        .trim()
    );
  }

  function activeTab() {
    return document.querySelector(
      "#" + TABS_ID + " .mana-v83-tab.active"
    )?.dataset?.v83Tab || "";
  }

  /* ============================================================
     INSTALL SCOPED COLOUR AND ICON STYLES
     ============================================================ */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `

      /* ======================================
         OVERVIEW — NEUTRAL CARD FINISH
         ====================================== */

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch {
        background: #15171A !important;
        background-image: none !important;
        border: 1px solid #656D77 !important;
        box-shadow: none !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch::before {
        display: none !important;
        content: none !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-icon {
        border: 1px solid #FFFFFF !important;
        background: #0B0D10 !important;
        background-image: none !important;
        box-shadow: none !important;
        border-radius: 12px !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-icon img {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        object-fit: contain !important;
        filter: none !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-label,
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-arrow {
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-title {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      /* Overview intro remains clean and understated. */

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-intro::after {
        background: #656D77 !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      #manaV1019ProgramBadge {
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
        border-color: #656D77 !important;
        background: #15171A !important;
      }

      /* ======================================
         WHAKATAUKI — MANA ORANGE
         ====================================== */

      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV985Whakatauki {
        border-left-color: ${ORANGE} !important;
        border-top-color: #444B53 !important;
        border-right-color: #444B53 !important;
        border-bottom-color: #444B53 !important;
        background: #15171A !important;
        background-image: none !important;
        box-shadow: none !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV985Whakatauki .mana-v985-footer-label {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV985Whakatauki strong {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV985Whakatauki span {
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

      /* ======================================
         FUEL — TOP HEADING
         ====================================== */

      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        margin-top: 0 !important;
        padding-top: 0 !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-kicker {
        display: block !important;
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero h2 {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero p {
        color: ${SILVER} !important;
      }

      /* ======================================
         PROGRESS — REMOVE PURPLE HEADING ICON
         ====================================== */

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-head > .mana-v981-icon,
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-head > .mana-v981-heading-icon,
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-head > .mana-v981-head-icon,
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-head > svg {
        display: none !important;
      }

      /* Keep the actual Progress data cards intact. */

      /* ======================================
         BOTTOM TABS — COMPLETE ILLUSTRATIONS
         ====================================== */

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID} {
        background: #08090B !important;
        border-top: 1px solid #464D55 !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana-v83-tab {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
        background: transparent !important;
        border: 1px solid transparent !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana-v83-tab.active {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
        background: #20160F !important;
        border: 1px solid ${ORANGE} !important;
      }

      /* A dedicated illustration surface avoids the older
         PNG filters that produced blank grey/orange squares. */

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana28-nav-art {
        position: relative !important;
        display: grid !important;
        place-items: center !important;
        width: 28px !important;
        height: 28px !important;
        flex: 0 0 28px !important;
        overflow: visible !important;
        margin: 0 auto !important;
        background: transparent !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana28-nav-art .mana28-nav-picture-104470 {
        display: block !important;
        width: 27px !important;
        height: 27px !important;
        flex: 0 0 27px !important;
        background-position: center !important;
        background-repeat: no-repeat !important;
        background-size: contain !important;
        filter: grayscale(1) brightness(0) invert(1) !important;
        opacity: 1 !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana-v83-tab.active
      .mana28-nav-picture-104470 {
        filter:
          brightness(0)
          saturate(100%)
          invert(56%)
          sepia(84%)
          saturate(1242%)
          hue-rotate(342deg)
          brightness(105%)
          contrast(101%) !important;
      }

      /* Keep the compatibility image element available to
         existing modules, but make it visually inert. */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana28-nav-art
      img.mana28-keep {
        position: absolute !important;
        width: 1px !important;
        height: 1px !important;
        min-width: 0 !important;
        min-height: 0 !important;
        opacity: 0 !important;
        pointer-events: none !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana28-nav-label {
        color: inherit !important;
        -webkit-text-fill-color: inherit !important;
        font-weight: 800 !important;
      }

      /* The Overview icon is already working.
         Preserve its original clean four-square symbol. */

      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana28-nav-overview svg {
        width: 24px !important;
        height: 24px !important;
        display: block !important;
      }

      @media(max-width:600px) {

        #${SHELL_ID}.${ACTIVE_CLASS}
        #${TABS_ID}
        .mana28-nav-art {
          width: 25px !important;
          height: 25px !important;
          flex-basis: 25px !important;
        }

        #${SHELL_ID}.${ACTIVE_CLASS}
        #${TABS_ID}
        .mana28-nav-picture-104470 {
          width: 24px !important;
          height: 24px !important;
        }

      }

    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     RESTORE BOTTOM ICON ARTWORK
     ============================================================ */

  function updateNavigationIcons() {
    if (!isMana28()) return;

    const tabs = $(TABS_ID);
    if (!tabs) return;

    tabs.querySelectorAll(
      ".mana-v83-tab[data-v83-tab]"
    ).forEach(button => {

      const key = button.dataset.v83Tab;

      if (!(key in LABELS)) return;
      if (key === "overview") return;

      const file = ICONS[key];
      if (!file) return;

      let art = button.querySelector(".mana28-nav-art");

      if (!art) {
        art = document.createElement("span");
        art.className = "mana28-nav-art";
        art.setAttribute("aria-hidden", "true");
        button.prepend(art);
      }

      // Preserve one compatibility image for the existing
      // Mana28 modules. Those modules expect an img to exist.

      let image = art.querySelector("img");

      if (!image) {
        image = document.createElement("img");
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        image.className = "mana28-keep";
        art.appendChild(image);
      }

      image.classList.add("mana28-keep");

      if (image.getAttribute("src") !== file) {
        image.setAttribute("src", file);
      }

      // Build a separate illustration using the same
      // approved asset, avoiding old image styling.

      let picture = art.querySelector(
        ".mana28-nav-picture-104470"
      );

      if (!picture) {
        picture = document.createElement("span");
        picture.className =
          "mana28-nav-picture-104470";
        picture.setAttribute("aria-hidden", "true");
        art.appendChild(picture);
      }

      const desired = 'url("' + file + '")';

      if (picture.style.backgroundImage !== desired) {
        picture.style.backgroundImage = desired;
      }

      button.dataset.mana28Nav104440 = key;
    });
  }

  /* ============================================================
     FUEL — CORRECT VIEW ENTRY POSITION
     ============================================================ */

  function restoreFuelHeader() {
    if (!isMana28()) return;
    if (activeTab() !== "fuel") return;

    const content = $(CONTENT_ID);
    const fuel = content?.querySelector("#manaV1015Fuel");
    const hero = fuel?.querySelector(".m1022-hero");

    if (!hero) return;

    const kicker = hero.querySelector(".m1022-kicker");

    if (kicker) {
      if (kicker.textContent.trim() !== "MANA 28 • FUEL") {
        kicker.textContent = "MANA 28 • FUEL";
      }
    }
  }

  let lastTab = "";

  function handleTabPosition() {
    if (!isMana28()) {
      lastTab = "";
      return;
    }

    const tab = activeTab();

    if (tab === lastTab) return;
    lastTab = tab;

    if (tab !== "fuel") return;

    // Scroll only on entering Fuel, never when logging meals.
    // Allow the existing Fuel renderer to finish first.

    [100, 300, 600].forEach(delay => {
      setTimeout(() => {
        if (!isMana28()) return;
        if (activeTab() !== "fuel") return;

        restoreFuelHeader();

        const s = shell();

        if (s) s.scrollTop = 0;

        const inner = s?.querySelector(".mana-v83-shell");
        if (inner) inner.scrollTop = 0;

        window.scrollTo(0, 0);
      }, delay);
    });
  }

  /* ============================================================
     REMOVE PROGRESS DECORATIVE PURPLE ICON
     ============================================================ */

  function removeProgressHeadingIcon() {
    if (!isMana28()) return;
    if (activeTab() !== "progress") return;

    const content = $(CONTENT_ID);
    const head = content?.querySelector(".mana-v981-head");

    if (!head) return;

    // Only hide decorative artwork associated with the
    // main heading. Never remove the tracking cards.

    const candidates = head.querySelectorAll(
      ".mana-v981-icon, " +
      ".mana-v981-heading-icon, " +
      ".mana-v981-head-icon"
    );

    candidates.forEach(icon => {
      icon.style.setProperty(
        "display",
        "none",
        "important"
      );
    });
  }

  /* ============================================================
     APPLY
     ============================================================ */

  function apply() {
    const root = shell();
    if (!root) return;

    const active = isMana28();

    root.classList.toggle(ACTIVE_CLASS, active);

    if (!active) {
      lastTab = "";
      return;
    }

    updateNavigationIcons();
    restoreFuelHeader();
    removeProgressHeadingIcon();
    handleTabPosition();
  }

  /* ============================================================
     STABLE UPDATE SCHEDULER
     ============================================================ */

  let pending = false;

  function schedule() {
    if (pending) return;

    pending = true;

    requestAnimationFrame(() => {
      pending = false;
      apply();
    });
  }

  /* ============================================================
     INITIALISE
     ============================================================ */

  function init() {
    installStyles();
    apply();

    const root = shell();

    if (root && window.MutationObserver) {
      const observer = new MutationObserver(schedule);

      observer.observe(root, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "#manaV83Tabs, " +
            "#manaV83ProgramShell, " +
            "#manaV80Mana28"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    window.addEventListener(
      "pageshow",
      schedule
    );

    console.log(
      "[Mana Movement] Mana28 screen corrections ready — " +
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

;

/* SOURCE: mana28_visual_repair_104480.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   MANA28 VISUAL REPAIR
   BUILD 104480

   COMPLETE JAVASCRIPT FILE

   FIXES
   ------------------------------------------------------------
   1. Overview illustration borders: Mana orange
   2. Small Overview illustrations: white/silver
   3. Profile labels and actions: orange where present
   4. Bottom navigation: fix blank square icons
   5. Use the same icon treatment as Mana Strength
   6. Fuel: keep Mana28 heading visible
   7. Progress: remove decorative purple heading icon

   PRESERVES
   ------------------------------------------------------------
   - Workout schedules and exercises
   - Saved completion records
   - All Fuel and tracking calculations
   - Water and recovery
   - Progress history and percentages
   - Learning and whakatauki
   - All existing navigation and click handlers
   - Mana Strength and ManaLyfe

   LOAD AFTER BUILD 104470
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104480";

  const SHELL_ID = "manaV83ProgramShell";
  const TITLE_ID = "manaV83Title";
  const CONTENT_ID = "manaV83Content";
  const TABS_ID = "manaV83Tabs";

  const STYLE_ID = "mana28VisualRepair104480Style";
  const ACTIVE_CLASS = "mana28-visual-repair-104480";

  const ORANGE = "#FF7927";
  const WHITE = "#FFFFFF";
  const SILVER = "#C1C6CE";

  const ICONS = {
    program: "ui/tab-workout.png",
    fuel: "ui/tab-fuel.png",
    progress: "ui/tab-progress.png",
    learn: "ui/tab-learning.png"
  };

  if (window.MANA28_VISUAL_REPAIR_BUILD === BUILD) {
    return;
  }

  window.MANA28_VISUAL_REPAIR_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  function shell() {
    return $(SHELL_ID);
  }

  function isMana28() {
    const root = shell();
    const title = $(TITLE_ID);

    if (!root || !title) return false;
    if (!root.classList.contains("open")) return false;

    const name = String(title.textContent || "")
      .replace(/\s+/g, " ")
      .trim()
      .toUpperCase();

    return name === "MANA 28";
  }

  function activeTab() {
    return document.querySelector(
      "#" + TABS_ID + " .mana-v83-tab.active"
    )?.dataset?.v83Tab || "";
  }

  /* ============================================================
     CSS
     ============================================================ */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `

      /* ======================================
         OVERVIEW ILLUSTRATIONS
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-icon {
        border: 1px solid ${ORANGE} !important;
        border-radius: 12px !important;
        background: #0B0D10 !important;
        background-image: none !important;
        box-shadow: none !important;
      }

      /* Keep the artwork details visible.
         Don't invert the whole image because
         that also turns its dark background white. */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-icon img {
        display: block !important;
        visibility: visible !important;
        width: 100% !important;
        height: 100% !important;
        object-fit: contain !important;
        filter: grayscale(1) brightness(1.8) !important;
        opacity: 1 !important;
      }

      /* ======================================
         PROFILE LABELS / ACTIONS
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      [data-v978-tab="profile"] .mana-v978-label,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      [data-v978-tab="profile"] .mana-v978-arrow,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana28-profile-action {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      /* ======================================
         BOTTOM NAVIGATION
         RESTORE REAL ILLUSTRATIONS
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID} {
        background: #08090B !important;
        border-top: 1px solid #464D55 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID} button.mana-v83-tab {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
        background: transparent !important;
        background-image: none !important;
        border: 1px solid transparent !important;
        box-shadow: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID} button.mana-v83-tab.active {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
        background: #20160F !important;
        background-image: none !important;
        border: 1px solid ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID} .mana28-nav-art {
        position: relative !important;
        display: grid !important;
        place-items: center !important;
        width: 29px !important;
        height: 29px !important;
        min-height: 29px !important;
        flex: 0 0 29px !important;
        margin: 0 auto !important;
        padding: 0 !important;
        overflow: visible !important;
        background: transparent !important;
        border: none !important;
      }

      /* Remove the duplicate background-image
         illustration introduced in build 104470.
         This is what was showing as a solid square. */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana28-nav-picture-104470 {
        display: none !important;
        visibility: hidden !important;
        background-image: none !important;
      }

      /* Show the original PNG illustrations.
         Use the same grayscale treatment as
         the working Mana Strength navigation. */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      button.mana-v83-tab
      .mana28-nav-art img.mana28-keep {
        display: block !important;
        position: static !important;
        visibility: visible !important;
        width: 29px !important;
        height: 29px !important;
        min-width: 29px !important;
        min-height: 29px !important;
        max-width: 29px !important;
        max-height: 29px !important;
        margin: 0 auto !important;
        object-fit: contain !important;
        opacity: 1 !important;
        pointer-events: none !important;
        box-shadow: none !important;
        filter: grayscale(1) brightness(1.8) !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      button.mana-v83-tab.active
      .mana28-nav-art img.mana28-keep {
        filter: grayscale(1) brightness(1.8) !important;
        opacity: 1 !important;
      }

      /* Previous decorative inline SVGs
         must not overlap the restored artwork. */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana-v83-tab:not([data-v83-tab="overview"])
      .mana28-tab-icon {
        display: none !important;
      }

      /* Overview keeps its existing four-square icon. */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana28-nav-overview svg {
        display: block !important;
        width: 24px !important;
        height: 24px !important;
        stroke: currentColor !important;
        fill: none !important;
        filter: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${TABS_ID}
      .mana28-nav-label {
        display: block !important;
        color: inherit !important;
        -webkit-text-fill-color: inherit !important;
        font-size: 11px !important;
        font-weight: 800 !important;
        line-height: 1.15 !important;
      }

      /* ======================================
         FUEL HEADER
         ====================================== */

      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-fuel-active
      .mana-v83-head {
        position: sticky !important;
        top: 0 !important;
        z-index: 24501 !important;
        background: #08090B !important;
        padding: 9px 0 13px !important;
        margin-bottom: 15px !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-fuel-active
      #${TITLE_ID} {
        visibility: visible !important;
        opacity: 1 !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-fuel-active
      .mana-v83-brand-wrap,
      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-fuel-active
      .mana-v83-sub {
        visibility: visible !important;
        opacity: 1 !important;
      }

      /* ======================================
         PROGRESS — REMOVE PURPLE HEADING ICON
         ====================================== */

      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-progress-active
      #${CONTENT_ID}
      .mana-v981-head svg,

      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-progress-active
      #${CONTENT_ID}
      .mana-v981-head img,

      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-progress-active
      #${CONTENT_ID}
      .mana-v981-head [class*="heading-icon"],

      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-progress-active
      #${CONTENT_ID}
      .mana-v981-head [class*="head-icon"] {
        display: none !important;
      }

      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-progress-active
      #${CONTENT_ID}
      .mana-v981-head h2 {
        padding-left: 0 !important;
        margin-left: 0 !important;
      }

      /* ======================================
         MOBILE
         ====================================== */

      @media(max-width:600px) {
        html body
        #${SHELL_ID}.${ACTIVE_CLASS}
        #${TABS_ID} .mana28-nav-art {
          width: 26px !important;
          height: 26px !important;
          min-height: 26px !important;
          flex-basis: 26px !important;
        }

        html body
        #${SHELL_ID}.${ACTIVE_CLASS}
        #${TABS_ID}
        button.mana-v83-tab
        .mana28-nav-art img.mana28-keep {
          width: 26px !important;
          height: 26px !important;
          min-width: 26px !important;
          min-height: 26px !important;
          max-width: 26px !important;
          max-height: 26px !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     ENSURE EACH TAB HAS THE ORIGINAL IMAGE
     ============================================================ */

  function repairNavigation() {
    if (!isMana28()) return;

    const holder = $(TABS_ID);
    if (!holder) return;

    holder.querySelectorAll(
      ".mana-v83-tab[data-v83-tab]"
    ).forEach(button => {
      const key = button.dataset.v83Tab;

      if (key === "overview") return;

      const file = ICONS[key];
      if (!file) return;

      let art = button.querySelector(".mana28-nav-art");

      if (!art) {
        art = document.createElement("span");
        art.className = "mana28-nav-art";
        art.setAttribute("aria-hidden", "true");
        button.prepend(art);
      }

      let image = art.querySelector("img.mana28-keep");

      if (!image) {
        image = document.createElement("img");
        image.className = "mana28-keep";
        image.alt = "";
        image.setAttribute("aria-hidden", "true");
        art.appendChild(image);
      }

      if (image.getAttribute("src") !== file) {
        image.setAttribute("src", file);
      }

      // The older 104470 module sometimes recreates
      // a duplicate background image. CSS hides that
      // duplicate while keeping this actual PNG visible.
    });
  }

  /* ============================================================
     PROGRESS HEADING — REMOVE DECORATION
     ============================================================ */

  function repairProgressHeading() {
    if (!isMana28()) return;
    if (activeTab() !== "progress") return;

    const holder = $(CONTENT_ID);
    const head = holder?.querySelector(".mana-v981-head");

    if (!head) return;

    // Remove only visual icons inside the main heading,
    // never the actual progress data or tracking cards.

    head.querySelectorAll("svg, img").forEach(image => {
      image.style.setProperty(
        "display",
        "none",
        "important"
      );
    });
  }

  /* ============================================================
     ACTIVE VIEW STYLING
     ============================================================ */

  function apply() {
    const root = shell();
    if (!root) return;

    const active = isMana28();
    const tab = active ? activeTab() : "";

    root.classList.toggle(ACTIVE_CLASS, active);

    root.classList.toggle(
      "mana28-fuel-active",
      active && tab === "fuel"
    );

    root.classList.toggle(
      "mana28-progress-active",
      active && tab === "progress"
    );

    if (!active) return;

    repairNavigation();
    repairProgressHeading();
  }

  /* ============================================================
     FUEL ENTRY SCROLL
     ============================================================ */

  let previousTab = "";

  function trackTab() {
    if (!isMana28()) {
      previousTab = "";
      return;
    }

    const tab = activeTab();

    if (tab === previousTab) return;

    previousTab = tab;

    if (tab !== "fuel") return;

    // Execute only on entering Fuel.
    // Do not interfere with scrolling while
    // selecting or logging individual meals.

    setTimeout(() => {
      if (!isMana28()) return;
      if (activeTab() !== "fuel") return;

      const root = shell();

      if (root) root.scrollTop = 0;

      const scroller = document.scrollingElement;

      if (scroller) scroller.scrollTop = 0;
    }, 120);
  }

  /* ============================================================
     STABLE UPDATE SCHEDULER
     ============================================================ */

  let queued = false;

  function schedule() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      apply();
      trackTab();
    });
  }

  /* ============================================================
     INITIALISE
     ============================================================ */

  function init() {
    installStyles();

    apply();
    trackTab();

    const root = shell();

    if (root && window.MutationObserver) {
      const observer = new MutationObserver(schedule);

      observer.observe(root, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "#manaV83Tabs, " +
            "#manaV83ProgramShell, " +
            "#manaV80Mana28"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    window.addEventListener(
      "pageshow",
      schedule
    );

    console.log(
      "[Mana28] Visual repair ready — " + BUILD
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

/* SOURCE: mana28_final_polish_104490.js */
;
/* ============================================================
   MANA MOVEMENT TRAINING
   MANA28 FINAL POLISH
   BUILD 104490

   COMPLETE JAVASCRIPT FILE

   FIXES
   ------------------------------------------------------------
   1. Overview card small text to orange
      - WORKOUTS / FUEL / PROGRESS / LEARN
      - VIEW WORKOUTS / OPEN FUEL / VIEW PROGRESS / LEARN MORE

   2. Fuel heading restored
      - MANA 28 • FUEL
      - Fuel with purpose
      - supporting paragraph visible

   3. Progress yellow icon boxes removed

   4. Progress bars all orange

   PRESERVES
   ------------------------------------------------------------
   - Workouts and completion ticks
   - Saved progress
   - Fuel meals and calculations
   - Water and recovery
   - Learning content
   - Bottom tab functionality
   - Mana Strength and ManaLyfe

   LOAD AFTER BUILD 104480
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104490";

  const SHELL_ID = "manaV83ProgramShell";
  const TITLE_ID = "manaV83Title";
  const CONTENT_ID = "manaV83Content";
  const TABS_ID = "manaV83Tabs";

  const STYLE_ID = "mana28FinalPolish104490Style";
  const ACTIVE_CLASS = "mana28-final-polish-104490";

  const ORANGE = "#FF7927";
  const WHITE = "#FFFFFF";
  const SILVER = "#C1C6CE";

  if (window.MANA28_FINAL_POLISH_BUILD === BUILD) {
    return;
  }

  window.MANA28_FINAL_POLISH_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  function shell() {
    return $(SHELL_ID);
  }

  function title() {
    return $(TITLE_ID);
  }

  function content() {
    return $(CONTENT_ID);
  }

  function isMana28() {
    const root = shell();
    const t = title();

    if (!root || !t) return false;
    if (!root.classList.contains("open")) return false;

    const text = String(t.textContent || "")
      .replace(/\s+/g, " ")
      .trim()
      .toUpperCase();

    return text === "MANA 28";
  }

  function activeTab() {
    return document.querySelector(
      "#" + TABS_ID + " .mana-v83-tab.active"
    )?.dataset?.v83Tab || "";
  }

  /* ============================================================
     CSS
     ============================================================ */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      /* ======================================
         OVERVIEW CARD TEXT
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-label {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-arrow {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v978-launch .mana-v978-title {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      /* ======================================
         FUEL HEADING
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        margin-top: 0 !important;
        padding-top: 0 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-kicker {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero h2 {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero p {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

      /* Also keep the app header visible while in Fuel. */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-fuel-active
      .mana-v83-head {
        position: sticky !important;
        top: 0 !important;
        z-index: 24501 !important;
        background: #08090B !important;
        padding-top: 10px !important;
        padding-bottom: 12px !important;
      }

      /* ======================================
         PROGRESS
         REMOVE YELLOW BOXES / MAKE BARS ORANGE
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-card-head .mana-v981-icon,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-icon {
        display: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-card-head {
        gap: 0 !important;
        align-items: center !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall-bar span,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-bar span {
        background: ${ORANGE} !important;
        background-image: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall-bar,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-bar {
        background: #353A40 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall-label,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-message strong {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-message::before,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall::before {
        background: ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-period.active {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
        border-color: ${ORANGE} !important;
      }

      /* ======================================
         SAFETY: KEEP PROGRESS HEADING CLEAN
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-progress-active
      #${CONTENT_ID}
      .mana-v981-head svg,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-progress-active
      #${CONTENT_ID}
      .mana-v981-head img,

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.mana28-progress-active
      #${CONTENT_ID}
      .mana-v981-head [class*="icon"] {
        display: none !important;
      }

      /* ======================================
         MOBILE
         ====================================== */

      @media (max-width: 600px) {
        html body
        #${SHELL_ID}.${ACTIVE_CLASS}
        #manaV1015Fuel .m1022-hero h2 {
          font-size: 26px !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     FUEL HEADING CONTENT
     ============================================================ */

  function repairFuelHeading() {
    if (!isMana28()) return;
    if (activeTab() !== "fuel") return;

    const holder = content();
    if (!holder) return;

    const fuelRoot = holder.querySelector("#manaV1015Fuel");
    if (!fuelRoot) return;

    const hero = fuelRoot.querySelector(".m1022-hero");
    if (!hero) return;

    const kicker = hero.querySelector(".m1022-kicker");
    const heading = hero.querySelector("h2");
    const paragraph = hero.querySelector("p");

    if (kicker) {
      kicker.textContent = "MANA 28 • FUEL";
    }

    if (heading) {
      heading.textContent = "Fuel with purpose";
    }

    if (paragraph) {
      paragraph.textContent =
        "Choose your meals, see what you've logged, then check where you sit for the day.";
    }
  }

  /* ============================================================
     PROGRESS CLEANUP
     ============================================================ */

  function repairProgressDecorations() {
    if (!isMana28()) return;
    if (activeTab() !== "progress") return;

    const holder = content();
    if (!holder) return;

    holder.querySelectorAll(
      ".mana-v981-icon, .mana-v981-card-head .mana-v981-icon"
    ).forEach(node => {
      node.style.setProperty("display", "none", "important");
    });
  }

  /* ============================================================
     ACTIVE VIEW STATE
     ============================================================ */

  function apply() {
    const root = shell();
    if (!root) return;

    const active = isMana28();
    const tab = active ? activeTab() : "";

    root.classList.toggle(ACTIVE_CLASS, active);
    root.classList.toggle(
      "mana28-fuel-active",
      active && tab === "fuel"
    );
    root.classList.toggle(
      "mana28-progress-active",
      active && tab === "progress"
    );

    if (!active) return;

    repairFuelHeading();
    repairProgressDecorations();
  }

  /* ============================================================
     FUEL ENTRY POSITION
     ============================================================ */

  let previousTab = "";

  function trackTabEntry() {
    if (!isMana28()) {
      previousTab = "";
      return;
    }

    const tab = activeTab();

    if (tab === previousTab) return;
    previousTab = tab;

    if (tab !== "fuel") return;

    [120, 280, 500].forEach(delay => {
      setTimeout(() => {
        if (!isMana28()) return;
        if (activeTab() !== "fuel") return;

        repairFuelHeading();

        const root = shell();
        if (root) root.scrollTop = 0;

        const scroller = document.scrollingElement;
        if (scroller) scroller.scrollTop = 0;
      }, delay);
    });
  }

  /* ============================================================
     SCHEDULER
     ============================================================ */

  let queued = false;

  function schedule() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      apply();
      trackTabEntry();
    });
  }

  /* ============================================================
     INIT
     ============================================================ */

  function init() {
    installStyles();
    apply();
    trackTabEntry();

    const root = shell();

    if (root && window.MutationObserver) {
      const observer = new MutationObserver(schedule);

      observer.observe(root, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "#manaV83Tabs, #manaV83ProgramShell, #manaV80Mana28"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    window.addEventListener(
      "pageshow",
      schedule
    );

    console.log(
      "[Mana28] Final polish ready — " + BUILD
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

/* SOURCE: mana28_fuel_progress_finish_104500.js */
;
/* ============================================================
   MANA MOVEMENT TRAINING
   MANA28 FUEL + PROGRESS FINISH
   BUILD 104500

   COMPLETE JAVASCRIPT FILE

   FIXES
   ------------------------------------------------------------
   1. Remove the last yellow / gold border treatment
      from Progress and replace with clean orange/grey

   2. Keep all Progress bars orange

   3. Restore the Fuel heading properly:
      - shell header stays visible
      - runner + MANA28 visible
      - MANA 28 • FUEL visible
      - Fuel with purpose visible
      - supporting paragraph visible

   PRESERVES
   ------------------------------------------------------------
   - workouts and completion ticks
   - saved progress
   - fuel meals and calculations
   - water and recovery
   - learning content
   - bottom tabs
   - Mana Strength and ManaLyfe

   LOAD AFTER BUILD 104490
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "104500";

  const SHELL_ID = "manaV83ProgramShell";
  const TITLE_ID = "manaV83Title";
  const CONTENT_ID = "manaV83Content";
  const TABS_ID = "manaV83Tabs";

  const STYLE_ID = "mana28FuelProgressFinish104500Style";
  const ACTIVE_CLASS = "mana28-fuel-progress-finish-104500";

  const ORANGE = "#FF7927";
  const WHITE = "#FFFFFF";
  const SILVER = "#C1C6CE";
  const BORDER = "#656D77";
  const DARK = "#15171A";
  const BLACK = "#08090B";

  if (window.MANA28_FUEL_PROGRESS_FINISH_BUILD === BUILD) {
    return;
  }

  window.MANA28_FUEL_PROGRESS_FINISH_BUILD = BUILD;

  const $ = id => document.getElementById(id);

  function shell() {
    return $(SHELL_ID);
  }

  function title() {
    return $(TITLE_ID);
  }

  function content() {
    return $(CONTENT_ID);
  }

  function isMana28() {
    const root = shell();
    const t = title();

    if (!root || !t) return false;
    if (!root.classList.contains("open")) return false;

    const text = String(t.textContent || "")
      .replace(/\s+/g, " ")
      .trim()
      .toUpperCase();

    return text === "MANA 28";
  }

  function activeTab() {
    return document.querySelector(
      "#" + TABS_ID + " .mana-v83-tab.active"
    )?.dataset?.v83Tab || "";
  }

  /* ============================================================
     CSS
     ============================================================ */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `
      /* ======================================
         FUEL HEADER — SHELL HEADER STAYS VISIBLE
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.m28-104500-fuel
      .mana-v83-head {
        display: flex !important;
        visibility: visible !important;
        opacity: 1 !important;
        position: sticky !important;
        top: 0 !important;
        z-index: 24510 !important;
        background: ${BLACK} !important;
        padding-top: 10px !important;
        padding-bottom: 12px !important;
        margin-bottom: 12px !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.m28-104500-fuel
      .mana-v83-brand-wrap,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.m28-104500-fuel
      .mana-v83-mark,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.m28-104500-fuel
      #${TITLE_ID},
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.m28-104500-fuel
      .mana-v83-sub {
        visibility: visible !important;
        opacity: 1 !important;
        display: flex !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}.m28-104500-fuel
      .mana-v83-sub {
        display: block !important;
      }

      /* ======================================
         FUEL HERO — ALWAYS VISIBLE
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        position: relative !important;
        z-index: 2 !important;
        margin-top: 0 !important;
        padding-top: 0 !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-kicker {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero h2 {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #manaV1015Fuel .m1022-hero p {
        display: block !important;
        visibility: visible !important;
        opacity: 1 !important;
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

      /* ======================================
         PROGRESS — REMOVE ALL YELLOW / GOLD LOOK
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-periods {
        border: 1px solid ${BORDER} !important;
        background: ${BLACK} !important;
        box-shadow: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-period {
        border: 1px solid transparent !important;
        background: transparent !important;
        box-shadow: none !important;
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-period.active {
        border: 1px solid ${ORANGE} !important;
        background: #20160F !important;
        box-shadow: none !important;
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-card,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-message {
        border: 1px solid ${BORDER} !important;
        background: ${DARK} !important;
        background-image: none !important;
        box-shadow: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall::before,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-message::before {
        background: ${ORANGE} !important;
      }

      /* Kill any leftover yellow/gold accent rules */
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-card,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-message,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-periods,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-period.active {
        outline: none !important;
      }

      /* ======================================
         PROGRESS BARS — ORANGE
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall-bar,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-bar {
        background: #353A40 !important;
        box-shadow: none !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall-bar span,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-bar span {
        background: ${ORANGE} !important;
        background-image: none !important;
      }

      /* ======================================
         PROGRESS LABELS
         ====================================== */

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall-label,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-message strong {
        color: ${ORANGE} !important;
        -webkit-text-fill-color: ${ORANGE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall-value,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-value {
        color: ${WHITE} !important;
        -webkit-text-fill-color: ${WHITE} !important;
      }

      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-overall-sub,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-sub,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-label,
      html body
      #${SHELL_ID}.${ACTIVE_CLASS}
      #${CONTENT_ID}
      .mana-v981-period-detail {
        color: ${SILVER} !important;
        -webkit-text-fill-color: ${SILVER} !important;
      }

      @media (max-width: 600px) {
        html body
        #${SHELL_ID}.${ACTIVE_CLASS}
        #manaV1015Fuel .m1022-hero h2 {
          font-size: 26px !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     FUEL HERO REPAIR
     ============================================================ */

  function ensureFuelHero() {
    if (!isMana28()) return;
    if (activeTab() !== "fuel") return;

    const holder = content();
    if (!holder) return;

    const fuelRoot = holder.querySelector("#manaV1015Fuel");
    if (!fuelRoot) return;

    let hero = fuelRoot.querySelector(".m1022-hero");

    if (!hero) {
      hero = document.createElement("section");
      hero.className = "m1022-hero";
      fuelRoot.prepend(hero);
    }

    let kicker = hero.querySelector(".m1022-kicker");
    if (!kicker) {
      kicker = document.createElement("div");
      kicker.className = "m1022-kicker";
      hero.prepend(kicker);
    }

    let heading = hero.querySelector("h2");
    if (!heading) {
      heading = document.createElement("h2");
      hero.appendChild(heading);
    }

    let paragraph = hero.querySelector("p");
    if (!paragraph) {
      paragraph = document.createElement("p");
      hero.appendChild(paragraph);
    }

    kicker.textContent = "MANA 28 • FUEL";
    heading.textContent = "Fuel with purpose";
    paragraph.textContent =
      "Choose your meals, see what you've logged, then check where you sit for the day.";
  }

  /* ============================================================
     VIEW STATE
     ============================================================ */

  function apply() {
    const root = shell();
    if (!root) return;

    const active = isMana28();
    const tab = active ? activeTab() : "";

    root.classList.toggle(ACTIVE_CLASS, active);
    root.classList.toggle("m28-104500-fuel", active && tab === "fuel");

    if (!active) return;

    ensureFuelHero();
  }

  /* ============================================================
     TAB ENTRY TRACKING
     ============================================================ */

  let previousTab = "";

  function trackTabEntry() {
    if (!isMana28()) {
      previousTab = "";
      return;
    }

    const tab = activeTab();

    if (tab === previousTab) return;
    previousTab = tab;

    if (tab !== "fuel") return;

    [120, 320, 650].forEach(delay => {
      setTimeout(() => {
        if (!isMana28()) return;
        if (activeTab() !== "fuel") return;

        ensureFuelHero();

        const root = shell();
        if (root) root.scrollTop = 0;

        const scroller = document.scrollingElement;
        if (scroller) scroller.scrollTop = 0;
      }, delay);
    });
  }

  /* ============================================================
     SCHEDULER
     ============================================================ */

  let queued = false;

  function schedule() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      apply();
      trackTabEntry();
    });
  }

  /* ============================================================
     INIT
     ============================================================ */

  function init() {
    installStyles();
    apply();
    trackTabEntry();

    const root = shell();

    if (root && window.MutationObserver) {
      const observer = new MutationObserver(schedule);
      observer.observe(root, {
        childList: true,
        subtree: true
      });
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest(
            "#manaV83Tabs, #manaV83ProgramShell, #manaV80Mana28"
          )
        ) {
          schedule();
        }
      },
      true
    );

    window.addEventListener("mana:program-tab-change", schedule);
    window.addEventListener("pageshow", schedule);

    console.log(
      "[Mana28] Fuel + Progress finish ready — " + BUILD
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }

})();

;