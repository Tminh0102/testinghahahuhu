/**
 * QUẢN LÝ TIẾN ĐỘ HỌC TẬP VỚI LOCALSTORAGE
 * -----------------------------------------
 * Lưu trữ:
 * - Các khu vực đã khám phá cho từng nguyên tố (video, gallery, atom, experiment, quiz)
 * - Kết quả làm bài trắc nghiệm (điểm, câu trả lời đã chọn)
 * - Thống kê tổng quan (tổng điểm, % hoàn thành, số nguyên tố đã hoàn thành)
 */

window.ChemLabStorage = (function () {
  const STORAGE_KEY = "chemlab_thpt_progress_v1";
  const SECTIONS = ["video", "gallery", "atom", "experiment", "quiz"];

  function getDefaultState() {
    return {
      elements: {}, // { [elementId]: { visitedSections: [], quizResults: { [qId]: { selectedIndex, isCorrect } } } }
      updatedAt: null
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      return {
        elements: parsed.elements || {},
        updatedAt: parsed.updatedAt || null
      };
    } catch (err) {
      console.warn("Không thể đọc LocalStorage:", err);
      return getDefaultState();
    }
  }

  function saveState(state) {
    try {
      state.updatedAt = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Không thể lưu LocalStorage:", err);
    }
  }

  function ensureElementRecord(state, elementId) {
    if (!state.elements[elementId]) {
      state.elements[elementId] = {
        visitedSections: [],
        quizResults: {}
      };
    }
    return state.elements[elementId];
  }

  function markSectionVisited(elementId, sectionKey) {
    if (!SECTIONS.includes(sectionKey)) return;
    const state = loadState();
    const record = ensureElementRecord(state, elementId);
    if (!record.visitedSections.includes(sectionKey)) {
      record.visitedSections.push(sectionKey);
      saveState(state);
    }
  }

  function saveQuizAnswer(elementId, questionId, selectedIndex, isCorrect) {
    const state = loadState();
    const record = ensureElementRecord(state, elementId);
    record.quizResults[questionId] = {
      selectedIndex,
      isCorrect
    };
    if (!record.visitedSections.includes("quiz")) {
      record.visitedSections.push("quiz");
    }
    saveState(state);
    return getOverallStats();
  }

  function getElementProgress(elementId) {
    const state = loadState();
    const record = state.elements[elementId] || { visitedSections: [], quizResults: {} };
    const visitedCount = record.visitedSections.length;
    const totalSections = SECTIONS.length;
    const percent = Math.round((visitedCount / totalSections) * 100);

    const quizEntries = Object.values(record.quizResults || {});
    const correctCount = quizEntries.filter((q) => q.isCorrect).length;
    const answeredCount = quizEntries.length;

    return {
      visitedSections: record.visitedSections,
      visitedCount,
      totalSections,
      percent,
      isCompleted: visitedCount === totalSections,
      quizResults: record.quizResults || {},
      correctCount,
      answeredCount
    };
  }

  function getOverallStats() {
    const elements = window.ChemLabData.ELEMENTS_DATA;
    const state = loadState();

    let totalCorrect = 0;
    let totalAnswered = 0;
    let exploredElements = 0;
    let completedElements = 0;

    elements.forEach((el) => {
      const rec = state.elements[el.id];
      if (!rec) return;

      if (rec.visitedSections && rec.visitedSections.length > 0) {
        exploredElements += 1;
      }
      if (rec.visitedSections && rec.visitedSections.length >= SECTIONS.length) {
        completedElements += 1;
      }

      const results = Object.values(rec.quizResults || {});
      results.forEach((r) => {
        totalAnswered += 1;
        if (r.isCorrect) {
          totalCorrect += 1;
        }
      });
    });

    const maxPossibleSections = elements.length * SECTIONS.length;
    const totalVisitedSections = elements.reduce((acc, el) => {
      const rec = state.elements[el.id];
      return acc + (rec && rec.visitedSections ? rec.visitedSections.length : 0);
    }, 0);

    const completionPercent =
      maxPossibleSections > 0 ? Math.round((totalVisitedSections / maxPossibleSections) * 100) : 0;

    return {
      totalElements: elements.length,
      exploredElements,
      completedElements,
      totalCorrect,
      totalAnswered,
      completionPercent
    };
  }

  function resetAllProgress() {
    localStorage.removeItem(STORAGE_KEY);
    return getOverallStats();
  }

  return {
    SECTIONS,
    markSectionVisited,
    saveQuizAnswer,
    getElementProgress,
    getOverallStats,
    resetAllProgress
  };
})();
