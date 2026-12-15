(() => {
  "use strict";

  const gallery = document.querySelector("[data-project-gallery]");
  if (!gallery) return;

  const filters = gallery.querySelector(".project-filters");
  const buttons = [...filters.querySelectorAll("[data-project-filter]")];
  const photos = [...gallery.querySelectorAll(".project-photo")];
  const count = gallery.querySelector("[data-project-count]");
  const viewer = gallery.querySelector(".project-viewer");
  const title = viewer.querySelector("h3");
  const image = viewer.querySelector("img");
  const position = viewer.querySelector("[data-project-position]");
  let visible = photos;
  let active = 0;
  let trigger;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.projectFilter;
      buttons.forEach((candidate) => {
        candidate.setAttribute("aria-pressed", String(candidate === button));
      });
      visible = photos.filter((photo) => {
        photo.hidden = category !== "all" && photo.dataset.projectCategory !== category;
        return !photo.hidden;
      });
      count.textContent = `${visible.length} project photos`;
    });
  });
  filters.hidden = false;

  if (typeof viewer.showModal !== "function") return;

  function show(index) {
    active = (index + visible.length) % visible.length;
    const photo = visible[active];
    title.textContent = photo.querySelector("span").textContent;
    image.alt = photo.querySelector("img").alt;
    image.src = photo.href;
    position.textContent = `Photo ${active + 1} of ${visible.length}`;
  }

  photos.forEach((photo) => {
    photo.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = photo;
      show(visible.indexOf(photo));
      viewer.showModal();
    });
  });

  viewer.querySelector("[data-project-previous]").addEventListener("click", () => show(active - 1));
  viewer.querySelector("[data-project-next]").addEventListener("click", () => show(active + 1));
  viewer.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    show(active + (event.key === "ArrowLeft" ? -1 : 1));
  });
  viewer.addEventListener("close", () => {
    image.removeAttribute("src");
    trigger?.focus({ preventScroll: true });
  });
})();
