(() => {
  "use strict";

  // Temporary pilot control for the verified owner account.
  const ownerId = "7faf1336-13ec-4793-b550-9c71bcc898da";
  let resetting = false;

  window.mountManaPilotReset = (container, programName, impact, reset) => {
    if (!container || currentUser?.id !== ownerId) return;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "ghost";
    button.textContent = "Testing Reset";
    button.style.marginTop = "1rem";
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
