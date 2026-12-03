/* MANA MOVEMENT — Client Profile presentation and interaction bundle, build 105093.
 * Original modules, execution order, and guards preserved verbatim.
 * Camera, profile persistence and nutrition previews unchanged. Questionnaire source remains separate.
 * Original files retained for rollback.
 */

/* SOURCE: mana_client_profile_order_104990.js */
;

/* ==========================================================
   MANA MOVEMENT TRAINING
   CLIENT PROFILE — STABLE PERSONAL DETAILS
   BUILD 105022

   COMPLETE REPLACEMENT:
   mana_client_profile_order_104990.js

   FIXES:
   - Correct photo-card lookup that blocked build 105021
   - One Personal Details card
   - Photo at top
   - First Name / Last Name
   - Gender
   - DOB / Age
   - Height / Weight
   - Email / Contact Number
   - Other contact information
   - Training Goals
   - Nutrition Goals
   - Progression Photos
   - Phone and laptop use same field order
   - No movement while a field is being edited

   PRESERVES:
   - Original client profile input IDs
   - Cloud and local profile saving
   - Weight/Strength Progress synchronisation
   - Fuel and recovery calculations
   - Camera and progress photographs
   - Coach Hub and Chat

   NO DATABASE WRITES OR DELETIONS.
   ========================================================== */

(() => {
  "use strict";

  const BUILD = "105022";
  const FLAG = "MANA_PROFILE_LAYOUT_105022";

  if (window[FLAG]) return;
  window[FLAG] = true;

  const SCREEN = "manaProfileScreen";
  const ROOT = "manaExtendedClient104901";
  const STYLE = "manaProfileLayoutStyle105022";

  const $ = id => document.getElementById(id);

  let complete = false;
  let jobs = [];
  let observer = null;
  let observedScreen = null;
  let wasOpen = false;

  /* =====================================================
     STYLES
     ===================================================== */

  function installStyles() {
    if ($(STYLE)) return;

    const style = document.createElement("style");
    style.id = STYLE;

    style.textContent = `

      #${SCREEN},
      #${SCREEN} *,
      #${SCREEN} *::before,
      #${SCREEN} *::after {
        box-sizing: border-box !important;
      }

      #${SCREEN} .mana-profile-shell {
        width: min(680px,100%) !important;
        max-width: 100% !important;
        margin: 0 auto !important;
      }

      #${SCREEN} .mana-profile-card,
      #${SCREEN} #${ROOT} > .me-card {
        background: #15171B !important;
        border: 1px solid #4B535E !important;
        border-left: 3px solid #FF7927 !important;
        border-radius: 16px !important;
        margin: 12px 0 !important;
        padding: 15px !important;
        box-shadow: none !important;
      }

      #${SCREEN} .mana-profile-card > h3 {
        color: #FFFFFF !important;
        font-size: 19px !important;
        font-weight: 900 !important;
        margin: 0 0 15px !important;
        padding-bottom: 12px !important;
        border-bottom: 2px solid #FF7927 !important;
      }

      /* Merge contact section into Personal Details */

      #${SCREEN} .mana-personal-merged
      > .me-card {
        width: 100% !important;
        min-width: 0 !important;
        padding: 0 !important;
        margin: 0 !important;
        border: none !important;
        background: transparent !important;
        box-shadow: none !important;
      }

      #${SCREEN} .mana-personal-merged
      > .me-card > h3,
      #${SCREEN} .mana-personal-merged
      > .me-card > .me-kicker {
        display: none !important;
      }

      /* Photo at top */

      #${SCREEN} .mana-personal-merged
      > .me-avatar-row {
        display: flex !important;
        align-items: center !important;
        gap: 12px !important;
        width: 100% !important;
        min-width: 0 !important;
        margin: 0 0 15px !important;
        padding: 0 0 15px !important;
        border-bottom: 1px solid #39414B !important;
      }

      /* Personal Details field grid */

      #${SCREEN} .mana-personal-merged
      .me-grid {
        display: grid !important;
        grid-template-columns:
          repeat(2,minmax(0,1fr)) !important;
        width: 100% !important;
        min-width: 0 !important;
        gap: 10px !important;
        align-items: start !important;
      }

      #${SCREEN} .mana-personal-merged
      .me-grid > .mana-paired-fields,
      #${SCREEN} .mana-personal-merged
      .me-grid > .mana-section-subheading {
        grid-column: 1 / -1 !important;
      }

      #${SCREEN} .mana-paired-fields {
        display: grid !important;
        grid-template-columns:
          repeat(2,minmax(0,1fr)) !important;
        width: 100% !important;
        min-width: 0 !important;
        gap: 10px !important;
        align-items: start !important;
        margin: 2px 0 10px !important;
      }

      #${SCREEN} .mana-paired-fields > * {
        min-width: 0 !important;
        width: 100% !important;
        margin: 0 !important;
      }

      #${SCREEN} #manaGenderRow105022 {
        grid-template-columns:
          minmax(0,1fr) !important;
      }

      #${SCREEN} #manaDobAgeRow104992 {
        grid-template-columns:
          minmax(0,1fr) minmax(88px,.4fr) !important;
      }

      #${SCREEN} #manaHeightWeightRow105022,
      #${SCREEN} #manaEmailPhoneRow105022 {
        grid-template-columns:
          repeat(2,minmax(0,1fr)) !important;
      }

      /* Standard field styling */

      #${SCREEN} .mana-profile-field,
      #${SCREEN} .me-field {
        width: 100% !important;
        min-width: 0 !important;
      }

      #${SCREEN} .mana-profile-field label,
      #${SCREEN} .me-field label {
        display: block !important;
        margin: 0 0 7px !important;
        min-height: 18px !important;
        color: #C4CAD2 !important;
        font-size: 12px !important;
        font-weight: 750 !important;
        line-height: 1.4 !important;
      }

      #${SCREEN} .mana-profile-field input,
      #${SCREEN} .mana-profile-field select,
      #${SCREEN} .me-field input:not([type=file]),
      #${SCREEN} .me-field select,
      #${SCREEN} .me-field textarea {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        min-width: 0 !important;
        min-height: 46px !important;
        margin: 0 !important;
        padding: 10px 11px !important;
        background: #101215 !important;
        color: #FFFFFF !important;
        border: 1px solid #4B535D !important;
        border-radius: 10px !important;
        font-size: 16px !important;
        line-height: 1.4 !important;
      }

      #${SCREEN} #manaProfileAge {
        color: #FF7927 !important;
        opacity: 1 !important;
      }

      /* Verified account email */

      #${SCREEN} #me-account-email {
        color: #D1D5DB !important;
        -webkit-text-fill-color: #D1D5DB !important;
        background: #171A1F !important;
        opacity: 1 !important;
      }

      /* Mobile-friendly DOB */

      #${SCREEN} #me-dob {
        height: 46px !important;
        min-height: 46px !important;
        padding: 8px !important;
        appearance: auto !important;
        -webkit-appearance: auto !important;
      }

      /* Current weight is now a normal paired field.
         v9.94 continues to use the same weight input. */

      #${SCREEN}
      #manaHeightWeightRow105022
      .mana-v994-weight-field {
        grid-column: auto !important;
        width: 100% !important;
        min-width: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        border: none !important;
        background: transparent !important;
        border-radius: 0 !important;
      }

      #${SCREEN}
      #manaHeightWeightRow105022
      .mana-v994-weight-field label {
        color: #C4CAD2 !important;
        font-size: 12px !important;
        font-weight: 750 !important;
        letter-spacing: normal !important;
        text-transform: none !important;
      }

      #${SCREEN}
      #manaHeightWeightRow105022
      .mana-v994-weight-note,
      #${SCREEN}
      #manaHeightWeightRow105022
      .mana-v994-weight-saved {
        display: none !important;
      }

      #${SCREEN} .mana-section-subheading {
        grid-column: 1 / -1 !important;
        color: #FF7927 !important;
        font-size: 11px !important;
        font-weight: 900 !important;
        letter-spacing: .08em !important;
        text-transform: uppercase !important;
        margin: 10px 0 4px !important;
        padding-top: 13px !important;
        border-top: 1px solid #39414B !important;
      }

      #${SCREEN} .mana-extra-field-group {
        display: grid !important;
        grid-template-columns:
          minmax(0,1fr) !important;
        gap: 11px !important;
        min-width: 0 !important;
        width: 100% !important;
        margin-top: 12px !important;
      }

      #${SCREEN} input:focus-visible,
      #${SCREEN} select:focus-visible,
      #${SCREEN} textarea:focus-visible {
        outline: 2px solid #FF7927 !important;
        outline-offset: 1px !important;
      }

      #${SCREEN} #manaProfileSave {
        min-height: 55px !important;
        background: #FF7927 !important;
        color: #101215 !important;
        border: none !important;
        border-radius: 12px !important;
        font-weight: 900 !important;
      }

      @media(max-width:600px) {
        #${SCREEN} {
          padding-left: 9px !important;
          padding-right: 9px !important;
        }

        #${SCREEN} .mana-profile-shell {
          width: 100% !important;
        }

        #${SCREEN} .mana-profile-card,
        #${SCREEN} #${ROOT} > .me-card {
          padding: 12px !important;
        }

        #${SCREEN} .mana-paired-fields,
        #${SCREEN} .mana-personal-merged
        .me-grid {
          gap: 8px !important;
        }

        #${SCREEN} #manaDobAgeRow104992 {
          grid-template-columns:
            minmax(0,1fr) 88px !important;
        }

        #${SCREEN}
        #manaHeightWeightRow105022,
        #${SCREEN}
        #manaEmailPhoneRow105022 {
          grid-template-columns:
            repeat(2,minmax(0,1fr)) !important;
        }

        #${SCREEN}
        #manaEmailPhoneRow105022
        #me-account-email {
          font-size: 12px !important;
          padding: 9px 6px !important;
        }

        #${SCREEN} #me-dob {
          padding: 8px 5px !important;
        }

        #${SCREEN} .mana-profile-field input,
        #${SCREEN} .mana-profile-field select,
        #${SCREEN} .me-field input:not([type=file]),
        #${SCREEN} .me-field select {
          font-size: 16px;
          padding: 10px 8px !important;
        }
      }
    `;

    document.head.appendChild(style);
  }

  /* =====================================================
     ELEMENT HELPERS
     ===================================================== */

  function field(id) {
    return $(id)?.closest(
      ".me-field, .mana-profile-field"
    ) || null;
  }

  function move(node, parent) {
    if (
      node &&
      parent &&
      node.parentElement !== parent
    ) {
      parent.appendChild(node);
    }
  }

  function placeAfter(node, anchor) {
    if (
      node &&
      anchor &&
      node.previousElementSibling !== anchor
    ) {
      anchor.insertAdjacentElement(
        "afterend",
        node
      );
    }
  }

  function group(id,parent) {
    let node = $(id);

    if (!node) {
      node = document.createElement("div");
      node.id = id;
      node.className = "mana-paired-fields";
    }

    move(node,parent);
    return node;
  }

  function profileOpen() {
    return !!$(SCREEN)?.classList.contains("open");
  }

  function editing() {
    const screen = $(SCREEN);
    const active = document.activeElement;

    return Boolean(
      screen &&
      active &&
      screen.contains(active) &&
      active.matches(
        "input:not([type=hidden]),select,textarea"
      )
    );
  }

  /* =====================================================
     NAME SAVE COMPATIBILITY
     ===================================================== */

  function connectNames() {
    const first = $("me-first_name");
    const last = $("me-last_name");
    const full = $("manaProfileName");

    if (!first || !last || !full) return;

    if (first.dataset.manaNames105022) return;
    first.dataset.manaNames105022 = "1";

    const sync = () => {
      const name = [
        first.value.trim(),
        last.value.trim()
      ].filter(Boolean).join(" ");

      if (full.value !== name) {
        full.value = name;
      }
    };

    first.addEventListener("input",sync);
    last.addEventListener("input",sync);
    first.addEventListener("change",sync);
    last.addEventListener("change",sync);
  }

  /* =====================================================
     AGE FROM DATE OF BIRTH
     ===================================================== */

  function updateAge() {
    const dob = $("me-dob");
    const age = $("manaProfileAge");

    if (!dob || !age) return;

    age.readOnly = true;

    const match = dob.value.match(
      /^(\d{4})-(\d{2})-(\d{2})$/
    );

    if (!match) {
      if (age.dataset.manaAgeFromDob) {
        delete age.dataset.manaAgeFromDob;
        age.value = "";
        age.dispatchEvent(new Event("change", { bubbles:true }));
      }
      return;
    }

    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);

    const birth = new Date(
      year,
      month - 1,
      day
    );

    const today = new Date();

    if (
      birth.getFullYear() !== year ||
      birth.getMonth() !== month - 1 ||
      birth.getDate() !== day ||
      birth > today
    ) return;

    let years = today.getFullYear() - year;

    const birthdayPassed =
      today.getMonth() + 1 > month ||
      (
        today.getMonth() + 1 === month &&
        today.getDate() >= day
      );

    if (!birthdayPassed) years--;

    age.dataset.manaAgeFromDob = "true";

    if (
      years >= 0 &&
      years <= 120 &&
      age.value !== String(years)
    ) {
      age.value = String(years);

      age.dispatchEvent(
        new Event("change",{
          bubbles:true
        })
      );
    }
  }

  function connectAge() {
    const dob = $("me-dob");
    if (!dob || dob.dataset.manaAge105022) return;

    dob.dataset.manaAge105022 = "1";

    dob.addEventListener("input",updateAge);
    dob.addEventListener("change",updateAge);

    updateAge();
  }

  /* =====================================================
     DAILY ACTIVITY COMPATIBILITY
     ===================================================== */

  function normaliseActivity(text) {
    text = String(text || "").toLowerCase();

    if (/very.active|extremely/.test(text))
      return "very_active";

    if (/sedentary|sitting/.test(text))
      return "sedentary";

    if (/moderate/.test(text))
      return "moderate";

    if (/light/.test(text))
      return "light";

    if (/active/.test(text))
      return "active";

    return "";
  }

  function connectActivity() {
    const screen = $(SCREEN);
    const custom = $("manaPremiumActivity104981");

    if (!screen || !custom) return;

    const existing = Array.from(
      screen.querySelectorAll(
        ".mana-profile-field,.me-field"
      )
    ).find(wrapper =>
      wrapper.querySelector("label")
        ?.textContent.trim()
        .toLowerCase() === "daily activity" &&
      wrapper.querySelector("select") !== custom
    )?.querySelector("select");

    if (!existing) return;

    const customWrapper = custom.closest(
      ".mana-premium-activity"
    );

    if (customWrapper) {
      customWrapper.style.display = "none";
    }

    if (existing.dataset.manaActivity105022) return;

    existing.dataset.manaActivity105022 = "1";

    const sync = () => {
      const value = normaliseActivity(
        existing.value + " " +
        (existing.selectedOptions?.[0]
          ?.textContent || "")
      );

      if (value && value !== custom.value) {
        custom.value = value;

        custom.dispatchEvent(
          new Event("change",{
            bubbles:true
          })
        );
      }
    };

    existing.addEventListener("change",sync);
    sync();
  }

  /* =====================================================
     ONE PERMANENT ARRANGEMENT
     ===================================================== */


  /* Consent interaction preview only; no actual agreement, persistence or network request. */
  function mountConsentPreview(container) {
    const form = document.createElement("form");
    form.className = "mana-health-preview";
    form.autocomplete = "off";
    form.innerHTML = `
      <h4>Consent controls — development preview</h4>
      <p>These are test controls, not final legal agreements. Do not provide actual consent here.</p>
      <fieldset><legend>Health information</legend>
        <label><input type="checkbox" name="collection" required> Test acknowledgement: collection of necessary health information under a reviewed privacy notice.</label>
        <label><input type="checkbox" name="sharing"> Test optional permission: share relevant health information with a specifically authorised coach.</label>
        <p>Coach sharing is optional and separate from other profile or photograph permissions. The final implementation must allow withdrawal.</p>
      </fieldset>
      <fieldset><legend>Exercise participation</legend>
        <label><input type="checkbox" name="safety" required> Test acknowledgement: exercise safety guidance read.</label>
        <label><input type="checkbox" name="participation" required> Test acknowledgement: participation and remote coaching risks reviewed.</label>
      </fieldset>
      <label><input type="checkbox" name="fictional" required> I understand that this is a development test and no consent is recorded.</label>
      <button type="submit">Preview acknowledgement status</button>
      <button type="reset">Reset preview / withdraw test selections</button>
      <p role="status" aria-live="polite"></p>
    `;
    const output = form.querySelector('[role="status"]');
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      output.textContent = "Test acknowledgements complete. Optional coach sharing: " + (data.has("sharing") ? "selected" : "not selected") + ". Nothing has been recorded.";
    });
    form.addEventListener("change", () => { output.textContent = ""; });
    form.addEventListener("reset", () => { output.textContent = ""; });
    container.appendChild(form);
  }

  /* Non-persistent prototype: use fictional answers only. Official APSS remains separate. */
  function mountHealthPreview(container) {
    const form = document.createElement("form");
    form.setAttribute("autocomplete","off");
    form.innerHTML = `
      <h4>Questionnaire preview — fictional answers only</h4>
      <p>For development testing only. No answers are saved or sent. Complete the official APSS separately; these supplementary questions do not replace it.</p>
      <fieldset><legend>Screening readiness</legend>
      <label>Age group <select required name="age"><option value="">Select</option><option value="adult">18 or older</option><option value="minor">Under 18</option></select></label>
      <label>Official APSS outcome <select required name="screen"><option value="">Select</option><option value="pending">Not completed / unsure</option><option value="refer">Professional guidance indicated</option><option value="review">Completed; no referral indicated</option></select></label>
      </fieldset>
      <fieldset><legend>Additional coaching information</legend>
      <label>Relevant medical conditions <textarea name="conditions" maxlength="1000" rows="3" placeholder="Fictional details only"></textarea></label>
      <label>Medication affecting exercise <textarea name="medication" maxlength="1000" rows="3"></textarea></label>
      <label>Injuries, surgery, pain or mobility limitations <textarea name="limitations" maxlength="1000" rows="3"></textarea></label>
      <label>Current professional advice and restrictions <textarea name="restrictions" maxlength="1000" rows="3"></textarea></label>
      <label>Any other health concerns affecting exercise? <select name="concerns" required><option value="">Select</option><option value="yes">Yes / unsure</option><option value="no">No</option></select></label>
      </fieldset>
      <fieldset><legend>Activity and recovery</legend>
      <label>Current activity level <select name="activity" required><option value="">Select</option><option>Sedentary</option><option>Lightly active</option><option>Moderately active</option><option>Highly active</option></select></label>
      <label>Typical sleep per night (hours) <input name="sleep" type="number" min="0" max="24" step="0.5"></label>
      <label>Current stress <select name="stress"><option value="">Select</option><option>Low</option><option>Moderate</option><option>High</option></select></label>
      <label>Other relevant recovery considerations <textarea name="recovery" maxlength="1000" rows="3"></textarea></label>
      </fieldset>
      <label><input type="checkbox" required name="fictional"> I am using fictional test information only.</label>
      <button type="submit">Preview screening status</button>
      <button type="reset">Clear test answers</button>
      <p role="status" aria-live="polite"></p>
    `;
    form.className = "mana-health-preview";
    const output = form.querySelector('[role="status"]');
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = new FormData(form);
      const details = ["conditions","medication","limitations","restrictions"].some(key => String(data.get(key)||"").trim());
      output.textContent = data.get("age") !== "adult" ? "Youth-specific screening required. Adult screening is not applicable."
        : data.get("screen") === "pending" ? "Incomplete — official screening required."
        : data.get("screen") === "refer" ? "Professional guidance required before commencing a new program."
        : data.get("concerns") !== "no" || details ? "Coach review required — additional health information needs review."
        : "Ready for coach review — not medical clearance.";
    });
    form.addEventListener("reset", () => { output.textContent = ""; });
    container.appendChild(form);
  }

  /* Profile menu refinement: presentation only. Existing fields stay mounted. */
  let menuView = null;
  function installProfileMenu(shell, personal, training, nutrition, photos, avatar) {
    if (menuView || !avatar || !shell.contains(photos)) return;
    const style = document.createElement("style");
    style.textContent = `
      #manaProfileScreen [data-mana-menu-hidden="true"] {display:none !important;}
      #manaProfileScreen[data-mana-profile-view]:not([data-mana-profile-view="menu"]) #manaV968Step1Hero {display:none!important;}
      #manaProfileScreen #manaProfileMenuHome105075 {display:block;width:100%;min-height:44px;margin:0 0 12px;padding:10px 15px;border:1px solid #41454b;border-radius:12px;background:#15171b;color:#ff7927;font:700 14px system-ui;text-align:left;cursor:pointer;}
      #manaProfileScreen.open {padding-top:calc(env(safe-area-inset-top, 0px) + 18px)!important;}
      #manaProfileScreen #manaProfileMenu105075 {display:grid;gap:10px;margin:16px 0;}
      #manaProfileScreen #manaProfileMenu105075 button,
      #manaProfileScreen #manaProfileMenuBack105075 {font:inherit;color:#fff;background:#15171b;border:1px solid #41454b;border-radius:14px;min-height:54px;text-align:left;cursor:pointer;}
      #manaProfileScreen #manaProfileMenu105075 button {display:flex;align-items:center;gap:12px;width:100%;padding:15px;}
      #manaProfileScreen #manaProfileMenu105075 button:focus-visible,
      #manaProfileScreen #manaProfileMenuBack105075:focus-visible {outline:2px solid #ff7927;outline-offset:2px;}
      #manaProfileScreen #manaProfileMenu105075 .mana-menu-icon {color:#ff7927;flex:0 0 28px;font-size:21px;text-align:center;}
      #manaProfileScreen #manaProfileMenu105075 .mana-menu-label {flex:1;min-width:0;}
      #manaProfileScreen #manaProfileMenu105075 strong {display:block;font-size:16px;color:#fff;}
      #manaProfileScreen #manaProfileMenu105075 small {display:block;margin-top:4px;font-size:12px;color:#b9bec5;line-height:1.4;}
      #manaProfileScreen #manaProfileMenu105075 .mana-menu-arrow {color:#ff7927;font-size:24px;}
      #manaProfileScreen #manaProfileMenuBack105075 {padding:10px 15px;margin:6px 0;color:#ff7927;min-height:44px;}
      #manaProfileScreen #manaProfileMenu105075 .mana-menu-intro {color:#b9bec5;font-size:13px;margin:0 0 4px;}
      #manaProfileScreen #manaProfileHealthInfo105076 .mana-health-copy {color:#d6d9de;line-height:1.65;font-size:15px;}
      #manaProfileScreen #manaProfileHealthInfo105076 a {color:#ff9b58;text-decoration:underline;}
      #manaProfileScreen #manaProfileHealthInfo105076 li {margin:8px 0;}
      #manaProfileScreen .mana-health-preview {display:grid;gap:12px;}
      #manaProfileScreen .mana-health-preview fieldset {border:1px solid #41454b;border-radius:12px;padding:12px;min-width:0;display:grid;gap:12px;}
      #manaProfileScreen .mana-health-preview legend {color:#ff9b58;font-weight:700;}
      #manaProfileScreen .mana-health-preview label {display:block;color:#ddd;font-size:14px;}
      #manaProfileScreen .mana-health-preview select,#manaProfileScreen .mana-health-preview textarea,#manaProfileScreen .mana-health-preview input:not([type=checkbox]) {display:block;width:100%;max-width:100%;margin-top:6px;background:#101215;color:#fff;border:1px solid #4b535d;border-radius:10px;padding:10px;font-size:16px;}
      #manaProfileScreen .mana-health-preview button {min-height:44px;border-radius:10px;border:1px solid #ff7927;background:#15171b;color:#ff9b58;font-weight:700;}
      #manaProfileScreen .mana-health-preview [role=status] {color:#ff9b58;font-weight:700;}
      #manaProfileScreen #manaProfileMenuStatus105075 {font-size:13px;text-align:center;color:#ddd;overflow-wrap:anywhere;}
    `;
    document.head.appendChild(style);
    const menu = document.createElement("nav");
    menu.id = "manaProfileMenu105075";
    menu.setAttribute("aria-label","Profile sections");
    const intro = document.createElement("p");
    intro.className = "mana-menu-intro";
    intro.textContent = "Manage your personal information, goals and photos.";
    menu.appendChild(intro);
    const back = document.createElement("button");
    back.id = "manaProfileMenuBack105075";
    back.type = "button";
    back.textContent = "‹  Back to profile menu";
    const home = document.createElement("button");
    home.id = "manaProfileMenuHome105075";
    home.type = "button";
    home.textContent = "‹  Home";
    shell.prepend(home);
    home.addEventListener("click", () => {
      // Use the established close handler so the repeat-login gate is cleared.
      $("manaProfileClose")?.click();
      if ($(SCREEN)?.classList.contains("open")) return;
      if (typeof window.openManaOnboardingStep2 === "function") window.openManaOnboardingStep2();
      $("manaV80HomeBtn")?.click();
    });
    personal.before(menu,back);
    const sections = [
      ["photo","◉","Profile Photo","Update your profile photograph"],
      ["personal","◇","Personal Details","Contact details, measurements and emergency contacts"],
      ["fitness","◎","Fitness Goals","Training goals, experience and preferences"],
      ["nutrition","◈","Nutrition Goals","Fuel targets and dietary preferences"],
      ["health","♡","Health & Medical Questionnaire","Pre-exercise screening and health history"],
      ["photos","▧","Progression Photos","Starting and progress check-in photographs"],
      ["safety","◇","Health & Safety Guidelines","Read our safe training guidance"],
      ["consent","✓","Consent & Agreements","Privacy and participation information"]
    ];
    // The draft screens never store or transmit screening information.
    const info = document.createElement("section");
    info.className = "mana-profile-card";
    info.id = "manaProfileHealthInfo105076";
    info.setAttribute("aria-labelledby","manaProfileHealthTitle105076");
    personal.before(info);
    const content = {
      health: {title:"Health & Medical Questionnaire", html:`<p>Before starting a training program, complete the appropriate pre-exercise screening with your coach.</p>
        <p>For adults aged 18 and over, Mana Movement plans to use the official Australian Adult Pre-Exercise Screening System (APSS), including its referral pathway and activity assessment.</p>
        <h4>Official Australian screening</h4>
        <p>APSS V2 (2019) — Exercise &amp; Sports Science Australia, AUSactive, Sports Medicine Australia and Exercise is Medicine Australia. This is an independent screening tool, not Mana Movement intellectual property.</p>
        <p><a href="https://ausactive.org.au/policies-guidelines/adult-pre-exercise-screening-system/" target="_blank" rel="noopener noreferrer">Open the official APSS tool and user guide</a></p>
        <ol><li>Complete compulsory Stage 1 using the original tool.</li><li>Follow the referral and activity guidance in the official tool; do not treat completion as medical clearance.</li><li>Arrange Stage 2 assessment with a qualified exercise professional where appropriate.</li></ol>
        <p>For ages 5–15, use the parent or guardian pathway. For ages 16–17, use the young-person form. <a href="https://www.essa.org.au/Public/ABOUT_ESSA/Pre-Exercise_Screening_Systems.aspx" target="_blank" rel="noopener noreferrer">Find the official youth forms and guide</a>.</p>
        <p>The supplementary preview below does not record completion of the official tool or authorise exercise.</p>
        <h4>Additional coaching information</h4><ul><li>Relevant diagnosed conditions and symptoms</li><li>Medication affecting exercise</li><li>Previous surgery, injuries, pain and mobility restrictions</li><li>Current activity, exercise experience and limitations</li><li>Relevant professional advice and exercise restrictions</li><li>Recovery, sleep and other relevant lifestyle factors</li></ul>
        <p>If screening indicates a need for professional advice, do not start a new training program until appropriate guidance is obtained. Screening is not medical clearance.</p>
        <p><strong>Preview only:</strong> online health information collection is not enabled. Please do not enter or send medical information through this screen.</p>`},
      safety: {title:"Health & Safety Guidelines", html:`<p>Train within your current abilities and follow any restrictions advised by your health professional.</p><ul>
        <li>Warm up gradually and cool down after training.</li><li>Use controlled technique, suitable resistance and gradual progression. Do not continue through sharp or unusual pain.</li>
        <li>Check equipment, floor space and stability. Use a spotter or safety supports where appropriate.</li><li>Allow adequate recovery, drink water and adjust exercise for heat, illness or fatigue.</li>
        <li>Stop if you experience dizziness, faintness, unusual breathlessness, chest discomfort or an injury. Seek appropriate medical advice before resuming.</li>
        <li>For suspected heart attack, severe breathing difficulty, collapse or another emergency, call emergency services immediately (000 in Australia).</li>
        <li>Tell your coach about relevant changes in health, injuries or medication before continuing.</li></ul>
        <p>Remote coaching cannot provide continuous supervision or emergency monitoring. These guidelines do not replace individual medical advice.</p>
        <p><a href="https://www.betterhealth.vic.gov.au/health/HealthyLiving/exercise-safety" target="_blank" rel="noopener noreferrer">Further exercise safety guidance</a></p>`},
      consent: {title:"Consent & Agreements", html:`<p>Before launch, Mana Movement will provide separate information and acknowledgements for:</p><ul><li>Collection and use of necessary health information</li><li>Sharing relevant information with an assigned coach, where authorised</li><li>Exercise participation and remote coaching risks</li><li>Safety guidelines and privacy policy</li></ul><p>Health information consent is separate from participation acknowledgement. Clients must be informed about access, correction, withdrawal of consent and relevant limitations.</p><p><strong>Preview only:</strong> no consent is requested or recorded here. Final agreements and privacy notices require review before activation.</p>`}
    };
    const title = personal.querySelector("h3");
    const originalTitle = title?.textContent || "Personal Details";
    const buttons = new Map();
    const previousDisplay = new WeakMap();
    const hidden = (node, value) => {
      if (!node) return;
      if (value) {
        if (!previousDisplay.has(node)) previousDisplay.set(node, [
          node.style.getPropertyValue("display"), node.style.getPropertyPriority("display")
        ]);
        node.dataset.manaMenuHidden = "true";
        node.style.setProperty("display", "none", "important");
      } else {
        delete node.dataset.manaMenuHidden;
        if (previousDisplay.has(node)) {
          const [display, priority] = previousDisplay.get(node);
          if (display) node.style.setProperty("display", display, priority);
          else node.style.removeProperty("display");
          previousDisplay.delete(node);
        }
      }
    };
    const originalStatus = $("manaExtendedStatus104901");
    const statusMirror = document.createElement("p");
    statusMirror.id = "manaProfileMenuStatus105075";
    statusMirror.setAttribute("role","status");
    statusMirror.setAttribute("aria-live","polite");
    $("manaProfileSave")?.after(statusMirror);
    const syncStatus = () => {
      statusMirror.textContent = originalStatus?.textContent || "";
      hidden(statusMirror, !statusMirror.textContent || !originalStatus?.closest('[data-mana-menu-hidden="true"]'));
    };
    if (originalStatus) new MutationObserver(syncStatus).observe(originalStatus,{childList:true,characterData:true,subtree:true});
    let current = "menu";
    function show(view, focus = false) {
      const previous = current;
      current = view;
      $(SCREEN).dataset.manaProfileView = view;
      hidden(home, view !== "menu");
      const all = view === "all";
      hidden(menu, view !== "menu");
      hidden(back, view === "menu" || all);
      hidden(personal, !all && view !== "personal" && view !== "photo");
      hidden(training, !all && view !== "fitness");
      hidden(nutrition, !all && view !== "nutrition");
      hidden(photos, !all && view !== "photos");
      hidden(info, !content[view]);
      info.replaceChildren();
      if (content[view]) {
        info.innerHTML = '<h3 id="manaProfileHealthTitle105076"></h3><div class="mana-health-copy"></div>';
        info.querySelector("h3").textContent = content[view].title;
        info.querySelector(".mana-health-copy").innerHTML = content[view].html;
        if (view === "health") mountHealthPreview(info.querySelector(".mana-health-copy"));
        if (view === "consent") mountConsentPreview(info.querySelector(".mana-health-copy"));
      }
      hidden($("manaProfileSave"), !!content[view]);
      for (const child of personal.children) {
        if (child === title) continue;
        hidden(child, !all && ((view === "photo" && child !== avatar) || (view === "personal" && child === avatar)));
      }
      if (title) title.textContent = view === "photo" ? "Profile Photo" : originalTitle;
      syncStatus();
      if (focus) {
        $(SCREEN).scrollTop = 0;
        (view === "menu" ? buttons.get(previous) || buttons.values().next().value : back).focus({preventScroll:true});
      }
    }
    for (const [key, glyph, label, description] of sections) {
      const button = document.createElement("button");
      button.type = "button";
      button.innerHTML = '<span class="mana-menu-icon" aria-hidden="true"></span><span class="mana-menu-label"><strong></strong><small></small></span><span class="mana-menu-arrow" aria-hidden="true">›</span>';
      button.querySelector(".mana-menu-icon").textContent = glyph;
      button.querySelector("strong").textContent = label;
      button.querySelector("small").textContent = description;
      button.addEventListener("click", () => show(key,true));
      menu.appendChild(button);
      buttons.set(key,button);
    }
    back.addEventListener("click", () => show("menu",true));
    // Repeat-login review must use the same section menu as ordinary Profile.
    // Keep the existing Save & Continue action; do not use its label to expose the legacy form.
    menuView = {
      reset: () => show("menu"),
      clear: () => info.replaceChildren()
    };
    menuView.reset();
  }

  function arrange() {
    if (complete || !profileOpen() || editing()) {
      return false;
    }

    const screen = $(SCREEN);

    const shell = screen?.querySelector(
      ".mana-profile-shell"
    );

    const extended = $(ROOT);

    const personal = field(
      "manaProfileName"
    )?.closest(".mana-profile-card");

    const contact = field(
      "me-first_name"
    )?.closest(".me-card");

    const grid = contact?.querySelector(
      ".me-grid"
    );

    const training =
      shell?.querySelector(".mana-profile-training");

    const nutrition =
      shell?.querySelector(".mana-profile-fuel");

    /*
       IMPORTANT 105022 FIX:
       Photo inputs are inside .me-photo-card,
       not .me-field. Use the input itself
       to locate its parent .me-card.
    */

    const photos = $("me-file-baseline-front")
      ?.closest(".me-card");
    const avatar = $("me-preview-avatar")?.closest(".me-avatar-row");

    const originalGrid =
      $("manaProfileGender")
        ?.closest(".mana-profile-grid");

    const required = [
      "me-first_name",
      "me-last_name",
      "manaProfileGender",
      "me-dob",
      "manaProfileAge",
      "manaProfileHeight",
      "manaProfileWeight",
      "me-account-email",
      "me-phone"
    ];

    if (
      !shell ||
      !extended ||
      !personal ||
      !contact ||
      !grid ||
      !training ||
      !nutrition ||
      !photos ||
      !avatar ||
      !originalGrid ||
      !required.every(id => field(id))
    ) {
      return false;
    }

    /* Personal Details */

    const title = personal.querySelector("h3");

    if (title) {
      title.textContent = "Personal Details";
    }

    const oldName = field("manaProfileName");

    if (oldName) {
      oldName.style.display = "none";
    }

    personal.classList.add(
      "mana-personal-merged"
    );

    move(contact,personal);

    /* Profile Photo */

    if (avatar && title) {
      move(avatar,personal);
      placeAfter(avatar,title);
      placeAfter(contact,avatar);
    }

    /* First Name / Last Name */

    const names = group(
      "manaNameRow104992",
      grid
    );

    move(field("me-first_name"),names);
    move(field("me-last_name"),names);

    if (grid.firstElementChild !== names) {
      grid.insertBefore(names,grid.firstChild);
    }

    /* Gender */

    const genderRow = group(
      "manaGenderRow105022",
      grid
    );

    move(
      field("manaProfileGender"),
      genderRow
    );

    placeAfter(genderRow,names);

    /* DOB / Age */

    const dobAge = group(
      "manaDobAgeRow104992",
      grid
    );

    move(field("me-dob"),dobAge);
    move(field("manaProfileAge"),dobAge);

    placeAfter(dobAge,genderRow);

    /* Height / Weight */

    const measurements = group(
      "manaHeightWeightRow105022",
      grid
    );

    move(
      field("manaProfileHeight"),
      measurements
    );

    move(
      field("manaProfileWeight"),
      measurements
    );

    placeAfter(measurements,dobAge);

    const weightLabel = field(
      "manaProfileWeight"
    )?.querySelector("label");

    if (weightLabel) {
      weightLabel.textContent = "Weight (kg)";
    }

    const heightLabel = field(
      "manaProfileHeight"
    )?.querySelector("label");

    if (heightLabel) {
      heightLabel.textContent = "Height (cm)";
    }

    /* Contact Details heading */

    let contactHeading = $(
      "manaContactHeading104992"
    );

    if (!contactHeading) {
      contactHeading = document.createElement("div");
      contactHeading.id = "manaContactHeading104992";
      contactHeading.className =
        "mana-section-subheading";
    }

    contactHeading.textContent = "Contact Details";

    move(contactHeading,grid);
    placeAfter(contactHeading,measurements);

    /* Email / Contact Number */

    const emailField = field("me-account-email");
    const phoneField = field("me-phone");

    const emailLabel = emailField
      ?.querySelector("label");

    const phoneLabel = phoneField
      ?.querySelector("label");

    if (emailLabel) {
      emailLabel.textContent = "Email Address";
    }

    if (phoneLabel) {
      phoneLabel.textContent = "Contact Number";
    }

    const emailPhone = group(
      "manaEmailPhoneRow105022",
      grid
    );

    move(emailField,emailPhone);
    move(phoneField,emailPhone);

    placeAfter(emailPhone,contactHeading);

    const emailInput = $("me-account-email");

    if (emailInput) {
      emailInput.readOnly = true;
    }

    /* Remove the empty old field grid */

    if (
      originalGrid &&
      !originalGrid.querySelector(
        ".mana-profile-field"
      )
    ) {
      originalGrid.style.display = "none";
    }

    /* Training Goals */

    const trainingTitle =
      training.querySelector("h3");

    if (trainingTitle) {
      trainingTitle.textContent = "Training Goals";
    }

    let trainingExtra =
      $("manaExtraTraining104991");

    if (!trainingExtra) {
      trainingExtra = document.createElement("div");
      trainingExtra.id = "manaExtraTraining104991";
    }

    trainingExtra.className =
      "mana-extra-field-group";

    move(trainingExtra,training);

    [
      "me-target_weight",
      "me-injuries",
      "me-training_preferences"
    ].forEach(id => {
      move(field(id),trainingExtra);
    });

    /* Nutrition Goals */

    const nutritionTitle =
      nutrition.querySelector("h3");

    if (nutritionTitle) {
      nutritionTitle.textContent =
        "Nutrition Goals";
    }

    let nutritionExtra =
      $("manaExtraNutrition104991");

    if (!nutritionExtra) {
      nutritionExtra = document.createElement("div");
      nutritionExtra.id =
        "manaExtraNutrition104991";
    }

    nutritionExtra.className =
      "mana-extra-field-group";

    move(nutritionExtra,nutrition);

    move(
      field("me-dietary_preferences"),
      nutritionExtra
    );

    /* Progression Photos */

    const photoTitle = photos.querySelector("h3");

    if (photoTitle) {
      photoTitle.textContent =
        "Progression Photos";
    }

    move(photos,extended);

    /* Order the four main sections */

    if (
      personal.parentElement === shell &&
      training.parentElement === shell &&
      nutrition.parentElement === shell &&
      extended.parentElement === shell
    ) {
      placeAfter(training,personal);
      placeAfter(nutrition,training);
      placeAfter(extended,nutrition);
    }

    const saveButton = $("manaProfileSave");

    if (
      saveButton &&
      saveButton.parentElement === shell
    ) {
      placeAfter(saveButton,extended);
    }

    /* Existing form functionality */

    connectNames();
    connectAge();
    connectActivity();

    screen.dataset.manaProfileOrder = BUILD;

    installProfileMenu(shell, personal, training, nutrition, photos, avatar);
    complete = Boolean(menuView && $("manaProfileMenu105075"));
    if (complete) {
      stopJobs();
      stopMountWatch();
    }

    console.log(
      "[Mana Profile] Layout applied " + BUILD
    );

    return true;
  }

  /* =====================================================
     CONTROLLED INITIALISATION
     ===================================================== */

  function stopJobs() {
    jobs.forEach(clearTimeout);
    jobs = [];
  }

  function schedule() {
    if (complete) return;

    stopJobs();

    [
      0,
      120,
      350,
      700,
      1200,
      2000,
      3200
    ].forEach(delay => {
      jobs.push(
        setTimeout(arrange,delay)
      );
    });
  }

  // Build 105105: mobile Safari can mount extended fields after the bounded retries.
  // Watch only the open profile until the menu is actually mounted.
  let mountWatch = null;
  let mountQueued = false;
  function stopMountWatch() {
    mountWatch?.disconnect();
    mountWatch = null;
  }
  function watchMount() {
    if (complete || mountWatch || !profileOpen()) return;
    const screen = $(SCREEN);
    if (!screen) return;
    mountWatch = new MutationObserver(() => {
      if (mountQueued || complete || !profileOpen()) return;
      mountQueued = true;
      requestAnimationFrame(() => {
        mountQueued = false;
        if (!complete && profileOpen()) arrange();
      });
    });
    mountWatch.observe(screen, {childList:true, subtree:true});
  }

  function checkOpen() {
    const open = profileOpen();

    if (open && !wasOpen) {
      wasOpen = true;
      menuView?.reset();
      watchMount();
      schedule();
    } else if (!open && wasOpen) {
      wasOpen = false;
      menuView?.clear();
      stopJobs();
      stopMountWatch();
    }
  }

  function watch() {
    const screen = $(SCREEN);

    if (
      !screen ||
      observedScreen === screen
    ) {
      return;
    }

    observer?.disconnect();

    observedScreen = screen;
    wasOpen = profileOpen();

    observer = new MutationObserver(checkOpen);

    observer.observe(screen,{
      attributes:true,
      attributeFilter:["class"]
    });

    if (wasOpen && !complete) {
      watchMount();
      schedule();
    }
  }

  function init() {
    installStyles();
    watch();

    if (profileOpen()) {
      watchMount();
      schedule();
    }

    function showProfileMenu() {
      if (!profileOpen()) return;
      watch();
      if (complete && $("manaProfileMenu105075")) {
        menuView?.reset();
      } else if (!arrange()) {
        watchMount();
        schedule();
      }
    }

    window.addEventListener("mana:profile-open", showProfileMenu);
    window.addEventListener("mana:profile-review-open", showProfileMenu);

    window.addEventListener("mana:profile-synced", () => {
      if (!complete && profileOpen()) {
        watch();
        watchMount();
        schedule();
      }
    });

    $(SCREEN)?.addEventListener(
      "focusout",
      () => {
        if (!complete) {
          setTimeout(arrange,0);
        }
      },
      true
    );

    window.addEventListener(
      "pageshow",
      () => {
        watch();

        if (profileOpen() && !complete) {
          schedule();
        }
      }
    );

    window.MANA_PROFILE_ORDER_BUILD =
      BUILD;

    console.log(
      "[Mana Movement] Profile 105022 loaded"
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

/* SOURCE: mana_profile_live_stability_104993.js */
;

/* ==========================================================
   MANA MOVEMENT TRAINING
   PROFILE DROPDOWN + LIVE FUEL REPAIR
   BUILD 104993

   FIXES
   1. Gender selection remains stable
   2. Daily Activity selection remains stable
   3. Dropdown clicks do not retrigger layout
   4. Calories preview updates before saving
   5. Protein preview updates before saving
   6. Selections restored after cloud refresh

   PRESERVES
   - Existing Profile layout 104992
   - Existing Supabase save functions
   - Existing Fuel target storage
   - Coach Hub, Chat and Program Builder
   - Client photo uploads

   Preview calculations do not write
   unsaved calorie/protein targets to cloud.
   ========================================================== */

(() => {
  "use strict";

  const BUILD = "104993";
  const FLAG = "MANA_PROFILE_STABLE_104993";

  if (window[FLAG]) return;
  window[FLAG] = true;

  const $ = id => document.getElementById(id);

  const SCREEN = "manaProfileScreen";
  const PROFILE_KEY = "mana-profile-v67";
  const ACTIVITY_ID = "manaPremiumActivity104981";

  let userId = "";
  let ready = false;
  let restoring = false;
  let observer = null;
  let observedScreen = null;

  let savedGender = "";
  let savedActivity = "";

  const activityFactors = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  };

  function readJSON(key) {
    try {
      return JSON.parse(
        localStorage.getItem(key) || "{}"
      ) || {};
    } catch (_) {
      return {};
    }
  }

  function writeJSON(key, data) {
    localStorage.setItem(
      key,
      JSON.stringify(data)
    );
  }

  function preferenceKey() {
    return userId
      ? "mana-profile-preferences-" + userId
      : "";
  }

  function visible() {
    return !!$(SCREEN)?.classList.contains(
      "open"
    );
  }

  /* ========================================================
     IDENTIFY SIGNED-IN CLIENT
     ======================================================== */

  async function identifyUser() {
    try {
      if (
        typeof window.supabaseClient !==
        "function"
      ) return;

      const client =
        await window.supabaseClient();

      const { data } =
        await client.auth.getUser();

      const nextId =
        data?.user?.id || "";

      if (nextId !== userId) {
        userId = nextId;

        savedGender = "";
        savedActivity = "";

        ready = false;
      }

    } catch (error) {
      console.warn(
        "[Mana Profile] Auth lookup:",
        error
      );
    }
  }

  /* ========================================================
     FIND THE EXISTING DAILY ACTIVITY DROPDOWN
     ======================================================== */

  function activitySelect() {
    const screen = $(SCREEN);
    if (!screen) return null;

    const fields = Array.from(
      screen.querySelectorAll(
        ".mana-profile-field, .me-field"
      )
    );

    for (const field of fields) {
      const label =
        field.querySelector("label");

      const select =
        field.querySelector("select");

      if (
        label &&
        select &&
        label.textContent
          .trim()
          .toLowerCase() ===
          "daily activity"
      ) {
        return select;
      }
    }

    return $(ACTIVITY_ID);
  }

  function normaliseActivity(value, label = "") {
    const text = (
      String(value || "") +
      " " +
      String(label || "")
    ).toLowerCase();

    if (
      /very.active|extremely|extra.active/.test(
        text
      )
    ) return "very_active";

    if (
      /sedentary|mostly.sitting/.test(text)
    ) return "sedentary";

    if (/moderate/.test(text)) {
      return "moderate";
    }

    if (/light/.test(text)) {
      return "light";
    }

    if (/active/.test(text)) {
      return "active";
    }

    return "";
  }

  function selectedActivity(select) {
    if (!select) return "";

    return normaliseActivity(
      select.value,
      select.selectedOptions?.[0]?.textContent
    );
  }

  function setActivity(select, value) {
    if (!select || !value) return;

    const options = Array.from(
      select.options
    );

    const match = options.find(option =>
      normaliseActivity(
        option.value,
        option.textContent
      ) === value
    );

    if (match) {
      select.value = match.value;
    }
  }

  /* ========================================================
     SAVE SELECTIONS WITHOUT SAVING WHOLE PROFILE
     ======================================================== */

  function rememberSelections() {
    if (restoring) return;

    const gender =
      $("manaProfileGender")?.value || "";

    const activity =
      selectedActivity(activitySelect());

    if (gender) savedGender = gender;
    if (activity) savedActivity = activity;

    const profile = readJSON(PROFILE_KEY);

    if (
      savedGender &&
      profile.gender !== savedGender
    ) {
      profile.gender = savedGender;
    }

    if (
      savedActivity &&
      profile.dailyActivity !== savedActivity
    ) {
      profile.dailyActivity = savedActivity;
    }

    writeJSON(PROFILE_KEY, profile);

    const key = preferenceKey();

    if (key) {
      writeJSON(key, {
        gender: savedGender,
        dailyActivity: savedActivity
      });
    }
  }

  /* ========================================================
     RESTORE VALUES AFTER PROFILE OR CLOUD RELOAD
     ======================================================== */

  function restoreSelections() {
    if (!visible() || restoring) return;

    restoring = true;

    try {
      const profile = readJSON(PROFILE_KEY);
      const key = preferenceKey();

      const backup = key
        ? readJSON(key)
        : {};

      const gender =
        savedGender ||
        backup.gender ||
        profile.gender ||
        "";

      const activity =
        savedActivity ||
        backup.dailyActivity ||
        profile.dailyActivity ||
        "";

      const genderSelect =
        $("manaProfileGender");

      if (
        genderSelect &&
        gender &&
        genderSelect.value !== gender
      ) {
        genderSelect.value = gender;
      }

      const activityField =
        activitySelect();

      if (
        activityField &&
        activity &&
        selectedActivity(activityField) !==
          activity
      ) {
        setActivity(
          activityField,
          activity
        );
      }

      const custom =
        $(ACTIVITY_ID);

      if (
        custom &&
        activity &&
        custom.value !== activity
      ) {
        custom.value = activity;
      }

      if (gender) {
        profile.gender = gender;
        savedGender = gender;
      }

      if (activity) {
        profile.dailyActivity = activity;
        savedActivity = activity;
      }

      writeJSON(PROFILE_KEY, profile);

    } finally {
      restoring = false;
    }

    updatePreview();
  }

  /* ========================================================
     LIVE CALORIE / PROTEIN PREVIEW

     Same calculation approach used by
     Mana Movement's current Profile and
     104981 Fuel target implementation.

     Calculates from current form values,
     not previously saved values.
     ======================================================== */

  function updatePreview() {
    if (!visible()) return;

    const age =
      Number($("manaProfileAge")?.value);

    const height =
      Number($("manaProfileHeight")?.value);

    const weight =
      Number($("manaProfileWeight")?.value);

    const days =
      Number($("manaProfileDays")?.value);

    const gender =
      $("manaProfileGender")?.value || "";

    const foodGoal = (
      $("manaProfileFuelGoal")?.value ||
      "Maintenance"
    ).toLowerCase();

    const caloriesBox =
      $("manaProfileFuelCalories");

    const proteinBox =
      $("manaProfileFuelProtein");

    if (!caloriesBox || !proteinBox) return;

    if (
      !age ||
      !height ||
      !weight ||
      !gender
    ) {
      caloriesBox.textContent =
        "Complete personal details";

      proteinBox.textContent = "—";

      return;
    }

    const base =
      10 * weight +
      6.25 * height -
      5 * age;

    let bmr;

    if (gender.toLowerCase() === "male") {
      bmr = base + 5;
    } else if (
      gender.toLowerCase() === "female"
    ) {
      bmr = base - 161;
    } else {
      bmr = base - 78;
    }

    let factor =
      days >= 5 ? 1.7 :
      days === 4 ? 1.6 :
      days === 3 ? 1.5 : 1.4;

    const activity =
      selectedActivity(activitySelect());

    if (activityFactors[activity]) {
      factor = activityFactors[activity];
    }

    let calories = bmr * factor;
    let proteinFactor = 1.6;

    if (foodGoal === "weight loss") {
      calories *= 0.85;
      proteinFactor = 2.0;
    }

    if (foodGoal === "build muscle") {
      calories *= 1.08;
      proteinFactor = 1.8;
    }

    const calorieTarget =
      Math.round(calories / 50) * 50;

    const proteinTarget =
      Math.round(weight * proteinFactor);

    caloriesBox.textContent =
      calorieTarget.toLocaleString() +
      " cal";

    proteinBox.textContent =
      proteinTarget + "g";
  }

  /* ========================================================
     FIELD CHANGES
     ======================================================== */

  function handleChange(event) {
    if (!visible()) return;

    const field = event.target;

    if (!field || !field.id) return;

    if (
      field.id === "manaProfileGender" ||
      field.id === ACTIVITY_ID ||
      field === activitySelect()
    ) {
      rememberSelections();
    }

    if (
      [
        "manaProfileAge",
        "manaProfileGender",
        "manaProfileHeight",
        "manaProfileWeight",
        "manaProfileDays",
        "manaProfileFuelGoal",
        ACTIVITY_ID
      ].includes(field.id) ||
      field === activitySelect()
    ) {
      updatePreview();
    }
  }

  /* ========================================================
     PROTECT NATIVE DROPDOWN INTERACTION

     104992 schedules layout operations
     from document-level click events.

     Stop SELECT clicks from triggering
     those layout operations.

     Do not prevent default selection.
     Do not stop change events.
     ======================================================== */

  function protectDropdowns(screen) {
    if (screen.dataset.manaDropdownGuard) {
      return;
    }

    screen.dataset.manaDropdownGuard = "1";

    screen.addEventListener(
      "click",
      event => {
        if (
          event.target.closest?.("select")
        ) {
          event.stopPropagation();
        }
      }
    );
  }

  /* ========================================================
     WATCH PROFILE OPEN / CLOSE ONLY

     No page-wide MutationObserver.
     ======================================================== */

  function watchScreen() {
    const screen = $(SCREEN);

    if (!screen) return;

    protectDropdowns(screen);

    if (screen === observedScreen) return;

    observer?.disconnect();

    observedScreen = screen;

    observer = new MutationObserver(() => {
      if (visible()) {
        void openProfileRestore();
      }
    });

    observer.observe(screen, {
      attributes: true,
      attributeFilter: ["class"]
    });
  }

  async function openProfileRestore() {
    await identifyUser();

    if (!visible()) return;

    if (!ready) {
      const profile = readJSON(PROFILE_KEY);
      const key = preferenceKey();

      const backup = key
        ? readJSON(key)
        : {};

      savedGender =
        backup.gender ||
        profile.gender ||
        "";

      savedActivity =
        backup.dailyActivity ||
        profile.dailyActivity ||
        "";

      ready = true;
    }

    restoreSelections();

    /*
     Existing profile code can populate
     fields shortly after opening.
    */

    setTimeout(restoreSelections, 150);
    setTimeout(restoreSelections, 600);
  }

  /* ========================================================
     INITIALISE
     ======================================================== */

  function init() {
    watchScreen();

    const screen = $(SCREEN);

    if (screen) {
      screen.addEventListener(
        "change",
        handleChange
      );

      screen.addEventListener(
        "input",
        handleChange
      );
    }

    document.addEventListener(
      "click",
      event => {
        if (
          event.target.closest?.(
            "#manaProfileSave"
          )
        ) {
          rememberSelections();
          updatePreview();
        }
      },
      true
    );

    window.addEventListener(
      "mana:profile-synced",
      () => {
        if (visible()) {
          setTimeout(
            restoreSelections,
            100
          );
        }
      }
    );

    document.addEventListener(
      "visibilitychange",
      () => {
        if (!document.hidden && visible()) {
          void openProfileRestore();
        }
      }
    );

    if (visible()) {
      void openProfileRestore();
    }

    console.log(
      "[Mana Movement] Profile Stability " +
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

/* SOURCE: mana_profile_camera_104994.js */
;

/* =====================================================
   MANA MOVEMENT TRAINING
   PROFILE CAMERA — COMPACT PHOTO FIX
   BUILD 104996

   - Small 96x96 profile photograph
   - Take Photo using phone or laptop camera
   - Choose from Device
   - Capture, Retake and Use Photo
   - Existing Supabase upload and Save Profile
   - Existing Profile fields remain unchanged
   ===================================================== */

(() => {
  "use strict";

  if (window.MANA_CAMERA_104996) return;
  window.MANA_CAMERA_104996 = true;

  const INPUT = "me-file-avatar";
  const PREVIEW = "me-preview-avatar";
  const CONTROLS = "manaCameraControls104996";
  const MODAL = "manaCameraModal104996";
  const STYLE = "manaCameraStyle104996";
  const PROFILE = "manaProfileScreen";

  const $ = id => document.getElementById(id);

  let stream = null;
  let cameraRequest = 0;
  let facing = "user";
  let capturedFile = null;
  let capturedURL = null;
  let mountObserver = null;
  let profileObserver = null;

  function installStyles() {
    if ($(STYLE)) return;

    const style = document.createElement("style");
    style.id = STYLE;

    style.textContent = `
      /* SMALL PROFILE PHOTOGRAPH */

      #${PROFILE} #${PREVIEW} {
        width: 96px !important;
        height: 96px !important;
        min-width: 96px !important;
        max-width: 96px !important;
        min-height: 96px !important;
        max-height: 96px !important;
        flex: 0 0 96px !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        overflow: hidden !important;
        border: 1px solid #FF7927 !important;
        border-radius: 12px !important;
        background: #0D0F12 !important;
        color: #FF7927 !important;
        box-sizing: border-box !important;
      }

      #${PROFILE} #${PREVIEW} img {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        max-width: 100% !important;
        max-height: 100% !important;
        object-fit: cover !important;
        border-radius: 10px !important;
        margin: 0 !important;
        padding: 0 !important;
      }

      #${PROFILE} .me-avatar-row {
        display: flex !important;
        align-items: center !important;
        flex-direction: row !important;
        gap: 14px !important;
        width: 100% !important;
      }

      #${PROFILE} .me-avatar-row > .me-field {
        flex: 1 1 0 !important;
        min-width: 0 !important;
      }

      #${PROFILE} #${INPUT} {
        display: none !important;
      }

      #${CONTROLS} {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        width: 100%;
        margin: 8px 0;
      }

      #${CONTROLS} button {
        flex: 1 1 130px;
        min-height: 42px;
        border: 1px solid #FF7927;
        border-radius: 10px;
        padding: 10px;
        color: #FF7927;
        background: #13161A;
        font: 800 12px system-ui, sans-serif;
        cursor: pointer;
      }

      #${CONTROLS} button:first-child {
        background: #FF7927;
        color: #101114;
      }

      #${MODAL} {
        position: fixed;
        inset: 0;
        z-index: 999999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 14px;
        background: rgba(0,0,0,.95);
        box-sizing: border-box;
      }

      #${MODAL} .camera-card {
        width: min(440px,100%);
        max-height: 95dvh;
        overflow-y: auto;
        padding: 16px;
        border: 1px solid #505862;
        border-radius: 16px;
        background: #15171B;
        color: white;
        box-sizing: border-box;
      }

      #${MODAL} h3 {
        color: white;
        font: 850 19px system-ui,sans-serif;
        margin: 0 0 12px;
      }

      #${MODAL} video,
      #${MODAL} .captured-image {
        display: block;
        width: 100%;
        max-height: 55dvh;
        aspect-ratio: 3 / 4;
        object-fit: cover;
        background: #08090B;
        border-radius: 12px;
      }

      #${MODAL} .camera-actions {
        display: grid;
        grid-template-columns: repeat(2,minmax(0,1fr));
        gap: 9px;
        margin-top: 13px;
      }

      #${MODAL} button {
        min-height: 44px;
        padding: 10px;
        border: 1px solid #59616C;
        border-radius: 10px;
        background: #191C20;
        color: white;
        font: 750 12px system-ui,sans-serif;
        cursor: pointer;
      }

      #${MODAL} button.primary {
        background: #FF7927;
        border-color: #FF7927;
        color: #101114;
        font-weight: 900;
      }

      #${MODAL} p {
        color: #B0BAC6;
        font: 12px/1.5 system-ui,sans-serif;
        margin: 12px 0 0;
      }

      @media(max-width:600px) {
        #${PROFILE} #${PREVIEW} {
          width: 80px !important;
          height: 80px !important;
          min-width: 80px !important;
          max-width: 80px !important;
          min-height: 80px !important;
          max-height: 80px !important;
          flex-basis: 80px !important;
        }

        #${CONTROLS} button {
          flex-basis: 110px;
        }
      }
    `;

    document.head.appendChild(style);
  }

  function stopCamera() {
    cameraRequest++;
    if (stream) {
      stream.getTracks().forEach(track => {
        track.stop();
      });
      stream = null;
    }

    const video = $("manaCameraVideo104996");

    if (video) video.srcObject = null;
  }

  function clearCapturedURL() {
    if (capturedURL) {
      URL.revokeObjectURL(capturedURL);
      capturedURL = null;
    }
  }

  function closeCamera() {
    stopCamera();
    clearCapturedURL();
    capturedFile = null;
    $(MODAL)?.remove();
  }

  async function startCamera() {
    const video = $("manaCameraVideo104996");
    const note = $("manaCameraNote104996");

    if (!video) return;

    stopCamera();
    const request = cameraRequest;

    try {
      const next = await navigator.mediaDevices
        .getUserMedia({
          audio: false,
          video: {
            facingMode: { ideal: facing }
          }
        });

      if (request !== cameraRequest || !video.isConnected || document.hidden) {
        next.getTracks().forEach(track => track.stop());
        return;
      }

      stream = next;
      video.srcObject = next;
      await video.play();
      if (request !== cameraRequest) return;

      if (note) {
        note.textContent =
          "Position yourself in the frame.";
      }

    } catch (error) {
      if (request !== cameraRequest) return;
      stopCamera();
      if (note) {
        note.textContent =
          "Camera unavailable. Check permissions " +
          "or choose a photo from your device.";
      }

      console.warn("[Mana Camera]", error);
    }
  }

  function showCaptured(captured) {
    const video = $("manaCameraVideo104996");
    const image = $("manaCameraCaptured104996");

    if (!video || !image) return;

    video.style.display =
      captured ? "none" : "block";

    image.style.display =
      captured ? "block" : "none";

    $("manaCameraCapture104996").style.display =
      captured ? "none" : "";

    $("manaCameraSwitch104996").style.display =
      captured ? "none" : "";

    $("manaCameraRetake104996").style.display =
      captured ? "" : "none";

    $("manaCameraUse104996").style.display =
      captured ? "" : "none";
  }

  async function capturePhoto() {
    const video = $("manaCameraVideo104996");

    if (
      !video ||
      !video.videoWidth ||
      !video.videoHeight
    ) return;

    const canvas = document.createElement("canvas");

    const scale = Math.min(
      1,
      1200 / Math.max(
        video.videoWidth,
        video.videoHeight
      )
    );

    canvas.width =
      Math.round(video.videoWidth * scale);

    canvas.height =
      Math.round(video.videoHeight * scale);

    const context = canvas.getContext("2d");

    if (!context) return;

    context.drawImage(
      video,
      0,
      0,
      canvas.width,
      canvas.height
    );

    const request = cameraRequest;
    const blob = await new Promise(resolve => {
      canvas.toBlob(resolve, "image/jpeg", .85);
    });
    canvas.width = canvas.height = 0;

    if (!blob || request !== cameraRequest || !video.isConnected) return;
    const image = $("manaCameraCaptured104996");
    if (!image) return;

    capturedFile = new File(
      [blob],
      "mana-avatar-" + Date.now() + ".jpg",
      { type: "image/jpeg" }
    );

    clearCapturedURL();

    capturedURL = URL.createObjectURL(blob);

    image.src = capturedURL;

    stopCamera();
    showCaptured(true);

    $("manaCameraNote104996").textContent =
      "Choose Use Photo or Retake.";
  }

  function usePhoto() {
    const input = $(INPUT);

    if (!input || !capturedFile) return;

    try {
      const transfer = new DataTransfer();
      transfer.items.add(capturedFile);

      input.files = transfer.files;

      input.dispatchEvent(
        new Event("change", {
          bubbles: true
        })
      );

      closeCamera();

    } catch (error) {
      console.warn("[Mana Camera]", error);

      const note = $("manaCameraNote104996");

      if (note) {
        note.textContent =
          "Unable to attach photograph.";
      }
    }
  }

  function openCamera() {
    if ($(MODAL)) return;

    facing = "user";
    capturedFile = null;

    const modal = document.createElement("div");
    modal.id = MODAL;
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");

    modal.innerHTML = `
      <div class="camera-card">
        <h3>Take Profile Photo</h3>

        <video
          id="manaCameraVideo104996"
          autoplay muted playsinline
        ></video>

        <img
          id="manaCameraCaptured104996"
          class="captured-image"
          alt="Captured photograph"
          style="display:none"
        >

        <div class="camera-actions">
          <button type="button"
            id="manaCameraSwitch104996">
            Switch Camera
          </button>

          <button type="button"
            id="manaCameraCapture104996"
            class="primary">
            Capture Photo
          </button>

          <button type="button"
            id="manaCameraRetake104996"
            style="display:none">
            Retake
          </button>

          <button type="button"
            id="manaCameraUse104996"
            class="primary"
            style="display:none">
            Use Photo
          </button>

          <button type="button"
            id="manaCameraCancel104996">
            Cancel
          </button>
        </div>

        <p id="manaCameraNote104996">
          Allow access to your camera.
        </p>
      </div>
    `;

    document.body.appendChild(modal);

    $("manaCameraCancel104996")
      .addEventListener("click", closeCamera);

    $("manaCameraSwitch104996")
      .addEventListener("click", async () => {
        facing = facing === "user"
          ? "environment"
          : "user";
        await startCamera();
      });

    $("manaCameraCapture104996")
      .addEventListener("click", capturePhoto);

    $("manaCameraRetake104996")
      .addEventListener("click", async () => {
        capturedFile = null;
        clearCapturedURL();
        showCaptured(false);
        await startCamera();
      });

    $("manaCameraUse104996")
      .addEventListener("click", usePhoto);

    void startCamera();
  }

  function installButtons() {
    const input = $(INPUT);
    if (!input) return false;

    const field = input.closest(".me-field");
    if (!field) return false;

    const existing = $(CONTROLS);

    if (existing?.parentElement === field) {
      return true;
    }

    existing?.remove();

    const controls = document.createElement("div");
    controls.id = CONTROLS;

    const take = document.createElement("button");
    take.type = "button";
    take.textContent = "📷 Take Photo";

    const choose = document.createElement("button");
    choose.type = "button";
    choose.textContent = "Choose from Device";

    controls.append(take, choose);

    input.insertAdjacentElement(
      "beforebegin",
      controls
    );

    take.addEventListener("click", openCamera);

    choose.addEventListener("click", () => {
      input.click();
    });

    return true;
  }

  function watchProfile() {
    const profile = $(PROFILE);
    if (!profile) return false;

    if (!profileObserver) {
      profileObserver = new MutationObserver(() => {
        if ($(INPUT) && !$(CONTROLS)) {
          installButtons();
        }
      });

      profileObserver.observe(profile, {
        childList: true,
        subtree: true
      });
    }

    installButtons();
    return true;
  }

  function init() {
    installStyles();

    if (!watchProfile()) {
      mountObserver = new MutationObserver(() => {
        if (watchProfile()) {
          mountObserver.disconnect();
          mountObserver = null;
        }
      });

      mountObserver.observe(document.body, {
        childList: true,
        subtree: true
      });
    }

    window.addEventListener(
      "pageshow",
      installButtons
    );

    document.addEventListener(
      "visibilitychange",
      () => {
        if (!document.hidden) {
          installButtons();
        } else {
          stopCamera();
        }
      }
    );

    window.addEventListener("pagehide", stopCamera);

    console.log(
      "[Mana Movement] Camera 104996 active"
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