(() => {
  const wrap = document.getElementById("premiumWrap");
  const trigger = document.getElementById("premiumTrigger");
  const card = document.getElementById("premiumCard");
  const toast = document.getElementById("toast");
  let toastTimer;

  function setOpen(open) {
    wrap.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", String(open));
    card.setAttribute("aria-hidden", String(!open));
  }

  // Hover and keyboard focus are handled by CSS. Click toggles for touch devices.
  trigger.addEventListener("click", event => {
    event.stopPropagation();
    setOpen(!wrap.classList.contains("is-open"));
  });

  document.addEventListener("click", event => {
    if (!wrap.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      setOpen(false);
      trigger.focus();
    }
  });

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
  }
  document.getElementById("upgradeBtn").addEventListener("click", () => {
    showToast("Upgrade action selected — connect your pricing or checkout page.");
  });
  document.getElementById("followBtn").addEventListener("click", () => {
    showToast("Thanks for your interest! Add your social profile link here.");
  });
})();