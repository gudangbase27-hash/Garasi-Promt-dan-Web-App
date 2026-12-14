document.addEventListener("DOMContentLoaded", () => {
  const categoryTabsEl = document.getElementById("categoryTabs");
  const carouselTrackEl = document.getElementById("carouselTrack");
  const carouselViewportEl = document.getElementById("carouselViewport");
  const slideCounterEl = document.getElementById("slideCounter");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const yearNowEl = document.getElementById("yearNow");
  const statTotalKategoriEl = document.getElementById("statTotalKategori");

  if (yearNowEl) {
    yearNowEl.textContent = new Date().getFullYear();
  }
  if (statTotalKategoriEl) {
    statTotalKategoriEl.textContent = `${KATEGORI_MENU.length} Kategori`;
  }

  let activeCategoryId = KATEGORI_MENU[0]?.id || "game";

  function sanitizeBadge(rawBadge, fallbackCategoryName) {
    const base = String(rawBadge || fallbackCategoryName || "");
    return base
      .replace(/\s*[•·|/-]?\s*1\s*:\s*1\s*/gi, " ")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function renderTabs() {
    categoryTabsEl.innerHTML = "";

    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = `cat-tab ${activeCategoryId === "all" ? "active" : ""}`;
    allBtn.textContent = "Semua Menu";
    allBtn.addEventListener("click", () => selectCategory("all"));
    categoryTabsEl.appendChild(allBtn);

    KATEGORI_MENU.forEach((kat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cat-tab ${activeCategoryId === kat.id ? "active" : ""}`;
      btn.textContent = kat.nama;
      btn.addEventListener("click", () => selectCategory(kat.id));
      categoryTabsEl.appendChild(btn);
    });
  }

  function getVisibleItems() {
    if (activeCategoryId === "all") {
      return KATEGORI_MENU.flatMap((k) =>
        k.items.map((item) => ({ ...item, kategoriNama: k.nama }))
      );
    }
    const found = KATEGORI_MENU.find((k) => k.id === activeCategoryId);
    return found
      ? found.items.map((item) => ({ ...item, kategoriNama: found.nama }))
      : [];
  }

  function renderCards() {
    const items = getVisibleItems();
    carouselTrackEl.innerHTML = "";

    items.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = `slide-card ${item.theme === "obsidian" ? "theme-obsidian" : ""}`;
      card.dataset.index = index;

      const cleanBadge = sanitizeBadge(item.badge, item.kategoriNama);
      const hasImage = Boolean(item.thumbnail);
      const thumbMarkup = hasImage
        ? `<img src="${item.thumbnail}" alt="${item.judul}" loading="lazy" />`
        : `<div class="thumb-fallback">
             <span style="font-size:0.74rem;font-weight:700;letter-spacing:0.06em;color:#ddf85a;">${item.fallbackCode || "MODUL"}</span>
             <p style="font-size:0.84rem;line-height:1.45;color:#cbd8ea;">${item.fallbackNote || item.subjudul}</p>
           </div>`;

      const hasUrl = Boolean(item.url);
      const actionMarkup = hasUrl
        ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-play">
             <span>${item.tombolLabel || "PLAY"}</span>
             <span>&#9654;</span>
           </a>`
        : `<span class="btn-play is-soon">${item.tombolLabel || "SEGERA HADIR"}</span>`;

      card.innerHTML = `
        <div class="card-thumb-frame">
          <span class="thumb-badge">${cleanBadge}</span>
          ${thumbMarkup}
        </div>
        <div class="card-body">
          <div>
            <div class="card-meta">${item.subjudul}</div>
            <h3 class="card-title">${item.judul}</h3>
          </div>
          <div class="card-footer-action">
            ${actionMarkup}
          </div>
        </div>
      `;

      carouselTrackEl.appendChild(card);
    });

    carouselViewportEl.scrollTo({ left: 0, behavior: "auto" });
    updateCounter();
  }

  function selectCategory(catId) {
    activeCategoryId = catId;
    renderTabs();
    renderCards();
  }

  function getStepWidth() {
    const firstCard = carouselTrackEl.querySelector(".slide-card");
    if (!firstCard) return 320;
    return firstCard.offsetWidth + 22;
  }

  function updateCounter() {
    const cards = carouselTrackEl.querySelectorAll(".slide-card");
    const total = cards.length;
    if (total === 0) {
      slideCounterEl.textContent = "00 / 00";
      return;
    }
    const step = getStepWidth();
    const currentIdx = Math.min(
      total,
      Math.max(1, Math.round(carouselViewportEl.scrollLeft / step) + 1)
    );
    slideCounterEl.textContent = `${String(currentIdx).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  }

  btnPrev.addEventListener("click", () => {
    carouselViewportEl.scrollBy({ left: -getStepWidth(), behavior: "smooth" });
  });

  btnNext.addEventListener("click", () => {
    carouselViewportEl.scrollBy({ left: getStepWidth(), behavior: "smooth" });
  });

  carouselViewportEl.addEventListener("scroll", updateCounter, { passive: true });

  let isDown = false;
  let startX = 0;
  let scrollLeftStart = 0;
  let movedDistance = 0;

  carouselViewportEl.addEventListener("pointerdown", (e) => {
    if (e.target.closest("a, button")) return;
    isDown = true;
    movedDistance = 0;
    startX = e.pageX - carouselViewportEl.offsetLeft;
    scrollLeftStart = carouselViewportEl.scrollLeft;
    carouselViewportEl.classList.add("is-dragging");
  });

  window.addEventListener("pointerup", () => {
    if (!isDown) return;
    isDown = false;
    carouselViewportEl.classList.remove("is-dragging");
  });

  carouselViewportEl.addEventListener("pointermove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carouselViewportEl.offsetLeft;
    const walk = (x - startX) * 1.25;
    movedDistance = Math.abs(walk);
    carouselViewportEl.scrollLeft = scrollLeftStart - walk;
  });

  carouselViewportEl.addEventListener(
    "click",
    (e) => {
      if (movedDistance > 8) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true
  );

  document.querySelectorAll("[data-nav-filter], [data-quick-cat]").forEach((el) => {
    el.addEventListener("click", () => {
      const targetCat = el.getAttribute("data-nav-filter") || el.getAttribute("data-quick-cat");
      if (targetCat) selectCategory(targetCat);
    });
  });

  renderTabs();
  renderCards();
});
