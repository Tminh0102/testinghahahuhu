/**
 * BỘ ĐIỀU KHIỂN CHÍNH (APP CONTROLLER & ROUTER)
 * ---------------------------------------------
 * Kết nối dữ liệu, lưu trữ LocalStorage, mô hình 3D và giao diện người dùng.
 */

window.ChemLabApp = (function () {
  const state = {
    currentView: "home", // "home" | "detail"
    activeElementId: null,
    activeDetailTab: "video",
    sessionQuizAnswers: {},
    elementFilters: {
      search: "",
      category: "all",
      status: "all"
    },
    portfolioSearch: "",
    heroAtomInstance: null,
    detailAtomInstance: null
  };

  function init() {
    initThemeToggle();
    bindStaticEvents();
    initAreasCarousel();
    renderCategoryFilterOptions();
    handleRouteChange();
    window.addEventListener("hashchange", handleRouteChange);
  }

  function bindStaticEvents() {
    // Search & filter cho Section 1 (15 nguyên tố)
    const searchEl = document.getElementById("element-search");
    const catEl = document.getElementById("element-category-filter");
    const statusEl = document.getElementById("element-status-filter");

    if (searchEl) {
      searchEl.addEventListener("input", (e) => {
        state.elementFilters.search = e.target.value;
        renderElementsSection();
      });
    }
    if (catEl) {
      catEl.addEventListener("change", (e) => {
        state.elementFilters.category = e.target.value;
        renderElementsSection();
      });
    }
    if (statusEl) {
      statusEl.addEventListener("change", (e) => {
        state.elementFilters.status = e.target.value;
        renderElementsSection();
      });
    }

    // Search cho Section 2 (6 Portfolio)
    const portfolioSearchEl = document.getElementById("portfolio-search");
    if (portfolioSearchEl) {
      portfolioSearchEl.addEventListener("input", (e) => {
        state.portfolioSearch = e.target.value;
        renderPortfolios();
      });
    }

    // Nút reset tiến độ
    const resetBtn = document.getElementById("btn-reset-progress");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Bạn có chắc muốn đặt lại toàn bộ tiến độ học tập và điểm số đã lưu?")) {
          window.ChemLabStorage.resetAllProgress();
          updateStatsUI();
          if (state.currentView === "detail" && state.activeElementId) {
            renderDetailView();
          } else {
            renderElementsSection();
          }
        }
      });
    }

    // Mobile menu toggle
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileMenu = document.getElementById("mobile-menu");
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener("click", () => {
        mobileMenu.classList.toggle("hidden");
      });
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
      });
    }

    // Lightbox đóng
    const lbClose = document.getElementById("lightbox-close");
    const lbModal = document.getElementById("lightbox-modal");
    if (lbClose && lbModal) {
      lbClose.addEventListener("click", () => lbModal.classList.add("hidden"));
      lbModal.addEventListener("click", (e) => {
        if (e.target === lbModal) lbModal.classList.add("hidden");
      });
    }

    // Portfolio Pop-up Modal đóng khi bấm ra ngoài hoặc Esc
    const pModal = document.getElementById("portfolio-modal");
    if (pModal) {
      pModal.addEventListener("click", (e) => {
        if (e.target === pModal) closePortfolioModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closePortfolioModal();
    });

    // Event delegation toàn trang cho các nút động
    document.addEventListener("click", handleDynamicClick);
  }

  function handleDynamicClick(e) {
    // Mở hồ sơ nguyên tố
    const openElBtn = e.target.closest("[data-open-element]");
    if (openElBtn) {
      const elId = openElBtn.getAttribute("data-open-element");
      window.location.hash = `#${elId}`;
      return;
    }

    // Quay lại bảng 15 nguyên tố
    if (e.target.closest("#btn-back-to-grid")) {
      window.location.hash = "#elements-section";
      return;
    }

    // Chuyển tab trong profile chi tiết
    const tabBtn = e.target.closest("[data-detail-tab]");
    if (tabBtn) {
      state.activeDetailTab = tabBtn.getAttribute("data-detail-tab");
      renderDetailView();
      return;
    }

    // Trả lời câu hỏi trắc nghiệm
    const quizBtn = e.target.closest("[data-quiz-answer]");
    if (quizBtn && state.activeElementId) {
      const qId = quizBtn.getAttribute("data-quiz-answer");
      const selectedIdx = Number(quizBtn.getAttribute("data-option-index"));
      const correctIdx = Number(quizBtn.getAttribute("data-correct-index"));
      const isCorrect = selectedIdx === correctIdx;

      state.sessionQuizAnswers[qId] = { selectedIndex: selectedIdx, isCorrect };
      renderDetailView();
      return;
    }

    // Mở tệp Portfolio (Pop-up)
    const openPortfolioBtn = e.target.closest("[data-open-portfolio]");
    if (openPortfolioBtn) {
      const pId = openPortfolioBtn.getAttribute("data-open-portfolio");
      openPortfolioModal(pId);
      return;
    }

    // Đóng Portfolio Modal
    if (e.target.closest("#portfolio-modal-close")) {
      closePortfolioModal();
      return;
    }

    // Mở Lightbox ảnh
    const lbBtn = e.target.closest("[data-lightbox-src]");
    if (lbBtn) {
      const src = lbBtn.getAttribute("data-lightbox-src");
      const caption = lbBtn.getAttribute("data-lightbox-caption") || "";
      openLightbox(src, caption);
    }
  }

  function handleRouteChange() {
    const hash = window.location.hash || "#home";
    const matchElement = window.ChemLabData.ELEMENTS_DATA.find((el) => `#${el.id}` === hash);

    if (matchElement && matchElement.hasProfile) {
      state.currentView = "detail";
      state.activeElementId = matchElement.id;
      state.activeDetailTab = "video";
      state.sessionQuizAnswers = {};
      showDetailPage();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      state.currentView = "home";
      state.activeElementId = null;
      showHomePage();
      if (hash === "#elements-section" || hash === "#portfolio-section") {
        const target = document.querySelector(hash);
        if (target) {
          setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 50);
        }
      }
    }
  }

  function showHomePage() {
    destroyDetailAtom();
    document.getElementById("home-view").classList.remove("hidden");
    document.getElementById("detail-view").classList.add("hidden");
    renderElementsSection();
    renderPortfolios();
    refreshIcons();
  }

  function showDetailPage() {
    document.getElementById("home-view").classList.add("hidden");
    document.getElementById("detail-view").classList.remove("hidden");
    renderDetailView();
  }

  function renderCategoryFilterOptions() {
    const select = document.getElementById("element-category-filter");
    if (!select) return;
    select.innerHTML = window.ChemLabData.CATEGORIES.map(
      (c) => `<option value="${c.id}">${c.label}</option>`
    ).join("");
  }

  function renderElementsSection() {
    const grid = document.getElementById("elements-grid");
    if (!grid) return;
    grid.innerHTML = window.ChemLabComponents.renderElementsGrid(
      window.ChemLabData.ELEMENTS_DATA,
      state.elementFilters
    );
    refreshIcons();
  }

  function renderPortfolios() {
    const container = document.getElementById("portfolios-grid");
    if (!container) return;
    container.innerHTML = window.ChemLabComponents.renderPortfoliosSection(
      window.ChemLabData.PORTFOLIOS_DATA,
      window.ChemLabData.PORTFOLIO_FIELDS,
      state.portfolioSearch
    );
    refreshIcons();
  }

  function renderDetailView() {
    destroyDetailAtom();
    const container = document.getElementById("detail-view-container");
    if (!container) return;
    const element = window.ChemLabData.ELEMENTS_DATA.find((e) => e.id === state.activeElementId);
    if (!element) return;

    container.innerHTML = window.ChemLabComponents.renderElementDetail(
      element,
      state.activeDetailTab,
      window.ChemLabData.ELEMENTS_DATA,
      state.sessionQuizAnswers
    );
    refreshIcons();

    if (state.activeDetailTab === "atom") {
      initDetailAtom(element);
    }
  }

  function initHeroAtom() {
    const canvas = document.getElementById("hero-atom-canvas");
    if (!canvas) return;
    state.heroAtomInstance = new window.ChemLabAtom3D.Atom3DViewer(canvas, {
      protons: 8,
      neutrons: 8,
      shells: [2, 6],
      showLabels: false,
      zoom: 1.05
    });
  }

  function initDetailAtom(element) {
    const canvas = document.getElementById("detail-atom-canvas");
    if (!canvas) return;
    const atom = element.atomModel;
    const viewer = new window.ChemLabAtom3D.Atom3DViewer(canvas, {
      protons: atom.protons,
      neutrons: atom.neutrons,
      shells: atom.shells,
      showLabels: true
    });
    state.detailAtomInstance = viewer;

    const btnPlay = document.getElementById("atom-btn-play");
    const btnLabels = document.getElementById("atom-btn-labels");
    const btnReset = document.getElementById("atom-btn-reset");
    const btnZoomIn = document.getElementById("atom-btn-zoom-in");
    const btnZoomOut = document.getElementById("atom-btn-zoom-out");
    const zSlider = document.getElementById("atom-z-slider");

    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        const playing = viewer.togglePlay();
        btnPlay.textContent = playing ? "Tạm dừng" : "Tiếp tục";
      });
    }
    if (btnLabels) {
      btnLabels.addEventListener("click", () => viewer.toggleLabels());
    }
    if (btnReset) {
      btnReset.addEventListener("click", () => viewer.resetView());
    }
    if (btnZoomIn) {
      btnZoomIn.addEventListener("click", () => viewer.setZoom(viewer.zoom + 0.15));
    }
    if (btnZoomOut) {
      btnZoomOut.addEventListener("click", () => viewer.setZoom(viewer.zoom - 0.15));
    }
  }

  function destroyDetailAtom() {
    if (state.detailAtomInstance) {
      state.detailAtomInstance.destroy();
      state.detailAtomInstance = null;
    }
  }

  function updateStatsUI() {
    const stats = window.ChemLabStorage.getOverallStats();
    const exploredEl = document.getElementById("stat-explored-count");
    const percentEl = document.getElementById("stat-completion-percent");
    const barEl = document.getElementById("stat-completion-bar");

    if (exploredEl) exploredEl.textContent = `${stats.exploredElements}/${stats.totalElements}`;
    if (percentEl) percentEl.textContent = `${stats.completionPercent}%`;
    if (barEl) barEl.style.width = `${stats.completionPercent}%`;
  }

  function openPortfolioModal(portfolioId) {
    const portfolio = window.ChemLabData.PORTFOLIOS_DATA.find((p) => p.id === portfolioId);
    const modal = document.getElementById("portfolio-modal");
    const content = document.getElementById("portfolio-modal-content");
    if (!portfolio || !modal || !content) return;

    content.innerHTML = window.ChemLabComponents.renderPortfolioModal(
      portfolio,
      window.ChemLabData.PORTFOLIOS_DATA
    );
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    refreshIcons();
  }

  function closePortfolioModal() {
    const modal = document.getElementById("portfolio-modal");
    if (!modal) return;
    modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function openLightbox(src, caption) {
    const modal = document.getElementById("lightbox-modal");
    const img = document.getElementById("lightbox-img");
    const cap = document.getElementById("lightbox-caption");
    if (!modal || !img) return;
    img.src = src;
    if (cap) cap.textContent = caption;
    modal.classList.remove("hidden");
  }

  function initAreasCarousel() {
    const root = document.getElementById("areas-carousel");
    if (!root) return;

    const slides = Array.from(root.querySelectorAll(".areas-slide"));
    const dotsWrap = document.getElementById("areas-carousel-dots");
    const prevBtn = document.getElementById("areas-prev");
    const nextBtn = document.getElementById("areas-next");
    const total = slides.length;
    if (total === 0) return;

    let activeIndex = 0;
    let autoTimer = null;
    let touchStartX = 0;

    // Tạo các chấm điều hướng
    if (dotsWrap) {
      dotsWrap.innerHTML = slides
        .map(
          (_, idx) =>
            `<button type="button" class="h-2.5 rounded-full transition-all duration-300" data-dot-index="${idx}" aria-label="Chuyển tới khu vực ${idx + 1}"></button>`
        )
        .join("");
    }

    const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll("[data-dot-index]")) : [];

    function updatePositions() {
      slides.forEach((slide, idx) => {
        const diff = (idx - activeIndex + total) % total;
        let pos = "hidden-right";
        if (diff === 0) pos = "center";
        else if (diff === 1) pos = "next";
        else if (diff === total - 1) pos = "prev";
        else if (diff > total / 2) pos = "hidden-left";

        slide.setAttribute("data-pos", pos);
        slide.setAttribute("aria-hidden", diff === 0 ? "false" : "true");
      });

      dots.forEach((dot, idx) => {
        const isActive = idx === activeIndex;
        dot.className = isActive
          ? "h-2.5 w-8 rounded-full bg-cyan-600 transition-all duration-300"
          : "h-2.5 w-2.5 rounded-full bg-slate-300 hover:bg-cyan-400 transition-all duration-300";
      });
    }

    function goTo(index) {
      activeIndex = (index + total) % total;
      updatePositions();
    }

    function startAuto() {
      stopAuto();
      autoTimer = window.setInterval(() => {
        goTo(activeIndex + 1);
      }, 3500);
    }

    function stopAuto() {
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goTo(activeIndex - 1);
        startAuto();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goTo(activeIndex + 1);
        startAuto();
      });
    }

    slides.forEach((slide, idx) => {
      slide.addEventListener("click", () => {
        if (idx !== activeIndex) {
          goTo(idx);
          startAuto();
        }
      });
    });

    dots.forEach((dot, idx) => {
      dot.addEventListener("click", () => {
        goTo(idx);
        startAuto();
      });
    });

    root.addEventListener("mouseenter", stopAuto);
    root.addEventListener("mouseleave", startAuto);
    root.addEventListener("focusin", stopAuto);
    root.addEventListener("focusout", startAuto);

    root.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches && e.touches.length > 0) {
          touchStartX = e.touches[0].clientX;
        }
      },
      { passive: true }
    );

    root.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches || e.changedTouches.length === 0) return;
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(deltaX) > 40) {
          goTo(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
          startAuto();
        }
      },
      { passive: true }
    );

    updatePositions();
    startAuto();
  }

  function initThemeToggle() {
    const THEME_KEY = "chemlab_theme";
    const themeBtn = document.getElementById("theme-toggle-btn");
    const moonIcon = document.getElementById("theme-icon-moon");
    const sunIcon = document.getElementById("theme-icon-sun");

    function applyTheme(theme) {
      const isDark = theme === "dark";
      document.documentElement.classList.toggle("dark", isDark);
      if (moonIcon) moonIcon.classList.toggle("hidden", isDark);
      if (sunIcon) sunIcon.classList.toggle("hidden", !isDark);
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (_) {}
    }

    let savedTheme = "light";
    try {
      savedTheme = localStorage.getItem(THEME_KEY) || "light";
    } catch (_) {}
    applyTheme(savedTheme);

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const nextTheme = document.documentElement.classList.contains("dark") ? "light" : "dark";
        applyTheme(nextTheme);
      });
    }
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  return { init };
})();

document.addEventListener("DOMContentLoaded", () => {
  window.ChemLabApp.init();
});
