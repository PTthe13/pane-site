// Scene loops (seamless MP4s rendered by Pane). Loaded only after the page has finished loading, so the still
// images stay the first paint; skipped entirely when the visitor prefers reduced motion.
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return;
  const start = () => {
    document.querySelectorAll("video[data-src]").forEach((v) => {
      v.src = v.dataset.src;
      v.addEventListener("playing", () => v.classList.add("on"), { once: true });
      v.play().catch(() => {});
    });
    document.querySelectorAll("[data-hover-video]").forEach((el) => {
      let v;
      el.addEventListener("mouseenter", () => {
        if (!v) {
          v = document.createElement("video");
          Object.assign(v, { src: el.dataset.hoverVideo, muted: true, loop: true, playsInline: true });
          v.setAttribute("aria-hidden", "true");
          v.className = "hover-video";
          v.addEventListener("playing", () => v.classList.add("on"));
          el.appendChild(v);
        }
        v.play().catch(() => {});
      });
      el.addEventListener("mouseleave", () => { if (v) { v.pause(); v.classList.remove("on"); } });
    });
  };
  if (document.readyState === "complete") start(); else addEventListener("load", start);
})();
