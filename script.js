/* Header gets darker once you scroll; portfolio category filters */
(function () {
  const header = document.querySelector(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const filters = document.querySelectorAll(".filter");
  const categories = document.querySelectorAll(".category");
  filters.forEach(btn => {
    btn.addEventListener("click", () => {
      filters.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const pick = btn.dataset.filter;
      categories.forEach(cat => {
        cat.style.display = (pick === "all" || cat.id === pick) ? "" : "none";
      });
    });
  });
})();
