
/*
=========================================
MANA MOVEMENT TRAINING v9.19.2
PHONE RESUME
BUILD 91903

COMPLETE REPLACEMENT:
v9_19_phone_resume.js

PRESERVES
- Working Safari flicker fix
- Manual Introduction
- Login Introduction
- App resume protection
- Existing screens and navigation

- No periodic app-shell redraws
- No program navigation changes
=========================================
*/

(() => {
  "use strict";

  const BUILD = "91903";
  const FLAG = "MANA_PHONE_RESUME_91903";

  if (window[FLAG]) return;
  window[FLAG] = true;

  const INTRO_ID = "manaV81Intro";
  const ENTERED_KEY = "mana-v919-entered-mana";

  let manualIntro = false;
  let restoring = false;
  let resumeTimer = null;
  let manualTimer = null;
  let introObserver = null;

  const $ = id => document.getElementById(id);

  /* ======================================
     SESSION HELPERS
     ====================================== */

  function intro() {
    return $(INTRO_ID);
  }

  function introOpen() {
    return Boolean(
      intro()?.classList.contains("open")
    );
  }

  function hasEnteredMana() {
    try {
      return (
        localStorage.getItem(ENTERED_KEY) === "1"
      );
    } catch (_) {
      return false;
    }
  }

  function markEntered() {
    try {
      localStorage.setItem(ENTERED_KEY,"1");
    } catch (_) {}
  }

  function clearEntered() {
    try {
      localStorage.removeItem(ENTERED_KEY);
    } catch (_) {}
  }

  /* ======================================
     SAFARI INTRO PROTECTION
     ====================================== */

  function closeAutoIntro() {
    if (
      restoring ||
      manualIntro ||
      !hasEnteredMana() ||
      !introOpen()
    ) {
      return;
    }

    restoring = true;

    try {
      if (
        typeof window.closeManaIntroduction ===
        "function"
      ) {
        window.closeManaIntroduction();
      } else {
        intro()?.classList.remove("open");
        document.body.style.overflow = "";
      }
    } catch (error) {
      console.warn(
        "[Mana Phone] Intro close:",
        error
      );
    }

    /*
     The app shell is enforced only
     after an unwanted Intro has closed.

     It is never refreshed repeatedly
     just because Safari gains focus.
    */

    setTimeout(() => {
      try {
        if (
          !introOpen() &&
          typeof window.enforceManaAppShell ===
          "function"
        ) {
          window.enforceManaAppShell();
        }
      } catch (error) {
        console.warn(
          "[Mana Phone] Shell restore:",
          error
        );
      } finally {
        restoring = false;
      }
    },100);
  }

  /* ======================================
     MANUAL INTRODUCTION
     ====================================== */

  function wrapManualIntro() {
    const original = window.openManaIntroduction;

    if (typeof original !== "function") return;
    if (original.__manaV919Wrapped) return;

    function wrapped(...args) {
      manualIntro = true;

      if (manualTimer !== null) {
        clearTimeout(manualTimer);
      }

      const result = original.apply(this,args);

      manualTimer = setTimeout(() => {
        manualIntro = false;
        manualTimer = null;
      },1200);

      return result;
    }

    wrapped.__manaV919Wrapped = true;

    window.openManaIntroduction = wrapped;
  }

  function watchEnterButton() {
    document.addEventListener(
      "click",
      event => {
        if (
          event.target?.closest?.(
            "#manaV81Enter"
          )
        ) {
          markEntered();
          manualIntro = false;

          if (manualTimer !== null) {
            clearTimeout(manualTimer);
            manualTimer = null;
          }
        }
      },
      true
    );
  }

  function watchLogout() {
    window.addEventListener(
      "mana:logout",
      () => {
        clearEntered();
        manualIntro = false;

        if (resumeTimer !== null) {
          clearTimeout(resumeTimer);
          resumeTimer = null;
        }

        if (manualTimer !== null) {
          clearTimeout(manualTimer);
          manualTimer = null;
        }
      }
    );
  }

  function watchIntro() {
    const target = intro();
    if (!target) return;

    if (introObserver) {
      introObserver.disconnect();
    }

    introObserver = new MutationObserver(() => {
      if (
        target.classList.contains("open") &&
        !manualIntro &&
        hasEnteredMana()
      ) {
        scheduleResumeCheck();
      }
    });

    introObserver.observe(target,{
      attributes:true,
      attributeFilter:["class"]
    });
  }

  /* ======================================
     COALESCED SAFARI RESUME
     ====================================== */

  function scheduleResumeCheck() {
    if (!hasEnteredMana()) return;

    if (resumeTimer !== null) {
      clearTimeout(resumeTimer);
    }

    resumeTimer = setTimeout(() => {
      resumeTimer = null;

      if (introOpen()) {
        closeAutoIntro();
      }
    },120);
  }

  function watchPhone() {
    document.addEventListener(
      "visibilitychange",
      () => {
        if (
          document.visibilityState ===
          "visible"
        ) {
          scheduleResumeCheck();
        }
      }
    );

    window.addEventListener(
      "pageshow",
      scheduleResumeCheck
    );

    window.addEventListener(
      "focus",
      scheduleResumeCheck
    );
  }

  /* ======================================
     STARTUP
     ====================================== */

  function init() {
    wrapManualIntro();

    [200,600,1200].forEach(delay => {
      setTimeout(wrapManualIntro,delay);
    });

    watchEnterButton();
    watchLogout();
    watchIntro();
    watchPhone();

    if (hasEnteredMana()) {
      scheduleResumeCheck();
    }

    window.MANA_PHONE_RESUME_BUILD = BUILD;

    console.log(
      "[Mana Movement] Phone resume " +
      BUILD +
      " ready"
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
