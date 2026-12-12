(() => {
  const dialog = document.getElementById("threatTipDialog");
  const tipText = document.getElementById("threatTipText");
  if (!dialog || !tipText) return;

  document.querySelectorAll("[data-tip]").forEach(button => {
    button.addEventListener("click", () => {
      tipText.textContent = button.dataset.tip;
      dialog.showModal();
    });
  });
  if (window.CS && typeof window.CS.wireDialog === "function") {
    window.CS.wireDialog(dialog);
  } else {
    dialog.querySelectorAll("[data-close]").forEach(button =>
      button.addEventListener("click", () => dialog.close())
    );
  }
})();
