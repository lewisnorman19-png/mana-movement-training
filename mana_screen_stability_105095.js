/* MANA MOVEMENT — screen stability bundle, build 105095.
 * Preserve original render protections and order.
 * Remove one unrelated program-content observer from the chat-only cleanup.
 * Chat modal observer and event hooks retained. Legacy sources retained for rollback.
 */

/* SOURCE: mana_lyfe_smooth_103670.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — SMOOTH SCREEN POLISH
   BUILD 103670

   COMPLETE NEW FILE:
   mana_lyfe_smooth_103670.js

   - Preload Overview icon artwork
   - Avoid repeated image loading
   - Stabilise Overview card presentation
   - Improve Learning and Workout scrolling
   - Leave exercise interactions untouched
   - No polling or global MutationObservers
   - No changes to Strength or chat
   ===================================================== */

(() => {
  "use strict";

  const BUILD = "103670";
  const STYLE_ID = "mana-lyfe-smooth-103670";

  if (window.MANA_LYFE_SMOOTH_103670) return;
  window.MANA_LYFE_SMOOTH_103670 = true;

  const $ = id => document.getElementById(id);

  const ICONS = [
    "tab-workout.png",
    "tab-fuel.png",
    "tab-progress.png",
    "tab-learning.png"
  ];

  const images = new Map();

  function isLyfe() {
    const title = (
      $("manaV83Title")?.textContent || ""
    ).trim().toUpperCase();

    return (
      $("manaV83ProgramShell")
        ?.classList.contains("open") &&
      (
        title === "MANA LYFE" ||
        title === "MANA LIFE"
      )
    );
  }

  function activeTab() {
    return document.querySelector(
      "#manaV83Tabs .mana-v83-tab.active"
    )?.dataset.v83Tab || "";
  }

  /* =========================================
     PRELOAD ICON ARTWORK
     ========================================= */

  function preloadIcons() {
    ICONS.forEach(filename => {
      const src = "ui/" + filename + "?v=101900";

      if (images.has(src)) return;

      const img = new Image();
      img.decoding = "async";

      images.set(src,img);

      img.src = src;
    });
  }

  /* =========================================
     MOBILE PRESENTATION
     ========================================= */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `

      @media(max-width:767px) {

        /*
         OVERVIEW ICONS

         Fixed image frame prevents
         layout shifting during loading.
        */

        body.mana-lyfe-smooth
        .mana-v978-icon {
          flex-shrink:0 !important;
          overflow:hidden !important;
        }

        body.mana-lyfe-smooth
        .mana-v978-icon img {
          display:block !important;

          max-width:100% !important;
          max-height:100% !important;

          object-fit:contain !important;

          transform:translateZ(0);
          backface-visibility:hidden;
        }

        /*
         OVERVIEW CARDS

         Prevent decorative transitions
         from replaying after refresh.
        */

        body.mana-lyfe-smooth
        .mana-v978-launch {
          box-sizing:border-box !important;

          transition:
            border-color .12s ease,
            background-color .12s ease !important;
        }

        /*
         WORKOUT + LEARNING

         Keep scrolling smooth without
         changing card dimensions or
         suppressing render functions.
        */

        body.mana-lyfe-smooth
        #manaV83Content {
          -webkit-overflow-scrolling:touch;
        }

        body.mana-lyfe-smooth
        #manaV83Content img {
          max-width:100%;
        }

        /*
         Avoid horizontal overflow from
         long Learning content.
        */

        body.mana-lyfe-smooth
        #manaV83Content p {
          overflow-wrap:break-word;
        }
      }

      @media(prefers-reduced-motion:reduce) {
        body.mana-lyfe-smooth
        .mana-v978-launch {
          transition:none !important;
        }
      }

    `;

    document.head.appendChild(style);
  }

  /* =========================================
     UPDATE PROGRAM STATE
     ========================================= */

  let queued = false;

  function update() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;

      document.body.classList.toggle(
        "mana-lyfe-smooth",
        Boolean(isLyfe())
      );
    });
  }

  /* =========================================
     PRELOAD WHEN PROGRAM OPENS
     ========================================= */

  function onNavigation() {
    if (isLyfe()) {
      preloadIcons();
    }

    update();
  }

  function init() {
    installStyles();

    // Warm the browser image cache early.
    preloadIcons();

    window.addEventListener(
      "mana:program-tab-change",
      onNavigation
    );

    window.addEventListener(
      "mana:program-change",
      onNavigation
    );

    document.addEventListener(
      "click",
      event => {
        if (!(event.target instanceof Element)) {
          return;
        }

        if (event.target.closest(
          "#manaV83Tabs, " +
          "#manaV80ManaLyfe, " +
          "#manaV80ManaLife, " +
          ".mana-v978-launch"
        )) {
          update();
        }
      }
    );

    window.addEventListener(
      "pageshow",
      onNavigation
    );

    onNavigation();

    window.MANA_LYFE_SMOOTH_BUILD = BUILD;

    console.log(
      "Mana Lyfe Smooth Screens",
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

/* SOURCE: mana_final_flicker_fix_103680.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   FINAL SCREEN FLICKER FIX
   BUILD 103680

   COMPLETE JAVASCRIPT FILE

   TARGET SCREENS:
   - Mana Lyfe Workouts
   - Mana 28 Workouts

   PURPOSE:
   Prevent identical screen content from
   being destroyed and rebuilt repeatedly.

   PRESERVES:
   - All workout interactions
   - Completed workout ticks
   - Week navigation
   - Coach and Support Chat
   - Fuel and Progress
   - Existing premium styling

   No timers.
   No polling.
   No MutationObservers.
   No data modifications.
   ===================================================== */

(() => {
  "use strict";

  const BUILD = "103680";

  if (window.MANA_FLICKER_FIX_103680) {
    return;
  }

  window.MANA_FLICKER_FIX_103680 = true;

  const CONTENT_ID = "manaV83Content";

  const original = Object.getOwnPropertyDescriptor(
    Element.prototype,
    "innerHTML"
  );

  if (
    !original ||
    typeof original.get !== "function" ||
    typeof original.set !== "function"
  ) {
    console.warn(
      "Mana Flicker Fix: native HTML setter unavailable"
    );

    return;
  }

  /*
   Store the last full HTML value written
   to each content element.

   WeakMap prevents retained references
   when an element is removed.
  */

  const lastRender = new WeakMap();

  function currentProgram() {
    return String(
      document.getElementById(
        "manaV83Title"
      )?.textContent || ""
    )
      .trim()
      .toUpperCase();
  }

  function currentTab() {
    return document.querySelector(
      "#manaV83Tabs .mana-v83-tab.active"
    )?.dataset.v83Tab || "";
  }

  function isTargetScreen() {
    const shell = document.getElementById(
      "manaV83ProgramShell"
    );

    if (
      !shell ||
      !shell.classList.contains("open")
    ) {
      return false;
    }

    const program = currentProgram();
    const tab = currentTab();

    return tab === "program" &&
      (
        program === "MANA LYFE" ||
        program === "MANA LIFE" ||
        program === "MANA 28"
      );
  }

  /*
   Check whether the previous screen
   is still present.

   If another renderer has removed it,
   the new render must be allowed.
  */

  function screenStillPresent(element) {
    const program = currentProgram();
    const tab = currentTab();

    if (
      tab === "program" &&
      (
        program === "MANA LYFE" ||
        program === "MANA LIFE" ||
        program === "MANA 28"
      )
    ) {
      return Boolean(
        element.querySelector(
          ".mana-v980-root"
        )
      );
    }

    return false;
  }

  /*
   Replace only identical full-screen
   writes to the known content host.

   Any changed HTML is passed directly
   to the browser's original setter.

   Other app elements are unaffected.
  */

  Object.defineProperty(
    Element.prototype,
    "innerHTML",
    {
      configurable: original.configurable,
      enumerable: original.enumerable,

      get: function() {
        return original.get.call(this);
      },

      set: function(value) {
        if (
          !(this instanceof HTMLElement) ||
          this.id !== CONTENT_ID ||
          !isTargetScreen()
        ) {
          lastRender.delete(this);
          return original.set.call(this,value);
        }

        if (typeof value !== "string") {
          lastRender.delete(this);
          return original.set.call(this,value);
        }

        const previous = lastRender.get(this);

        if (
          previous === value &&
          screenStillPresent(this)
        ) {
          /*
           Identical existing screen:
           do not destroy its elements.
          */

          return;
        }

        lastRender.set(this,value);

        return original.set.call(this,value);
      }
    }
  );

  window.MANA_FLICKER_FIX_BUILD = BUILD;

  console.log(
    "Mana Movement Flicker Fix",
    BUILD
  );

})();

;

/* SOURCE: mana_lyfe_flicker_polish_103690.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — FINAL FLICKER POLISH
   BUILD 103690

   COMPLETE JAVASCRIPT FILE

   TARGET:
   - Mana Lyfe workout minor flicker
   - Mana Lyfe homepage banner flicker

   PRESERVES:
   - Mana Strength
   - Mana 28
   - Coach Chat and Support Chat
   - Workout completion and history
   - Fuel, Routine, Reset and Learning
   - Existing premium colours

   No polling.
   No MutationObserver.
   No localStorage changes.
   ===================================================== */

(() => {
  "use strict";

  const BUILD = "103690";
  const STYLE_ID = "mana-lyfe-flicker-103690";

  if (window.MANA_LYFE_FLICKER_103690) {
    return;
  }

  window.MANA_LYFE_FLICKER_103690 = true;

  const $ = id =>
    document.getElementById(id);

  /* =========================================
     IDENTIFY MANA LYFE WORKOUT SCREEN
     ========================================= */

  function lyfeWorkoutOpen() {
    const shell = $("manaV83ProgramShell");

    if (!shell?.classList.contains("open")) {
      return false;
    }

    const title = String(
      $("manaV83Title")?.textContent || ""
    ).trim().toUpperCase();

    if (
      title !== "MANA LYFE" &&
      title !== "MANA LIFE"
    ) {
      return false;
    }

    const tab = document.querySelector(
      "#manaV83Tabs .mana-v83-tab.active"
    )?.dataset.v83Tab;

    return tab === "program";
  }

  /* =========================================
     DUPLICATE RENDER PROTECTION

     Extend the existing render protection
     to include Mana Lyfe's session screen.

     If the generated HTML is identical
     and still mounted, preserve it.

     Changed screens always render normally.
     ========================================= */

  function installRenderProtection() {
    const descriptor =
      Object.getOwnPropertyDescriptor(
        Element.prototype,
        "innerHTML"
      );

    if (
      !descriptor ||
      !descriptor.configurable ||
      typeof descriptor.get !== "function" ||
      typeof descriptor.set !== "function"
    ) {
      return;
    }

    const originalGet = descriptor.get;
    const originalSet = descriptor.set;

    const lastHTML = new WeakMap();

    Object.defineProperty(
      Element.prototype,
      "innerHTML",
      {
        configurable: true,
        enumerable: descriptor.enumerable,

        get: function() {
          return originalGet.call(this);
        },

        set: function(value) {
          if (
            this.id !== "manaV83Content" ||
            !lyfeWorkoutOpen() ||
            typeof value !== "string"
          ) {
            lastHTML.delete(this);
            return originalSet.call(this,value);
          }

          const existing =
            this.querySelector(
              ".mana-v980-root, .mana-v980-session"
            );

          if (
            existing &&
            lastHTML.get(this) === value
          ) {
            /*
             The same Lyfe workout screen
             is already present.

             Avoid destroying and
             recreating its DOM.
            */
            return;
          }

          lastHTML.set(this,value);

          return originalSet.call(this,value);
        }
      }
    );
  }

  /* =========================================
     HOMEPAGE CARD STABILITY
     ========================================= */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");
    style.id = STYLE_ID;

    style.textContent = `

      /*
       Scope changes to the Mana Lyfe
       homepage card only.
      */

      #manaV80Life {
        animation: none !important;
        animation-delay: 0s !important;

        transition: none !important;

        backface-visibility: hidden;
      }

      #manaV80Life::before,
      #manaV80Life::after {
        animation: none !important;
        transition: none !important;
      }

      #manaV80Life
      .mana-v8013-program-label,

      #manaV80Life
      .mana-v8013-badge,

      #manaV80Life
      .mana-v8013-program-icon {
        animation: none !important;
        transition: none !important;
      }

      /*
       Preserve existing position,
       colour, sizing and card borders.
      */

      @media (max-width:767px) {

        #manaV80Life {
          -webkit-tap-highlight-color:
            transparent;
        }
      }

    `;

    document.head.appendChild(style);
  }

  /* =========================================
     INITIALISE
     ========================================= */

  function init() {
    installStyles();
    installRenderProtection();

    window.MANA_LYFE_FLICKER_BUILD = BUILD;

    console.log(
      "Mana Lyfe Final Flicker Polish",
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

/* SOURCE: mana_lyfe_cleanup_103710.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   MANA LYFE — FINAL CONTENT CLEANUP
   BUILD 103710

   COMPLETE JAVASCRIPT FILE

   1. Remove Support Chat introduction box:
      SUPPORT / CONNECTION / PERSPECTIVE

   2. Remove upper whakatauki in Routine

   3. Remove upper whakatauki in Reset

   4. Preserve the bottom whakatauki
      and its existing layout

   PRESERVES:
   - Working Coach and Support Chat
   - Message sending
   - Mobile keyboard corrections
   - Mana Strength and Mana 28
   - Mana Lyfe workouts
   - Routine checklist
   - Reset breathing feature
   - All existing progress data
   ===================================================== */

(() => {
  "use strict";

  const BUILD = "103710";
  const STYLE_ID = "mana-lyfe-cleanup-103710";

  if (window.MANA_LYFE_CLEANUP_103710) {
    return;
  }

  window.MANA_LYFE_CLEANUP_103710 = true;

  const $ = id =>
    document.getElementById(id);

  /* =========================================
     MANA LYFE DETECTION
     ========================================= */

  function isLyfe() {
    const shell = $("manaV83ProgramShell");

    const title = String(
      $("manaV83Title")?.textContent || ""
    ).trim().toUpperCase();

    return Boolean(
      shell?.classList.contains("open") &&
      (
        title === "MANA LYFE" ||
        title === "MANA LIFE"
      )
    );
  }

  function activeTab() {
    return document.querySelector(
      "#manaV83Tabs .mana-v83-tab.active"
    )?.dataset.v83Tab || "";
  }

  /* =========================================
     HIDE THE CHAT INTRODUCTION

     The existing Lyfe chat renderer may
     recreate this box after opening.
     CSS prevents any visible flash.
     ========================================= */

  function installStyles() {
    if ($(STYLE_ID)) return;

    const style = document.createElement("style");

    style.id = STYLE_ID;

    style.textContent = `

      #manaV95ChatModal.mana-v935-life-mode
      #manaV935LifeChatIntro {
        display: none !important;
      }

    `;

    document.head.appendChild(style);
  }

  function cleanSupportChat() {
    const modal = $("manaV95ChatModal");

    if (!modal) return;

    if (
      !modal.classList.contains(
        "mana-v935-life-mode"
      )
    ) {
      return;
    }

    const intro = $("manaV935LifeChatIntro");

    if (intro) {
      intro.remove();
    }
  }

  /* =========================================
     ROUTINE + RESET WHAKATAUKI

     Keep the last whakatauki exactly
     where it currently appears.

     Remove only the earlier duplicates.
     ========================================= */

  function cleanWhakatauki() {
    if (!isLyfe()) return;

    const tab = activeTab();

    const eligibleTabs = [
      "routine",
      "progress",
      "reclaim",
      "reset"
    ];

    if (!eligibleTabs.includes(tab)) {
      return;
    }

    const content = $("manaV83Content");

    if (!content) return;

    const quotes = Array.from(
      content.querySelectorAll(
        ".mana-v933-whakatauki, " +
        ".mana-v984-whakatauki"
      )
    );

    if (quotes.length <= 1) {
      return;
    }

    /*
     Keep only the final whakatauki.

     No styling, text, padding, or
     surrounding layout is modified.
    */

    quotes.slice(0, -1).forEach(
      quote => quote.remove()
    );
  }

  /* =========================================
     LIGHTWEIGHT REFRESH
     ========================================= */

  let queued = false;

  function clean() {
    cleanSupportChat();
  }

  function scheduleClean() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      clean();
    });
  }

  /* =========================================
     OBSERVE ONLY RELEVANT CONTAINERS
     ========================================= */

  function attachObservers() {
    // Only the chat modal is changed by clean(); workout content need not be observed.
    const modal = $("manaV95ChatModal");

    if (modal) {
      const chatObserver =
        new MutationObserver(scheduleClean);

      chatObserver.observe(modal, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["class"]
      });
    }
  }

  /* =========================================
     INIT
     ========================================= */

  function init() {
    installStyles();
    attachObservers();

    window.addEventListener(
      "mana:program-tab-change",
      scheduleClean
    );

    window.addEventListener(
      "mana:life-updated",
      scheduleClean
    );

    document.addEventListener(
      "click",
      event => {
        if (!(event.target instanceof Element)) {
          return;
        }

        if (event.target.closest(
          "#manaV83Tabs, " +
          "[data-v933-support-chat], " +
          ".mana-v978-launch"
        )) {
          scheduleClean();
        }
      }
    );

    window.addEventListener(
      "pageshow",
      scheduleClean
    );

    scheduleClean();

    window.MANA_LYFE_CLEANUP_BUILD = BUILD;

    console.log(
      "Mana Lyfe Cleanup",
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