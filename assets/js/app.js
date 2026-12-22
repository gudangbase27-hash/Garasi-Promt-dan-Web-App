document.addEventListener("DOMContentLoaded", () => {
  const bodyEl = document.body;
  const protectedContentEl = document.getElementById("protectedContent");
  const protectedFooterEl = document.getElementById("protectedFooter");

  const btnOpenUnlockTop = document.getElementById("btnOpenUnlockTop");
  const topLockIcon = document.getElementById("topLockIcon");
  const topLockLabel = document.getElementById("topLockLabel");
  const btnOpenRequestModalGate = document.getElementById("btnOpenRequestModalGate");

  const unlockModal = document.getElementById("unlockModal");
  const btnCloseUnlockModal = document.getElementById("btnCloseUnlockModal");
  const modalWaLink = document.getElementById("modalWaLink");
  const gateWaLink = document.getElementById("gateWaLink");

  const gateForm = document.getElementById("gateForm");
  const gateCodeInput = document.getElementById("gateCodeInput");
  const gateFeedback = document.getElementById("gateFeedback");

  const modalCodeForm = document.getElementById("modalCodeForm");
  const modalCodeInput = document.getElementById("modalCodeInput");
  const modalFeedback = document.getElementById("modalFeedback");

  const categoryTabsEl = document.getElementById("categoryTabs");
  const carouselTrackEl = document.getElementById("carouselTrack");
  const carouselViewportEl = document.getElementById("carouselViewport");
  const slideCounterEl = document.getElementById("slideCounter");
  const btnPrev = document.getElementById("btnPrev");
  const btnNext = document.getElementById("btnNext");
  const yearNowEl = document.getElementById("yearNow");
  const statTotalKategoriEl = document.getElementById("statTotalKategori");
  const statTotalCardEl = document.getElementById("statTotalCard");

  if (yearNowEl) yearNowEl.textContent = String(new Date().getFullYear());
  if (statTotalKategoriEl) statTotalKategoriEl.textContent = String(KATEGORI_MENU.length);
  if (statTotalCardEl) {
    const totalCards = KATEGORI_MENU.reduce((acc, k) => acc + (k.items?.length || 0), 0);
    statTotalCardEl.textContent = String(totalCards);
  }

  const waUrl = `https://wa.me/${ACCESS_CONFIG.adminPhone}?text=${encodeURIComponent(ACCESS_CONFIG.waMessageTemplate)}`;
  if (modalWaLink) modalWaLink.href = waUrl;
  if (gateWaLink) gateWaLink.href = waUrl;

  async function sha256Hex(input) {
    const normalized = String(input || "").trim().toUpperCase();
    if (window.crypto && window.crypto.subtle) {
      const data = new TextEncoder().encode(normalized);
      const digest = await window.crypto.subtle.digest("SHA-256", data);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    return "";
  }

  function isAccessUnlocked() {
    try {
      return sessionStorage.getItem(ACCESS_CONFIG.storageKey) === ACCESS_CONFIG.codeHash;
    } catch {
      return false;
    }
  }

  function applyAccessState() {
    const unlocked = isAccessUnlocked();
    if (unlocked) {
      bodyEl.classList.remove("is-locked");
      if (protectedContentEl) protectedContentEl.setAttribute("aria-hidden", "false");
      if (protectedFooterEl) protectedFooterEl.setAttribute("aria-hidden", "false");
      if (topLockIcon) topLockIcon.textContent = "🔓";
      if (topLockLabel) topLockLabel.textContent = "KUNCI AKSES";
      renderTabs();
      renderCards();
    } else {
      bodyEl.classList.add("is-locked");
      if (protectedContentEl) protectedContentEl.setAttribute("aria-hidden", "true");
      if (protectedFooterEl) protectedFooterEl.setAttribute("aria-hidden", "true");
      if (carouselTrackEl) carouselTrackEl.innerHTML = "";
      if (topLockIcon) topLockIcon.textContent = "🔒";
      if (topLockLabel) topLockLabel.textContent = "BUKA KUNCI AKSES";
    }
    if (btnOpenUnlockTop) {
      btnOpenUnlockTop.classList.toggle("is-unlocked", unlocked);
    }
  }

  function openUnlockModal() {
    if (!unlockModal) return;
    unlockModal.hidden = false;
    if (modalFeedback) modalFeedback.textContent = "";
    if (modalCodeInput) {
      modalCodeInput.value = "";
      setTimeout(() => modalCodeInput.focus(), 40);
    }
  }

  function closeUnlockModal() {
    if (!unlockModal) return;
    unlockModal.hidden = true;
  }

  if (btnOpenUnlockTop) {
    btnOpenUnlockTop.addEventListener("click", () => {
      if (isAccessUnlocked()) {
        try {
          sessionStorage.removeItem(ACCESS_CONFIG.storageKey);
        } catch {}
        applyAccessState();
      } else {
        openUnlockModal();
      }
    });
  }

  if (btnOpenRequestModalGate) {
    btnOpenRequestModalGate.addEventListener("click", openUnlockModal);
  }
  if (btnCloseUnlockModal) {
    btnCloseUnlockModal.addEventListener("click", closeUnlockModal);
  }
  if (unlockModal) {
    unlockModal.addEventListener("click", (e) => {
      if (e.target === unlockModal) closeUnlockModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && unlockModal && !unlockModal.hidden) {
      closeUnlockModal();
    }
  });

  async function handleVerifyCode(rawCode, feedbackEl) {
    const hash = await sha256Hex(rawCode);
    if (hash && hash === ACCESS_CONFIG.codeHash) {
      try {
        sessionStorage.setItem(ACCESS_CONFIG.storageKey, ACCESS_CONFIG.codeHash);
      } catch {}
      if (feedbackEl) feedbackEl.textContent = "";
      closeUnlockModal();
      applyAccessState();
    } else if (feedbackEl) {
      feedbackEl.textContent = "Kode tidak valid. Silahkan Hubungi Admin Untuk Request Kode.";
    }
  }

  if (gateForm) {
    gateForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await handleVerifyCode(gateCodeInput?.value, gateFeedback);
    });
  }

  if (modalCodeForm) {
    modalCodeForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      await handleVerifyCode(modalCodeInput?.value, modalFeedback);
    });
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
    if (!categoryTabsEl) return;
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
    if (!isAccessUnlocked() || !carouselTrackEl) return;
    const items = getVisibleItems();
    carouselTrackEl.innerHTML = "";

    items.forEach((item, index) => {
      const card = document.createElement("article");
      card.className = "slide-card";
      card.dataset.index = index;

      const cleanBadge = sanitizeBadge(item.badge, item.kategoriNama);
      const thumbMarkup = item.thumbnail
        ? `<img src="${item.thumbnail}" alt="${item.judul}" loading="lazy" />`
        : "";

      const actionMarkup = item.url
        ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="btn-play">
             <span>${item.tombolLabel || "PLAY"}</span>
             <span>&#9654;</span>
           </a>`
        : `<span class="btn-play">${item.tombolLabel || "PLAY"}</span>`;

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
    if (!isAccessUnlocked()) {
      openUnlockModal();
      return;
    }
    activeCategoryId = catId;
    renderTabs();
    renderCards();
  }

  function getStepWidth() {
    const firstCard = carouselTrackEl.querySelector(".slide-card");
    if (!firstCard) return 320;
    return firstCard.offsetWidth + 20;
  }

  function updateCounter() {
    if (!carouselTrackEl || !slideCounterEl) return;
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

  btnPrev?.addEventListener("click", () => {
    carouselViewportEl.scrollBy({ left: -getStepWidth(), behavior: "smooth" });
  });

  btnNext?.addEventListener("click", () => {
    carouselViewportEl.scrollBy({ left: getStepWidth(), behavior: "smooth" });
  });

  carouselViewportEl?.addEventListener("scroll", updateCounter, { passive: true });

  let isDown = false;
  let startX = 0;
  let scrollLeftStart = 0;
  let movedDistance = 0;

  carouselViewportEl?.addEventListener("pointerdown", (e) => {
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
    carouselViewportEl?.classList.remove("is-dragging");
  });

  carouselViewportEl?.addEventListener("pointermove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - carouselViewportEl.offsetLeft;
    const walk = (x - startX) * 1.25;
    movedDistance = Math.abs(walk);
    carouselViewportEl.scrollLeft = scrollLeftStart - walk;
  });

  carouselViewportEl?.addEventListener(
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
    el.addEventListener("click", (e) => {
      if (!isAccessUnlocked()) {
        e.preventDefault();
        openUnlockModal();
        return;
      }
      const targetCat = el.getAttribute("data-nav-filter") || el.getAttribute("data-quick-cat");
      if (targetCat) selectCategory(targetCat);
    });
  });

  applyAccessState();
});
