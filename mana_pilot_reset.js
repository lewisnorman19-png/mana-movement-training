(() => {
  "use strict";

  // Temporary pilot control for the verified owner account.
  const ownerId = "7faf1336-13ec-4793-b550-9c71bcc898da";
  let resetting = false;

  window.mountManaPilotReset = (container, programName, impact, reset) => {
    if (!container) return;
    if (typeof currentUser === "undefined" || currentUser?.id !== ownerId) return;
    if (container.querySelector(`[data-mana-pilot-reset="${programName}"]`)) return;

    // Remove stale copies left behind by subsequent layout passes.
    document.querySelectorAll("[data-mana-pilot-reset]").forEach(existing => {
      if (existing.dataset.manaPilotReset === programName) existing.remove();
    });
    const button = document.createElement("button");
    button.dataset.manaPilotReset = programName;
    button.type = "button";
    button.className = "mana-pilot-reset";
    button.textContent = "Testing Reset";
    button.style.cssText = "display:block;width:100%;margin:16px 0 0;padding:12px 16px;border:1px solid #ff782e;border-radius:12px;background:#15181a;color:#ff782e;font:inherit;font-weight:700;cursor:pointer;";
    container.append(button);

    button.addEventListener("click", async () => {
      if (resetting || currentUser?.id !== ownerId) return;
      if (!window.confirm(`Reset ${programName} for Lewis? ${impact} This cannot be undone.`)) return;

      resetting = true;
      button.disabled = true;
      try {
        const client = await window.supabaseClient();
        const { data, error } = await client.auth.getUser();
        if (error || data?.user?.id !== ownerId || currentUser?.id !== ownerId) {
          throw new Error("Sign in as Lewis to reset test progress.");
        }
        await reset(ownerId);
        window.location.reload();
      } catch (error) {
        window.alert(error.message || "The reset could not be completed.");
      } finally {
        resetting = false;
        button.disabled = false;
      }
    });
  };
})();
