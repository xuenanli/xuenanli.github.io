document.querySelectorAll(".course-sections").forEach((sections) => {
  const trigger = sections.querySelector("summary");
  const panel = sections.querySelector("nav");
  const maxVisible = 10;
  let hovering = false;

  sections.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse") return;
    hovering = true;
    sections.open = true;
  });

  sections.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "mouse") return;
    hovering = false;
    sections.open = false;
  });

  // A mouse click follows hover. Keep the native toggle for taps and keyboard activation.
  trigger.addEventListener("click", (event) => {
    if (hovering && sections.open && event.detail) event.preventDefault();
  });

  function fitPanel() {
    if (!sections.open) return;
    const { top, bottom } = trigger.getBoundingClientRect();
    const header = document.querySelector(".navbar.fixed-top");
    const footer = document.querySelector("footer.fixed-bottom");
    const above = top - (header ? header.offsetHeight : 0) - 8;
    const below = window.innerHeight - bottom - (footer ? footer.offsetHeight : 0) - 8;
    // Measure the actual rows so long section titles can wrap.
    const firstHidden = panel.children[maxVisible];
    const rowsHeight = firstHidden ? firstHidden.offsetTop : panel.scrollHeight;
    const height = rowsHeight + panel.offsetHeight - panel.clientHeight;
    const openAbove = below < height && above > below;
    sections.classList.toggle("open-above", openAbove);
    panel.style.maxHeight = Math.max(0, Math.min(height, openAbove ? above : below)) + "px";
  }

  sections.addEventListener("toggle", fitPanel);
  window.addEventListener("resize", fitPanel);
  window.addEventListener("scroll", fitPanel, { passive: true });

  sections.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !sections.contains(event.relatedTarget)) sections.open = false;
  });

  document.addEventListener("pointerdown", (event) => {
    if (!sections.contains(event.target)) sections.open = false;
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !sections.open) return;
    if (sections.contains(document.activeElement)) trigger.focus();
    sections.open = false;
  });
});
