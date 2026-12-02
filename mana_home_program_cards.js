/* Home program card markup and responsive styles. */
(() => {
  "use strict";

  const HOME_ID = "manaV80Home";
  const STYLE_ID = "manaHomeProgramCardsStyle";

  const plans = [
    {
      id: "manaV80Mana28",
      program: "mana28",
      name: "MANA 28",
      heading: "28-Day Kickstart",
      summary:
        "Structured workouts, nutrition guidance and daily habits to build consistency.",
      price: "$14.99 AUD / month",
      action: "Explore Mana28 →",
      accent: "#FF7927",
      border: "#FF7927",
      included: true
    },
    {
      id: "manaV80Strength",
      program: "strength",
      name: "MANA STRENGTH",
      heading: "Your Personalised Training",
      summary:
        "Tailored workouts, Fuel guidance and progress tracking to help you train with purpose.",
      price: "$39.99 AUD / month",
      action: "Explore Mana Strength →",
      accent: "#C1C6CE",
      border: "#A5ADB7",
      included: true
    },
    {
      id: "manaV80Life",
      program: "life",
      name: "MANA LYFE",
      heading: "Reset. Rebuild. Move Forward.",
      summary:
        "Daily routines, reflection and positive habits to strengthen your wellbeing.",
      price: "",
      action: "Explore ManaLyfe →",
      accent: "#FFFFFF",
      border: "#FFFFFF",
      included: false
    }
  ];

  function escapeHTML(input) {
    return String(input ?? "").replace(
      /[&<>"']/g,
      char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[char]
    );
  }

  function render() {
    return plans.map(plan => {
      const label = [
        plan.name,
        plan.heading,
        plan.price,
        plan.included ? "ManaLyfe included with paid membership" : "",
        "Open program"
      ].filter(Boolean).join(". ");

      return `
        <button type="button" class="mana-v8013-program" id="${plan.id}"
                data-program="${plan.program}" aria-label="${escapeHTML(label)}"
                style="
                  --mana-program-accent: ${plan.accent};
                  --mana-program-border: ${plan.border};
                  background: #08090B !important;
                  background-image: none !important;
                  border: 2px solid ${plan.border} !important;
                  outline: none !important;
                  box-shadow: none !important;
                ">
          <div class="mana-selection-panel">
            <div class="mana-selection-label">
              ${escapeHTML(plan.name)}
            </div>

            <div class="mana-selection-title">
              ${escapeHTML(plan.heading)}
            </div>

            <div class="mana-selection-description">
              ${escapeHTML(plan.summary)}
              ${plan.included ? `
                <span class="mana-selection-included">
                  ✓ ManaLyfe included with paid membership
                </span>
              ` : ""}
            </div>

            <div class="mana-selection-bottom">
              <span class="mana-selection-price">
                ${escapeHTML(plan.price)}
              </span>

              <span class="mana-selection-cta">
                ${escapeHTML(plan.action)}
              </span>
            </div>
          </div>
        </button>
      `;
    }).join("");
  }

  function installStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      /* Original desktop width restored */

      body .wrap:has(> #${HOME_ID}) {
        max-width:920px!important;
      }

      html body #${HOME_ID} {
        width:min(760px,100%)!important;
        max-width:760px!important;
        margin:0 auto!important;
        padding:12px 10px
          calc(90px + env(safe-area-inset-bottom))!important;
        box-sizing:border-box!important;
        background:transparent!important;
      }

      /* Hide outdated selection elements */

      #${HOME_ID} .mana-v8013-profile,
      #${HOME_ID} .mana-v8013-select,
      #${HOME_ID} #manaV82Current {
        display:none!important;
      }

      /* Premium Mana Movement header */

      #${HOME_ID} .mana-v8013-brand {
        padding:0!important;
        margin:0 0 18px!important;
      }

      #${HOME_ID} .mana-v8013-brand-row {
        display:flex!important;
        flex-wrap:nowrap!important;
        align-items:center!important;
        gap:12px!important;
        margin:0!important;
      }

      #${HOME_ID} .mana-v8013-mark {
        display:block!important;
        flex:0 0 76px!important;
        width:76px!important;
        height:56px!important;
        padding:0!important;
        margin:0!important;
        border:0!important;
        font-size:0!important;
        color:transparent!important;
        box-shadow:none!important;
        background:transparent
          url("ui/mana-runner-logo.png")
          center/contain no-repeat!important;
      }

      #${HOME_ID} .mana-v8013-brand-row
      > div:last-child {
        min-width:0!important;
      }

      #${HOME_ID} .mana-v8013-brand-title {
        font:900 clamp(31px,7vw,46px)/1.05
          system-ui,sans-serif!important;
        letter-spacing:.035em!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        white-space:nowrap!important;
      }

      #${HOME_ID}
      .mana-v8013-brand-title .mana-brand-orange {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      #${HOME_ID} .mana-v8013-brand-kicker {
        margin-top:4px!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font:750 10px/1.2
          system-ui,sans-serif!important;
        letter-spacing:.13em!important;
      }

      #${HOME_ID} .mana-v8013-brand > h1,
      #${HOME_ID} .mana-v8013-sub,
      #${HOME_ID} .mana-v8013-welcome {
        display:none!important;
      }

      /* Original premium card layout */

      html body #${HOME_ID}
      button.mana-v8013-program,
      html body #${HOME_ID}
      button.mana-v8013-program.current {
        display:flex!important;
        flex-direction:column!important;
        align-items:stretch!important;
        justify-content:stretch!important;
        position:relative!important;
        width:100%!important;
        min-width:0!important;
        max-width:none!important;
        height:192px!important;
        min-height:192px!important;
        max-height:192px!important;
        padding:0!important;
        margin:0 0 12px!important;
        background:#08090B!important;
        background-image:none!important;
        border:2px solid var(
          --mana-program-border,#A5ADB7
        )!important;
        border-radius:17px!important;
        outline:none!important;
        box-shadow:none!important;
        overflow:hidden!important;
        text-align:left!important;
        transform:none!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        opacity:1!important;
        visibility:visible!important;
        cursor:pointer!important;
        transition:border-color .15s ease!important;
      }

      html body #${HOME_ID} #manaV80Mana28 {
        --mana-program-accent:#FF7927;
        --mana-program-border:#FF7927;
        border-color:#FF7927!important;
      }

      html body #${HOME_ID} #manaV80Strength {
        --mana-program-accent:#C1C6CE;
        --mana-program-border:#A5ADB7;
        border-color:#A5ADB7!important;
      }

      html body #${HOME_ID} #manaV80Life {
        --mana-program-accent:#FFFFFF;
        --mana-program-border:#FFFFFF;
        border-color:#FFFFFF!important;
      }

      html body #${HOME_ID}
      button.mana-v8013-program.current,
      html body #${HOME_ID}
      button.mana-v8013-program:active {
        background:#08090B!important;
        background-image:none!important;
        box-shadow:none!important;
      }

      html body #${HOME_ID}
      button.mana-v8013-program:focus-visible {
        outline:2px solid
          var(--mana-program-accent,#FF7927)!important;
        outline-offset:3px!important;
      }

      /* Remove old decorative circles and badges */

      #${HOME_ID}
      button.mana-v8013-program::before,
      #${HOME_ID}
      button.mana-v8013-program::after {
        display:none!important;
        content:none!important;
      }

      #${HOME_ID}
      button.mana-v8013-program
      > :not(.mana-selection-panel) {
        display:none!important;
      }

      /* Internal card layout */

      #${HOME_ID}
      button.mana-v8013-program
      .mana-selection-panel {
        display:grid!important;
        grid-template-rows:
          auto auto 1fr auto!important;
        align-items:start!important;
        gap:5px!important;
        width:100%!important;
        height:100%!important;
        min-height:0!important;
        padding:15px 20px!important;
        margin:0!important;
        box-sizing:border-box!important;
        position:relative!important;
        z-index:5!important;
        background:transparent!important;
        color:#FFFFFF!important;
        font-family:system-ui,sans-serif!important;
      }

      html body #${HOME_ID}
      .mana-selection-panel .mana-selection-label {
        display:block!important;
        margin:0!important;
        color:var(
          --mana-program-accent,#FF7927
        )!important;
        -webkit-text-fill-color:var(
          --mana-program-accent,#FF7927
        )!important;
        font:900 14px/1.2
          system-ui,sans-serif!important;
        letter-spacing:.12em!important;
        text-shadow:none!important;
        background:transparent!important;
      }

      html body #${HOME_ID}
      .mana-selection-panel .mana-selection-title {
        display:block!important;
        margin:0!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font:900 22px/1.14
          system-ui,sans-serif!important;
        letter-spacing:-.025em!important;
        text-shadow:none!important;
        background:transparent!important;
      }

      html body #${HOME_ID}
      .mana-selection-panel .mana-selection-description {
        display:block!important;
        margin:0!important;
        max-width:100%!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font:550 14px/1.42
          system-ui,sans-serif!important;
        text-shadow:none!important;
        background:transparent!important;
      }

      /* ManaLyfe benefit within original card */

      #${HOME_ID} .mana-selection-included {
        display:block!important;
        width:max-content!important;
        max-width:100%!important;
        margin-top:8px!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        font:800 11px/1.35
          system-ui,sans-serif!important;
        text-shadow:none!important;
        background:transparent!important;
      }

      /* Price and Explore stay at bottom */

      #${HOME_ID} .mana-selection-bottom {
        display:flex!important;
        justify-content:space-between!important;
        align-items:end!important;
        width:100%!important;
        gap:12px!important;
        padding-top:5px!important;
        margin:0!important;
        font:800 14px/1.22
          system-ui,sans-serif!important;
        background:transparent!important;
      }

      html body #${HOME_ID}
      .mana-selection-panel .mana-selection-price {
        flex:1 1 auto!important;
        min-width:0!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        text-shadow:none!important;
        background:transparent!important;
      }

      html body #${HOME_ID}
      .mana-selection-panel .mana-selection-cta {
        flex:0 0 auto!important;
        white-space:nowrap!important;
        color:var(
          --mana-program-accent,#FF7927
        )!important;
        -webkit-text-fill-color:var(
          --mana-program-accent,#FF7927
        )!important;
        text-shadow:none!important;
        background:transparent!important;
      }

      /* Hide duplicate labels from older scripts */

      #${HOME_ID} .mcn-bundle-label {
        display:none!important;
      }

      /* Phone */

      @media(max-width:600px) {
        #${HOME_ID} .mana-v8013-mark {
          flex:0 0 48px!important;
          width:48px!important;
          height:39px!important;
        }

        #${HOME_ID} .mana-v8013-brand-row {
          gap:7px!important;
        }

        #${HOME_ID} .mana-v8013-brand-title {
          font-size:clamp(
            22px,6.6vw,31px
          )!important;
          letter-spacing:-.015em!important;
        }

        html body #${HOME_ID}
        button.mana-v8013-program,
        html body #${HOME_ID}
        button.mana-v8013-program.current {
          height:205px!important;
          min-height:205px!important;
          max-height:205px!important;
          margin-bottom:9px!important;
        }

        #${HOME_ID}
        button.mana-v8013-program
        .mana-selection-panel {
          padding:12px 14px!important;
          gap:4px!important;
        }

        #${HOME_ID} .mana-selection-title {
          font-size:20px!important;
        }

        #${HOME_ID} .mana-selection-label {
          font-size:13px!important;
        }

        #${HOME_ID} .mana-selection-description {
          font-size:12.5px!important;
        }

        #${HOME_ID} .mana-selection-bottom {
          font-size:12px!important;
          gap:6px!important;
        }
      }

      @media(max-width:370px) {
        #${HOME_ID} .mana-v8013-brand-title {
          font-size:22px!important;
        }

        html body #${HOME_ID}
        button.mana-v8013-program,
        html body #${HOME_ID}
        button.mana-v8013-program.current {
          height:210px!important;
          min-height:210px!important;
          max-height:210px!important;
        }

        #${HOME_ID} .mana-selection-title {
          font-size:19px!important;
        }

        #${HOME_ID} .mana-selection-bottom {
          flex-wrap:wrap!important;
        }

        #${HOME_ID} .mana-selection-cta {
          white-space:normal!important;
        }
      }


    /* Remove the legacy gold stripe from the Strength banner. */
    html body #manaV80Home
    button#manaV80Strength::before {
      content: none !important;
      display: none !important;
    }

    /* The mobile footer divider reuses the old selected badge. */
    html body #manaV80Home
    button#manaV80Strength::after {
      border: 0 !important;
      border-radius: 0 !important;
    }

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

      /* THREE ORIGINAL PROGRAM BANNERS */

      html body #manaV80Home
      button#manaV80Mana28,
      html body #manaV80Home
      button#manaV80Strength,
      html body #manaV80Home
      button#manaV80Life {
        position: relative !important;
        display: block !important;
        isolation: isolate !important;

        width: 100% !important;
        max-width: 100% !important;

        height: 270px !important;
        min-height: 270px !important;
        max-height: 270px !important;

        margin: 0 0 16px !important;
        padding: 20px 18px 16px !important;

        border: 1px solid #FF7927 !important;
        border-radius: 19px !important;

        background:
          linear-gradient(
            135deg,
            #191B20,
            #101215 72%,
            #1B130E
          ) !important;

        color: #FFFFFF !important;
        text-align: left !important;
        overflow: hidden !important;
        box-sizing: border-box !important;

        box-shadow:
          0 8px 22px rgba(0,0,0,.20)
          !important;
      }

      html body #manaV80Home
      button.mana-v8013-program:focus-visible {
        outline: 2px solid #FFFFFF !important;
        outline-offset: 2px !important;
      }

      /* EXISTING ICON POSITIONS */

      html body #manaV80Home
      button.mana-v8013-program
      > .m1025-home-icon,
      html body #manaV80Home
      button.mana-v8013-program
      > .mana-v1024-home-art {
        display: flex !important;
        position: absolute !important;

        top: 18px !important;
        right: 16px !important;
        bottom: auto !important;
        left: auto !important;

        width: 62px !important;
        height: 62px !important;
        padding: 7px !important;
        margin: 0 !important;

        align-items: center !important;
        justify-content: center !important;

        transform: none !important;

        border: 1px solid currentColor !important;
        border-radius: 16px !important;
        background: #231B16 !important;

        opacity: 1 !important;
        visibility: visible !important;
        pointer-events: none !important;

        box-sizing: border-box !important;
        z-index: 7 !important;
      }

      html body #manaV80Home
      button.mana-v8013-program
      > .m1025-home-icon svg,
      html body #manaV80Home
      button.mana-v8013-program
      > .mana-v1024-home-art svg {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
      }

      /* MANA28 ICON — ORANGE */

      html body #manaV80Home
      #manaV80Mana28 > .m1025-home-icon,
      html body #manaV80Home
      #manaV80Mana28 > .mana-v1024-home-art {
        color: #FF7927 !important;
        border-color: #FF7927 !important;
      }

      html body #manaV80Home
      #manaV80Mana28 > .m1025-home-icon svg,
      html body #manaV80Home
      #manaV80Mana28 > .mana-v1024-home-art svg {
        filter:
          brightness(0)
          saturate(100%)
          invert(55%)
          sepia(87%)
          saturate(1957%)
          hue-rotate(342deg)
          brightness(103%)
          contrast(103%)
          !important;
      }

      /* MANA STRENGTH ICON — SILVER */

      html body #manaV80Home
      #manaV80Strength > .m1025-home-icon,
      html body #manaV80Home
      #manaV80Strength > .mana-v1024-home-art {
        color: #C0C6CF !important;
        border-color: #C0C6CF !important;
      }

      html body #manaV80Home
      #manaV80Strength > .m1025-home-icon svg,
      html body #manaV80Home
      #manaV80Strength > .mana-v1024-home-art svg {
        filter:
          brightness(0)
          saturate(100%)
          invert(86%)
          sepia(8%)
          saturate(240%)
          hue-rotate(177deg)
          brightness(92%)
          contrast(91%)
          !important;
      }

      /* MANA LYFE ICON — WHITE */

      html body #manaV80Home
      #manaV80Life > .m1025-home-icon,
      html body #manaV80Home
      #manaV80Life > .mana-v1024-home-art {
        color: #FFFFFF !important;
        border-color: #FFFFFF !important;
      }

      html body #manaV80Home
      #manaV80Life > .m1025-home-icon svg,
      html body #manaV80Home
      #manaV80Life > .mana-v1024-home-art svg {
        filter:
          brightness(0)
          invert(1)
          !important;
      }

      /* Keep the ManaLyfe heading below its icon. */
      html body #manaV80Home
      #manaV80Life > .mana-selection-panel {
        grid-template-rows: minmax(72px, auto) auto 1fr auto !important;
      }

      /* HIDE OLD DUPLICATES */

      html body #manaV80Home
      button.mana-v8013-program .mana-v8013-free-note,
      html body #manaV80Home
      button.mana-v8013-program .m1027-home-support,
      html body #manaV80Home
      button.mana-v8013-program .mana-v8013-current-badge,
      html body #manaV80Home
      button.mana-v8013-program .mana-v8013-badge {
        display: none !important;
      }

      /* FOOTER RULE */

      html body #manaV80Home
      button.mana-v8013-program::after {
        content: "" !important;
        display: block !important;
        position: absolute !important;

        left: 18px !important;
        right: 18px !important;
        bottom: 46px !important;

        height: 1px !important;
        background:
          rgba(255,255,255,.12) !important;

        pointer-events: none !important;
      }

      /* MANA28 — NO FREE LABEL */

      html body #manaV80Home
      #manaV80Mana28::before {
        content: none !important;
        display: none !important;
      }

      /* LYFE MEMBERSHIP NOTE */

      html body #manaV80Home
      #manaV80Life::before {
        content:
          "Included with paid membership"
          !important;

        display: block !important;
        position: absolute !important;

        left: 18px !important;
        bottom: 15px !important;
        top: auto !important;

        max-width: 45% !important;
        margin: 0 !important;
        padding: 0 !important;

        color: #D1D5DB !important;
        font-size: 12px !important;
        font-weight: 750 !important;
        line-height: 1.25 !important;

        z-index: 6 !important;
        pointer-events: none !important;
      }

      html body #manaV80Home
      button#manaV80Life {
        height: 294px !important;
        min-height: 294px !important;
        max-height: 294px !important;
        margin-bottom: 24px !important;
      }
    }

    /* NARROW PHONES */

    @media(max-width:360px) {

      html body #manaV80Home
      button#manaV80Mana28,
      html body #manaV80Home
      button#manaV80Strength,
      html body #manaV80Home
      button#manaV80Life {
        height: 288px !important;
        min-height: 288px !important;
        max-height: 288px !important;
      }

      html body #manaV80Home
      button#manaV80Life {
        height: 300px !important;
        min-height: 300px !important;
        max-height: 300px !important;
      }
    }
  `;
    document.head.appendChild(style);
  }

  window.MANA_HOME_PROGRAM_CARDS = Object.freeze({ render });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", installStyles, { once: true });
  } else {
    installStyles();
  }
})();
