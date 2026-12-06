
/* ==========================================================
   MANA MOVEMENT TRAINING
   ACCOUNT-SAFE PROFILE CLOUD SYNC
   BUILD 105024

   COMPLETE REPLACEMENT:
   v6_9_profile_cloud.js

   - Separates local profiles by authenticated user ID
   - Keeps previous browser data as backups
   - Loads only the signed-in user's cloud profile
   - Never uploads legacy cached data automatically
   - Cloud writes only after explicit Save Profile
   - Prevents cloud refresh during form editing
   - Retains existing profile_settings database
   - Retains window.manaSyncProfile API

   Does not delete cloud data.
   ========================================================== */

(() => {
  "use strict";

  const FLAG = "MANA_PROFILE_CLOUD_105024";
  if (window[FLAG]) return;
  window[FLAG] = true;

  const LEGACY = "mana-profile-v67";
  const OWNER = "mana-profile-v67-owner-105015";
  const PREFIX = "mana-profile-account-105024:";
  const TABLE = "profile_settings";

  const $ = id => document.getElementById(id);

  let currentUser = "";
  let client = null;
  let syncing = false;
  let saving = false;
  let dirty = false;
  let generation = 0;
  let hydratedUser = "";
  let pending = false;
  function lockProfile() { hydratedUser = ""; const b=$("manaProfileSave"); if(b) b.disabled=true; }
  function unlockProfile(id) { hydratedUser=id; const b=$("manaProfileSave"); if(b) b.disabled=false; }
  window.manaProfileMaySave = () => !!hydratedUser && hydratedUser===currentUser && localStorage.getItem(OWNER)===hydratedUser && !saving;
  function clearSession() { lockProfile(); currentUser=""; dirty=false; localStorage.removeItem(OWNER); localStorage.removeItem(LEGACY); localStorage.removeItem("mana-fuel-v58-targets"); if($("manaProfileName")) window.populateManaProfile?.(); }

  function read(key) {
    try {
      const value = JSON.parse(
        localStorage.getItem(key) || "{}"
      );

      return value && typeof value === "object"
        ? value
        : {};
    } catch (_) {
      return {};
    }
  }

  function write(key, data) {
    localStorage.setItem(
      key,
      JSON.stringify(data)
    );
  }

  function accountKey(id) {
    return PREFIX + id;
  }

  function hasProfile(p) {
    return Boolean(
      p?.name ||
      p?.age ||
      p?.height ||
      p?.weight ||
      p?.goal ||
      p?.days ||
      p?.experience ||
      p?.equipment
    );
  }

  function screenOpen() {
    return Boolean(
      $("manaProfileScreen")
        ?.classList.contains("open")
    );
  }

  function editing() {
    const screen = $("manaProfileScreen");
    const element = document.activeElement;

    return Boolean(
      dirty ||
      (
        screenOpen() &&
        screen?.contains(element) &&
        element?.matches(
          "input,select,textarea"
        )
      )
    );
  }

  function status(message) {
    const element = $("manaProfileStatus");

    if (element) {
      element.textContent = message;
    }
  }

  function announce() {
    window.dispatchEvent(
      new CustomEvent("mana:profile-synced")
    );
  }

  function backup(key, contents) {
    if (!contents) return;

    try {
      if (!localStorage.getItem(key)) {
        localStorage.setItem(key, contents);
      }
    } catch (error) {
      console.warn(
        "[Mana] Profile backup unavailable",
        error
      );
    }
  }

  function cloudToProfile(row) {
    return {
      name: row.name || "",
      age: Number(row.age) || 0,
      gender: "",
      height: Number(row.height_cm) || 0,
      weight: Number(row.weight_kg) || 0,
      days: row.training_days
        ? String(row.training_days)
        : "",
      goal: row.goal || "",
      experience: row.experience || "",
      equipment: row.equipment || "",
      fuelGoal: row.fuel_goal || "",
      updatedAt: row.updated_at || ""
    };
  }

  function profileToCloud(profile, id) {
    return {
      user_id: id,
      name: profile.name || null,
      age: Number(profile.age) || null,
      height_cm:
        Number(profile.height) || null,
      weight_kg:
        Number(profile.weight) || null,
      training_days:
        Number(profile.days) || null,
      goal: profile.goal || null,
      experience:
        profile.experience || null,
      equipment:
        profile.equipment || null,
      fuel_goal: profile.fuelGoal || null,
      updated_at: new Date().toISOString()
    };
  }

  /* =====================================================
     AUTHENTICATED SESSION
     ===================================================== */

  async function getSession() {
    if (
      typeof window.supabaseClient !== "function"
    ) return null;

    const db = await window.supabaseClient();

    const {data, error} =
      await db.auth.getUser();

    if (
      error ||
      !data?.user?.id
    ) return null;

    client = db;

    return {
      db,
      user: data.user
    };
  }

  /* =====================================================
     ISOLATE BROWSER DATA

     The old browser key is retained because
     other Mana scripts still use it.

     Every account switch loads that account's
     own scoped copy into the legacy key.
     Unclaimed data is backed up, not imported.
     ===================================================== */

  function switchAccount(id) {
    const previousOwner =
      localStorage.getItem(OWNER) || "";

    if (
      currentUser === id &&
      previousOwner === id
    ) return false;

    const oldRaw =
      localStorage.getItem(LEGACY);

    if (oldRaw) {
      if (previousOwner) {
        backup(
          accountKey(previousOwner),
          oldRaw
        );
      } else {
        backup(
          "mana-profile-unclaimed-backup-105024",
          oldRaw
        );
      }
    }

    const scoped =
      read(accountKey(id));

    write(LEGACY, scoped);
    localStorage.removeItem("mana-fuel-v58-targets");

    localStorage.setItem(
      OWNER,
      id
    );

    currentUser = id;
    dirty = false;

    return true;
  }

  /* =====================================================
     REFRESH ONLY WHEN FORM IS IDLE
     ===================================================== */

  function refreshIdle() {
    if (!screenOpen() || editing()) return;

    window.populateManaProfile?.();
  }

  /* =====================================================
     CLOUD RECONCILIATION

     Never uploads a local profile during
     login or account switching.
     ===================================================== */

  async function reconcileProfile() {
    if (syncing || saving) { pending=true; return; }

    syncing = true;

    const ticket = ++generation;

    try {
      const session = await getSession();

      if (!session) {
        clearSession();
        return;
      }

      if(ticket!==generation) return;
      const id = session.user.id;
      const changed = switchAccount(id);
      if (changed || hydratedUser !== id) { lockProfile(); if($("manaProfileName")) window.populateManaProfile?.(); }

      const result = await session.db
        .from(TABLE)
        .select("*")
        .eq("user_id", id)
        .maybeSingle();

      if (result.error) {
        throw result.error;
      }

      if (
        ticket !== generation ||
        currentUser !== id
      ) return;

      const local =
        read(accountKey(id));
      const prefs=read("mana-profile-preferences-"+id);

      const extended = await Promise.resolve(session.db.from("client_extended_profiles").select("details").eq("user_id",id).maybeSingle()).catch(error => ({error}));
      if (ticket !== generation || currentUser !== id) return;
      const details = extended.error ? {} : (extended.data?.details || {});
      const savedActivity = read("mana-activity-committed:"+id);
      const remotePreference = details.daily_activity_preference;
      const validActivity = value => ["","sedentary","light","moderate","active","very_active"].includes(value);
      const remoteActivity = validActivity(remotePreference?.value) && Number(remotePreference.savedAt) >= Number(savedActivity.savedAt || 0)
        ? remotePreference.value
        : validActivity(savedActivity.value) ? savedActivity.value
        : (details.daily_activity || prefs.dailyActivity || local.dailyActivity || "");
      const normalizeActivity = value => window.normalizeManaDailyActivity?.(value) ?? value ?? "";
      const cloud = result.data;
      const initial = hydratedUser !== id;

      if (cloud) {
        const remote =
          cloudToProfile(cloud);

        /*
         Gender and other local-only fields
         are preserved from this account's
         scoped profile, never another user.
        */

        const remoteTime = Date.parse(
          remote.updatedAt || ""
        ) || 0;

        const localTime = Date.parse(
          local.updatedAt || ""
        ) || 0;

        const next =
          !initial && hasProfile(local) &&
          localTime > remoteTime
            ? local
            : {
                ...local,
                ...remote,
                gender: extended.data?.details?.gender || prefs.gender || local.gender || "",
                fuelGoal:
                  remote.fuelGoal || local.fuelGoal || "Maintenance",
                dailyActivity:
                  normalizeActivity(remoteActivity ?? prefs.dailyActivity ?? local.dailyActivity ?? "")
              };

        write(accountKey(id), next);
        write("mana-profile-preferences-"+id,{...prefs,dailyActivity:next.dailyActivity});

        if (initial || !editing()) {
          write(LEGACY, next);
          window.manaRefreshProfileFuelTargets?.(next);
          dirty=false;
          unlockProfile(id);
          if(screenOpen()) window.populateManaProfile?.();
          announce();
          window.renderManaStrengthFuel?.();
        } else { unlockProfile(id); }

      } else if (changed || initial) {
        write(LEGACY, {});
        localStorage.removeItem("mana-fuel-v58-targets");
        dirty=false;
        unlockProfile(id);
        if(screenOpen()) window.populateManaProfile?.();
        announce();
      }

    } catch (error) {
      console.warn(
        "[Mana Profile 105024] Sync:",
        error
      );
    } finally {
      syncing = false;
      if(pending){pending=false;setTimeout(reconcileProfile,0);}
    }
  }

  /* =====================================================
     EXPLICIT SAVE ONLY
     ===================================================== */

  async function saveProfileCloud() {
    if (saving || !window.manaProfileMaySave()) return;
    saving = true;
    const sectionSave = window.manaProfileSectionSaveTicket?.();
    generation++;
    const profile = read(LEGACY);

    try {
      const session = await getSession();

      if (!session) {
        status(
          "Sign in before saving your profile."
        );
        return;
      }

      const id = session.user.id;

      if (
        !currentUser ||
        currentUser !== id || hydratedUser !== id ||
        localStorage.getItem(OWNER) !== id
      ) {
        status(
          "Account changed. Reopen your profile before saving."
        );
        return;
      }

      if (!hasProfile(profile)) {
        status("Complete your profile first.");
        return;
      }

      const updated = {
        ...profile,
        updatedAt:
          new Date().toISOString()
      };

      write(accountKey(id), updated);
      write(LEGACY, updated);
      window.manaRefreshProfileFuelTargets?.(updated);

      const result = await session.db
        .from(TABLE)
        .upsert(
          profileToCloud(updated, id),
          {onConflict:"user_id"}
        );

      if (result.error) {
        throw result.error;
      }

      if(currentUser!==id || hydratedUser!==id) return;
      dirty = false;

      status("Profile saved to cloud ✓");
      announce();
      window.manaProfileSectionSaveResult?.(sectionSave,"core",true);

    } catch (error) {
      console.warn(
        "[Mana Profile 105024] Save:",
        error
      );

      status(
        "Saved on device — cloud sync pending."
      );

    } finally {
      window.manaProfileSectionSaveResult?.(sectionSave,"core",false);
      saving = false;
      if(pending){pending=false;setTimeout(reconcileProfile,0);}
    }
  }

  window.addEventListener("mana:profile-synced", event => {
    if (event.detail?.source === "explicit-profile-save") void saveProfileCloud();
  });

  /* =====================================================
     INIT
     ===================================================== */

  async function init() {
    const screen = $("manaProfileScreen");

    screen?.addEventListener(
      "input",
      event => {
        if (
          event.isTrusted && event.target?.matches(
            "input,select,textarea"
          )
        ) {
          dirty = true;
        }
      },
      true
    );

    screen?.addEventListener(
      "change",
      event => {
        if (
          event.isTrusted && event.target?.matches(
            "input,select,textarea"
          )
        ) {
          dirty = true;
        }
      },
      true
    );

    await reconcileProfile();

    try {
      const db = await window.supabaseClient();

      db.auth.onAuthStateChange(
        (event, session) => {
          const id=session?.user?.id || "";
          if(event==="SIGNED_OUT" || id!==currentUser){generation++; clearSession();}
          /*
           Defer work outside the auth
           callback to avoid deadlocks.
          */

          setTimeout(() => {
            void reconcileProfile();
          },100);
        }
      );

    } catch (_) {}

    window.addEventListener(
      "focus",
      () => {
        if (!editing()) {
          void reconcileProfile();
        }
      }
    );

    window.addEventListener(
      "pageshow",
      () => {
        void reconcileProfile();
      }
    );

    console.log(
      "[Mana Movement] Account Profile " +
      "105024 active"
    );
  }

  window.addEventListener("mana:profile-open", () => { if(!window.manaProfileMaySave()){ if(!saving) lockProfile(); } void reconcileProfile(); });
  window.manaSyncProfile = reconcileProfile;
  window.MANA_PROFILE_CLOUD_BUILD = "105024";

  if (document.readyState === "loading") {
    document.addEventListener(
      "DOMContentLoaded",
      () => {void init();},
      {once:true}
    );
  } else {
    void init();
  }

})();
