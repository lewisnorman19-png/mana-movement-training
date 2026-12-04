/* MANA MOVEMENT — Strength and shared premium presentation bundle, build 105090.
 * Original module boundaries, build guards and execution order retained.
 * Existing workout engine, demo playback and data storage unchanged.
 * Legacy source files retained for rollback.
 */

/* SOURCE: mana_strength_workouts_design_104150.js */
;

/* ==========================================================
   MANA MOVEMENT — STRENGTH WORKOUT DESIGN 104150
   COMPLETE standalone file; REPLACES 104140 entirely.

   Corrects:
   1. Stable CSS positioning: branding stays above week selector
   2. Actual v10.18 upgrade panel uses teal Coach Chat colours
   3. Bottom tabs use Overview's orange / silver appearance
   4. Removes brown tint from selected week
   5. Preserves original active Workouts icon detail

   Preserves the real Strength workout engine, v10.17 week selector,
   v10.18 program upgrade actions, logs, demonstrations and routing.
   This module never replaces original workout or week markup.
   ========================================================== */
(() => {
  "use strict";

  if (window.MANA_STRENGTH_WORKOUTS_104150) return;
  window.MANA_STRENGTH_WORKOUTS_104150 = true;

  const STYLE = "mana-strength-workouts-style-104150";
  const BRAND = "manaStrengthWorkoutBrand104150";
  const BACK = "manaStrengthWorkoutOverview104150";
  const SHELL = "manaV83ProgramShell";
  const CONTENT = "manaV83Content";
  const $ = id => document.getElementById(id);

  function workoutScreen() {
    const shell = $(SHELL);
    return Boolean(
      shell?.classList.contains("open") &&
      $("manaV83Title")?.textContent?.trim().toUpperCase() === "MANA STRENGTH" &&
      shell.querySelector('#manaV83Tabs .mana-v83-tab.active[data-v83-tab="program"]') &&
      $(CONTENT)?.querySelector(".mana-v85-day")
    );
  }

  function styles() {
    if ($(STYLE)) return;
    const tag = document.createElement("style");
    tag.id = STYLE;
    tag.textContent = `
      /* Only the real Strength workout list. */
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day) {
        background:#08090B!important;
        color:#FFFFFF!important;
        padding-top:calc(env(safe-area-inset-top) + 3px)!important;
      }
      html body #${SHELL}:has(#${CONTENT} .mana-v85-day)
        .mana-v83-shell {
        width:min(920px,100%)!important;
        max-width:920px!important;
      }
      html body #${SHELL}:has(#${CONTENT} .mana-v85-day)
        .mana-v83-head {
        display:none!important;
      }

      /* Stable visual ordering */
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #${CONTENT} {
        display:flex!important;
        flex-direction:column!important;
        align-items:stretch!important;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #${CONTENT} > * {
        order:0;
        min-width:0;
        flex-shrink:0;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #${CONTENT} > #${BRAND} {
        order:-100!important;
      }

      /* Approved MANA MOVEMENT header */
      html body #${SHELL} #${CONTENT} #${BRAND} {
        display:block!important;
        width:100%!important;
        margin:0 0 14px!important;
      }
      html body #${SHELL} #${CONTENT} .msw-brand {
        display:flex!important;
        align-items:center!important;
        gap:12px!important;
        min-width:0!important;
      }
      html body #${SHELL} #${CONTENT} .msw-runner {
        display:block!important;
        flex:0 0 76px!important;
        width:76px!important;
        height:56px!important;
        background:transparent url("ui/mana-koru-logo.svg?v=105137") center/contain no-repeat!important;
      }
      html body #${SHELL} #${CONTENT} .msw-brand-copy {
        min-width:0!important;
      }
      html body #${SHELL} #${CONTENT} .msw-brand-name {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font:900 clamp(34px,5.2vw,53px)/1.05 system-ui,sans-serif!important;
        letter-spacing:.015em!important;
        white-space:nowrap!important;
      }
      html body #${SHELL} #${CONTENT} .msw-brand-name span {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL} #${CONTENT} .msw-brand-tag {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font:750 10px/1.25 system-ui,sans-serif!important;
        letter-spacing:.12em!important;
        margin:4px 0 0!important;
      }
      html body #${SHELL} #${CONTENT} .msw-overview-row {
        display:flex!important;
        justify-content:flex-end!important;
        margin:4px 0 10px!important;
      }
      html body #${SHELL} #${CONTENT} #${BACK} {
        min-height:34px!important;
        padding:6px 14px!important;
        border:1px solid #697686!important;
        border-radius:11px!important;
        background:#15171B!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font:850 12px/1.2 system-ui,sans-serif!important;
        cursor:pointer!important;
      }
      html body #${SHELL} #${CONTENT} #${BACK}:focus-visible {
        outline:2px solid #FF7927!important;
        outline-offset:3px!important;
      }

      /* WEEK SELECTOR — solid charcoal, no brown/yellow tint */
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock {
        background:#15171B!important;
        background-image:none!important;
        border:1px solid #A5ADB7!important;
        box-shadow:none!important;
        border-radius:20px!important;
      }
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock
        .m1017-kicker {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock
        .m1017-title {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock
        .m1017-sub {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock
        button.m1017-week {
        background:#0D0F13!important;
        background-image:none!important;
        border:1px solid #697686!important;
        box-shadow:none!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock
        button.m1017-week.active {
        background:#090B0E!important;
        background-color:#090B0E!important;
        background-image:none!important;
        border:1px solid #FF7927!important;
        box-shadow:none!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock
        button.m1017-week.active::before,
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock
        button.m1017-week.active::after {
        display:none!important;
        content:none!important;
        background:none!important;
      }
      html body #${SHELL} #${CONTENT} #manaV1017ProgramBlock
        .m1017-weeks {
        background:transparent!important;
        background-image:none!important;
      }

      /* ORIGINAL WORKOUT CARDS */
      html body #${SHELL} #${CONTENT} .mana-v85-summary {
        background:#15171B!important;
        border:1px solid #515A65!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        border-radius:14px!important;
        padding:12px 16px!important;
        margin:2px 0 19px!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-day {
        margin:0 0 14px!important;
        background:#15171B!important;
        background-image:none!important;
        border:1px solid #A5ADB7!important;
        border-radius:20px!important;
        box-shadow:none!important;
        color:#FFFFFF!important;
        overflow:hidden!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-day::before,
      html body #${SHELL} #${CONTENT} .mana-v85-day::after {
        display:none!important;
        content:none!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-day.in-progress {
        border-color:#FF7927!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-head,
      html body #${SHELL} #${CONTENT} .mana-v85-exercises {
        background:#15171B!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-day-label,
      html body #${SHELL} #${CONTENT} .mana-v964-open-label {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-title {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-exercise {
        color:#E0E4E9!important;
        -webkit-text-fill-color:#E0E4E9!important;
        border-top:1px solid #393F46!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-num {
        background:#252B31!important;
        border:1px solid #515A65!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-count {
        background:#20252B!important;
        border:1px solid #697686!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-progress-badge {
        border:1px solid #FF7927!important;
        background:#291B11!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL} #${CONTENT} .mana-v85-progress-time {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }
      html body #${SHELL} #${CONTENT} button.mana-v85-start {
        border:1px solid #FF7927!important;
        background:#FF7927!important;
        background-image:none!important;
        color:#08090B!important;
        -webkit-text-fill-color:#08090B!important;
        box-shadow:none!important;
        border-radius:14px!important;
        min-height:54px!important;
      }
      html body #${SHELL} #${CONTENT} button.mana-v85-start.resume {
        background:#291B11!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      /* TEAL PROGRAM UPGRADE PANEL */
      html body #${SHELL} #${CONTENT}
        #manaV1018UpgradeExperience {
        background:#102024!important;
        background-image:none!important;
        border:1px solid #20CDD4!important;
        box-shadow:none!important;
        border-radius:20px!important;
        color:#FFFFFF!important;
      }
      html body #${SHELL} #${CONTENT}
        #manaV1018UpgradeExperience::before {
        background:#20CDD4!important;
        opacity:.65!important;
      }
      html body #${SHELL} #${CONTENT}
        #manaV1018UpgradeExperience .m1018-upgrade-kicker {
        color:#20CDD4!important;
        -webkit-text-fill-color:#20CDD4!important;
      }
      html body #${SHELL} #${CONTENT}
        #manaV1018UpgradeExperience .m1018-upgrade-title {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }
      html body #${SHELL} #${CONTENT}
        #manaV1018UpgradeExperience .m1018-upgrade-text {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }
      html body #${SHELL} #${CONTENT}
        #manaV1018UpgradeExperience .m1018-upgrade-action {
        background:#20CDD4!important;
        background-image:none!important;
        border:1px solid #20CDD4!important;
        color:#081216!important;
        -webkit-text-fill-color:#081216!important;
        box-shadow:none!important;
      }
      html body #${SHELL} #${CONTENT}
        #manaV1018UpgradeExperience .m1018-upgrade-action:disabled {
        opacity:.65!important;
        cursor:default!important;
      }

      /* BOTTOM TABS — MATCH STRENGTH OVERVIEW */
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs {
        background:rgba(8,9,11,.97)!important;
        border-top:1px solid #464D55!important;
        box-shadow:none!important;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab {
        --m25-tab:#C1C6CE!important;
        border:1px solid transparent!important;
        background:transparent!important;
        box-shadow:none!important;
        opacity:1!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        text-shadow:none!important;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab.active {
        --m25-tab:#FF7927!important;
        border:1px solid #FF7927!important;
        border-radius:12px!important;
        background:#20160F!important;
        box-shadow:none!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab::before {
        background:#A5ADB7!important;
        box-shadow:none!important;
        opacity:1!important;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab.active::before {
        background:#FF7927!important;
        box-shadow:none!important;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab:not(.active) .m10140-tab-icon,
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab:not(.active) img {
        filter:grayscale(1) brightness(1.65)!important;
        opacity:.85!important;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab.active .m10140-tab-icon,
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab.active img {
        filter:grayscale(1) brightness(1.5)!important;
        opacity:1!important;
      }

      /* Preserve the actual dumbbell icon; do not tint it
         into a solid orange square. */
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab.active[data-v83-tab="program"] .m10140-tab-icon,
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab.active[data-v83-tab="program"] img {
        filter:grayscale(1) brightness(1.75)!important;
        -webkit-filter:grayscale(1) brightness(1.75)!important;
        background-color:transparent!important;
        opacity:1!important;
      }
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab svg,
      html body #${SHELL}.open:has(#${CONTENT} .mana-v85-day)
        #manaV83Tabs .mana-v83-tab svg * {
        color:inherit!important;
        stroke:currentColor!important;
      }

      @media(max-width:650px) {
        html body #${SHELL} #${CONTENT} .msw-brand {
          gap:7px!important;
        }
        html body #${SHELL} #${CONTENT} .msw-runner {
          width:48px!important;
          height:40px!important;
          flex-basis:48px!important;
        }
        html body #${SHELL} #${CONTENT} .msw-brand-name {
          font-size:clamp(24px,7vw,35px)!important;
        }
        html body #${SHELL} #${CONTENT} .msw-brand-tag {
          font-size:9px!important;
        }
        html body #${SHELL} #${CONTENT}
          #manaV1017ProgramBlock .m1017-weeks {
          gap:5px!important;
          padding:0 10px 12px!important;
        }
        html body #${SHELL} #${CONTENT}
          #manaV1017ProgramBlock .m1017-week {
          min-height:42px!important;
          font-size:10px!important;
        }
        html body #${SHELL} #${CONTENT}
          #manaV1018UpgradeExperience {
          padding:15px!important;
        }
        html body #${SHELL} #${CONTENT}
          #manaV1018UpgradeExperience .m1018-upgrade-title {
          font-size:20px!important;
        }
      }
    `;
    document.head.appendChild(tag);
  }

  /* CSS keeps the brand above the week selector,
     regardless of dynamic content refreshes. */
  function ensureBrand() {
    if (!workoutScreen()) return;

    const holder = $(CONTENT);
    if (!holder) return;

    let brand = $(BRAND);

    if (!brand || !holder.contains(brand)) {
      brand = document.createElement("div");
      brand.id = BRAND;
      brand.innerHTML = `
        <div class="msw-brand">
          <div class="msw-runner" aria-hidden="true"></div>
          <div class="msw-brand-copy">
            <div class="mana-strength-brand-kicker">MANA MOVEMENT</div><div class="msw-brand-name">MANA <span>STRENGTH</span></div>
            <div class="msw-brand-tag">TRAINING · MOVE WITH PURPOSE</div>
          </div>
        </div>
        <div class="msw-overview-row">
          <button id="${BACK}" type="button">⌂ Overview</button>
        </div>`;
    }

    if (brand.parentElement !== holder) {
      holder.appendChild(brand);
    }
  }

  function init() {
    styles();

    const attach = () => {
      const holder = $(CONTENT);
      if (!holder) return;

      const watcher = new MutationObserver(() => {
        if (workoutScreen()) ensureBrand();
      });

      watcher.observe(holder,{childList:true});
      ensureBrand();
    };

    attach();

    document.addEventListener("click",event => {
      if (!(event.target instanceof Element)) return;

      if (event.target.closest("#"+BACK)) {
        document.querySelector(
          '#manaV83Tabs [data-v83-tab="overview"]'
        )?.click();
      }

      if (event.target.closest("#manaV83Tabs .mana-v83-tab")) {
        requestAnimationFrame(ensureBrand);
      }
    });

    window.addEventListener("mana:program-tab-change",ensureBrand);
    window.addEventListener("mana:training-week-change",ensureBrand);

    window.MANA_STRENGTH_WORKOUTS_BUILD = "104150";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded",init,{once:true});
  } else {
    init();
  }
})();

;

/* SOURCE: mana_premium_colour_finish_104250.js */
;

/* ==============================================================
   MANA MOVEMENT — PREMIUM COLOUR FINISH 104250 — MOBILE TEXT CLEANUP
   COMPLETE FILE — REPLACES mana_strength_exercise_colours_104180.js

   Covers exercise cards, demo key cues, feedback, completion,
   finisher summaries, workout-complete badges, Profile welcome,
   and unified white Overview icons in orange-outline tiles.
   104250: mobile exercise labels, navigation arrows, completion summary.

   Visual only. Does not change data, workout logic, exercise artwork,
   Stripe, navigation handlers, saved sets or demonstration playback.
   ============================================================== */
(() => {
  "use strict";

  if (window.MANA_PREMIUM_FINISH_104250) return;
  window.MANA_PREMIUM_FINISH_104250 = true;

  const STYLE_ID = "mana-premium-finish-style-104250";
  const CSS = `
    /* ===== EXERCISE SCREEN ===== */
    #manaStrengthV64Workout.open {
      background:#08090B!important;
      color:#FFFFFF!important;
    }
    #manaStrengthV64Workout .mana-v64-head .pill,
    #manaStrengthV64Workout .mana-v920-progress-badge {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #FF7927!important;
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      box-shadow:none!important;
    }
    #manaStrengthV64Workout .mana-v920-progress-badge::before,
    #manaStrengthV64Workout .mana-v920-progress-badge * {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }
    #manaStrengthV64Workout #manaV64Title {
      color:#FFFFFF!important;
    }
    #manaStrengthV64Workout #manaV64Subtitle,
    #manaStrengthV64Workout #manaV64Status {
      color:#C1C6CE!important;
    }
    #manaStrengthV64Workout .mana-v64-stat {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #697686!important;
      box-shadow:none!important;
    }
    #manaStrengthV64Workout .mana-v64-stat span {
      color:#C1C6CE!important;
    }
    #manaStrengthV64Workout .mana-v64-stat strong,
    #manaStrengthV64Workout .mana-v920-resume-note {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }
    #manaStrengthV64Workout .mana-v64-progress {
      background:#252B31!important;
    }
    #manaStrengthV64Workout .mana-v64-progress-fill {
      background:#FF7927!important;
      background-image:none!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-card {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #A5ADB7!important;
      box-shadow:none!important;
      border-radius:20px!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-name {
      color:#FFFFFF!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-target,
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-previous,
    #manaStrengthV64Workout #manaV64Exercises .m10111-note {
      color:#C1C6CE!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .m10111-target,
    #manaStrengthV64Workout #manaV64Exercises .m10111-image {
      background:#101216!important;
      background-image:none!important;
      border:1px solid #697686!important;
      box-shadow:none!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .m10111-kicker,
    #manaStrengthV64Workout #manaV64Exercises .m10111-ring {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      border-color:#FF7927!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .m10111-target-name {
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v970-action,
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-small,
    #manaStrengthV64Workout .mana-v64-close,
    #manaStrengthV64Workout .mana-v920-pause {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #697686!important;
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
      box-shadow:none!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v970-action.open {
      border-color:#FF7927!important;
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v970-history,
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-set input {
      background:#0D0F13!important;
      background-image:none!important;
      border:1px solid #697686!important;
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
      box-shadow:none!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-table-head,
    #manaStrengthV64Workout #manaV64Exercises .mana-v970-adjust {
      color:#C1C6CE!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-set-number {
      color:#FF7927!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-set input:focus {
      outline:2px solid #FF7927!important;
      border-color:#FF7927!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-check,
    #manaStrengthV64Workout .mana-v920-tick-all,
    #manaStrengthV64Workout .mana-v920-workout-all {
      background:#15171B!important;
      border:1px solid #FF7927!important;
      color:#FF7927!important;
      box-shadow:none!important;
    }
    #manaStrengthV64Workout #manaV64Exercises .mana-v64-check.done,
    #manaStrengthV64Workout .mana-v920-tick-all.done,
    #manaStrengthV64Workout .mana-v920-workout-all.done,
    #manaStrengthV64Workout #manaV64Complete {
      background:#FF7927!important;
      background-image:none!important;
      border:1px solid #FF7927!important;
      color:#08090B!important;
      -webkit-text-fill-color:#08090B!important;
    }

    /* ===== LIVE DEMO: PLAY, KEY CUES, AVOID ===== */
    #manaV970FormGuide .m10116-guide,
    #manaV970FormGuide .m10116-coaching {
      background:#101216!important;
      background-image:none!important;
      border-color:#697686!important;
    }
    #manaV970FormGuide .m10116-coaching h3,
    #manaV970FormGuide .m10116-kicker,
    #manaV970FormGuide .m10116-avoid strong,
    #manaV970FormGuide .m10111-badge,
    #manaV970FormGuide .m10111-demo-empty strong {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }
    #manaV970FormGuide .m10116-title {
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
    }
    #manaV970FormGuide .m10116-subtitle,
    #manaV970FormGuide .m10116-coaching li,
    #manaV970FormGuide .m10116-avoid,
    #manaV970FormGuide .m10111-cue {
      color:#C1C6CE!important;
      -webkit-text-fill-color:#C1C6CE!important;
    }
    #manaV970FormGuide .m10111-controls {
      background:#101216!important;
      border-top:1px solid #697686!important;
    }
    #manaV970FormGuide .m10111-control {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #FF7927!important;
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      box-shadow:none!important;
    }
    #manaV970FormGuide .m10116-coaching strong {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }
    #manaV970FormGuide .m10116-close {
      background:#15171B!important;
      border:1px solid #697686!important;
      color:#FFFFFF!important;
    }

    /* ===== SESSION FEEDBACK ===== */
    #manaStrengthV64Workout #manaV922Feedback {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #697686!important;
      box-shadow:none!important;
    }
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-kicker,
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-history-effort {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      border-color:#FF7927!important;
    }
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-title {
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
    }
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-label,
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-copy,
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-history-note {
      color:#C1C6CE!important;
      -webkit-text-fill-color:#C1C6CE!important;
    }
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-effort button {
      background:#0D0F13!important;
      border:1px solid #697686!important;
      color:#C1C6CE!important;
      -webkit-text-fill-color:#C1C6CE!important;
    }
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-effort button.active {
      background:#FF7927!important;
      border-color:#FF7927!important;
      color:#08090B!important;
      -webkit-text-fill-color:#08090B!important;
    }
    #manaStrengthV64Workout #manaV922Feedback .mana-v922-note {
      background:#0D0F13!important;
      border:1px solid #697686!important;
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
    }

    /* ===== WORKOUT COMPLETE / SUMMARY ===== */
    #manaV915Complete .mana-v9150-hero {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #A5ADB7!important;
      box-shadow:none!important;
    }
    #manaV915Complete .mana-v9150-check,
    #manaV915Complete .mana-v9150-back,
    #manaV915Complete #manaV915Back {
      background:#FF7927!important;
      background-image:none!important;
      border:1px solid #FF7927!important;
      color:#08090B!important;
      -webkit-text-fill-color:#08090B!important;
    }
    #manaV915Complete .mana-v9150-kicker,
    #manaV915Complete .mana-v9150-value,
    #manaV915Complete .mana-v9150-pb-head,
    #manaV915Complete .mana-v9150-pb-weight {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }
    #manaV915Complete .mana-v9150-stat,
    #manaV915Complete .mana-v9150-pbs,
    #manaV915Complete .mana-v9150-message {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #697686!important;
      box-shadow:none!important;
    }
    #manaV915Complete .mana-v9150-label,
    #manaV915Complete .mana-v9150-sub,
    #manaV915Complete .mana-v9150-session {
      color:#C1C6CE!important;
      -webkit-text-fill-color:#C1C6CE!important;
    }

    /* Cardio stays blue; Core becomes premium orange. */
    #manaV915Complete #mf450Summary .mf450-summary-card.mf450-core,
    #manaV915Complete #mf450Summary .mf450-summary-card:has(
      .mf450-summary-label
    )[style*="214,164,55"] {
      --accent:#FF7927!important;
      --tint:rgba(255,121,39,.07)!important;
      background:rgba(255,121,39,.07)!important;
      border-color:#FF7927!important;
    }
    #manaV915Complete #mf450Summary .mf450-summary-card.mf450-core
      .mf450-summary-label {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }
    #manaV915Complete #mf450Summary .mf450-summary-title {
      color:#FFFFFF!important;
    }
    #manaV915Complete #mf450Summary .mf450-summary-done {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }

    /* ===== WORKOUT LIST COMPLETION BADGE ===== */
    #manaV83ProgramShell #manaV83Content .mf600-complete,
    #manaV83ProgramShell #manaV83Content .mf600-complete svg,
    #manaV83ProgramShell #manaV83Content .mf600-complete-label,
    #manaV83ProgramShell #manaV83Content .mana-v85-num {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      stroke:#FF7927!important;
    }
    #manaV83ProgramShell #manaV83Content .mf600-complete svg circle,
    #manaV83ProgramShell #manaV83Content .mf600-complete svg path {
      stroke:#FF7927!important;
    }

    /* ===== PROFILE NOTICE AND BACK BUTTON ===== */
    #manaProfileScreen .mana-profile-head .mana-profile-close,
    #manaProfileScreen #manaProfileClose {
      width:auto!important;
      min-width:72px!important;
      min-height:38px!important;
      height:auto!important;
      padding:8px 14px!important;
      white-space:nowrap!important;
      line-height:1.25!important;
      flex-shrink:0!important;
      border:1px solid #697686!important;
      border-radius:12px!important;
      background:#15171B!important;
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
    }
    #manaProfileScreen .mana-profile-welcome,
    #manaProfileScreen .mana-profile-notice,
    #manaProfileScreen .mana-profile-banner,
    #manaProfileScreen .m1039-welcome,
    #manaProfileScreen .m1040-welcome {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #697686!important;
      color:#C1C6CE!important;
      -webkit-text-fill-color:#C1C6CE!important;
      box-shadow:none!important;
    }
    #manaProfileScreen .mana-profile-welcome strong,
    #manaProfileScreen .mana-profile-notice strong,
    #manaProfileScreen .mana-profile-banner strong {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }

    /* ===== EXACT LOGIN/PROFILE WELCOME NOTE (v9.87) ===== */
    html body #manaProfileScreen #manaV987LoginNote,
    html body #manaProfileScreen .mana-v987-login-note {
      background:#15171B!important;
      background-color:#15171B!important;
      background-image:none!important;
      border:1px solid #697686!important;
      border-radius:14px!important;
      box-shadow:none!important;
      color:#C1C6CE!important;
      -webkit-text-fill-color:#C1C6CE!important;
      padding:15px 17px!important;
      line-height:1.5!important;
    }
    html body #manaProfileScreen #manaV987LoginNote strong,
    html body #manaProfileScreen .mana-v987-login-note strong {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      font-weight:900!important;
    }

    /* Hide the redundant top PROFILE shortcut on Strength Overview.
       Profile / Goals inside the card grid remains clickable. */
    html body #manaV83ProgramShell:has(#manaV964Launchpad)
      #manaV80ProfileBtn,
    html body #manaV83ProgramShell:has(#manaV964Launchpad)
      .mana-v83-head button:not(#manaV83Back),
    html body #manaV83ProgramShell:has(#manaV964Launchpad)
      button[data-mana-obsolete-profile="104080"] {
      display:none!important;
      visibility:hidden!important;
      pointer-events:none!important;
    }

    /* ===== PROFILE MOBILE — REMOVE OLD WELCOME BANNER =====
       v9.87 dynamically inserts this old login prompt. The profile
       fields, title, Save button and their handlers are untouched.
       Hide it on phones only, including after DOM re-renders. */
    @media(max-width:767px) {
      html body #manaProfileScreen #manaV987LoginNote,
      html body #manaProfileScreen .mana-v987-login-note {
        display:none!important;
        visibility:hidden!important;
        margin:0!important;
        padding:0!important;
        border:0!important;
        height:0!important;
      }
    }

    /* ===== STRENGTH OVERVIEW: ONE ICON LANGUAGE ===== */
    #manaV964Launchpad .mana-v964-launch .mana-v964-icon {
      background:#171A1F!important;
      background-image:none!important;
      border:1px solid #FF7927!important;
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
      box-shadow:none!important;
      text-shadow:none!important;
    }
    #manaV964Launchpad .mana-v964-launch .mana-v964-icon img {
      filter:grayscale(1) brightness(1.8)!important;
      -webkit-filter:grayscale(1) brightness(1.8)!important;
      background:transparent!important;
      box-shadow:none!important;
    }
    #manaV964Launchpad .mana-v964-launch .mana-v964-icon svg,
    #manaV964Launchpad .mana-v964-launch .mana-v964-icon svg * {
      stroke:currentColor!important;
      color:#FFFFFF!important;
      filter:none!important;
    }
    /* Chat keeps its teal icon because it denotes messaging. */
    #manaV964Launchpad #manaStrengthHubChat104080
      .mana-hub-chat-icon {
      color:#20CDD4!important;
    }

    /* =======================================================
       104250 MOBILE CLEANUP — legacy yellow text and borders.
       Scoped to Strength workout and related overlays only.
       ======================================================= */
    @media(max-width:767px) {
      /* Mobile workout set / timer / badges. */
      #manaStrengthV64Workout .mana-v64-stat strong,
      #manaStrengthV64Workout .mana-v920-progress-badge,
      #manaStrengthV64Workout .mana-v64-set-number,
      #manaStrengthV64Workout .mana-v64-head .pill,
      #manaStrengthV64Workout .m10111-kicker,
      #manaStrengthV64Workout .m10111-ring,
      #manaStrengthV64Workout .mana-v970-action.open,
      #manaStrengthV64Workout .mana-v970-history-label,
      #manaStrengthV64Workout .mana-v970-history-copy strong {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        text-shadow:none!important;
      }
      #manaStrengthV64Workout .mana-v970-history-copy,
      #manaStrengthV64Workout .m10111-note {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }
      #manaStrengthV64Workout .mana-v64-card,
      #manaStrengthV64Workout .m10111-target {
        border-color:#A5ADB7!important;
        box-shadow:none!important;
      }
      #manaStrengthV64Workout .mana-v920-tick-all,
      #manaStrengthV64Workout .mana-v920-workout-all,
      #manaStrengthV64Workout .mf430Check,
      #manaStrengthV64Workout .mf430-done {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        background-color:#15171B!important;
        border-color:#FF7927!important;
        background-image:none!important;
      }
      #manaStrengthV64Workout .mana-v920-tick-all.done,
      #manaStrengthV64Workout .mana-v920-workout-all.done,
      #manaStrengthV64Workout .mf430Check.done,
      #manaStrengthV64Workout .mf430-done.done {
        color:#08090B!important;
        -webkit-text-fill-color:#08090B!important;
        background-color:#FF7927!important;
        border-color:#FF7927!important;
      }
      /* Demo popup: the legacy selectors apply to actual inner
         coaching container (not just the outer guide). */
      #manaV970FormGuide .m10111-player .m10116-coaching h3,
      #manaV970FormGuide .m10116-coaching h3,
      #manaV970FormGuide .m10116-avoid strong,
      #manaV970FormGuide .m10116-kicker,
      #manaV970FormGuide .m10111-control,
      #manaV970FormGuide .m10111-badge {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      #manaV970FormGuide .m10111-player .m10116-coaching,
      #manaV970FormGuide .m10111-controls {
        background:#101216!important;
        background-image:none!important;
        border-color:#697686!important;
      }
      #manaV970FormGuide .m10111-control {
        background:#15171B!important;
        background-image:none!important;
        border-color:#FF7927!important;
      }
      /* Workout-complete numbers and controls on phones. */
      #manaV915Complete .mana-v9150-check,
      #manaV915Complete #manaV915Back,
      #manaV915Complete .mana-v9150-back {
        background:#FF7927!important;
        background-image:none!important;
        color:#08090B!important;
        -webkit-text-fill-color:#08090B!important;
        border-color:#FF7927!important;
      }
      #manaV915Complete .mana-v9150-value,
      #manaV915Complete .mana-v9150-kicker,
      #manaV915Complete .mana-v9150-pb-weight,
      #manaV915Complete .mana-v9150-pb-head {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      /* Preserve Cardio's blue colour, recolour Core only. */
      #manaV915Complete #mf450Summary .mf450-summary-card:nth-child(2),
      #manaV915Complete #mf450Summary .mf450-summary-card.mf450-core {
        --accent:#FF7927!important;
        --tint:rgba(255,121,39,.07)!important;
        background:rgba(255,121,39,.07)!important;
        border-color:#FF7927!important;
      }
      #manaV915Complete #mf450Summary .mf450-summary-card:nth-child(2)
        .mf450-summary-label,
      #manaV915Complete #mf450Summary .mf450-summary-card.mf450-core
        .mf450-summary-label {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      /* Training list completion indicator. */
      #manaV83ProgramShell #manaV83Content .mf600-complete-label,
      #manaV83ProgramShell #manaV83Content .mf600-complete {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      #manaV83ProgramShell #manaV83Content .mf600-complete svg * {
        stroke:#FF7927!important;
      }
    }

    @media(max-width:600px) {
      #manaStrengthV64Workout #manaV64Exercises .mana-v64-card {
        padding:14px!important;
      }
      #manaProfileScreen #manaProfileClose {
        min-width:68px!important;
        padding:7px 10px!important;
      }
    }


    /* =======================================================
       104250 — ACTUAL MOBILE CAROUSEL LABELS + ARROWS
       The position text comes from v9.71, arrow glyphs are ::before
       pseudo-elements created by v10.16.
       ======================================================= */
    html body #manaStrengthV64Workout #manaV971TopNav
      .mana-v971-position,
    html body #manaStrengthV64Workout .mana-v971-position {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      text-shadow:none!important;
    }
    html body #manaStrengthV64Workout .mana-v971-dot.active,
    html body #manaStrengthV64Workout .mana-v971-dot.feedback.active {
      background:#FF7927!important;
      background-image:none!important;
      border-color:#FF7927!important;
      box-shadow:none!important;
    }
    html body #manaStrengthV64Workout .mana-v971-dot.done:not(.active) {
      background:#A5ADB7!important;
      border-color:#A5ADB7!important;
    }
    html body #manaStrengthV64Workout .mana-v971-dot.feedback {
      border-color:#697686!important;
    }
    html body #manaStrengthV64Workout #manaV971BottomNav
      button.mana-v971-nav-btn {
      background:#15171B!important;
      background-image:none!important;
      border:1px solid #697686!important;
      color:#C1C6CE!important;
      -webkit-text-fill-color:#C1C6CE!important;
      box-shadow:none!important;
    }
    html body #manaStrengthV64Workout #manaV971BottomNav
      button.mana-v971-nav-btn.next {
      border-color:#FF7927!important;
      background:#15171B!important;
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }
    html body #manaStrengthV64Workout #manaV971Previous::before,
    html body #manaStrengthV64Workout #manaV971Next::before,
    html body #manaV971BottomNav #manaV971Previous::before,
    html body #manaV971BottomNav #manaV971Next::before {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      text-shadow:none!important;
    }
    html body #manaStrengthV64Workout #manaV971BottomNav
      button.mana-v971-nav-btn:disabled::before,
    html body #manaV971BottomNav button.mana-v971-nav-btn:disabled::before {
      color:#697686!important;
      -webkit-text-fill-color:#697686!important;
    }
    html body #manaStrengthV64Workout .mana-v971-finish {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      border-color:#FF7927!important;
      background:#15171B!important;
      background-image:none!important;
      box-shadow:none!important;
    }

    /* =======================================================
       104250 — COMPLETE WORKOUT: v9.15 specific screen classes.
       No rewriting logs, results, stats or completion events.
       ======================================================= */
    html body #manaV915Complete.open .mana-v9150-hero {
      background:#15171B!important;
      background-image:none!important;
      border-color:#A5ADB7!important;
      box-shadow:none!important;
    }
    html body #manaV915Complete .mana-v9150-check {
      background:#FF7927!important;
      background-image:none!important;
      color:#08090B!important;
      -webkit-text-fill-color:#08090B!important;
      border-color:#FF7927!important;
    }
    html body #manaV915Complete .mana-v9150-kicker,
    html body #manaV915Complete .mana-v9150-value,
    html body #manaV915Complete .mana-v9150-pb-head,
    html body #manaV915Complete .mana-v9150-pb-weight {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
      text-shadow:none!important;
    }
    html body #manaV915Complete .mana-v9150-stat,
    html body #manaV915Complete .mana-v9150-pbs,
    html body #manaV915Complete .mana-v9150-message {
      border-color:#697686!important;
      background:#15171B!important;
      background-image:none!important;
      box-shadow:none!important;
    }
    html body #manaV915Complete .mana-v9150-hero h1,
    html body #manaV915Complete .mana-v9150-pb-name,
    html body #manaV915Complete .mana-v9150-message strong {
      color:#FFFFFF!important;
      -webkit-text-fill-color:#FFFFFF!important;
    }
    html body #manaV915Complete .mana-v9150-label,
    html body #manaV915Complete .mana-v9150-sub,
    html body #manaV915Complete .mana-v9150-session,
    html body #manaV915Complete .mana-v9150-message span,
    html body #manaV915Complete .mana-v9150-pb-old {
      color:#C1C6CE!important;
      -webkit-text-fill-color:#C1C6CE!important;
    }
    html body #manaV915Complete #manaV915Back,
    html body #manaV915Complete button.mana-v9150-back {
      background:#FF7927!important;
      background-image:none!important;
      border:1px solid #FF7927!important;
      color:#08090B!important;
      -webkit-text-fill-color:#08090B!important;
      box-shadow:none!important;
    }

    /* Colour the actual Summary Core tile orange, leave Cardio blue. */
    html body #manaV915Complete #mf450Summary
      .mf450-summary-card:nth-of-type(2) {
      --accent:#FF7927!important;
      --tint:rgba(255,121,39,.07)!important;
      border-color:#FF7927!important;
      background:rgba(255,121,39,.07)!important;
      background-image:none!important;
    }
    html body #manaV915Complete #mf450Summary
      .mf450-summary-card:nth-of-type(2) .mf450-summary-label {
      color:#FF7927!important;
      -webkit-text-fill-color:#FF7927!important;
    }

  `;

  function install() {
    if (document.getElementById(STYLE_ID)) return;
    const el = document.createElement("style");
    el.id = STYLE_ID;
    el.textContent = CSS;
    document.head.appendChild(el);
    window.MANA_PREMIUM_FINISH_BUILD = "104250";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", install, {once:true});
  } else {
    install();
  }
})();

;

/* SOURCE: mana_strength_fuel_design_104262.js */
;

/* ==========================================================
   MANA MOVEMENT — STRENGTH FUEL DESIGN 104262
   COMPLETE STANDALONE JAVASCRIPT FILE

   Fuel page styling only: header, bottom tabs, meal cards,
   meal picker, daily targets and logged meals.

   Retains the existing Fuel engine and all meal, calorie,
   protein, water and recovery behaviour. No data writes.
   Only activates inside the Mana Strength Fuel tab.
   ========================================================== */
(() => {
  "use strict";

  if (window.MANA_STRENGTH_FUEL_DESIGN_104262) return;
  window.MANA_STRENGTH_FUEL_DESIGN_104262 = true;

  const STYLE_ID = "mana-strength-fuel-style-104262";
  const HEADER_ID = "manaStrengthFuelHeader104262";
  const BACK_ID = "manaStrengthFuelOverview104262";
  const CONTENT_ID = "manaV83Content";
  const SHELL_ID = "manaV83ProgramShell";
  const ROOT_ID = "manaV1015Fuel";

  function fuelIsOpen() {
    const shell = document.getElementById(SHELL_ID);
    const content = document.getElementById(CONTENT_ID);
    return Boolean(
      shell && shell.classList.contains("open") &&
      document.getElementById("manaV83Title")?.textContent
        ?.trim().toUpperCase() === "MANA STRENGTH" &&
      shell.querySelector('#manaV83Tabs .mana-v83-tab.active[data-v83-tab="fuel"]') &&
      content?.querySelector("#" + ROOT_ID)
    );
  }

  function installStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      /* All selectors are scoped to the Strength Fuel shell. */
      html body #${SHELL_ID}.open:has(#${ROOT_ID}) {
        background:#08090B!important;
        color:#FFFFFF!important;
        padding-top:calc(env(safe-area-inset-top) + 3px)!important;
      }
      html body #${SHELL_ID}:has(#${ROOT_ID}) .mana-v83-shell {
        width:min(920px,100%)!important;
        max-width:920px!important;
      }
      /* Hide the obsolete gold header and PROFILE shortcut.
         Preserve their DOM state and the existing tab handlers. */
      html body #${SHELL_ID}:has(#${HEADER_ID}) .mana-v83-head {
        display:none!important;
      }

      /* Put branding above Fuel, even if old scripts prepend content. */
      html body #${SHELL_ID}.open:has(#${ROOT_ID}) #${CONTENT_ID} {
        display:flex!important;
        flex-direction:column!important;
        align-items:stretch!important;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID}) #${CONTENT_ID} > * {
        order:0;
        min-width:0;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #${CONTENT_ID} > #${HEADER_ID} {
        order:-100!important;
      }

      html body #${SHELL_ID} #${HEADER_ID} {
        margin:0 0 13px!important;
        width:100%!important;
        color:#FFFFFF!important;
      }
      html body #${SHELL_ID} #${HEADER_ID} .msf-brand {
        display:flex!important;
        align-items:center!important;
        gap:12px!important;
        min-width:0;
      }
      html body #${SHELL_ID} #${HEADER_ID} .msf-runner {
        flex:0 0 76px!important;
        width:76px!important;
        height:56px!important;
        background:transparent url("ui/mana-koru-logo.svg?v=105137") center/contain no-repeat!important;
      }
      html body #${SHELL_ID} #${HEADER_ID} .msf-copy {min-width:0}
      html body #${SHELL_ID} #${HEADER_ID} .msf-brand-name {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font:900 clamp(34px,5.2vw,53px)/1.05 system-ui,sans-serif!important;
        letter-spacing:.015em!important;
        white-space:nowrap!important;
      }
      html body #${SHELL_ID} #${HEADER_ID} .msf-brand-name span {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL_ID} #${HEADER_ID} .msf-tag {
        margin:4px 0 0!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font:750 10px/1.25 system-ui,sans-serif!important;
        letter-spacing:.12em!important;
      }
      html body #${SHELL_ID} #${HEADER_ID} .msf-overview-row {
        display:flex!important;
        justify-content:flex-end!important;
        margin:4px 0 10px!important;
      }
      html body #${SHELL_ID} #${BACK_ID} {
        min-height:34px!important;
        padding:6px 14px!important;
        border:1px solid #697686!important;
        border-radius:11px!important;
        background:#15171B!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font:850 12px/1.2 system-ui,sans-serif!important;
        cursor:pointer!important;
      }
      html body #${SHELL_ID} #${BACK_ID}:focus-visible {
        outline:2px solid #FF7927!important;
        outline-offset:3px!important;
      }

      /* Keep the original Fuel layout and complete functionality. */
      html body #${SHELL_ID} #${ROOT_ID} {
        width:100%!important;
        min-width:0!important;
        color:#FFFFFF!important;
        --mana-fuel-orange:#FF7927;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-kicker {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-hero h2,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-section-head h3,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-modal-head h3 {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-hero p,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-section-head p,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-category-copy small,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-logged p,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-option p {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }

      /* Main Fuel sections: premium charcoal, silver border. */
      html body #${SHELL_ID} #${ROOT_ID} .m1022-card {
        background:#15171B!important;
        background-image:none!important;
        border:1px solid #A5ADB7!important;
        border-radius:20px!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-category {
        background:#0D0F13!important;
        background-image:none!important;
        border:1px solid #697686!important;
        border-radius:16px!important;
        box-shadow:none!important;
        color:#FFFFFF!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-category:focus-visible,
      html body #${SHELL_ID} #${ROOT_ID} button:focus-visible {
        outline:2px solid #FF7927!important;
        outline-offset:2px!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-category-copy strong,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-category-arrow {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      /* Logged meals, quantities, meal chips and remove button. */
      html body #${SHELL_ID} #${ROOT_ID} .m1022-logged,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-empty {
        background:#0D0F13!important;
        border:1px solid #697686!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-logged-art,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-option-art {
        border:1px solid #697686!important;
        background:#08090B!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-meal-chip {
        background:#FF7927!important;
        background-image:none!important;
        color:#08090B!important;
        -webkit-text-fill-color:#08090B!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-macro {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        background:#15171B!important;
        border:1px solid #697686!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-logged h4,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-option h4,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-empty strong {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-remove {
        border:1px solid #945050!important;
        background:#231515!important;
        color:#FF8686!important;
      }

      /* Calories and protein use orange. Water and recovery keep
         their established blue/purple progress meaning. */
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target {
        background:#0D0F13!important;
        background-image:none!important;
        border:1px solid #697686!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target-icon {
        background:#191C21!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.calories .m1022-target-icon,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.protein .m1022-target-icon {
        color:#FF7927!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target-label,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target-value span {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target-value {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-bar {
        background:#252B31!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.calories .m1022-bar span,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.protein .m1022-bar span {
        background:#FF7927!important;
        background-image:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.water .m1022-bar span {
        background:#42B8FF!important;
        background-image:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.recovery .m1022-bar span {
        background:#A77BFF!important;
        background-image:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-control-row button {
        border:1px solid #697686!important;
        border-radius:10px!important;
        background:#191C21!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        box-shadow:none!important;
      }

      /* Meal picker modal: retain illustrations and meal selection. */
      html body #${SHELL_ID} #${ROOT_ID} .m1022-modal {
        background:#101216!important;
        background-image:none!important;
        border:1px solid #A5ADB7!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-option {
        background:#15171B!important;
        background-image:none!important;
        border:1px solid #697686!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-option-macros {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-add {
        background:#FF7927!important;
        background-image:none!important;
        border:1px solid #FF7927!important;
        color:#08090B!important;
        -webkit-text-fill-color:#08090B!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-custom-grid input {
        background:#0D0F13!important;
        border:1px solid #697686!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-custom-grid input:focus {
        outline:2px solid #FF7927!important;
        border-color:#FF7927!important;
      }
      html body #${SHELL_ID} #${ROOT_ID} .m1022-close {
        background:#15171B!important;
        border:1px solid #697686!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }

      /* Strength bottom tabs use the same orange/silver language
         as approved Overview and Workouts, preserving their icons. */
      html body #${SHELL_ID}.open:has(#${ROOT_ID}) #manaV83Tabs {
        background:rgba(8,9,11,.97)!important;
        border-top:1px solid #464D55!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #manaV83Tabs .mana-v83-tab {
        --m25-tab:#C1C6CE!important;
        background:transparent!important;
        border:1px solid transparent!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        opacity:1!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #manaV83Tabs .mana-v83-tab.active {
        --m25-tab:#FF7927!important;
        border:1px solid #FF7927!important;
        border-radius:12px!important;
        background:#20160F!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #manaV83Tabs .mana-v83-tab::before {
        background:#A5ADB7!important;
        box-shadow:none!important;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #manaV83Tabs .mana-v83-tab.active::before {
        background:#FF7927!important;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #manaV83Tabs .mana-v83-tab:not(.active) img {
        filter:grayscale(1) brightness(1.65)!important;
        opacity:.85!important;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #manaV83Tabs .mana-v83-tab.active img {
        filter:grayscale(1) brightness(1.6)!important;
        opacity:1!important;
      }
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #manaV83Tabs .mana-v83-tab svg,
      html body #${SHELL_ID}.open:has(#${ROOT_ID})
        #manaV83Tabs .mana-v83-tab svg * {
        stroke:currentColor!important;
        color:inherit!important;
      }

      /* Desktop category pictures are DIRECT CHILDREN of buttons.
         Make them shorter only on wide screens; retain phone layout. */
      @media(min-width:651px) {
        html body #${SHELL_ID} #${ROOT_ID}
          .m1022-category-grid .m1022-category {
          min-height:0!important;
        }
        html body #${SHELL_ID} #${ROOT_ID}
          .m1022-category-grid .m1022-category > img {
          display:block!important;
          width:100%!important;
          height:58px!important;
          min-height:0!important;
          max-height:58px!important;
          object-fit:cover!important;
          object-position:center!important;
        }
        html body #${SHELL_ID} #${ROOT_ID}
          .m1022-category-grid .m1022-category-copy {
          min-height:48px!important;
        }
      }

      /* The meal illustrations are square. Give them a square
         column on desktop so the whole dish stays visible. */
      @media (min-width: 651px) {
        html body #${SHELL_ID}:is(:has(#${HEADER_ID}), .m28-104500-fuel)
        #${ROOT_ID} .m1022-category-grid .m1022-category {
          display: grid;
          grid-template-columns: clamp(96px, 12vw, 152px) minmax(0, 1fr);
          align-items: center;
        }

        html body #${SHELL_ID}:is(:has(#${HEADER_ID}), .m28-104500-fuel)
        #${ROOT_ID} .m1022-category-grid .m1022-category > img {
          width: 100%;
          aspect-ratio: 1;
          height: auto !important;
          max-height: none !important;
          object-fit: contain !important;
        }

        html body #${SHELL_ID}:is(:has(#${HEADER_ID}), .m28-104500-fuel)
        #${ROOT_ID} .m1022-category-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding-left: 12px;
        }
      }

      /* The gold checkmarks are part of the supplied meal-picture
         artwork, not HTML elements. Overlay a matching orange icon
         over the artwork's upper-right gold mark. No PNG replacements,
         no event changes. This decoration ignores pointer events. */
      html body #${SHELL_ID} #${ROOT_ID}
        .m1022-category-grid .m1022-category::after {
        content:"✓"!important;
        position:absolute!important;
        top:8px!important;
        right:7px!important;
        left:auto!important;
        z-index:4!important;
        display:grid!important;
        place-items:center!important;
        width:30px!important;
        height:30px!important;
        padding:0!important;
        border:1px solid #FF7927!important;
        border-radius:50%!important;
        background:#0D0F13!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        font:900 17px/1 system-ui,sans-serif!important;
        text-shadow:none!important;
        box-shadow:0 0 0 5px #0D0F13!important;
        pointer-events:none!important;
      }
      /* On phones the picture is a narrow strip on the LEFT. */
      @media(max-width:600px) {
        html body #${SHELL_ID} #${ROOT_ID}
          .m1022-category-grid .m1022-category::after {
          left:68px!important;
          right:auto!important;
          top:8px!important;
          width:26px!important;
          height:26px!important;
          font-size:15px!important;
          box-shadow:0 0 0 3px #0D0F13!important;
        }
      }

      /* All daily target icons move to orange on laptop and phone. */
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target .m1022-target-icon,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target .m1022-target-icon *,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.calories .m1022-target-icon,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.calories .m1022-target-icon *,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.protein .m1022-target-icon,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.protein .m1022-target-icon *,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.water .m1022-target-icon,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.water .m1022-target-icon *,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.recovery .m1022-target-icon,
      html body #${SHELL_ID} #${ROOT_ID} .m1022-target.recovery .m1022-target-icon * {
        color:#FF7927!important;
        fill:#FF7927!important;
        stroke:#FF7927!important;
      }

      /* Existing responsive Fuel layout is not changed. */
      @media(max-width:650px) {
        html body #${SHELL_ID} #${HEADER_ID} .msf-brand {
          gap:7px!important;
        }
        html body #${SHELL_ID} #${HEADER_ID} .msf-runner {
          width:48px!important;
          height:40px!important;
          flex-basis:48px!important;
        }
        html body #${SHELL_ID} #${HEADER_ID} .msf-brand-name {
          font-size:clamp(24px,7vw,35px)!important;
        }
        html body #${SHELL_ID} #${HEADER_ID} .msf-tag {
          font-size:9px!important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureHeader() {
    if (!fuelIsOpen()) return;
    const holder = document.getElementById(CONTENT_ID);
    if (!holder) return;

    let header = document.getElementById(HEADER_ID);
    if (!header || !holder.contains(header)) {
      header = document.createElement("div");
      header.id = HEADER_ID;
      header.innerHTML = `
        <div class="msf-brand">
          <div class="msf-runner" aria-hidden="true"></div>
          <div class="msf-copy">
            <div class="mana-strength-brand-kicker">MANA MOVEMENT</div><div class="msf-brand-name">MANA <span>STRENGTH</span></div>
            <div class="msf-tag">TRAINING · MOVE WITH PURPOSE</div>
          </div>
        </div>
        <div class="msf-overview-row">
          <button id="${BACK_ID}" type="button">⌂ Overview</button>
        </div>
      `;
    }
    if (header.parentElement !== holder) {
      holder.appendChild(header);
    }
  }

  function init() {
    installStyles();
    const holder = document.getElementById(CONTENT_ID);
    if (holder) {
      const observer = new MutationObserver(() => {
        if (fuelIsOpen()) ensureHeader();
      });
      observer.observe(holder,{childList:true});
    }

    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest("#" + BACK_ID)) {
        document.querySelector(
          '#manaV83Tabs [data-v83-tab="overview"]'
        )?.click();
        return;
      }
      if (event.target.closest("#manaV83Tabs .mana-v83-tab")) {
        requestAnimationFrame(ensureHeader);
      }
    });

    window.addEventListener("mana:program-tab-change",ensureHeader);
    window.addEventListener("mana:fuel-updated",ensureHeader);
    ensureHeader();
    window.MANA_STRENGTH_FUEL_DESIGN_BUILD = "104262";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded",init,{once:true});
  } else {
    init();
  }
})();

;

/* SOURCE: mana_fuel_selection_ticks_104266.js */
;

/* ======================================================
   MANA MOVEMENT — FUEL SELECTION TICKS 104266

   COMPLETE REPLACEMENT FOR 104265

   - Ticks moved into the meal description area
   - Food illustrations remain unobstructed
   - Unselected meals have no tick or black circle
   - Orange arrows remain unchanged
   - Existing meal selection logic preserved
   - Works on laptop and phone
   - No changes to saved data
   ====================================================== */

(() => {
  "use strict";

  if (window.MANA_FUEL_TICKS_104266) return;
  window.MANA_FUEL_TICKS_104266 = true;

  const ROOT = "manaV1015Fuel";
  const STYLE = "manaFuelTicksStyle104266";
  const STORAGE = "mana-fuel-v571";

  let queued = false;

  function todayKey() {
    const d = new Date();

    return [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("-");
  }

  function selectedCategories() {
    const selected = new Set();

    try {
      const data = JSON.parse(
        localStorage.getItem(STORAGE) || "{}"
      );

      const meals = data?.[todayKey()]?.meals || {};

      [
        "Breakfast",
        "Lunch",
        "Dinner",
        "Snacks"
      ].forEach(category => {
        if (
          Array.isArray(meals[category]) &&
          meals[category].length > 0
        ) {
          selected.add(category);
        }
      });

    } catch (error) {
      console.warn(
        "Mana Fuel: could not read meal selections.",
        error
      );
    }

    return selected;
  }

  function installStyles() {
    if (document.getElementById(STYLE)) return;

    const style = document.createElement("style");
    style.id = STYLE;

    style.textContent = `
      /* =========================================
         REMOVE THE OLD IMAGE OVERLAY COMPLETELY
         ========================================= */

      html body #manaV83ProgramShell #${ROOT}
        .m1022-category-grid .m1022-category::after {
        content:none!important;
        display:none!important;
        visibility:hidden!important;
        background:transparent!important;
        border:0!important;
        box-shadow:none!important;
        width:0!important;
        height:0!important;
        pointer-events:none!important;
      }

      /* =========================================
         RESERVE ROOM IN THE TEXT AREA

         The original arrow remains at far right.
         Our tick sits just to the left of it.
         ========================================= */

      html body #manaV83ProgramShell #${ROOT}
        .m1022-category-grid .m1022-category-copy {
        position:relative!important;
        padding-right:60px!important;
      }

      /* =========================================
         NO TICK WHEN A MEAL IS NOT LOGGED
         ========================================= */

      html body #manaV83ProgramShell #${ROOT}
        .m1022-category-grid
        .m1022-category-copy::after {
        content:none!important;
        display:none!important;
        visibility:hidden!important;
      }

      /* =========================================
         ORANGE TICK — SELECTED MEALS ONLY

         Located in the black text area,
         never over the food illustration.
         ========================================= */

      html body #manaV83ProgramShell #${ROOT}
        .m1022-category-grid
        .m1022-category[data-mana-meal-logged="yes"]
        .m1022-category-copy::after {
        content:"✓"!important;
        display:block!important;
        visibility:visible!important;
        position:absolute!important;
        right:36px!important;
        top:9px!important;
        bottom:auto!important;
        left:auto!important;
        width:18px!important;
        height:22px!important;
        padding:0!important;
        border:0!important;
        background:transparent!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        font:900 18px/22px system-ui,sans-serif!important;
        text-align:center!important;
        text-shadow:none!important;
        box-shadow:none!important;
        pointer-events:none!important;
        z-index:3!important;
      }

      /* =========================================
         PHONE LAYOUT

         The image is on the left and text on
         the right, so position inside text only.
         ========================================= */

      @media(max-width:600px) {
        html body #manaV83ProgramShell #${ROOT}
          .m1022-category-grid .m1022-category-copy {
          padding-right:58px!important;
        }

        html body #manaV83ProgramShell #${ROOT}
          .m1022-category-grid
          .m1022-category[data-mana-meal-logged="yes"]
          .m1022-category-copy::after {
          top:14px!important;
          right:35px!important;
          font-size:17px!important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function updateTicks() {
    const root = document.getElementById(ROOT);
    if (!root) return;

    const selected = selectedCategories();

    root.querySelectorAll(
      ".m1022-category[data-m1022-open]"
    ).forEach(card => {

      const category = card.getAttribute(
        "data-m1022-open"
      );

      const state = selected.has(category)
        ? "yes"
        : "no";

      if (
        card.getAttribute("data-mana-meal-logged") !== state
      ) {
        card.setAttribute(
          "data-mana-meal-logged",
          state
        );
      }
    });
  }

  function schedule() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      updateTicks();
    });
  }

  function init() {
    installStyles();

    const content = document.getElementById(
      "manaV83Content"
    );

    if (content) {
      new MutationObserver(schedule).observe(
        content,
        {
          childList:true,
          subtree:true
        }
      );
    }

    window.addEventListener(
      "mana:fuel-updated",
      schedule
    );

    window.addEventListener("storage", event => {
      if (event.key === STORAGE) {
        schedule();
      }
    });

    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;

      if (
        event.target.closest(
          ".m1022-add," +
          ".m1022-remove," +
          "[data-m1022-open]"
        )
      ) {
        requestAnimationFrame(schedule);
      }
    });

    schedule();

    window.MANA_FUEL_SELECTION_TICKS_BUILD = "104266";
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

/* SOURCE: mana_strength_progress_design_104380.js */
;

/* =====================================================
   MANA MOVEMENT — STRENGTH PROGRESS 104380
   FULL STANDALONE JAVASCRIPT FILE

   REPLACES 104370.

   Retains the working:
   - Progress calculations
   - Water card
   - Body-weight graph
   - Exercise history
   - Personal Bests
   - Period and detail tab handlers

   Corrects:
   - Remaining yellow labels
   - Old chart legend text
   - Recovery values from Fuel
   - Legacy Water card visibility
   - Old yellow heading icon

   No writes to localStorage or training records.
   ===================================================== */
(() => {
  "use strict";

  if (window.MANA_PROGRESS_104380) return;
  window.MANA_PROGRESS_104380 = true;

  const SHELL = "manaV83ProgramShell";
  const CONTENT = "manaV83Content";
  const ROOT = "manaV993StrengthProgress";
  const HEADER = "manaProgressHeader104380";
  const BACK = "manaProgressBack104380";
  const WATER = "manaWaterPrimary104380";
  const STYLE = "manaProgressStyle104380";

  const FUEL_KEY = "mana-fuel-v571";
  const TARGET_KEY = "mana-fuel-v58-targets";
  const DAILY_KEY = "mana-strength-v866-daily";

  let queued = false;

  function active() {
    const shell = document.getElementById(SHELL);

    return Boolean(
      shell?.classList.contains("open") &&
      shell.querySelector(
        '#manaV83Tabs [data-v83-tab="progress"].active'
      ) &&
      shell.querySelector("#" + CONTENT + " #" + ROOT)
    );
  }

  function setImportant(el, property, value) {
    if (!el) return;

    if (
      el.style.getPropertyValue(property) !== value ||
      el.style.getPropertyPriority(property) !== "important"
    ) {
      el.style.setProperty(
        property,
        value,
        "important"
      );
    }
  }

  function installStyles() {
    if (document.getElementById(STYLE)) return;

    const el = document.createElement("style");
    el.id = STYLE;

    el.textContent = `
      html body #${SHELL}:has(#${ROOT}) .mana-v83-head {
        display:none!important;
      }

      html body #${SHELL}:has(#${ROOT}) .mana-v83-shell {
        width:min(960px,100%)!important;
        max-width:960px!important;
      }

      html body #${SHELL}:has(#${ROOT}) #${CONTENT} {
        display:flex!important;
        flex-direction:column!important;
        align-items:stretch!important;
      }

      html body #${SHELL}:has(#${ROOT}) #${CONTENT}>* {
        order:0;
        min-width:0;
      }

      html body #${SHELL}:has(#${ROOT})
        #${CONTENT}>#${HEADER} {
        order:-10!important;
      }

      /* HEADER */

      html body #${SHELL} #${HEADER} {
        margin:0 0 14px;
        width:100%;
      }

      html body #${SHELL} #${HEADER} .mp-brand {
        display:flex;
        align-items:center;
        gap:12px;
      }

      html body #${SHELL} #${HEADER} .mp-runner {
        width:76px;
        height:56px;
        flex:0 0 76px;
        background:url("ui/mana-koru-logo.svg?v=105137")
          center/contain no-repeat;
      }

      html body #${SHELL} #${HEADER} .mp-name {
        color:#FFFFFF!important;
        font:900 clamp(32px,5vw,53px)/1.05
          system-ui,sans-serif;
        white-space:nowrap;
      }

      html body #${SHELL} #${HEADER} .mp-name span {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      html body #${SHELL} #${HEADER} .mp-tag {
        margin-top:4px;
        color:#C1C6CE;
        font:750 10px system-ui,sans-serif;
        letter-spacing:.12em;
      }

      html body #${SHELL} #${HEADER} .mp-back-row {
        display:flex;
        justify-content:flex-end;
        margin:5px 0 10px;
      }

      html body #${SHELL} #${BACK} {
        min-height:34px;
        padding:7px 14px;
        border:1px solid #697686;
        border-radius:11px;
        background:#15171B;
        color:#FFFFFF;
        font-weight:850;
        cursor:pointer;
      }

      /* REMOVE OLD YELLOW PROGRESS ICON */

      html body #${SHELL} #${ROOT}
        .mana-v993-head img,
      html body #${SHELL} #${ROOT}
        .mana-v993-head svg,
      html body #${SHELL} #${ROOT}
        .mana-v993-head [class*="icon"],
      html body #${SHELL} #${ROOT}
        .mana-v993-head [class*="Icon"] {
        display:none!important;
        visibility:hidden!important;
      }

      /* GENERAL TYPOGRAPHY */

      html body #${SHELL} #${ROOT} {
        width:100%!important;
        max-width:100%!important;
        color:#FFFFFF!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-kicker,
      html body #${SHELL} #${ROOT}
        .mana-v993-panel-kicker {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-head h2,
      html body #${SHELL} #${ROOT}
        .mana-v993-panel h3 {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-head p,
      html body #${SHELL} #${ROOT}
        .mana-v993-metric-sub,
      html body #${SHELL} #${ROOT}
        .mana-v993-row-sub {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-row-title {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        text-shadow:none!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-row-value {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      /* PERIOD SELECTION */

      html body #${SHELL} #${ROOT}
        .mana-v993-periods {
        padding:5px!important;
        background:#101216!important;
        border:1px solid #697686!important;
        border-radius:14px!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-period,
      html body #${SHELL} #${ROOT}
        .mana-v993-detail-btn {
        background:#15171B!important;
        border:1px solid #697686!important;
        border-radius:12px!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        box-shadow:none!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-period.active,
      html body #${SHELL} #${ROOT}
        .mana-v993-detail-btn.active {
        background:#20160F!important;
        border:1px solid #FF7927!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      /* ALL SEVEN METRIC CARDS */

      html body #${SHELL} #${ROOT}
        .mana-v993-metrics>.mana-v993-metric {
        background:#15171B!important;
        background-image:none!important;
        border:1px solid #A5ADB7!important;
        border-radius:16px!important;
        box-shadow:none!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-metrics .mana-v993-metric-label {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-metrics .mana-v993-metric-value,
      html body #${SHELL} #${ROOT}
        .mana-v993-metrics .mana-v993-metric-value * {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        text-shadow:none!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-metrics .mana-v993-track {
        background:#252B31!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-fill,
      html body #${SHELL} #${ROOT}
        .mana-v993-metrics .mp-water-fill {
        background:#FF7927!important;
        background-image:none!important;
        box-shadow:none!important;
      }

      /* LEGACY WATER CARD GUARD */

      html body #${SHELL} #${ROOT}
        .mana-v993-metrics>
        .mp-water-metric:not(.mana-water-primary-104380),
      html body #${SHELL} #${ROOT}
        .mana-v993-metrics>
        [class*="water"]:not(.mana-water-primary-104380) {
        display:none!important;
        visibility:hidden!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-metrics>
        .mana-water-primary-104380 {
        display:block!important;
        visibility:visible!important;
        background:#15171B!important;
        border:1px solid #A5ADB7!important;
      }

      /* PROGRESS DETAIL PANELS */

      html body #${SHELL} #${ROOT}
        .mana-v993-panel {
        background:#15171B!important;
        border:1px solid #A5ADB7!important;
        border-radius:19px!important;
        box-shadow:none!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-summary {
        background:#0D0F13!important;
        border:1px solid #697686!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-summary span {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-summary strong {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-row,
      html body #${SHELL} #${ROOT}
        [class*="history-row"] {
        border-color:#697686!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-v993-exercise-select {
        background:#0D0F13!important;
        border:1px solid #697686!important;
        color:#FFFFFF!important;
      }

      /* WEIGHT AND EXERCISE CHARTS */

      html body #${SHELL} #${ROOT}
        .mana-chart-shell-104380 {
        background:#101216!important;
        border:1px solid #A5ADB7!important;
        border-radius:16px!important;
        box-shadow:none!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-chart-title-104380 {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-chart-shell-104380 svg polyline,
      html body #${SHELL} #${ROOT}
        .mana-chart-shell-104380 svg path.mana-trend-104380 {
        stroke:#FF7927!important;
      }

      html body #${SHELL} #${ROOT}
        .mana-chart-shell-104380 svg circle {
        fill:#FF7927!important;
        stroke:#FF7927!important;
      }

      html body #${SHELL} #${ROOT}
        #manaV993Detail svg text,
      html body #${SHELL} #${ROOT}
        #manaV993Detail svg text tspan {
        color:var(--mana-silver, #C1C6CE)!important;
        -webkit-text-fill-color:var(--mana-silver, #C1C6CE)!important;
        fill:var(--mana-silver, #C1C6CE)!important;
      }

      html body #${SHELL} #${ROOT}
        #manaV993Detail .mp-history-caption,
      html body #${SHELL} #${ROOT}
        #manaV993Detail .mana-v993-row-value > span {
        color:var(--mana-silver, #C1C6CE)!important;
        -webkit-text-fill-color:var(--mana-silver, #C1C6CE)!important;
      }

      /* BOTTOM NAVIGATION */

      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs {
        background:rgba(8,9,11,.97)!important;
        border-top:1px solid #464D55!important;
        box-shadow:none!important;
      }

      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs .mana-v83-tab {
        background:transparent!important;
        border:1px solid transparent!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        box-shadow:none!important;
        text-shadow:none!important;
      }

      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs .mana-v83-tab.active {
        background:#20160F!important;
        border:1px solid #FF7927!important;
        border-radius:12px!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs .mana-v83-tab::before {
        background:#A5ADB7!important;
        box-shadow:none!important;
      }

      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs .mana-v83-tab.active::before {
        background:#FF7927!important;
      }

      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs .mana-v83-tab img {
        filter:grayscale(1) brightness(1.7)!important;
        box-shadow:none!important;
      }

      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs
        [data-v83-tab="overview"]:not(.active),
      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs
        [data-v83-tab="overview"]:not(.active) svg,
      html body #${SHELL}.open:has(#${ROOT})
        #manaV83Tabs
        [data-v83-tab="overview"]:not(.active) svg * {
        color:#C1C6CE!important;
        stroke:#C1C6CE!important;
        filter:none!important;
      }

      @media(max-width:650px) {
        html body #${SHELL} #${HEADER} .mp-runner {
          width:48px;
          height:40px;
          flex-basis:48px;
        }

        html body #${SHELL} #${HEADER} .mp-name {
          font-size:clamp(23px,7vw,35px)!important;
        }

        html body #${SHELL} #${HEADER} .mp-brand {
          gap:7px;
        }
      }
    `;

    document.head.appendChild(el);
  }

  function ensureHeader() {
    const holder = document.getElementById(CONTENT);

    if (!holder || holder.querySelector("#" + HEADER)) {
      return;
    }

    const node = document.createElement("div");
    node.id = HEADER;

    node.innerHTML = `
      <div class="mp-brand">
        <div class="mp-runner" aria-hidden="true"></div>
        <div>
          <div class="mana-strength-brand-kicker">MANA MOVEMENT</div><div class="mp-name">MANA <span>STRENGTH</span>
          </div>
          <div class="mp-tag">
            TRAINING · MOVE WITH PURPOSE
          </div>
        </div>
      </div>

      <div class="mp-back-row">
        <button id="${BACK}" type="button">
          ⌂ Overview
        </button>
      </div>
    `;

    holder.prepend(node);
  }

  function dateKey(date) {
    return [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");
  }

  function nutritionPeriod(period) {
    const today = new Date();
    today.setHours(0,0,0,0);
    const start = new Date(today);
    const fullDays = period === "weekly" ? 7 : period === "monthly" ? 30 : 1;
    if (period === "weekly") start.setDate(today.getDate() - (today.getDay()+6)%7);
    if (period === "monthly") start.setDate(today.getDate()-29);
    const keys = [];
    for (const d = new Date(start); d <= today; d.setDate(d.getDate()+1)) keys.push(dateKey(d));
    return {keys,fullDays};
  }

  function readStore(key) {
    try { return JSON.parse(localStorage.getItem(key) || "{}") || {}; } catch (_) { return {}; }
  }

  function nutritionData(period) {
    const {keys,fullDays} = nutritionPeriod(period);
    const fuel = readStore(FUEL_KEY), targets = readStore(TARGET_KEY), daily = readStore(DAILY_KEY);
    const positive = value => Math.max(0,Number(value)||0);
    const result = {
      calories:{total:0,days:0,target:positive(targets.calories),unit:"kcal"},
      protein:{total:0,days:0,target:positive(targets.protein),unit:"g"},
      water:{total:0,days:0,target:positive(targets.water)/1000,unit:"L"},
      recovery:{total:0,days:0,target:10,unit:"pts"}
    };
    for (const key of keys) {
      const day = fuel[key];
      const meals = Object.values(day?.meals || {}).flatMap(items => Array.isArray(items)?items:[]);
      for (const type of ["calories","protein"]) {
        const entries = meals.filter(item => item?.[type] != null && item[type] !== "" && Number.isFinite(Number(item[type])));
        if (entries.length) result[type].days++;
        result[type].total += entries.reduce((sum,item)=>sum+positive(item[type]),0);
      }
      if (day?.water != null && day.water !== "" && Number.isFinite(Number(day.water))) {
        result.water.days++;
        result.water.total += positive(day.water)/1000;
      }
      const score = recoveryScore(daily[key]);
      if (score !== null) { result.recovery.days++; result.recovery.total += score; }
    }
    return {result,fullDays,elapsed:keys.length};
  }

  function showNutritionMetric(card, type, period) {
    if (!card) return;
    const {result,fullDays,elapsed} = nutritionData(period);
    const m = result[type], target = m.target*fullDays;
    const format = n => n.toLocaleString(undefined,{maximumFractionDigits:1});
    const percent = target ? Math.round(m.total/target*100) : 0;
    const value = card.querySelector(".mana-v993-metric-value");
    const sub = card.querySelector(".mana-v993-metric-sub");
    const fill = card.querySelector(".mana-v993-fill,.mp-water-fill");
    const display = target && m.days ? percent+"%" : "—";
    const description = target ? (m.days?format(m.total):"—")+" / "+format(target)+" "+m.unit+" · "+m.days+"/"+elapsed+" days logged"+(elapsed<fullDays?" · To date "+format(m.target*elapsed)+" "+m.unit:"") : "Set target in Profile";
    if (value && value.textContent !== display) value.textContent = display;
    if (sub && sub.textContent !== description) sub.textContent = description;
    if (fill) { const width = Math.min(100,percent)+"%"; if(fill.style.width!==width) fill.style.width=width; }
    setImportant(value,"color","#FF7927");
    setImportant(value,"-webkit-text-fill-color","#FF7927");
    setImportant(sub,"color","#C1C6CE");
    setImportant(sub,"-webkit-text-fill-color","#C1C6CE");
    setImportant(fill,"background","#FF7927");
  }

  function waterCards(grid) {
    return [...grid.children].filter(card => {
      const label = card.querySelector(
        ".mana-v993-metric-label,[class*='label']"
      );

      const text = (
        label?.textContent || card.textContent || ""
      ).trim().toUpperCase();

      return text.startsWith("WATER");
    });
  }

  function ensureWater() {
    const grid = document.querySelector(
      "#" + ROOT + " .mana-v993-metrics"
    );

    if (!grid) return;

    const found = waterCards(grid);

    let card = found.find(el => el.id === WATER) ||
      found[0];

    if (!card) {
      card = document.createElement("div");
      card.id = WATER;
      card.className = "mana-v993-metric mp-water-metric";

      card.innerHTML = `
        <div class="mana-v993-metric-label">WATER</div>
        <div class="mana-v993-metric-value"></div>
        <div class="mana-v993-metric-sub"></div>
        <div class="mana-v993-track">
          <div class="mana-v993-fill mp-water-fill"></div>
        </div>
      `;

      grid.appendChild(card);
    }

    found.forEach(el => {
      if (el !== card) el.remove();
    });

    card.id = WATER;

    card.classList.add(
      "mana-v993-metric",
      "mp-water-metric",
      "mana-water-primary-104380"
    );

    let value = card.querySelector(
      ".mana-v993-metric-value"
    );

    let sub = card.querySelector(
      ".mana-v993-metric-sub"
    );

    let fill = card.querySelector(
      ".mana-v993-fill,.mp-water-fill"
    );

    if (!value) {
      value = document.createElement("div");
      value.className = "mana-v993-metric-value";
      card.appendChild(value);
    }

    if (!sub) {
      sub = document.createElement("div");
      sub.className = "mana-v993-metric-sub";
      card.appendChild(sub);
    }

    if (!fill) {
      let track = card.querySelector(
        ".mana-v993-track"
      );

      if (!track) {
        track = document.createElement("div");
        track.className = "mana-v993-track";
        card.appendChild(track);
      }

      fill = document.createElement("div");
      fill.className = "mana-v993-fill mp-water-fill";
      track.appendChild(fill);
    }

    showNutritionMetric(card,"water",selectedPeriod(document.getElementById(ROOT)));
    setImportant(card,"background","#15171B");
    setImportant(card,"border","1px solid #A5ADB7");
  }

  /* RECOVERY — READ EXACTLY THE SAME DAILY STORE AS FUEL */

  function recoveryScore(day) {
    if (!day || typeof day !== "object") return null;

    const raw = day.recoveryScore;

    if (
      raw !== null &&
      raw !== undefined &&
      raw !== "" &&
      Number.isFinite(Number(raw))
    ) {
      return Math.max(
        0,
        Math.min(10,Number(raw))
      );
    }

    const level = String(
      day.recoveryLevel || day.recovery || ""
    ).toLowerCase();

    if (level === "good" || level === "true") return 8;
    if (level === "moderate") return 5;

    if (
      level === "needs-attention" ||
      level === "low"
    ) {
      return 3;
    }

    return null;
  }

  function selectedPeriod(root) {
    return root.querySelector(
      ".mana-v993-period.active"
    )?.dataset.v993Period || "daily";
  }

  function recoveryDays(period) {
    const today = new Date();
    today.setHours(0,0,0,0);

    const start = new Date(today);

    if (period === "weekly") {
      start.setDate(
        today.getDate() - (today.getDay()+6)%7
      );
    }

    if (period === "monthly") {
      start.setDate(1);
    }

    const days = [];

    for (
      const d = new Date(start);
      d <= today;
      d.setDate(d.getDate()+1)
    ) {
      days.push(dateKey(d));
    }

    return days;
  }

  function recoveryData(period) {
    let daily = {};

    try {
      daily = JSON.parse(
        localStorage.getItem(DAILY_KEY) || "{}"
      );
    } catch (_) {}

    const scores = recoveryDays(period)
      .map(key => recoveryScore(daily?.[key]))
      .filter(score => score !== null);

    if (!scores.length) return null;

    const total = scores.reduce(
      (sum,score) => sum+score,0
    );

    return {
      score:total/scores.length,
      count:scores.length
    };
  }

  function updateRecovery() {
    const root = document.getElementById(ROOT);
    const grid = root?.querySelector(
      ".mana-v993-metrics"
    );

    if (!grid) return;

    const card = [...grid.children].find(node => {
      const label = node.querySelector(
        ".mana-v993-metric-label"
      );

      return /^(REST|RECOVERY)$/i.test(
        label?.textContent?.trim() || ""
      );
    });

    if (!card) return;

    card.classList.add("mp-recovery-card");

    const label = card.querySelector(
      ".mana-v993-metric-label"
    );

    const value = card.querySelector(
      ".mana-v993-metric-value"
    );

    const sub = card.querySelector(
      ".mana-v993-metric-sub"
    );

    const fill = card.querySelector(
      ".mana-v993-fill"
    );

    const period = selectedPeriod(root);
    if (label && label.textContent !== "RECOVERY") label.textContent = "RECOVERY";
    showNutritionMetric(card,"recovery",period);
    setImportant(card,"border","1px solid #A5ADB7");
    setImportant(card,"background","#15171B");
    for (const type of ["calories","protein"]) {
      const metric = [...grid.children].find(node => node.querySelector(".mana-v993-metric-label")?.textContent?.trim().toLowerCase() === type);
      showNutritionMetric(metric,type,period);
    }
    const coach = document.getElementById("m1002CoachProgress");
    const coachPeriod = coach?.querySelector('[data-m100216-period].active')?.dataset.m100216Period;
    if (coachPeriod && coachPeriod !== "all") {
      for (const type of ["calories","protein","water","recovery"]) {
        const card = [...coach.querySelectorAll(".mana-v993-metric")].find(node => {
          const label = node.querySelector(".mana-v993-metric-label")?.textContent?.toLowerCase() || "";
          return label.includes(type) || (type === "recovery" && label.includes("rest"));
        });
        showNutritionMetric(card,type,coachPeriod);
      }
    }
    if (coachPeriod === "all") {
      for (const card of coach.querySelectorAll(".mana-v993-metric")) {
        const label = card.querySelector(".mana-v993-metric-label")?.textContent || "";
        if (!/protein|calories|water|recovery|rest/i.test(label)) continue;
        const value = card.querySelector(".mana-v993-metric-value"), sub = card.querySelector(".mana-v993-metric-sub"), fill = card.querySelector(".mana-v993-fill");
        if (value && value.textContent !== "—") value.textContent = "—";
        if (sub && sub.textContent !== "Select daily, weekly or monthly") sub.textContent = "Select daily, weekly or monthly";
        if (fill && fill.style.width !== "0%") fill.style.width = "0%";
      }
    }
    const monthly = root.querySelector('[data-v993-period="monthly"]');
    if (monthly) monthly.title = "Nutrition and recovery: last 30 days; workouts: existing monthly plan";
  }

  /* KEEP EXISTING GRAPH. CHANGE ONLY PRESENTATION. */

  function correctCharts() {
    const root = document.getElementById(ROOT);
    const detail = root?.querySelector(
      "#manaV993Detail"
    );

    if (!detail) return;

    const chartRoot = document.getElementById(ROOT);
    chartRoot?.querySelectorAll("div,span,strong,h2,h3,h4,p").forEach(el => {
      if (el.children.length) return;
      if (/^(Personal Bests\s*[—–-]\s*Estimated 1RM|Body Weight Trend|Best Load.*|.*Trend)$/i.test(el.textContent.trim())) {
        setImportant(el,"color","#FFFFFF");
        setImportant(el,"-webkit-text-fill-color","#FFFFFF");
      }
    });
    detail.querySelectorAll("svg text").forEach(el => {
      setImportant(el,"fill","#C1C6CE");
      setImportant(el,"color","#C1C6CE");
    });
    detail.querySelectorAll("svg").forEach(svg => {
      const candidates = [
        ...detail.querySelectorAll(
          "h2,h3,h4,strong"
        )
      ];

      const heading = candidates.find(el =>
        /body weight trend|best load/i.test(
          el.textContent || ""
        )
      );

      if (!heading) return;

      const panel = svg.closest(
        ".mana-v993-panel"
      );

      if (!panel || !panel.contains(heading)) return;

      let container = heading.parentElement;

      while (
        container &&
        container !== panel &&
        !container.contains(svg)
      ) {
        container = container.parentElement;
      }

      if (
        container &&
        container !== panel
      ) {
        container.classList.add(
          "mana-chart-shell-104380"
        );
      }

      heading.classList.add(
        "mana-chart-title-104380"
      );

      setImportant(heading,"color","#FFFFFF");

      svg.querySelectorAll(
        "polyline,path[fill='none']"
      ).forEach(line => {
        setImportant(line,"stroke","#FF7927");
      });

      svg.querySelectorAll("circle").forEach(dot => {
        setImportant(dot,"fill","#FF7927");
        setImportant(dot,"stroke","#FF7927");
      });
    });
  }

  function correctDetailText() {
    const detail = document.querySelector(
      "#" + ROOT + " #manaV993Detail"
    );

    if (!detail) return;

    detail.querySelectorAll(
      ".mana-v993-row-title"
    ).forEach(el => {
      setImportant(el,"color","#FFFFFF");
      setImportant(
        el,"-webkit-text-fill-color","#FFFFFF"
      );
    });

    detail.querySelectorAll(
      ".mana-v993-row-value," +
      ".mana-v993-summary strong"
    ).forEach(el => {
      setImportant(el,"color","#FF7927");
      setImportant(
        el,"-webkit-text-fill-color","#FF7927"
      );
    });

    /* Update the old chart legend without changing graph data. */

    detail.querySelectorAll(
      "small,p,span,div"
    ).forEach(el => {
      if (el.children.length) return;

      const original = el.textContent || "";

      if (
        !/green trend line|gold data points/i.test(
          original
        )
      ) {
        return;
      }

      const updated = original
        .replace(
          /green trend line/gi,
          "orange trend line"
        )
        .replace(
          /gold data points/gi,
          "orange data points"
        );

      if (updated !== original) {
        el.textContent = updated;
      }
    });
  }

  function maintain() {
    if (!active()) return;

    ensureHeader();
    ensureWater();
    updateRecovery();
    correctCharts();
    correctDetailText();
    window.manaRefreshPeriodMetrics = updateRecovery;
  }

  function schedule() {
    if (queued) return;

    queued = true;

    requestAnimationFrame(() => {
      queued = false;
      maintain();
    });
  }

  function init() {
    installStyles();

    const content = document.getElementById(
      CONTENT
    );

    if (content) {
      new MutationObserver(records => {
        if (records.some(record => [...record.addedNodes].some(node =>
          node.nodeType === 1 && (node.id === ROOT || node.id === "mana103040HistoryChart" ||
          node.matches?.(".mana-v993-metrics,[data-m100216-root]") ||
          node.querySelector?.("#"+ROOT+",.mana-v993-metrics,[data-m100216-root]"))
        ))) schedule();
      }).observe(content,{childList:true,subtree:true});
    }
    window.addEventListener("mana:strength-progress-rendered",schedule);
    window.addEventListener("mana:strength-synced",schedule);

    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;

      if (event.target.closest("#" + BACK)) {
        document.querySelector(
          '#manaV83Tabs [data-v83-tab="overview"]'
        )?.click();

        return;
      }

      if (
        event.target.closest(
          '#manaV83Tabs .mana-v83-tab,' +
          '[data-v993-period],' +
          '[data-v993-detail],' +
          '.mana-v993-period,' +
          '.mana-v993-detail-btn'
        )
      ) {
        requestAnimationFrame(schedule);
      }
    });

    [
      "mana:program-tab-change",
      "mana:fuel-updated",
      "mana:recovery-updated",
      "mana:body-weight-updated",
      "mana:profile-synced"
    ].forEach(name => {
      window.addEventListener(name,schedule);
    });

    window.addEventListener("storage", event => {
      if (
        [
          FUEL_KEY,
          TARGET_KEY,
          DAILY_KEY
        ].includes(event.key)
      ) {
        schedule();
      }
    });

    schedule();

    window.MANA_STRENGTH_PROGRESS_DESIGN_BUILD =
      "104380";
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

/* SOURCE: mana_strength_learning_design_104390.js */
;

/* ==========================================================
   MANA MOVEMENT — STRENGTH LEARNING DESIGN 104390
   COMPLETE STANDALONE JAVASCRIPT FILE

   Premium black / orange / white / silver styling.

   Learning screen only:
   - MANA MOVEMENT runner header
   - Overview button
   - Category headings
   - Expandable lesson cards
   - Learning tip and whakatauki
   - Matching bottom navigation

   PRESERVES:
   - Original learning content
   - All lesson open/close buttons
   - Maori learning material
   - Existing Learning stability code
   - All other client screens
   - Saved data and program functionality
   ========================================================== */
(() => {
  "use strict";

  if (window.MANA_STRENGTH_LEARNING_DESIGN_104390) {
    return;
  }

  window.MANA_STRENGTH_LEARNING_DESIGN_104390 = true;

  const SHELL = "manaV83ProgramShell";
  const CONTENT = "manaV83Content";
  const ROOT = "mana-v9120-root";
  const HEADER = "manaLearningHeader104390";
  const BACK = "manaLearningOverview104390";
  const STYLE = "manaLearningStyle104390";

  let scheduled = false;

  function learningOpen() {
    const shell = document.getElementById(SHELL);
    const content = document.getElementById(CONTENT);

    const title = document.getElementById(
      "manaV83Title"
    );

    return Boolean(
      shell?.classList.contains("open") &&
      title?.textContent.trim().toUpperCase() ===
        "MANA STRENGTH" &&
      shell.querySelector(
        '#manaV83Tabs .mana-v83-tab.active' +
        '[data-v83-tab="learn"]'
      ) &&
      content?.querySelector("." + ROOT)
    );
  }

  function installStyles() {
    if (document.getElementById(STYLE)) return;

    const style = document.createElement("style");

    style.id = STYLE;

    style.textContent = `
      /* ==================================================
         LEARNING SHELL ONLY
         ================================================== */

      html body #${SHELL}.open:has(.${ROOT}) {
        background:#08090B!important;
        color:#FFFFFF!important;
      }

      html body #${SHELL}:has(.${ROOT})
        .mana-v83-head {
        display:none!important;
      }

      html body #${SHELL}:has(.${ROOT})
        .mana-v83-shell {
        width:min(960px,100%)!important;
        max-width:960px!important;
      }

      html body #${SHELL}:has(.${ROOT})
        #${CONTENT} {
        display:flex!important;
        flex-direction:column!important;
        align-items:stretch!important;
      }

      html body #${SHELL}:has(.${ROOT})
        #${CONTENT} > * {
        order:0;
        min-width:0;
      }

      html body #${SHELL}:has(.${ROOT})
        #${CONTENT} > #${HEADER} {
        order:-10!important;
      }

      /* ==================================================
         MANA MOVEMENT BRAND HEADER
         ================================================== */

      html body #${SHELL} #${HEADER} {
        width:100%;
        margin:0 0 14px;
        color:#FFFFFF;
      }

      html body #${SHELL} #${HEADER}
        .ml-brand {
        display:flex;
        align-items:center;
        gap:12px;
        min-width:0;
      }

      html body #${SHELL} #${HEADER}
        .ml-runner {
        width:76px;
        height:56px;
        flex:0 0 76px;
        background:
          url("ui/mana-koru-logo.svg?v=105137")
          center/contain no-repeat;
      }

      html body #${SHELL} #${HEADER}
        .ml-brand-name {
        font:900 clamp(32px,5vw,53px)/1.05
          system-ui,sans-serif!important;
        letter-spacing:.015em;
        white-space:nowrap;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }

      html body #${SHELL} #${HEADER}
        .ml-brand-name span {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      html body #${SHELL} #${HEADER}
        .ml-brand-tag {
        margin-top:4px;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font:750 10px/1.25
          system-ui,sans-serif!important;
        letter-spacing:.12em;
      }

      html body #${SHELL} #${HEADER}
        .ml-overview-row {
        display:flex;
        justify-content:flex-end;
        margin:5px 0 10px;
      }

      html body #${SHELL} #${BACK} {
        min-height:34px;
        padding:7px 14px;
        background:#15171B!important;
        border:1px solid #697686!important;
        border-radius:11px;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font:850 12px/1.2
          system-ui,sans-serif!important;
        cursor:pointer;
        box-shadow:none!important;
      }

      html body #${SHELL} #${BACK}:focus-visible {
        outline:2px solid #FF7927!important;
        outline-offset:3px;
      }

      /* ==================================================
         LEARNING PAGE INTRODUCTION
         ================================================== */

      html body #${SHELL} .${ROOT} {
        width:100%!important;
        max-width:100%!important;
        margin:0 auto!important;
        padding:4px 0 35px!important;
        color:#FFFFFF!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-head {
        margin-bottom:20px!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-kicker {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        font-size:10px!important;
        font-weight:900!important;
        letter-spacing:.13em!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-head h2 {
        margin:6px 0!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font:900 clamp(25px,3vw,30px)/1.15
          system-ui,sans-serif!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-head p {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font-size:12px!important;
        line-height:1.55!important;
      }

      /* ==================================================
         LESSON CATEGORY LABELS
         ================================================== */

      html body #${SHELL} .${ROOT}
        .mana-v9120-category {
        margin:24px 0 10px!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        font-size:11px!important;
        font-weight:900!important;
        letter-spacing:.12em!important;
      }

      /* ==================================================
         LESSON CARDS
         ================================================== */

      html body #${SHELL} .${ROOT}
        .mana-v9120-card {
        margin-bottom:10px!important;
        background:#15171B!important;
        background-image:none!important;
        border:1px solid #A5ADB7!important;
        border-radius:16px!important;
        overflow:hidden;
        box-shadow:none!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-card.open {
        border-color:#FF7927!important;
        background:#15171B!important;
        box-shadow:none!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-open {
        width:100%!important;
        padding:16px!important;
        background:transparent!important;
        border:0!important;
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        cursor:pointer;
        text-align:left!important;
        box-shadow:none!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-open:focus-visible {
        outline:2px solid #FF7927!important;
        outline-offset:-3px;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-title {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font-size:15px!important;
        font-weight:900!important;
        line-height:1.35!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-intro {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font-size:11px!important;
        line-height:1.5!important;
      }

      /* Orange expand button.
         Existing open/close handlers remain unchanged. */

      html body #${SHELL} .${ROOT}
        .mana-v9120-arrow {
        width:34px!important;
        height:34px!important;
        display:grid!important;
        place-items:center!important;
        background:#0D0F13!important;
        border:1px solid #FF7927!important;
        border-radius:10px!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        font-size:19px!important;
        box-shadow:none!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-card.open
        .mana-v9120-arrow {
        background:#20160F!important;
        border-color:#FF7927!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      /* ==================================================
         EXPANDED ARTICLE BODY
         ================================================== */

      html body #${SHELL} .${ROOT}
        .mana-v9120-body {
        padding:2px 16px 18px!important;
        border-top:1px solid #343B43!important;
        background:#15171B!important;
        color:#DDE0E4!important;
        -webkit-text-fill-color:#DDE0E4!important;
        font-size:12px!important;
        line-height:1.75!important;
        white-space:pre-line!important;
      }

      /* The original script controls whether this opens. */

      html body #${SHELL} .${ROOT}
        .mana-v9120-card:not(.open)
        .mana-v9120-body {
        display:none!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-card.open
        .mana-v9120-body {
        display:block!important;
      }

      /* ==================================================
         LEARNING TIP
         ================================================== */

      html body #${SHELL} .${ROOT}
        .mana-v9120-tip {
        margin-top:22px!important;
        padding:18px!important;
        background:#15171B!important;
        background-image:none!important;
        border:1px solid #A5ADB7!important;
        border-left:3px solid #FF7927!important;
        border-radius:16px!important;
        box-shadow:none!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-tip-label {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        font-size:10px!important;
        font-weight:900!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-tip strong {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        font-size:16px!important;
        font-weight:900!important;
      }

      html body #${SHELL} .${ROOT}
        .mana-v9120-tip p {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        font-size:12px!important;
        line-height:1.55!important;
      }

      /* ==================================================
         WHAKATAUKI FOOTER ON STRENGTH LEARNING ONLY
         ================================================== */

      html body #${SHELL}:has(.${ROOT})
        #manaV985Whakatauki {
        margin:20px 0 28px!important;
        padding:17px!important;
        background:#15171B!important;
        background-image:none!important;
        border:1px solid #A5ADB7!important;
        border-left:3px solid #FF7927!important;
        border-radius:15px!important;
        box-shadow:none!important;
      }

      html body #${SHELL}:has(.${ROOT})
        #manaV985Whakatauki
        .mana-v985-footer-label {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
      }

      html body #${SHELL}:has(.${ROOT})
        #manaV985Whakatauki strong {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
      }

      html body #${SHELL}:has(.${ROOT})
        #manaV985Whakatauki span {
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
      }

      /* ==================================================
         BOTTOM NAVIGATION
         ================================================== */

      html body #${SHELL}.open:has(.${ROOT})
        #manaV83Tabs {
        background:rgba(8,9,11,.97)!important;
        border-top:1px solid #464D55!important;
        box-shadow:none!important;
      }

      html body #${SHELL}.open:has(.${ROOT})
        #manaV83Tabs .mana-v83-tab {
        background:transparent!important;
        border:1px solid transparent!important;
        color:#C1C6CE!important;
        -webkit-text-fill-color:#C1C6CE!important;
        box-shadow:none!important;
        text-shadow:none!important;
        opacity:1!important;
      }

      html body #${SHELL}.open:has(.${ROOT})
        #manaV83Tabs .mana-v83-tab.active {
        background:#20160F!important;
        border:1px solid #FF7927!important;
        border-radius:12px!important;
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        box-shadow:none!important;
      }

      html body #${SHELL}.open:has(.${ROOT})
        #manaV83Tabs .mana-v83-tab::before {
        background:#A5ADB7!important;
        box-shadow:none!important;
      }

      html body #${SHELL}.open:has(.${ROOT})
        #manaV83Tabs .mana-v83-tab.active::before {
        background:#FF7927!important;
      }

      html body #${SHELL}.open:has(.${ROOT})
        #manaV83Tabs .mana-v83-tab img {
        filter:grayscale(1) brightness(1.7)!important;
        opacity:.95!important;
        box-shadow:none!important;
      }

      html body #${SHELL}.open:has(.${ROOT})
        #manaV83Tabs .mana-v83-tab svg,
      html body #${SHELL}.open:has(.${ROOT})
        #manaV83Tabs .mana-v83-tab svg * {
        color:inherit!important;
        stroke:currentColor!important;
        filter:none!important;
      }

      /* ==================================================
         PHONE — KEEP ORIGINAL LEARNING CARD BEHAVIOUR
         ================================================== */

      @media(max-width:650px) {
        html body #${SHELL} #${HEADER}
          .ml-brand {
          gap:7px!important;
        }

        html body #${SHELL} #${HEADER}
          .ml-runner {
          width:48px!important;
          height:40px!important;
          flex-basis:48px!important;
        }

        html body #${SHELL} #${HEADER}
          .ml-brand-name {
          font-size:clamp(23px,7vw,35px)!important;
        }

        html body #${SHELL} #${HEADER}
          .ml-brand-tag {
          font-size:9px!important;
          letter-spacing:.07em!important;
        }

        html body #${SHELL} .${ROOT}
          .mana-v9120-open {
          padding:14px!important;
        }

        html body #${SHELL} .${ROOT}
          .mana-v9120-title {
          font-size:14px!important;
        }

        html body #${SHELL} .${ROOT}
          .mana-v9120-body {
          padding:2px 14px 16px!important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function ensureHeader() {
    if (!learningOpen()) return;

    const holder = document.getElementById(CONTENT);

    if (!holder) return;

    let header = document.getElementById(HEADER);

    if (!header || header.parentElement !== holder) {
      header = document.createElement("div");

      header.id = HEADER;

      header.innerHTML = `
        <div class="ml-brand">
          <div
            class="ml-runner"
            aria-hidden="true"
          ></div>

          <div class="ml-brand-copy">
            <div class="mana-strength-brand-kicker">MANA MOVEMENT</div><div class="ml-brand-name">MANA <span>STRENGTH</span>
            </div>

            <div class="ml-brand-tag">
              TRAINING · MOVE WITH PURPOSE
            </div>
          </div>
        </div>

        <div class="ml-overview-row">
          <button
            type="button"
            id="${BACK}"
          >
            ⌂ Overview
          </button>
        </div>
      `;

      holder.prepend(header);
    }
  }

  function maintain() {
    if (!learningOpen()) return;

    ensureHeader();
  }

  function schedule() {
    if (scheduled) return;

    scheduled = true;

    requestAnimationFrame(() => {
      scheduled = false;
      maintain();
    });
  }

  function init() {
    installStyles();

    const holder = document.getElementById(CONTENT);

    if (holder) {
      const observer = new MutationObserver(schedule);

      observer.observe(holder, {
        childList:true,
        subtree:true
      });
    }

    document.addEventListener("click", event => {
      if (!(event.target instanceof Element)) return;

      if (event.target.closest("#" + BACK)) {
        document.querySelector(
          '#manaV83Tabs [data-v83-tab="overview"]'
        )?.click();

        return;
      }

      if (event.target.closest(
        '#manaV83Tabs [data-v83-tab="learn"]'
      )) {
        requestAnimationFrame(schedule);
      }
    });

    window.addEventListener(
      "mana:program-tab-change",
      schedule
    );

    maintain();

    window.MANA_STRENGTH_LEARNING_DESIGN_BUILD =
      "104390";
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

/* SOURCE: mana_strength_final_tidy_104400.js */
;

/* MANA MOVEMENT — TWO COLOUR TIDY-UPS 104400
   Complete standalone file. Load AFTER Learning Design 104390.
   1. Session Feedback "Tick All Sets": Mana orange, not yellow.
   2. Learning inactive Overview navigation icon: white, not green.
   No changes to stored data, click handlers, workout logic or layout.
*/
(() => {
  'use strict';
  if (window.MANA_STRENGTH_FINAL_TIDY_104400) return;
  window.MANA_STRENGTH_FINAL_TIDY_104400 = true;

  const SHELL = 'manaV83ProgramShell';
  const CONTENT = 'manaV83Content';
  const STYLE = 'manaStrengthFinalTidyCSS104400';
  let pending = false;

  function installCSS() {
    if (document.getElementById(STYLE)) return;
    const style = document.createElement('style');
    style.id = STYLE;
    style.textContent = `
      /* Workout — the exercise-level Tick All Sets button. */
      html body #manaStrengthV64Workout .mana-v920-tick-all,
      html body #manaV922Feedback button.mana-tidy-tick-104400,
      html body #manaStrengthV64Workout button.mana-tidy-tick-104400 {
        color:#FF7927!important;
        -webkit-text-fill-color:#FF7927!important;
        border:1px solid #FF7927!important;
        border-color:#FF7927!important;
        background:#20160F!important;
        background-image:none!important;
        box-shadow:none!important;
        text-shadow:none!important;
      }
      html body #manaV922Feedback button.mana-tidy-tick-104400 svg,
      html body #manaStrengthV64Workout button.mana-tidy-tick-104400 svg {
        color:#FF7927!important;
        stroke:#FF7927!important;
      }
      html body #manaV922Feedback button.mana-tidy-tick-104400:focus-visible,
      html body #manaStrengthV64Workout button.mana-tidy-tick-104400:focus-visible {
        outline:2px solid #FF7927!important;
        outline-offset:2px;
      }

      /* Learning — the INACTIVE bottom Overview tab only. */
      html body #${SHELL}.open:has(.mana-v9120-root)
      #manaV83Tabs [data-v83-tab='overview']:not(.active) {
        color:#FFFFFF!important;
        -webkit-text-fill-color:#FFFFFF!important;
        filter:none!important;
      }
      html body #${SHELL}.open:has(.mana-v9120-root)
      #manaV83Tabs [data-v83-tab='overview']:not(.active) img {
        filter:grayscale(1) brightness(0) invert(1)!important;
        opacity:1!important;
      }
      html body #${SHELL}.open:has(.mana-v9120-root)
      #manaV83Tabs [data-v83-tab='overview']:not(.active) svg,
      html body #${SHELL}.open:has(.mana-v9120-root)
      #manaV83Tabs [data-v83-tab='overview']:not(.active) svg * {
        color:#FFFFFF!important;
        stroke:#FFFFFF!important;
        filter:none!important;
      }
    `;
    document.head.appendChild(style);
  }

  function keepTickOrange() {
    const feedback = document.getElementById('manaV922Feedback');
    if (!feedback) return;
    const checks = [...document.querySelectorAll('#manaV64Exercises [data-v64-check]')];
    const allDone = checks.length > 0 && checks.every(check => check.classList.contains('done'));
    feedback.querySelectorAll('button').forEach(button => {
      const label = (button.textContent || '').toUpperCase().replace(/[^A-Z ]/g,'').replace(/\s+/g,' ').trim();
      if (!button.classList.contains('mana-tidy-tick-104400') && label !== 'TICK ALL SETS' && label !== 'TICK ALL WORKOUT SETS' && !button.matches('.mana-v920-workout-all,.mana-v920-tick-all')) return;
      const done = allDone;
      button.classList.toggle('mana-feedback-all-done',done);
      button.setAttribute('aria-pressed',String(done));
      const values = {color:done?'#08090B':'#FF7927','-webkit-text-fill-color':done?'#08090B':'#FF7927',background:done?'#FF7927':'#15171B','background-image':'none','border-color':'#FF7927','box-shadow':'none'};
      for (const [key,value] of Object.entries(values)) {
        if (button.style.getPropertyValue(key) !== value || button.style.getPropertyPriority(key) !== 'important') button.style.setProperty(key,value,'important');
      }
      button.classList.add('mana-tidy-tick-104400');
    });
  }

  function keepOverviewWhite() {
    const shell = document.getElementById(SHELL);
    if (!shell?.classList.contains('open')) return;
    if (!shell.querySelector('#manaV83Tabs [data-v83-tab="learn"].active')) return;
    if (!document.querySelector('#' + CONTENT + ' .mana-v9120-root')) return;
    const tab = shell.querySelector('#manaV83Tabs [data-v83-tab="overview"]:not(.active)');
    if (!tab) return;
    /* SVGs sometimes contain inline gold/green fills from previous themes. */
    tab.querySelectorAll('svg [fill],svg [stroke]').forEach(el => {
      const attr = el.getAttribute('fill');
      if (attr && attr !== 'none') el.style.setProperty('fill', '#FFFFFF', 'important');
      if (el.hasAttribute('stroke')) el.style.setProperty('stroke', '#FFFFFF', 'important');
    });
  }

  function maintain() {
    keepTickOrange();
    keepOverviewWhite();
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      maintain();
    });
  }
  function init() {
    installCSS();
    const shell = document.getElementById(SHELL);
    const workout = document.getElementById('manaStrengthV64Workout');
    if (shell) new MutationObserver(schedule).observe(shell, {childList:true,subtree:true});
    if (workout && !shell?.contains(workout)) {
      new MutationObserver(schedule).observe(workout, {childList:true,subtree:true});
    }
    document.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;
      if (event.target.closest('#manaV83Tabs,[class*="tick-all"],#manaV922Feedback,#manaV64Exercises [data-v64-check]')) schedule();
    });
    schedule();
    window.MANA_STRENGTH_FINAL_TIDY_BUILD = '104400';
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, {once:true});
  } else init();
})();

;