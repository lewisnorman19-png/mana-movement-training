
/* ============================================================
   MANA MOVEMENT — MOBILE HOME FINISH
   BUILD 105083

   COMPLETE FILE REPLACEMENT:
   mana_home_mobile_finish_105031.js

   Sets the existing Home width on phones.
   Program banner layout is owned by mana_program_selection_103980.js.
   ============================================================ */

(() => {
  "use strict";

  const BUILD = "105083";
  const ID = "mana-home-css-" + BUILD;

  if (document.getElementById(ID)) return;

  const css = `
    @media (max-width:600px) {

      /* HOME WIDTH */

      html body #manaV80Home {
        width: calc(100vw - 24px) !important;
        max-width: calc(100vw - 24px) !important;
        min-width: 0 !important;
        margin-left:
          calc(50% - 50vw + 12px) !important;
        margin-right: 0 !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        box-sizing: border-box !important;
      }

      html body #manaV80Home
      .mana-v8013-select {
        margin-bottom: 18px !important;
      }

    }
  `;

  function install() {
    let style = document.getElementById(ID);

    if (!style) {
      style = document.createElement("style");
      style.id = ID;
      document.head.appendChild(style);
    }

    style.textContent = css;

    window.MANA_HOME_MOBILE_BUILD = BUILD;

    console.log(
      "[Mana Movement] Home " + BUILD + " ready"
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
