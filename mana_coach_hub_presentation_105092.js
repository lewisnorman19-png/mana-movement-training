/* MANA MOVEMENT — Coach Hub presentation bundle, build 105092.
 * Original module boundaries, guards and execution order retained.
 * Secure photo handling retained verbatim. Inbox and navigation engine remain separate.
 * Legacy sources retained for rollback.
 */

/* SOURCE: mana_coach_premium_finish_105000.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   COACH HUB — PREMIUM FINAL POLISH
   BUILD 105000

   COMPLETE JAVASCRIPT FILE

   DESIGN
   - Black / charcoal backgrounds
   - Orange #FF7927
   - White headings
   - Silver secondary text
   - Consistent borders and spacing
   - Compact cards
   - Responsive laptop and mobile layouts

   UPGRADES
   1. Client Profile
   2. Coach Chat
   3. Coaching Actions
   4. Assigned Programs
   5. Program Upgrade Requests
   6. Coach Summary
   7. Coach Tools
   8. Coach Notes
   9. History and Results

   SAFETY
   - No Supabase writes
   - No DOM element replacements
   - No navigation overrides
   - No new button click handlers
   - No timer or program changes
   - No client data manipulation
   - Preserves original chat functionality
   - Preserves existing View Client behaviour
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "105000";
  const FLAG = "MANA_COACH_PREMIUM_105000";

  if (window[FLAG]) return;
  window[FLAG] = true;

  const VIEW = "coachClientDetailView";
  const STYLE = "manaCoachPremiumStyle105000";
  const CHAT_CLASS = "mana-coach-chat-105000";

  const $ = id => document.getElementById(id);

  let observer = null;
  let observedView = null;
  let refreshPending = false;

  /* ============================================================
     CLIENT SCREEN DETECTION
     ============================================================ */

  function detailOpen() {
    const view = $(VIEW);

    if (!view) return false;

    return (
      !view.hidden &&
      !view.classList.contains("hide")
    );
  }

  /* ============================================================
     PREMIUM STYLES
     ============================================================ */

  function installStyles() {
    if ($(STYLE)) return;

    const style = document.createElement("style");
    style.id = STYLE;

    style.textContent = `

      /* ======================================
         COACH HUB FOUNDATION
         ====================================== */

      #${VIEW} {
        --mana-coach-orange: #FF7927;
        --mana-coach-bg: #15171B;
        --mana-coach-inner: #101215;
        --mana-coach-border: #4C5560;
        --mana-coach-silver: #B7C0CB;

        width: 100%;
        max-width: 1000px;
        margin-left: auto;
        margin-right: auto;
        padding-bottom: 120px;

        color: #FFFFFF;
        box-sizing: border-box;
      }

      #${VIEW},
      #${VIEW} * {
        box-sizing: border-box;
      }

      #${VIEW} button,
      #${VIEW} input,
      #${VIEW} select,
      #${VIEW} textarea {
        font-family: inherit;
      }

      /* ======================================
         CLIENT PROFILE
         ====================================== */

      #${VIEW} #manaCoachProfile104950 {
        background: #15171B !important;
        border: 1px solid #4C5560 !important;
        border-radius: 17px !important;
        padding: 16px !important;
        margin: 12px 0 !important;
        box-shadow: none !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-profile-name {
        color: #FFFFFF !important;
        font-size: 22px !important;
        font-weight: 900 !important;
        line-height: 1.3 !important;
        margin: 7px 0 11px !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-profile-kicker {
        color: #FF7927 !important;
        font-size: 10px !important;
        font-weight: 900 !important;
        letter-spacing: .1em !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-profile-group {
        margin-top: 15px !important;
        padding-top: 14px !important;
        border-top: 1px solid #383F49 !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-profile-group h3 {
        color: #FF7927 !important;
        font-size: 12px !important;
        font-weight: 900 !important;
        letter-spacing: .07em !important;
        text-transform: uppercase !important;
        margin: 0 0 11px !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-profile-grid {
        display: grid !important;
        grid-template-columns:
          repeat(2,minmax(0,1fr)) !important;
        align-items: stretch !important;
        gap: 8px !important;
        width: 100% !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-profile-cell {
        display: flex !important;
        flex-direction: column !important;
        justify-content: center !important;
        align-items: flex-start !important;

        min-width: 0 !important;
        min-height: 0 !important;
        height: auto !important;

        padding: 10px 12px !important;

        background: #101215 !important;
        border: 1px solid #414954 !important;
        border-radius: 10px !important;

        box-shadow: none !important;
        gap: 4px !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-profile-cell small {
        color: #AEB8C4 !important;
        font-size: 10px !important;
        line-height: 1.3 !important;
        text-align: left !important;
        margin: 0 !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-profile-cell strong {
        display: block !important;
        width: 100% !important;

        color: #FFFFFF !important;
        font-size: 13px !important;
        font-weight: 750 !important;
        line-height: 1.45 !important;

        text-align: left !important;
        overflow-wrap: anywhere !important;
        margin: 0 !important;
      }

      /* ======================================
         FUEL & NUTRITION
         ====================================== */

      #${VIEW} #manaCoachProfile104950
      .mana-premium-fuel-grid {
        display: grid !important;
        grid-template-columns:
          repeat(2,minmax(0,1fr)) !important;
        gap: 8px !important;
        width: 100% !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-premium-fuel-item {
        display: flex !important;
        flex-direction: column !important;
        align-items: flex-start !important;
        justify-content: center !important;

        min-width: 0 !important;
        min-height: 0 !important;
        height: auto !important;

        gap: 5px !important;
        padding: 11px 12px !important;

        background: #101215 !important;
        border: 1px solid #414954 !important;
        border-radius: 10px !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-premium-fuel-item small {
        color: #B7C0CB !important;
        font-size: 10px !important;
        font-weight: 650 !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-premium-fuel-item strong {
        color: #FF7927 !important;
        font-size: 18px !important;
        font-weight: 900 !important;
        line-height: 1.25 !important;
        overflow-wrap: anywhere !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-premium-fuel-item span {
        color: #AEB8C4 !important;
        font-size: 10px !important;
        line-height: 1.4 !important;
      }

      /* ======================================
         STARTING & PROGRESS PHOTOS
         ====================================== */

      #${VIEW} #manaCoachProfile104950
      .mana-photo-fold {
        background: #101215 !important;
        border: 1px solid #454D57 !important;
        border-radius: 12px !important;
        margin-top: 15px !important;
        overflow: hidden !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-photo-fold > summary {
        color: #FFFFFF !important;
        font-size: 14px !important;
        font-weight: 850 !important;
        padding: 13px !important;
        cursor: pointer !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-photo-grid {
        display: grid !important;
        grid-template-columns:
          repeat(3,minmax(0,1fr)) !important;
        gap: 8px !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-photo-card {
        min-width: 0 !important;
        background: #101215 !important;
        border: 1px solid #414954 !important;
        border-radius: 10px !important;
        padding: 8px !important;
      }

      #${VIEW} #manaCoachProfile104950
      .mana-photo-card img {
        width: 100% !important;
        max-height: 175px !important;
        object-fit: cover !important;
        border-radius: 8px !important;
      }

      /* ======================================
         COACH CHAT
         ====================================== */

      #${VIEW} .${CHAT_CLASS} {
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;

        gap: 10px !important;
        padding: 17px !important;

        background: #15171B !important;
        background-image: none !important;

        border: 1px solid #4C5560 !important;
        border-radius: 17px !important;

        margin: 12px 0 !important;
        box-shadow: none !important;
      }

      #${VIEW} .${CHAT_CLASS} h2,
      #${VIEW} .${CHAT_CLASS} h3,
      #${VIEW} .${CHAT_CLASS} h4 {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;

        font-size: 18px !important;
        font-weight: 900 !important;
        line-height: 1.3 !important;

        margin: 0 0 5px !important;
      }

      #${VIEW} .${CHAT_CLASS} p,
      #${VIEW} .${CHAT_CLASS} small {
        color: #B7C0CB !important;
        -webkit-text-fill-color: #B7C0CB !important;
        font-size: 12px !important;
        line-height: 1.55 !important;
      }

      #${VIEW} .${CHAT_CLASS} button {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;

        width: fit-content !important;
        max-width: 100% !important;
        min-height: 44px !important;

        padding: 11px 17px !important;

        background: #191C20 !important;
        background-image: none !important;

        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;

        border: 1px solid #FF7927 !important;
        border-radius: 11px !important;

        font-size: 12px !important;
        font-weight: 900 !important;
        letter-spacing: .03em !important;

        box-shadow: none !important;
        cursor: pointer !important;
      }

      #${VIEW} .${CHAT_CLASS} button:hover {
        background: #291910 !important;
      }

      /* ======================================
         COACHING ACTIONS
         ====================================== */

      #${VIEW} #manaV1010ClientActions {
        background: #15171B !important;
        border: 1px solid #4C5560 !important;
        border-radius: 17px !important;
        padding: 16px !important;
        margin: 12px 0 !important;
        box-shadow: none !important;
      }

      #${VIEW} #manaV1010ClientActions
      .m1010-action {
        min-width: 0 !important;
        min-height: 85px !important;

        background: #191C20 !important;
        background-image: none !important;

        border: 1px solid #4C5560 !important;
        border-radius: 13px !important;

        padding: 13px !important;
        box-shadow: none !important;
      }

      #${VIEW} #manaV1010ClientActions
      .m1010-action:hover {
        border-color: #FF7927 !important;
      }

      #${VIEW} #manaV1010ClientActions
      .m1010-action strong {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      #${VIEW} #manaV1010ClientActions
      .m1010-actions-kicker {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /* ======================================
         ASSIGNED PROGRAMS
         ====================================== */

      #${VIEW} #manaCoachAssignments104720 {
        background: #15171B !important;
        border: 1px solid #4C5560 !important;
        border-radius: 17px !important;

        padding: 16px !important;
        margin: 12px 0 !important;

        box-shadow: none !important;
      }

      #${VIEW} #manaCoachAssignments104720 h3 {
        color: #FFFFFF !important;
        font-size: 18px !important;
        font-weight: 900 !important;
      }

      #${VIEW} #manaCoachAssignments104720
      .mca-kicker {
        color: #FF7927 !important;
        font-size: 10px !important;
        letter-spacing: .1em !important;
        font-weight: 900 !important;
      }

      #${VIEW} #manaCoachAssignments104720
      .mca-row {
        background: #101215 !important;
        border: 1px solid #424A55 !important;
        border-radius: 11px !important;
        padding: 11px 12px !important;
        margin: 8px 0 !important;
      }

      #${VIEW} #manaCoachAssignments104720
      button {
        border-radius: 10px !important;
        font-weight: 800 !important;
      }

      /* ======================================
         PROGRAM BLOCK UPGRADE REQUEST
         ====================================== */

      #${VIEW} #manaV1017CoachRequest {
        background: #15171B !important;
        background-image: none !important;

        border: 1px solid #FF7927 !important;
        border-radius: 17px !important;

        padding: 16px !important;
        margin: 12px 0 !important;

        box-shadow: none !important;
      }

      #${VIEW} #manaV1017CoachRequest h3,
      #${VIEW} #manaV1017CoachRequest h4 {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
        font-weight: 900 !important;
      }

      #${VIEW} #manaV1017CoachRequest
      .m1017-pill,
      #${VIEW} #manaV1017CoachRequest
      .m1017-ready {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
        border-color: #FF7927 !important;
      }

      #${VIEW} #manaV1017CoachRequest
      .m1017-stat {
        background: #101215 !important;
        border: 1px solid #454D57 !important;
        border-radius: 11px !important;
      }

      #${VIEW} #manaV1017CoachRequest
      .m1017-stat strong {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      #${VIEW} #manaV1017CoachRequest button {
        border-radius: 10px !important;
        font-weight: 800 !important;
      }

      /* ======================================
         COACH SUMMARY
         ====================================== */

      #${VIEW} #manaV998ClientSummary {
        margin: 12px 0 !important;
        padding: 14px !important;
        border-radius: 16px !important;
      }

      #${VIEW} #manaV998ClientSummary
      .mana-v998-stat {
        background: #15171B !important;
        border: 1px solid #4C5560 !important;
        border-radius: 12px !important;

        padding: 13px !important;
        box-shadow: none !important;
      }

      #${VIEW} #manaV998ClientSummary
      .mana-v998-stat strong {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /* ======================================
         COACH TOOLS, NOTES AND HISTORY
         ====================================== */

      #${VIEW} #manaCoachToolsFold104840,
      #${VIEW} #manaCoachNotesFold104840,
      #${VIEW} #manaCoachHistory104790 {
        background: #15171B !important;
        border: 1px solid #4C5560 !important;
        border-radius: 15px !important;

        margin: 11px 0 !important;
        box-shadow: none !important;
      }

      #${VIEW} #manaCoachToolsFold104840 > summary,
      #${VIEW} #manaCoachNotesFold104840 > summary,
      #${VIEW} #manaCoachHistory104790 > summary {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;

        padding: 14px !important;
        font-size: 14px !important;
        font-weight: 850 !important;

        cursor: pointer !important;
      }

      #${VIEW} #manaCoachToolsFold104840
      button,
      #${VIEW} #manaCoachNotesFold104840
      button,
      #${VIEW} #manaCoachHistory104790
      button {
        border-radius: 10px !important;
      }

      /* ======================================
         RESPONSIVE TABLET
         ====================================== */

      @media (min-width: 601px)
             and (max-width: 900px) {

        #${VIEW} {
          max-width: 100% !important;
          padding-left: 12px !important;
          padding-right: 12px !important;
        }

        #${VIEW} #manaCoachProfile104950,
        #${VIEW} #manaCoachAssignments104720,
        #${VIEW} #manaV1017CoachRequest {
          padding: 14px !important;
        }
      }

      /* ======================================
         MOBILE
         ====================================== */

      @media (max-width: 600px) {

        #${VIEW} {
          width: 100% !important;
          max-width: 100% !important;

          padding-left: 10px !important;
          padding-right: 10px !important;
        }

        #${VIEW} #manaCoachProfile104950,
        #${VIEW} #manaCoachAssignments104720,
        #${VIEW} #manaV1017CoachRequest,
        #${VIEW} #manaV1010ClientActions,
        #${VIEW} .${CHAT_CLASS} {
          padding: 12px !important;
          border-radius: 14px !important;
        }

        #${VIEW} #manaCoachProfile104950
        .mana-profile-grid,
        #${VIEW} #manaCoachProfile104950
        .mana-premium-fuel-grid {
          grid-template-columns:
            1fr !important;
          gap: 7px !important;
        }

        #${VIEW} #manaCoachProfile104950
        .mana-profile-cell,
        #${VIEW} #manaCoachProfile104950
        .mana-premium-fuel-item {
          padding: 9px 11px !important;
        }

        #${VIEW} #manaCoachProfile104950
        .mana-photo-grid {
          gap: 5px !important;
        }

        #${VIEW} #manaCoachProfile104950
        .mana-photo-card {
          padding: 5px !important;
        }

        #${VIEW} .${CHAT_CLASS} button {
          width: 100% !important;
        }

        #${VIEW} #manaV1017CoachRequest
        .m1017-stat {
          padding: 9px !important;
        }
      }

      /* ======================================
         ACCESSIBILITY
         ====================================== */

      #${VIEW} button:focus-visible,
      #${VIEW} summary:focus-visible {
        outline: 2px solid #FF7927 !important;
        outline-offset: 2px !important;
      }

    `;

    document.head.appendChild(style);
  }

  /* ============================================================
     IDENTIFY EXISTING COACH CHAT CARD

     No new chat elements are created.
     No button handlers are changed.

     Apply presentation class only to a
     safe existing container.
     ============================================================ */

  function identifyChat() {
    if (!detailOpen()) return;

    const view = $(VIEW);
    if (!view) return;

    const button = Array.from(
      view.querySelectorAll("button")
    ).find(element =>
      /open client chat/i.test(
        element.textContent || ""
      )
    );

    if (!button) return;

    const candidates = [];

    let current = button.parentElement;

    while (
      current &&
      current !== view
    ) {
      if (
        current.matches(
          ".card, section, article, .mana-premium-coach-chat"
        )
      ) {
        candidates.push(current);
      }

      current = current.parentElement;
    }

    /*
     Select the smallest existing chat
     container. Never select the Profile,
     Coach Detail or Assigned Programs.
    */

    const card = candidates.find(node => {
      if (
        node.id === "manaCoachProfile104950" ||
        node.id === "manaCoachAssignments104720" ||
        node.id === "manaV1017CoachRequest" ||
        node.id === "manaV1010ClientActions"
      ) {
        return false;
      }

      if (
        node.contains(
          $("manaCoachProfile104950")
        )
      ) {
        return false;
      }

      return true;
    });

    if (!card) return;

    card.classList.add(CHAT_CLASS);
  }

  /* ============================================================
     SAFE REFRESH

     Coach Hub creates some cards after
     opening a client.

     Apply styles and chat identification
     without rebuilding any existing card.
     ============================================================ */

  function refresh() {
    if (!detailOpen()) return;

    installStyles();
    identifyChat();
  }

  function scheduleRefresh() {
    if (refreshPending) return;

    refreshPending = true;

    requestAnimationFrame(() => {
      refreshPending = false;
      refresh();
    });
  }

  /* ============================================================
     OBSERVE CLIENT DETAIL DIRECT CHILDREN

     This allows a newly rendered Coach Chat
     card to receive its presentation class.

     No subtree observation.
     No data or navigation modifications.
     ============================================================ */

  function observeView() {
    const view = $(VIEW);

    if (!view || observedView === view) {
      return;
    }

    observer?.disconnect();

    observedView = view;

    observer = new MutationObserver(() => {
      scheduleRefresh();
    });

    observer.observe(view, {
      childList: true,
      subtree: false
    });
  }

  /* ============================================================
     INITIALISE
     ============================================================ */

  function init() {
    installStyles();
    observeView();
    refresh();

    /*
     The existing View Client function
     remains responsible for navigation.
    */

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest?.(
            ".client-open[data-client-id]"
          )
        ) {
          [200, 550, 1100].forEach(delay => {
            setTimeout(() => {
              observeView();
              refresh();
            }, delay);
          });
        }
      }
    );

    window.addEventListener(
      "pageshow",
      () => {
        observeView();
        refresh();
      }
    );

    document.addEventListener(
      "visibilitychange",
      () => {
        if (!document.hidden) {
          observeView();
          refresh();
        }
      }
    );

    window.MANA_COACH_PREMIUM_BUILD = BUILD;

    console.log(
      "[Mana Movement] Coach Premium Finish " +
      BUILD +
      " active"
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

/* SOURCE: mana_coach_avatar_chat_tabs_105001.js */
;

/* ============================================================
   MANA MOVEMENT TRAINING
   COACH HUB — PHOTO / CHAT / TABS REPAIR
   BUILD 105002

   COMPLETE REPLACEMENT:
   mana_coach_avatar_chat_tabs_105001.js

   FIXES
   - Profile photo survives Coach header re-renders
   - Secure private photo loading
   - No previous-client photo carryover
   - Consistent premium Coach Chat
   - Removes residual yellow/gold styling
   - Exactly one active orange Coach tab
   - Clients active while viewing a client
   - Premium historical coaching cards

   PROTECTS
   - Existing Chat functionality
   - Program Builder and assignments
   - Block Upgrade Requests
   - Supabase permissions and client sharing
   - Check-ins, notes and training history
   - Client Profile and camera
   - Mobile and desktop layouts

   No database changes.
   No message or workout data changes.
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "105002";
  const FLAG = "MANA_COACH_FINISH_105002";
  const STYLE = "manaCoachFinishStyle105002";

  if (window[FLAG]) return;
  window[FLAG] = true;

  const VIEW = "coachClientDetailView";
  const PANEL = "manaCoachProfile104950";
  const HERO = "manaV998ClientHero";
  const NAV = "manaV97CoachNav";
  const BUCKET = "mana-client-private";

  const $ = id => document.getElementById(id);

  let selectedId = "";
  let currentId = "";
  let avatarURL = "";
  let avatarExpiry = 0;
  let loadingId = "";
  let loadTicket = 0;

  let heroObserver = null;
  let observedHero = null;

  let profileObserver = null;
  let observedProfile = null;

  let detailObserver = null;
  let observedDetail = null;

  let refreshQueued = false;

  /* =====================================================
     VISIBILITY
     ===================================================== */

  function detailOpen() {
    const view = $(VIEW);

    return Boolean(
      view &&
      !view.hidden &&
      !view.classList.contains("hide")
    );
  }

  function profileClientId() {
    return String(
      $(PANEL)?.dataset.clientId || ""
    ).trim();
  }

  /* =====================================================
     PREMIUM STYLE SYSTEM
     ===================================================== */

  function installStyles() {
    if ($(STYLE)) return;

    const style = document.createElement("style");
    style.id = STYLE;

    style.textContent = `

      /* =====================================
         CLIENT HEADER
         ===================================== */

      #${VIEW} #${HERO} {
        background: #14161A !important;
        background-image: none !important;
        border: 1px solid #535C68 !important;
        border-radius: 19px !important;
        box-shadow: none !important;
      }

      #${VIEW} #${HERO}
      .mana-v998-kicker {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      #${VIEW} #${HERO}
      .mana-v998-name {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      #${VIEW} #${HERO}
      .mana-v998-sub {
        color: #C1C6CE !important;
        -webkit-text-fill-color: #C1C6CE !important;
      }

      #${VIEW} #${HERO}
      .mana-v998-hero-purpose {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /* CLIENT PROFILE PHOTO */

      #${VIEW} #${HERO}
      .mana-v998-avatar,
      #${VIEW} #detailClientAvatar {
        position: relative !important;

        width: 64px !important;
        height: 64px !important;

        min-width: 64px !important;
        min-height: 64px !important;

        max-width: 64px !important;
        max-height: 64px !important;

        flex: 0 0 64px !important;

        display: flex !important;
        align-items: center !important;
        justify-content: center !important;

        overflow: hidden !important;

        background: #101215 !important;
        border: 2px solid #FF7927 !important;
        border-radius: 15px !important;

        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;

        font-size: 18px !important;
        font-weight: 900 !important;

        box-sizing: border-box !important;
      }

      #${VIEW} .mana-coach-avatar-105002 {
        display: block !important;

        position: absolute !important;
        inset: 0 !important;

        width: 100% !important;
        height: 100% !important;

        max-width: 100% !important;
        max-height: 100% !important;

        object-fit: cover !important;
        object-position: center !important;

        margin: 0 !important;
        padding: 0 !important;

        border: 0 !important;
        border-radius: 13px !important;

        background: #101215 !important;
      }

      /* =====================================
         COACH CHAT — PREMIUM FINISH
         ===================================== */

      #${VIEW} .mana-coach-chat-105002 {
        display: flex !important;
        flex-direction: column !important;
        align-items: stretch !important;

        width: 100% !important;
        max-width: 100% !important;

        gap: 9px !important;

        padding: 18px 20px !important;
        margin: 13px 0 !important;

        background: #15171B !important;
        background-image: none !important;

        border: 1px solid #505862 !important;
        border-radius: 17px !important;

        box-shadow: none !important;
        box-sizing: border-box !important;
      }

      #${VIEW} .mana-coach-chat-105002 h2,
      #${VIEW} .mana-coach-chat-105002 h3,
      #${VIEW} .mana-coach-chat-105002 h4 {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;

        font-family: inherit !important;
        font-size: 17px !important;
        font-weight: 900 !important;

        line-height: 1.3 !important;
        margin: 0 !important;
      }

      #${VIEW} .mana-coach-chat-105002 p,
      #${VIEW} .mana-coach-chat-105002 small,
      #${VIEW} .mana-coach-chat-105002
      .muted {
        color: #B9C2CD !important;
        -webkit-text-fill-color: #B9C2CD !important;

        font-size: 12px !important;
        line-height: 1.55 !important;

        margin: 0 !important;
      }

      #${VIEW}
      .mana-coach-chat-105002 button {
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;

        width: fit-content !important;
        max-width: 100% !important;

        min-height: 44px !important;

        padding: 11px 19px !important;

        background: #25180F !important;
        background-image: none !important;

        border: 1px solid #FF7927 !important;
        border-radius: 11px !important;

        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;

        font-family: inherit !important;
        font-size: 12px !important;
        font-weight: 900 !important;

        box-shadow: none !important;
        cursor: pointer !important;
      }

      #${VIEW}
      .mana-coach-chat-105002 button:hover {
        background: #372114 !important;
      }

      /* =====================================
         ASSIGNED PROGRAMS
         ===================================== */

      #${VIEW} #manaCoachAssignments104720 {
        background: #15171B !important;
        border: 1px solid #505862 !important;
        border-radius: 17px !important;
        box-shadow: none !important;
      }

      #${VIEW}
      #manaCoachAssignments104720 h3 {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      #${VIEW}
      #manaCoachAssignments104720
      .mca-kicker {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /* =====================================
         PROGRAM UPGRADE REQUEST
         ===================================== */

      #${VIEW} #manaV1017CoachRequest {
        background: #15171B !important;
        border: 1px solid #FF7927 !important;
        border-radius: 17px !important;
        box-shadow: none !important;
      }

      #${VIEW} #manaV1017CoachRequest
      h2,
      #${VIEW} #manaV1017CoachRequest
      h3,
      #${VIEW} #manaV1017CoachRequest
      h4 {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      #${VIEW} #manaV1017CoachRequest
      .m1017-kicker,
      #${VIEW} #manaV1017CoachRequest
      .m1017-pill,
      #${VIEW} #manaV1017CoachRequest
      .m1017-ready {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;

        border-color: #FF7927 !important;
      }

      #${VIEW} #manaV1017CoachRequest
      .m1017-stat strong {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      #${VIEW} #manaV1017CoachRequest
      button {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;

        border-color: #FF7927 !important;
        border-radius: 10px !important;
      }

      /* =====================================
         HISTORICAL COACHING INFORMATION
         ===================================== */

      #${VIEW} #detailCoachSummary
      .coach-summary-stat {
        background: #101215 !important;
        border: 1px solid #454D57 !important;
        border-radius: 13px !important;
        box-shadow: none !important;
      }

      #${VIEW} #detailCoachSummary
      .coach-summary-stat strong {
        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;
      }

      #${VIEW} #detailCoachSummary
      .coach-summary-value,
      #${VIEW} #detailCoachSummary
      .coach-summary-number {
        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      #${VIEW} #detailCoachSummary
      .coach-summary-note {
        background: #101215 !important;
        border-color: #454D57 !important;
      }

      /* =====================================
         COACH HUB BOTTOM NAV
         ===================================== */

      #${NAV} .mana-v970-tab {
        background: #15171A !important;
        border: 1px solid #414750 !important;
        border-radius: 13px !important;

        color: #C1C6CE !important;
        -webkit-text-fill-color: #C1C6CE !important;

        box-shadow: none !important;
      }

      #${NAV} .mana-v970-tab
      .mana-v970-tab-icon,
      #${NAV} .mana-v970-tab
      .mcn-tab-label {
        color: inherit !important;
        -webkit-text-fill-color:
          currentColor !important;
      }

      #${NAV} .mana-v970-tab.active {
        background: #321D12 !important;
        border-color: #FF7927 !important;

        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /*
       When an actual client detail is open,
       Clients is the active destination,
       regardless of the previously selected
       Coach Hub page.
      */

      body:has(
        #${VIEW}:not(.hide):not([hidden])
      ) #${NAV}
      .mana-v970-tab {
        background: #15171A !important;
        border-color: #414750 !important;

        color: #C1C6CE !important;
        -webkit-text-fill-color: #C1C6CE !important;
      }

      body:has(
        #${VIEW}:not(.hide):not([hidden])
      ) #${NAV}
      .mana-v970-tab[data-mcn-tab="clients"] {
        background: #321D12 !important;
        border-color: #FF7927 !important;

        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;
      }

      /* =====================================
         MOBILE
         ===================================== */

      @media(max-width:600px) {

        #${VIEW} #${HERO}
        .mana-v998-avatar,
        #${VIEW} #detailClientAvatar {
          width: 54px !important;
          height: 54px !important;
          min-width: 54px !important;
          min-height: 54px !important;
          max-width: 54px !important;
          max-height: 54px !important;

          flex-basis: 54px !important;
        }

        #${VIEW} .mana-coach-chat-105002 {
          padding: 14px !important;
          border-radius: 14px !important;
        }

        #${VIEW}
        .mana-coach-chat-105002 button {
          width: 100% !important;
        }

        #${NAV} .mana-v970-tab {
          min-width: 0 !important;
        }

      }
    `;

    document.head.appendChild(style);
  }

  /* =====================================================
     CLIENT PHOTO ELEMENTS
     ===================================================== */

  function holders() {
    const view = $(VIEW);

    if (!view) return [];

    return [
      view.querySelector(
        `#${HERO} .mana-v998-avatar`
      ),
      view.querySelector(
        "#detailClientAvatar"
      )
    ].filter(Boolean);
  }

  function clearPhotos() {
    $(VIEW)?.querySelectorAll(
      ".mana-coach-avatar-105002"
    ).forEach(img => img.remove());
  }

  function placePhoto() {
    if (!detailOpen()) return;
    if (!avatarURL) return;

    if (
      !currentId ||
      profileClientId() !== currentId
    ) {
      return;
    }

    if (Date.now() >= avatarExpiry) {
      avatarURL = "";
      void loadAvatar(currentId);
      return;
    }

    holders().forEach(holder => {
      let image = holder.querySelector(
        ".mana-coach-avatar-105002"
      );

      if (image) {
        if (image.dataset.clientId === currentId) {
          return;
        }

        image.remove();
      }

      image = document.createElement("img");

      image.className =
        "mana-coach-avatar-105002";

      image.alt = "Client profile photograph";
      image.dataset.clientId = currentId;
      image.src = avatarURL;

      image.onerror = () => {
        image.remove();
        avatarURL = "";
      };

      holder.appendChild(image);
    });
  }

  /* =====================================================
     PRIVATE SUPABASE PHOTO

     Only reads the photograph belonging to
     the currently selected client.

     Requires client profile sharing.
     Existing RLS policies are respected.
     ===================================================== */

  async function loadAvatar(clientId) {
    if (!clientId) return;

    if (
      loadingId === clientId ||
      (
        currentId === clientId &&
        avatarURL &&
        Date.now() < avatarExpiry
      )
    ) {
      placePhoto();
      return;
    }

    const ticket = ++loadTicket;

    loadingId = clientId;

    try {
      if (
        typeof window.supabaseClient !==
        "function"
      ) return;

      const db = await window.supabaseClient();

      const shared = await db
        .from("client_extended_profiles")
        .select("share_with_coach")
        .eq("user_id", clientId)
        .maybeSingle();

      if (ticket !== loadTicket) return;

      if (
        shared.error ||
        shared.data?.share_with_coach !== true
      ) return;

      const result = await db
        .from("client_progress_photos")
        .select("storage_path")
        .eq("user_id", clientId)
        .eq("phase", "avatar")
        .eq("angle", "avatar")
        .order("created_at", {
          ascending: false
        })
        .limit(1);

      if (ticket !== loadTicket) return;

      if (result.error) return;

      const path =
        result.data?.[0]?.storage_path;

      if (!path) return;

      const signed = await db.storage
        .from(BUCKET)
        .createSignedUrl(path, 600);

      if (ticket !== loadTicket) return;

      if (
        signed.error ||
        !signed.data?.signedUrl
      ) return;

      if (
        !detailOpen() ||
        profileClientId() !== clientId
      ) return;

      currentId = clientId;
      avatarURL = signed.data.signedUrl;

      /*
       Refresh the signed URL before it
       reaches its ten-minute expiry.
      */

      avatarExpiry =
        Date.now() + 9 * 60 * 1000;

      placePhoto();

    } catch (error) {
      console.warn(
        "[Mana Coach Avatar]",
        error
      );

    } finally {
      if (loadingId === clientId) {
        loadingId = "";
      }
    }
  }

  /* =====================================================
     CLIENT SELECTION
     ===================================================== */

  function syncClient() {
    if (!detailOpen()) return;

    const clientId = profileClientId();

    if (!clientId) return;

    /*
     While the new client is loading,
     the previous profile can still be
     present briefly. Never reuse it.
    */

    if (
      selectedId &&
      selectedId !== clientId
    ) return;

    if (currentId !== clientId) {
      currentId = clientId;
      avatarURL = "";
      avatarExpiry = 0;

      clearPhotos();

      void loadAvatar(clientId);
      return;
    }

    if (avatarURL) {
      placePhoto();
    } else if (
      !loadingId &&
      !avatarExpiry
    ) {
      void loadAvatar(clientId);
    }
  }

  /* =====================================================
     COACH CHAT

     Style existing Chat card only.
     No click handlers are replaced.
     ===================================================== */

  function tidyChat() {
    if (!detailOpen()) return;

    const view = $(VIEW);
    if (!view) return;

    const button = Array.from(
      view.querySelectorAll("button")
    ).find(element =>
      /open client chat/i.test(
        element.textContent || ""
      )
    );

    if (!button) return;

    const card = button.closest(
      ".mana-premium-coach-chat, .card, section, article"
    );

    if (
      !card ||
      card === view ||
      card.id === PANEL ||
      card.id === "manaCoachAssignments104720" ||
      card.id === "manaV1017CoachRequest"
    ) return;

    card.classList.add(
      "mana-coach-chat-105002"
    );
  }

  /* =====================================================
     RE-RENDER PROTECTION

     The original Mana v9.98 Coach Hub
     replaces the header's HTML when
     updating a client.

     Observe the existing header's direct
     children so the profile photo is
     restored after these replacements.

     Adding an image inside the avatar
     does not trigger this observer.
     ===================================================== */

  function watchHero() {
    const hero = $(HERO);

    if (
      !hero ||
      observedHero === hero
    ) return;

    heroObserver?.disconnect();

    observedHero = hero;

    heroObserver = new MutationObserver(() => {
      queueRefresh();
    });

    heroObserver.observe(hero, {
      childList: true,
      subtree: false
    });
  }

  function watchProfile() {
    const panel = $(PANEL);

    if (
      !panel ||
      observedProfile === panel
    ) return;

    profileObserver?.disconnect();

    observedProfile = panel;

    profileObserver =
      new MutationObserver(queueRefresh);

    profileObserver.observe(panel, {
      attributes: true,
      attributeFilter: ["data-client-id"],
      childList: true,
      subtree: false
    });
  }

  function watchDetail() {
    const view = $(VIEW);

    if (
      !view ||
      observedDetail === view
    ) return;

    detailObserver?.disconnect();

    observedDetail = view;

    detailObserver =
      new MutationObserver(() => {
        watchHero();
        watchProfile();
        queueRefresh();
      });

    detailObserver.observe(view, {
      childList: true,
      subtree: false
    });

    detailObserver.observe(view, {
      attributes: true,
      attributeFilter: ["class"]
    });
  }

  function refresh() {
    if (!detailOpen()) return;

    watchHero();
    watchProfile();

    tidyChat();
    syncClient();
  }

  function queueRefresh() {
    if (refreshQueued) return;

    refreshQueued = true;

    requestAnimationFrame(() => {
      refreshQueued = false;
      refresh();
    });
  }

  /* =====================================================
     SELECT ANOTHER CLIENT

     Clear stale photographs immediately.
     ===================================================== */

  function onClientClick(event) {
    const button = event.target.closest?.(
      ".client-open[data-client-id]"
    );

    if (!button) return;

    selectedId =
      String(button.dataset.clientId || "");

    currentId = "";
    avatarURL = "";
    avatarExpiry = 0;
    loadingId = "";

    loadTicket++;

    clearPhotos();

    [250, 650, 1200].forEach(delay => {
      setTimeout(queueRefresh, delay);
    });
  }

  /* =====================================================
     INITIALISE
     ===================================================== */

  function init() {
    installStyles();

    watchDetail();
    watchHero();
    watchProfile();

    document.addEventListener(
      "click",
      onClientClick,
      true
    );

    window.addEventListener(
      "pageshow",
      () => {
        watchDetail();
        watchHero();
        watchProfile();
        queueRefresh();
      }
    );

    document.addEventListener(
      "visibilitychange",
      () => {
        if (!document.hidden) {
          queueRefresh();
        }
      }
    );

    queueRefresh();

    window.MANA_COACH_FINISH_BUILD =
      BUILD;

    console.log(
      "[Mana Movement] Coach Finish " +
      BUILD +
      " active"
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

/* SOURCE: mana_coach_chat_text_105003.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   COACH CHAT — PREMIUM TYPOGRAPHY
   BUILD 105003

   COMPLETE JAVASCRIPT FILE

   - Orange COACHING label
   - Premium white Client Messaging heading
   - Silver description
   - Refined card spacing
   - Retains existing chat button
   - No chat or navigation changes
   ===================================================== */

(() => {
  "use strict";

  const FLAG = "MANA_CHAT_TEXT_105003";
  const STYLE = "manaChatTextStyle105003";
  const VIEW = "coachClientDetailView";

  if (window[FLAG]) return;
  window[FLAG] = true;

  const $ = id => document.getElementById(id);

  function installStyles() {
    if ($(STYLE)) return;

    const style = document.createElement("style");
    style.id = STYLE;

    style.textContent = `

      #${VIEW} .mana-chat-polish-105003 {
        background: #15171B !important;
        border: 1px solid #505862 !important;
        border-radius: 17px !important;

        padding: 20px 22px !important;
        margin: 12px 0 !important;

        gap: 0 !important;
        color: #C1C6CE !important;

        box-shadow: none !important;
      }

      #${VIEW} .mana-chat-kicker-105003 {
        display: block !important;

        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;

        font: 900 10px/1.4
          system-ui,sans-serif !important;

        letter-spacing: .14em !important;
        text-transform: uppercase !important;

        margin: 0 0 8px !important;
      }

      #${VIEW} .mana-chat-title-105003 {
        display: block !important;

        color: #FFFFFF !important;
        -webkit-text-fill-color: #FFFFFF !important;

        font: 900 19px/1.3
          system-ui,sans-serif !important;

        letter-spacing: -.025em !important;
        margin: 0 0 7px !important;
      }

      #${VIEW} .mana-chat-desc-105003 {
        display: block !important;

        color: #AEB8C4 !important;
        -webkit-text-fill-color: #AEB8C4 !important;

        font: 400 12px/1.55
          system-ui,sans-serif !important;

        margin: 0 0 15px !important;
      }

      #${VIEW} .mana-chat-polish-105003 button {
        min-height: 43px !important;
        padding: 11px 18px !important;

        background: #25180F !important;
        border: 1px solid #FF7927 !important;
        border-radius: 10px !important;

        color: #FF7927 !important;
        -webkit-text-fill-color: #FF7927 !important;

        font-size: 12px !important;
        font-weight: 900 !important;

        box-shadow: none !important;
      }

      @media(max-width:600px) {
        #${VIEW} .mana-chat-polish-105003 {
          padding: 15px !important;
        }

        #${VIEW} .mana-chat-title-105003 {
          font-size: 18px !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function findChatCard() {
    const view = $(VIEW);

    if (
      !view ||
      view.hidden ||
      view.classList.contains("hide")
    ) return null;

    const button = Array.from(
      view.querySelectorAll("button")
    ).find(node =>
      /open client chat/i.test(
        node.textContent || ""
      )
    );

    if (!button) return null;

    const card = button.closest(
      ".mana-coach-chat-105002," +
      ".mana-coach-chat-105001," +
      ".mana-premium-coach-chat," +
      ".card,section,article"
    );

    if (
      !card ||
      card === view ||
      card.id === "manaCoachProfile104950" ||
      card.id === "manaCoachAssignments104720" ||
      card.id === "manaV1017CoachRequest"
    ) return null;

    return card;
  }

  function polishText(card) {
    const walker = document.createTreeWalker(
      card,
      NodeFilter.SHOW_TEXT
    );

    const changes = [];

    while (walker.nextNode()) {
      const node = walker.currentNode;
      const value = node.textContent.trim();

      if (!value) continue;

      if (
        node.parentElement.closest(
          "button,input,textarea,select"
        )
      ) continue;

      let kind = "";
      let replacement = value;

      if (/^coaching$/i.test(value)) {
        kind = "kicker";
        replacement = "COACHING";
      } else if (
        /^(coach chat|client messaging)$/i.test(value)
      ) {
        kind = "title";
        replacement = "Client Messaging";
      } else if (
        /^message .+ directly inside mana\.?$/i
          .test(value)
      ) {
        kind = "desc";
        replacement =
          "Stay connected with your client " +
          "through secure in-app messaging.";
      }

      if (!kind) continue;

      changes.push({
        node,
        kind,
        replacement
      });
    }

    changes.forEach(item => {
      if (!item.node.isConnected) return;

      const parent = item.node.parentElement;

      /*
       Existing simple text elements can
       be styled directly. Otherwise only
       wrap the matching text node.
       Buttons and event handlers remain
       unchanged.
      */

      const className =
        "mana-chat-" +
        item.kind +
        "-105003";

      if (
        parent &&
        parent !== card &&
        parent.childNodes.length === 1
      ) {
        parent.classList.add(className);
        item.node.textContent =
          item.replacement;
      } else {
        const span =
          document.createElement("span");

        span.className = className;
        span.textContent =
          item.replacement;

        item.node.replaceWith(span);
      }
    });
  }

  function refresh() {
    const card = findChatCard();

    if (!card) return;

    card.classList.add(
      "mana-chat-polish-105003"
    );

    polishText(card);
  }

  function init() {
    installStyles();
    refresh();

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest?.(
            ".client-open[data-client-id]"
          )
        ) {
          [200, 550, 1000].forEach(delay => {
            setTimeout(refresh, delay);
          });
        }
      }
    );

    const view = $(VIEW);

    if (view) {
      new MutationObserver(() => {
        if (
          !view.hidden &&
          !view.classList.contains("hide")
        ) {
          requestAnimationFrame(refresh);
        }
      }).observe(view, {
        childList: true,
        subtree: false,
        attributes: true,
        attributeFilter: ["class"]
      });
    }

    window.addEventListener(
      "pageshow",
      refresh
    );

    console.log(
      "[Mana Movement] Coach Chat 105003"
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