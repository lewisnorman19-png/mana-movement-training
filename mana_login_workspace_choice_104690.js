
/* =====================================================
   MANA MOVEMENT TRAINING
   CLIENT / COACH LOGIN WORKSPACE CHOICE
   BUILD 104690

   COMPLETE NEW FILE:
   mana_login_workspace_choice_104690.js

   PURPOSE:
   - Allow an authorised coach to use Client mode
   - Restore the preferred workspace after refresh
   - Keep coach permissions account-controlled

   PRESERVES:
   - Existing Supabase sign-in and signup
   - Existing coach authorisation
   - Existing client program functionality
   - Existing Coach Hub functionality
   - Password recovery and logout
   - All cloud records and subscriptions

   No database changes.
   ===================================================== */

(() => {
  "use strict";


  if (window.MANA_WORKSPACE_CHOICE_104690) return;

  const PREF_PREFIX = "mana:workspace:";

  const originalOpenCoach =
    window.openConnectedCoach;

  const originalOpenClient =
    window.openConnectedClient;

  if (
    typeof originalOpenCoach !== "function" ||
    typeof originalOpenClient !== "function"
  ) {
    console.warn(
      "[Mana] Workspace routing functions unavailable"
    );
    return;
  }

  window.MANA_WORKSPACE_CHOICE_104690 = true;

  /* =====================================
     SAFE STORAGE
     ===================================== */

  function getStored(key, fallback = "") {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  /* =====================================
     GET AUTHENTICATED USER

     Uses the existing Supabase session.
     Does not grant coach permissions.
     ===================================== */

  async function authenticatedUser() {
    try {
      if (
        typeof window.supabaseClient !== "function"
      ) {
        return null;
      }

      const client = await window.supabaseClient();

      const result = await client.auth.getSession();

      return result?.data?.session?.user || null;
    } catch (error) {
      console.warn(
        "[Mana] Workspace session lookup:",
        error
      );

      return null;
    }
  }

  /* =====================================
     WORKSPACE PREFERENCE
     ===================================== */

  function selectedWorkspace(user) {
    if (!user?.id) return "coach";

    const saved = getStored(
      PREF_PREFIX + user.id
    );

    return saved === "client" ? "client" : "coach";
  }

  /* =====================================
     COACH ACCOUNT WORKSPACE ROUTING

     This wrapper only receives calls that
     the original app already decided were
     for an authorised coach profile.

     Client selection therefore changes
     the workspace, not account permissions.
     ===================================== */

  window.openConnectedCoach = async function() {
    const user = await authenticatedUser();

    const selected = selectedWorkspace(user);

    if (
      selected === "client" &&
      user
    ) {
      try {
        if (
          typeof window.getProfile !== "function"
        ) {
          throw new Error(
            "Profile service unavailable."
          );
        }

        const profile = await window.getProfile(
          user.id
        );

        /* Only switch presentation for an
           actual authorised coach account. */

        if (profile?.role !== "coach") {
          return await originalOpenCoach.apply(
            this,
            arguments
          );
        }

        /* Remove old coach client-detail view
           before opening the client workspace. */

        document
          .getElementById("coachClientDetailView")
          ?.classList.add("hide");

        await originalOpenClient.call(
          this,
          profile
        );

        console.log(
          "[Mana] Client workspace selected"
        );

        return;
      } catch (error) {
        console.error(
          "[Mana] Client workspace could not open:",
          error
        );

        const msg = document.getElementById(
          "authMsg"
        );

        if (msg) {
          msg.textContent =
            "Client workspace could not load: " +
            (error?.message || "Unknown error");
        }

        /* Do not silently redirect to Coach.
           Show the error so it can be fixed. */

        return;
      }
    }

    return await originalOpenCoach.apply(
      this,
      arguments
    );
  };

})();
