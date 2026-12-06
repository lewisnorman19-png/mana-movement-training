/* =========================================
   MANA MOVEMENT TRAINING v9.1.5
   APP SHELL + ROUTE GUARD

   INTRO-SAFE ROUTING
   PREVENT LEGACY CLIENT UI RETURNING
   REMEMBER CURRENT MANA SCREEN
   RESTORE AFTER PHONE SLEEP

   IMPORTANT:
   INTRO ALWAYS WINS WHILE OPEN
   ENTERING FROM INTRO GOES TO HOME
   ========================================= */

(() => {
  "use strict";


  const HOME_ID =
    "manaV80Home";

  const INTRO_ID =
    "manaV81Intro";

  const SHELL_ID =
    "manaV83ProgramShell";

  const PROFILE_ID =
    "manaProfileScreen";

  const ROUTE_KEY =
    "mana-v915-last-route";


  const OLD_CLIENT_IDS = [
    "clientView",
    "clientProgramsView",
    "clientFuelView",
    "clientProgressView",
    "clientProfileView",
    "bottomNav"
  ];


  let restoring =
    false;

  let restoreTimer =
    null;


  function safeJson(
    raw,
    fallback
  ) {
    try {
      return JSON.parse(raw);
    } catch (_) {
      return fallback;
    }
  }


  function introIsOpen() {
    return Boolean(
      document
        .getElementById(
          INTRO_ID
        )
        ?.classList
        .contains("open")
    );
  }


  function coachIsOpen() {
    const coach =
      document.getElementById(
        "coachView"
      );


    return Boolean(
      coach &&
      !coach.classList
        .contains("hide")
    );
  }


  function hideOldClientUI() {
    if (
      coachIsOpen()
    ) {
      return;
    }


    OLD_CLIENT_IDS
      .forEach(
        id => {

          const el =
            document.getElementById(
              id
            );


          if (!el) {
            return;
          }


          el.classList.add(
            "hide"
          );


          el.style.display =
            "none";

        }
      );
  }


  function hideModernOverlaysForHome() {
    document
      .getElementById(
        SHELL_ID
      )
      ?.classList
      .remove("open");


    document
      .getElementById(
        PROFILE_ID
      )
      ?.classList
      .remove("open");


    document.body.style.overflow =
      "";
  }


  function clientNavigationAllowed() {
    const auth = document.getElementById("authView");
    return !!auth && auth.classList.contains("hide") &&
      typeof currentUser !== "undefined" && !!currentUser &&
      !window.isManaSigningOut?.();
  }

  function showHome() {
    if (!clientNavigationAllowed()) return;
    const home = document.getElementById(HOME_ID) || window.ensureManaHome?.();


    if (!home) {
      return;
    }


    hideOldClientUI();

    hideModernOverlaysForHome();


    home.style.display =
      "";
  }


  function currentProgram() {
    const actual = window.manaCurrentProgramRoute?.();
    if (actual?.program) return actual.program;
    const title =
      document
        .getElementById(
          "manaV83Title"
        )
        ?.textContent
        ?.trim()
        ?.toUpperCase();


    if (
      title ===
      "MANA STRENGTH"
    ) {
      return "strength";
    }


    if (
      title ===
      "MANA 28"
    ) {
      return "mana28";
    }


    if (
      title ===
      "MANA LIFE"
    ) {
      return "life";
    }


    return "";
  }


  function currentTab() {
    const actual = window.manaCurrentProgramRoute?.();
    if (actual?.tab) return actual.tab;
    return (
      document
        .querySelector(
          "#manaV83Tabs .mana-v83-tab.active"
        )
        ?.dataset
        ?.v83Tab ||
      "overview"
    );
  }


  function routeKey() { return typeof currentUser !== "undefined" && currentUser?.id ? ROUTE_KEY + ":" + currentUser.id : null; }
  function saveRoute(
    route
  ) {
    const key = routeKey();
    if (!key || !clientNavigationAllowed()) return;
    try {

      localStorage.setItem(
        key,
        JSON.stringify(
          route
        )
      );

    } catch (_) {}
  }


  function loadRoute() {
    const key = routeKey();
    if (!key) return null;
    return safeJson(
      localStorage.getItem(
        key
      ) || "null",
      null
    );
  }


  function captureRoute() {
    if (
      !clientNavigationAllowed() || restoring || coachIsOpen() ||
      introIsOpen()
    ) {
      return;
    }


    const profile =
      document.getElementById(
        PROFILE_ID
      );


    if (
      profile
        ?.classList
        .contains("open")
    ) {

      saveRoute({
        screen:"profile"
      });

      return;
    }


    const shell =
      document.getElementById(
        SHELL_ID
      );


    if (
      shell
        ?.classList
        .contains("open")
    ) {

      const program =
        currentProgram();


      if (program) {

        saveRoute({
          screen:"program",

          program,

          tab:
            currentTab()
        });

      }


      return;
    }


    const home =
      document.getElementById(
        HOME_ID
      );


    if (
      home &&
      home.style.display !==
        "none"
    ) {

      saveRoute({
        screen:"home"
      });

    }
  }


  function newManaScreenOpen() {
    /*
      CRITICAL:
      Intro counts as an active screen.
      Nothing is allowed to restore over it.
    */

    if (
      introIsOpen()
    ) {
      return true;
    }


    const shell =
      document.getElementById(
        SHELL_ID
      );


    if (
      shell
        ?.classList
        .contains("open")
    ) {
      return true;
    }


    const profile =
      document.getElementById(
        PROFILE_ID
      );


    if (
      profile
        ?.classList
        .contains("open")
    ) {
      return true;
    }


    return false;
  }


  function restoreProgram(
    program,
    tab
  ) {
    /*
      NEVER open a program over Intro.
    */

    if (
      introIsOpen()
    ) {
      return false;
    }


    if (
      typeof
        window
          .openManaProgram !==
      "function"
    ) {
      return false;
    }


    restoring =
      true;


    window
      .openManaProgram(
        program
      );


    hideOldClientUI();


    if (
      tab &&
      tab !==
        "overview"
    ) {

      setTimeout(
        () => {

          if (
            introIsOpen()
          ) {

            restoring =
              false;

            return;
          }


          const button =
            document.querySelector(
              `#manaV83Tabs [data-v83-tab="${tab}"]`
            );


          button?.click();


          hideOldClientUI();


          restoring =
            false;

        },
        140
      );

    } else {

      setTimeout(
        () => {

          hideOldClientUI();


          restoring =
            false;

        },
        140
      );

    }


    return true;
  }


  function restoreRoute(
    force = false
  ) {
    if (!clientNavigationAllowed()) return;
    if (sessionStorage.getItem("mana-v987-explicit-login-pending") === "1" || sessionStorage.getItem("mana-v987-profile-gate-open") === "1") return;
    if (window.isManaSigningOut?.() ||
        document.getElementById(PROFILE_ID)?.classList.contains("open")) return;
    /*
      INTRO HAS ABSOLUTE PRIORITY.
    */

    if (
      introIsOpen()
    ) {

      hideOldClientUI();

      return;
    }


    if (
      restoring ||
      coachIsOpen()
    ) {
      return;
    }


    hideOldClientUI();


    if (
      !force &&
      newManaScreenOpen()
    ) {
      return;
    }


    const route =
      loadRoute();


    if (
      route?.screen ===
      "profile"
    ) {

      if (
        typeof
          window
            .openManaProfile ===
        "function"
      ) {

        restoring =
          true;


        window
          .openManaProfile();


        setTimeout(
          () => {

            hideOldClientUI();

            restoring =
              false;

          },
          120
        );


        return;
      }
    }


    if (
      route?.screen ===
        "program" &&
      route.program
    ) {

      if (
        restoreProgram(
          route.program,
          route.tab
        )
      ) {
        return;
      }
    }


    showHome();
  }


  function scheduleRestore(
    force = false,
    delay = 100
  ) {
    clearTimeout(
      restoreTimer
    );


    restoreTimer =
      setTimeout(
        () => {

          /*
            Check Intro again when timer
            actually fires.
          */

          if (
            introIsOpen()
          ) {
            return;
          }


          restoreRoute(
            force
          );

        },
        delay
      );
  }


  function overrideOldClientRestore() {
    if (
      typeof
        window
          .openConnectedClient !==
      "function"
    ) {
      return;
    }


    if (
      window
        .openConnectedClient
        .__manaV915
    ) {
      return;
    }


    const original =
      window
        .openConnectedClient;


    const replacement =
      async function(
        profile
      ) {

        await original(
          profile
        );


        hideOldClientUI();


        /*
          If Intro is open after login,
          do not restore any previous route.
        */

        if (
          introIsOpen()
        ) {
          return;
        }


        scheduleRestore(
          true,
          60
        );


        setTimeout(
          () => {

            hideOldClientUI();


            if (
              introIsOpen()
            ) {
              return;
            }


            restoreRoute(
              true
            );

          },
          350
        );

      };


    replacement.__manaV915 =
      true;


    window.openConnectedClient =
      replacement;
  }


  function enterFromIntro() {
    saveRoute({ screen:"home" });

    setTimeout(() => {
      if (window.isManaSigningOut?.() ||
          document.getElementById(PROFILE_ID)?.classList.contains("open")) return;
      hideOldClientUI();
      hideModernOverlaysForHome();
      showHome();
    }, 80);
  }


  function wireRouteTracking() {
    document.addEventListener("submit", event => {
      if (event.target?.id === "loginForm") { clearTimeout(restoreTimer); }
    }, true);
    window.addEventListener("mana:profile-home", () => {
      if (window.isManaSigningOut?.()) return;
      clearTimeout(restoreTimer);
      saveRoute({ screen:"home" });
      showHome();
      window.scrollTo({ top:0, behavior:"instant" });
    });

    window.addEventListener(
      "mana:program-tab-change",
      () => {

        if (
          restoring ||
          introIsOpen()
        ) {
          return;
        }


        captureRoute();

      }
    );


    document.addEventListener(
      "click",
      event => {

        /*
          INTRO ENTER
        */

        if (
          event.target.closest(
            "#manaV81Enter"
          )
        ) {

          enterFromIntro();

          return;
        }


        /*
          INTRO RETURN / CLOSE
          Same rule: return to Home.
        */

        if (
          event.target.closest(
            "#manaV81Close"
          )
        ) {

          enterFromIntro();

          return;
        }


        if (
          event.target.closest(
            "#manaV80Home"
          )
        ) {

          setTimeout(
            captureRoute,
            120
          );

        }


        if (
          event.target.closest(
            "#manaV83Back"
          )
        ) {

          setTimeout(
            captureRoute,
            180
          );

        }


        if (
          event.target.closest(
            "#manaProfileClose"
          )
        ) {

          setTimeout(
            captureRoute,
            180
          );

        }

      },
      true
    );
  }


  function wirePhoneResume() {
    document.addEventListener(
      "visibilitychange",
      () => {

        if (
          document.visibilityState ===
            "hidden"
        ) {

          /*
            Do not save a hidden program
            behind the Intro page.
          */

          if (
            !introIsOpen()
          ) {

            captureRoute();

          }


          return;
        }


        if (
          document.visibilityState ===
            "visible"
        ) {

          hideOldClientUI();


          if (
            introIsOpen()
          ) {
            return;
          }


          scheduleRestore(
            false,
            80
          );


          setTimeout(
            () => {

              hideOldClientUI();


              if (
                introIsOpen()
              ) {
                return;
              }


              restoreRoute(
                false
              );

            },
            500
          );

        }

      }
    );


    window.addEventListener(
      "pagehide",
      () => {

        if (
          !introIsOpen()
        ) {

          captureRoute();

        }

      }
    );


    window.addEventListener(
      "pageshow",
      () => {

        hideOldClientUI();


        if (
          introIsOpen()
        ) {
          return;
        }


        scheduleRestore(
          false,
          100
        );

      }
    );


    window.addEventListener(
      "focus",
      () => {

        hideOldClientUI();


        if (
          introIsOpen()
        ) {
          return;
        }


        scheduleRestore(
          false,
          100
        );

      }
    );
  }


  function observeOldUI() {
    let timer =
      null;


    const observer =
      new MutationObserver(
        () => {

          clearTimeout(
            timer
          );


          timer =
            setTimeout(
              () => {

                hideOldClientUI();

                overrideOldClientRestore();

              },
              60
            );

        }
      );


    observer.observe(
      document.body,
      {
        childList:true,
        subtree:true,
        attributes:true,

        attributeFilter:[
          "class",
          "style"
        ]
      }
    );
  }


  function init() {
    wireRouteTracking();

    wirePhoneResume();

    observeOldUI();


    [
      100,
      400,
      900,
      1600,
      2600
    ].forEach(
      delay => {

        setTimeout(
          () => {

            hideOldClientUI();

            overrideOldClientRestore();

          },
          delay
        );

      }
    );


    setTimeout(
      () => {

        /*
          Intro may have appeared during
          login/session restoration.
          Never override it.
        */

        if (
          introIsOpen()
        ) {
          return;
        }


        restoreRoute(
          false
        );

      },
      1200
    );
  }


  window.enforceManaAppShell =
    () => {

      hideOldClientUI();


      if (
        introIsOpen()
      ) {
        return;
      }


      restoreRoute(
        false
      );
    };


  if (
    document.readyState ===
    "loading"
  ) {

    document.addEventListener(
      "DOMContentLoaded",
      init
    );

  } else {

    init();
  }

})();
