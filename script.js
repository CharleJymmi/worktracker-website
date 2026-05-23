const revealItems = document.querySelectorAll("[data-reveal]");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const heroStage = document.querySelector(".hero-stage");

if (heroStage) {
  heroStage.addEventListener("pointermove", (event) => {
    const bounds = heroStage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroStage.style.setProperty("--tilt-x", `${x * 12}px`);
    heroStage.style.setProperty("--tilt-y", `${y * 12}px`);
  });

  heroStage.addEventListener("pointerleave", () => {
    heroStage.style.setProperty("--tilt-x", "0px");
    heroStage.style.setProperty("--tilt-y", "0px");
  });
}
