/**
 * CÁC THÀNH PHẦN GIAO DIỆN (COMPONENTS)
 * -------------------------------------
 * Tách biệt rõ ràng từng khối giao diện để dễ bảo trì và mở rộng.
 */

window.ChemLabComponents = (function () {
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 1. Bảng tuần hoàn 4 chu kì đầu (Section 1: Nguyên tố quanh ta)
  function renderElementsGrid(elements, filters) {
    const { search, category } = filters;
    const keyword = (search || "").trim().toLowerCase();
    const isFiltering = Boolean(keyword) || (category && category !== "all");

    const groupHeaders = [
      "1\nIA", "2\nIIA", "3\nIIIB", "4\nIVB", "5\nVB", "6\nVIB",
      "7\nVIIB", "8\nVIIIB", "9\nVIIIB", "10\nVIIIB", "11\nIB", "12\nIIB",
      "13\nIIIA", "14\nIVA", "15\nVA", "16\nVIA", "17\nVIIA", "18\nVIIIA"
    ];

    const typeStyles = {
      "phi-kim": {
        bg: "bg-cyan-50/70 border-cyan-200/80 text-cyan-950",
        activeBg: "bg-cyan-100 border-2 border-cyan-500 text-cyan-950 shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-300/50 -translate-y-0.5",
        dotColor: "bg-cyan-600",
        zColor: "text-cyan-700"
      },
      "khi-hiem": {
        bg: "bg-violet-50/70 border-violet-200/80 text-violet-950",
        activeBg: "bg-violet-100 border-2 border-violet-500 text-violet-950 shadow-lg shadow-violet-500/25 ring-2 ring-violet-300/50 -translate-y-0.5",
        dotColor: "bg-violet-600",
        zColor: "text-violet-700"
      },
      "a-kim": {
        bg: "bg-sky-50/70 border-sky-200/80 text-sky-950",
        activeBg: "bg-sky-100 border-2 border-blue-500 text-blue-950 shadow-lg shadow-blue-500/25 ring-2 ring-sky-300/50 -translate-y-0.5",
        dotColor: "bg-blue-600",
        zColor: "text-blue-700"
      },
      "kim-loai": {
        bg: "bg-amber-50/70 border-amber-200/80 text-amber-950",
        activeBg: "bg-amber-100 border-2 border-amber-500 text-amber-950 shadow-lg shadow-amber-500/25 ring-2 ring-amber-300/50 -translate-y-0.5",
        dotColor: "bg-amber-600",
        zColor: "text-amber-800"
      }
    };

    const headersHtml = groupHeaders
      .map((label, idx) => {
        const [num, roman] = label.split("\n");
        return `
          <div style="grid-column: ${idx + 2}; grid-row: 1;" class="text-center pb-1.5 select-none">
            <div class="text-[10px] font-bold text-slate-400 leading-none">${num}</div>
            <div class="text-[11px] font-extrabold text-slate-600 mt-0.5">${roman}</div>
          </div>
        `;
      })
      .join("");

    const periodLabelsHtml = [1, 2, 3, 4]
      .map(
        (p) => `
        <div style="grid-column: 1; grid-row: ${p + 1};" class="flex items-center justify-center text-[11px] font-extrabold text-slate-400 select-none pr-1">
          CK ${p}
        </div>
      `
      )
      .join("");

    const cellsHtml = elements
      .map((el) => {
        const matchSearch =
          !keyword ||
          el.name.toLowerCase().includes(keyword) ||
          el.symbol.toLowerCase().includes(keyword) ||
          String(el.z) === keyword ||
          el.categoryLabel.toLowerCase().includes(keyword);

        let matchCat = true;
        if (category === "has-profile") matchCat = el.hasProfile;
        else if (category && category !== "all") matchCat = el.type === category;

        const isMatch = matchSearch && matchCat;
        const dimClass = isFiltering && !isMatch ? "opacity-25 scale-[0.97]" : "opacity-100";
        const style = typeStyles[el.type] || typeStyles["kim-loai"];

        const gridPos = `grid-column: ${el.col + 1}; grid-row: ${el.period + 1};`;

        if (el.hasProfile) {
          return `
            <button
              type="button"
              data-open-element="${escapeHtml(el.id)}"
              style="${gridPos}"
              title="${escapeHtml(el.name)} (${escapeHtml(el.symbol)}) — Nhấn để mở profile 5 khu vực"
              class="element-tile group relative text-left rounded-xl p-2 border-2 ${style.activeBg} ${dimClass} focus:outline-none focus:ring-4 focus:ring-cyan-200 cursor-pointer flex flex-col justify-between min-h-[76px] transition-all"
            >
              <div class="flex items-center justify-between gap-1 w-full">
                <span class="text-[10px] font-extrabold ${style.zColor}">${el.z}</span>
                <span class="w-2 h-2 rounded-full ${style.dotColor} ring-2 ring-white" title="Đã có profile"></span>
              </div>
              <div class="text-center my-0.5">
                <div class="text-base sm:text-lg font-extrabold leading-none tracking-tight">${escapeHtml(el.symbol)}</div>
                <div class="text-[10px] font-medium opacity-95 truncate mt-1">${escapeHtml(el.name)}</div>
              </div>
            </button>
          `;
        }

        return `
          <div
            style="${gridPos}"
            title="${escapeHtml(el.name)} (${escapeHtml(el.symbol)}, Z=${el.z}) — ${escapeHtml(el.categoryLabel)}"
            class="relative text-left rounded-xl p-2 border ${style.bg} ${dimClass} flex flex-col justify-between min-h-[76px] select-none transition-all"
          >
            <div class="flex items-center justify-between w-full">
              <span class="text-[10px] font-bold ${style.zColor}">${el.z}</span>
            </div>
            <div class="text-center my-0.5">
              <div class="text-base sm:text-lg font-extrabold leading-none tracking-tight">${escapeHtml(el.symbol)}</div>
              <div class="text-[10px] font-medium opacity-75 truncate mt-1">${escapeHtml(el.name)}</div>
            </div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="space-y-4">
        <!-- Chú thích màu sắc & trạng thái hồ sơ -->
        <div class="flex flex-wrap items-center justify-between gap-3 text-xs bg-slate-50 rounded-2xl px-4 py-3 border border-slate-200/80">
          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-flex items-center gap-1.5 text-slate-600">
              <span class="w-3 h-3 rounded bg-amber-100 border border-amber-300 inline-block"></span> Kim loại
            </span>
            <span class="inline-flex items-center gap-1.5 text-slate-600">
              <span class="w-3 h-3 rounded bg-sky-100 border border-sky-300 inline-block"></span> Á kim
            </span>
            <span class="inline-flex items-center gap-1.5 text-slate-600">
              <span class="w-3 h-3 rounded bg-cyan-100 border border-cyan-300 inline-block"></span> Phi kim
            </span>
            <span class="inline-flex items-center gap-1.5 text-slate-600">
              <span class="w-3 h-3 rounded bg-violet-100 border border-violet-300 inline-block"></span> Khí hiếm
            </span>
          </div>
          <span class="text-[11px] text-slate-500">Chu kì 1 – 4 (Z = 1 đến Z = 36)</span>
        </div>

        <!-- Bảng tuần hoàn 18 cột -->
        <div class="overflow-x-auto pb-2">
          <div
            class="grid gap-1.5 min-w-[980px]"
            style="grid-template-columns: 38px repeat(18, minmax(0, 1fr));"
          >
            ${headersHtml}
            ${periodLabelsHtml}
            ${cellsHtml}
          </div>
        </div>
      </div>
    `;
  }

  // 2. Render Profile chi tiết nguyên tố (5 khu vực khám phá)
  function renderElementDetail(element, activeTab, allElements, sessionAnswers) {
    const availableElements = allElements.filter((e) => e.hasProfile);
    const currentIndex = availableElements.findIndex((e) => e.id === element.id);
    const prevEl = currentIndex > 0 ? availableElements[currentIndex - 1] : null;
    const nextEl = currentIndex < availableElements.length - 1 ? availableElements[currentIndex + 1] : null;

    const tabs = [
      { id: "video", label: "1. Video 30–60s", icon: "play-circle" },
      { id: "gallery", label: "2. Hình ảnh ứng dụng", icon: "images" },
      { id: "atom", label: "3. Mô hình nguyên tử", icon: "atom" },
      { id: "experiment", label: "4. Thí nghiệm", icon: "flask-conical" },
      { id: "quiz", label: "5. Câu hỏi tương tác", icon: "help-circle" }
    ];

    const tabsHtml = tabs
      .map((t) => {
        const isActive = activeTab === t.id;
        return `
          <button
            type="button"
            data-detail-tab="${t.id}"
            class="w-full flex items-center justify-center gap-2 px-3 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer border whitespace-nowrap ${
              isActive
                ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white border-transparent shadow-md"
                : "bg-white text-slate-700 border-slate-200 hover:border-cyan-400 hover:bg-sky-50"
            }"
          >
            <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i>
            <span>${t.label}</span>
          </button>
        `;
      })
      .join("");

    let contentHtml = "";
    if (activeTab === "video") contentHtml = renderVideoSection(element);
    else if (activeTab === "gallery") contentHtml = renderGallerySection(element);
    else if (activeTab === "atom") contentHtml = renderAtomSection(element);
    else if (activeTab === "experiment") contentHtml = renderExperimentSection(element);
    else if (activeTab === "quiz") contentHtml = renderQuizSection(element, sessionAnswers);

    return `
      <div class="fade-in-up space-y-6">
        <!-- Thanh điều hướng trên cùng -->
        <div class="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            id="btn-back-to-grid"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:text-blue-700 hover:border-blue-300 font-semibold text-sm shadow-sm cursor-pointer transition-colors"
          >
            <i data-lucide="arrow-left" class="w-4 h-4"></i>
            Quay lại bảng tuần hoàn
          </button>

          <div class="flex items-center gap-2">
            ${
              prevEl
                ? `<button type="button" data-open-element="${escapeHtml(prevEl.id)}" class="p-2 rounded-xl bg-white border border-slate-200 hover:border-cyan-400 text-slate-700 cursor-pointer" title="Nguyên tố trước"><i data-lucide="chevron-left" class="w-5 h-5"></i></button>`
                : ""
            }
            ${
              nextEl
                ? `<button type="button" data-open-element="${escapeHtml(nextEl.id)}" class="p-2 rounded-xl bg-white border border-slate-200 hover:border-cyan-400 text-slate-700 cursor-pointer" title="Nguyên tố tiếp theo"><i data-lucide="chevron-right" class="w-5 h-5"></i></button>`
                : ""
            }
          </div>
        </div>

        <!-- Header thẻ profile nguyên tố -->
        <div class="rounded-3xl bg-gradient-to-br from-blue-700 via-sky-600 to-cyan-500 text-white p-6 md:p-8 shadow-xl relative overflow-hidden">
          <div class="absolute -right-10 -top-10 w-52 h-52 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
          <div class="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div class="flex items-center gap-5">
              <div class="w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white/15 backdrop-blur border border-white/30 flex flex-col items-center justify-center shrink-0 shadow-inner">
                <span class="text-xs font-semibold text-cyan-100">Ô ${String(element.slotNumber).padStart(2, "0")}</span>
                <span class="text-3xl md:text-4xl font-extrabold tracking-tight">${escapeHtml(element.symbol)}</span>
              </div>
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-1">
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-slate-900">
                    Profile nguyên tố
                  </span>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-medium bg-white/20 text-white">
                    ${escapeHtml(element.categoryLabel)}
                  </span>
                </div>
                <h1 class="text-2xl md:text-3xl font-extrabold">${escapeHtml(element.name)}</h1>
                <p class="text-sm text-cyan-100 mt-1">
                  ${escapeHtml(element.atomicNumberLabel)} • ${escapeHtml(element.atomicMassLabel)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- 5 Tab Khu vực khám phá -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          ${tabsHtml}
        </div>

        <!-- Nội dung khu vực đang chọn -->
        <div class="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 md:p-8">
          ${contentHtml}
        </div>
      </div>
    `;
  }

  // Khu vực 1: VIDEO 30-60 GIÂY
  function renderVideoSection(element) {
    const v = element.video;
    const hasVideoUrl = Boolean(v.url && v.url.trim());

    return `
      <div class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-cyan-600">Khu vực 1 / 5</span>
            <h2 class="text-2xl font-bold text-slate-900 mt-0.5">Video 30–60 giây giới thiệu nguyên tố</h2>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-blue-700 border border-sky-200">
              <i data-lucide="clock" class="w-3.5 h-3.5"></i> Thời lượng chuẩn: ${escapeHtml(v.duration)}
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          ${
            hasVideoUrl
              ? `<div class="lg:col-span-7">
                  <div class="aspect-video rounded-2xl overflow-hidden bg-slate-900 shadow-md">
                    <iframe class="w-full h-full" src="${escapeHtml(v.url)}" allow="autoplay; fullscreen" allowfullscreen></iframe>
                  </div>
                </div>`
              : ""
          }

          <div class="${hasVideoUrl ? "lg:col-span-5" : "lg:col-span-12"} space-y-4">
            <div class="p-4 rounded-2xl bg-sky-50 border border-sky-100">
              <h4 class="text-sm font-bold text-blue-800 flex items-center gap-2 mb-1.5">
                <i data-lucide="file-text" class="w-4 h-4"></i> Tóm tắt nội dung video
              </h4>
              <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(v.summary)}</p>
            </div>

            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div>
                <span class="text-xs font-bold uppercase text-cyan-700">Vai trò</span>
                <p class="text-sm text-slate-700 mt-0.5">${escapeHtml(v.role)}</p>
              </div>
              <div class="border-t border-slate-200 pt-2.5">
                <span class="text-xs font-bold uppercase text-blue-700">Đặc điểm nổi bật</span>
                <p class="text-sm text-slate-700 mt-0.5">${escapeHtml(v.characteristics)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Khu vực 2: HÌNH ẢNH ỨNG DỤNG
  function renderGallerySection(element) {
    const cards = element.gallery
      .map(
        (item, idx) => `
        <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow flex flex-col">
          ${
            item.imageUrl
              ? `<button type="button" data-lightbox-src="${escapeHtml(item.imageUrl)}" data-lightbox-caption="${escapeHtml(item.caption)}" class="aspect-[4/3] w-full overflow-hidden bg-slate-100 cursor-zoom-in">
                  <img src="${escapeHtml(item.imageUrl)}" alt="${escapeHtml(item.title)}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </button>`
              : `<div class="aspect-[4/3] bg-gradient-to-br from-sky-50 via-cyan-50 to-amber-50 flex flex-col items-center justify-center p-4 text-center border-b border-slate-200">
                  <div class="w-12 h-12 rounded-xl bg-white shadow-sm border border-sky-100 flex items-center justify-center text-cyan-600 mb-2">
                    <i data-lucide="image" class="w-6 h-6"></i>
                  </div>
                  <span class="text-xs font-bold text-slate-600">Khung ảnh ứng dụng #${idx + 1}</span>
                  <span class="text-[11px] text-slate-400 mt-0.5">Chờ bổ sung hình ảnh thực tế</span>
                </div>`
          }
          <div class="p-4 flex-1 flex flex-col justify-between">
            <div>
              <h3 class="font-bold text-slate-900 text-sm">${escapeHtml(item.title)}</h3>
              <p class="text-xs text-slate-600 mt-1.5 leading-relaxed">${escapeHtml(item.caption)}</p>
            </div>
          </div>
        </div>
      `
      )
      .join("");

    return `
      <div class="space-y-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-cyan-600">Khu vực 2 / 5</span>
          <h2 class="text-2xl font-bold text-slate-900 mt-0.5">Hình ảnh ứng dụng trong đời sống & sản phẩm</h2>
          <p class="text-sm text-slate-500 mt-1">Hình ảnh nguyên tố trong tự nhiên, sản phẩm chứa nguyên tố và chú thích giải thích ứng dụng.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          ${cards}
        </div>
      </div>
    `;
  }

  // Khu vực 3: MÔ HÌNH NGUYÊN TỬ 3D
  function renderAtomSection(element) {
    const atom = element.atomModel;
    const totalElectrons = atom.shells.reduce((a, b) => a + b, 0);

    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-cyan-600">Khu vực 3 / 5</span>
            <h2 class="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">Mô hình nguyên tử 3D tương tác</h2>
            <p class="text-xs sm:text-sm text-slate-500 mt-0.5">Kéo chuột hoặc chạm để xoay 360°, cuộn chuột để phóng to/thu nhỏ.</p>
          </div>
          <div class="flex flex-wrap gap-2 text-xs font-semibold">
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
              <span class="w-2.5 h-2.5 rounded-full bg-orange-500"></span> Proton (+): <strong id="atom-p-display">${atom.protons}</strong>
            </span>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              <span class="w-2.5 h-2.5 rounded-full bg-blue-600"></span> Neutron: <strong id="atom-n-display">${atom.neutrons}</strong>
            </span>
            <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 border border-cyan-200">
              <span class="w-2.5 h-2.5 rounded-full bg-cyan-500"></span> Electron (-): <strong id="atom-e-display">${totalElectrons}</strong>
            </span>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-8 relative rounded-2xl bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 overflow-hidden border border-slate-800 h-[310px] sm:h-[340px] shadow-inner">
            <canvas id="detail-atom-canvas" class="w-full h-full block cursor-grab active:cursor-grabbing"></canvas>
            <div class="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div class="flex items-center gap-1.5 pointer-events-auto">
                <button type="button" id="atom-btn-play" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold backdrop-blur cursor-pointer">
                  Tạm dừng
                </button>
                <button type="button" id="atom-btn-labels" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold backdrop-blur cursor-pointer">
                  Ẩn/Hiện nhãn lớp
                </button>
                <button type="button" id="atom-btn-reset" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white text-xs font-semibold backdrop-blur cursor-pointer">
                  Đặt lại góc nhìn
                </button>
              </div>
              <div class="flex items-center gap-1 pointer-events-auto">
                <button type="button" id="atom-btn-zoom-out" class="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold backdrop-blur cursor-pointer">-</button>
                <button type="button" id="atom-btn-zoom-in" class="w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold backdrop-blur cursor-pointer">+</button>
              </div>
            </div>
          </div>

          <div class="lg:col-span-4 flex flex-col justify-between gap-4 bg-slate-50 rounded-2xl p-5 border border-slate-200">
            <div class="space-y-4">
              <h3 class="font-bold text-slate-900 flex items-center gap-2">
                <i data-lucide="sliders-horizontal" class="w-4 h-4 text-blue-600"></i>
                Phân bố lớp Electron
              </h3>
              <div class="flex flex-wrap gap-2">
                ${atom.shells
                  .map(
                    (count, idx) => `
                  <div class="px-3 py-2 rounded-xl bg-white border border-cyan-200 text-center min-w-[68px]">
                    <div class="text-[11px] font-bold text-cyan-700">Lớp ${idx + 1}</div>
                    <div class="text-lg font-extrabold text-slate-900">${count}e⁻</div>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </div>

            <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
              <strong>Ghi chú:</strong> ${escapeHtml(atom.note)}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // Khu vực 4: THÍ NGHIỆM
  function renderExperimentSection(element) {
    const exp = element.experiment;
    const hasVideoUrl = Boolean(exp.videoUrl && exp.videoUrl.trim());
    const hasMediaUrl = Boolean(exp.mediaUrl && exp.mediaUrl.trim());
    const hasVisual = hasVideoUrl || hasMediaUrl;
    return `
      <div class="space-y-6">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-cyan-600">Khu vực 4 / 5</span>
          <div class="flex flex-wrap items-center justify-between gap-3 mt-0.5">
            <h2 class="text-2xl font-bold text-slate-900">${escapeHtml(exp.title)}</h2>
          </div>
        </div>

        <!-- Hộp cảnh báo an toàn nổi bật -->
        <div class="rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-300 p-4 md:p-5 flex items-start gap-4">
          <div class="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
            <i data-lucide="alert-triangle" class="w-6 h-6"></i>
          </div>
          <div>
            <h3 class="text-sm font-extrabold text-amber-900 uppercase tracking-wide">${escapeHtml(exp.safetyLevel)}</h3>
            <p class="text-sm text-amber-950 mt-1 leading-relaxed">${escapeHtml(exp.safetyWarning)}</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="${hasVisual ? "lg:col-span-6" : "lg:col-span-12"} space-y-4">
            <div class="p-5 rounded-2xl bg-sky-50 border border-sky-100">
              <h3 class="font-bold text-blue-900 flex items-center gap-2 mb-3">
                <i data-lucide="wrench" class="w-4 h-4"></i> Dụng cụ & Hóa chất
              </h3>
              <ul class="space-y-2 text-sm text-slate-700">
                ${exp.tools
                  .map(
                    (tool) => `
                  <li class="flex items-center gap-2">
                    <span class="w-1.5 h-1.5 rounded-full bg-cyan-500"></span>
                    <span>${escapeHtml(tool)}</span>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            </div>

            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h3 class="font-bold text-slate-900 flex items-center gap-2 mb-2">
                <i data-lucide="eye" class="w-4 h-4 text-cyan-600"></i> Hiện tượng quan sát
              </h3>
              <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(exp.phenomenon)}</p>
            </div>

            <div class="p-5 rounded-2xl bg-slate-50 border border-slate-200">
              <h3 class="font-bold text-slate-900 flex items-center gap-2 mb-2">
                <i data-lucide="sparkles" class="w-4 h-4 text-blue-600"></i> Giải thích kết quả
              </h3>
              <p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(exp.explanation)}</p>
            </div>
          </div>

          ${
            hasVideoUrl
              ? `<div class="lg:col-span-6">
                  <div class="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 aspect-video">
                    <iframe class="w-full h-full" src="${escapeHtml(exp.videoUrl)}" allow="autoplay; fullscreen" allowfullscreen></iframe>
                  </div>
                </div>`
              : hasMediaUrl
              ? `<div class="lg:col-span-6">
                  <div class="rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900 aspect-video">
                    <img src="${escapeHtml(exp.mediaUrl)}" alt="Minh họa thí nghiệm" class="w-full h-full object-cover" />
                  </div>
                </div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  // Khu vực 5: CÂU HỎI TƯƠNG TÁC (Trắc nghiệm 4 đáp án)
  function renderQuizSection(element, sessionAnswers) {
    const questions = element.quiz || [];
    const letters = ["A", "B", "C", "D"];
    const answersMap = sessionAnswers || {};

    const questionsHtml = questions
      .map((q, qIdx) => {
        const saved = answersMap[q.id] || null;
        const hasAnswered = saved !== undefined && saved !== null;

        const optionsHtml = q.options
          .map((opt, optIdx) => {
            let btnClass =
              "bg-white border-slate-200 text-slate-800 hover:border-cyan-400 hover:bg-sky-50";
            let letterClass = "bg-sky-100 text-blue-800";

            if (hasAnswered && optIdx === saved.selectedIndex) {
              if (saved.isCorrect) {
                btnClass = "bg-emerald-50 border-emerald-500 text-emerald-900 ring-2 ring-emerald-200";
                letterClass = "bg-emerald-500 text-white";
              } else {
                btnClass = "bg-rose-50 border-rose-400 text-rose-900 ring-2 ring-rose-200";
                letterClass = "bg-rose-500 text-white";
              }
            }

            return `
              <button
                type="button"
                data-quiz-answer="${escapeHtml(q.id)}"
                data-option-index="${optIdx}"
                data-correct-index="${q.correctIndex}"
                class="w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-3 cursor-pointer ${btnClass}"
              >
                <span class="w-8 h-8 rounded-lg font-bold text-sm flex items-center justify-center shrink-0 ${letterClass}">
                  ${letters[optIdx]}
                </span>
                <span class="text-sm font-medium">${escapeHtml(opt)}</span>
              </button>
            `;
          })
          .join("");

        const feedbackHtml = hasAnswered
          ? `
            <div class="mt-4 p-4 rounded-xl border ${
              saved.isCorrect
                ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                : "bg-rose-50 border-rose-200 text-rose-900"
            }">
              <div class="font-bold text-sm flex items-center gap-2">
                <i data-lucide="${saved.isCorrect ? "check-circle-2" : "x-circle"}" class="w-4 h-4"></i>
                ${saved.isCorrect ? "Chính xác!" : "Chưa chính xác! Hãy thử chọn lại đáp án khác."}
              </div>
              ${saved.isCorrect ? `<p class="text-sm mt-1.5 opacity-90">${escapeHtml(q.explanation)}</p>` : ""}
            </div>
          `
          : "";

        return `
          <div class="p-5 md:p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <div class="flex items-start justify-between gap-3">
              <h3 class="font-bold text-slate-900 text-base leading-snug">
                <span class="text-blue-600">Câu ${qIdx + 1}:</span> ${escapeHtml(q.question)}
              </h3>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${optionsHtml}
            </div>
            ${feedbackHtml}
          </div>
        `;
      })
      .join("");

    return `
      <div class="space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="text-xs font-bold uppercase tracking-wider text-cyan-600">Khu vực 5 / 5</span>
            <h2 class="text-2xl font-bold text-slate-900 mt-0.5">Câu hỏi trắc nghiệm tương tác</h2>
            <p class="text-sm text-slate-500 mt-1">Chọn 1 trong 4 đáp án để kiểm tra kiến thức và xem giải thích chi tiết.</p>
          </div>
        </div>

        <div class="space-y-4">
          ${questionsHtml}
        </div>
      </div>
    `;
  }

  // 3. Section 2: 6 Tệp hồ sơ Portfolio nguyên tố (click để mở Pop-up)
  function renderPortfoliosSection(portfolios, fields, searchQuery) {
    const keyword = (searchQuery || "").trim().toLowerCase();
    const filtered = portfolios.filter((p) => {
      if (!keyword) return true;
      return (
        p.title.toLowerCase().includes(keyword) ||
        p.ten.toLowerCase().includes(keyword) ||
        p.kiHieu.toLowerCase().includes(keyword)
      );
    });

    if (filtered.length === 0) {
      return `
        <div class="col-span-full py-10 text-center bg-white rounded-2xl border border-dashed border-slate-300">
          <p class="font-semibold text-slate-700">Không tìm thấy tệp Portfolio phù hợp.</p>
        </div>
      `;
    }

    return filtered
      .map((portfolio) => {
        const displayName = portfolio.ten ? portfolio.ten : `Nguyên tố #0${portfolio.slotNumber}`;
        const displaySymbol = portfolio.kiHieu ? portfolio.kiHieu : `0${portfolio.slotNumber}`;
        const gradBackId = `folderBackGrad-${portfolio.slotNumber}`;
        const gradFrontId = `folderFrontGrad-${portfolio.slotNumber}`;

        return `
          <button
            type="button"
            data-open-portfolio="${escapeHtml(portfolio.id)}"
            class="group relative flex flex-col items-center focus:outline-none cursor-pointer w-full p-3 rounded-3xl hover:bg-sky-50/70 transition-colors"
          >
            <!-- Hình dáng Tệp hồ sơ màu vàng (Folder) -->
            <div class="relative w-full max-w-[260px] aspect-[1.22/1] group-hover:-translate-y-1.5 group-hover:scale-[1.03] transition-all duration-200 drop-shadow-md group-hover:drop-shadow-xl">
              <svg viewBox="0 0 260 210" class="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="${gradBackId}" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#FACC15" />
                    <stop offset="100%" stop-color="#EAB308" />
                  </linearGradient>
                  <linearGradient id="${gradFrontId}" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#FDE047" />
                    <stop offset="55%" stop-color="#FACC15" />
                    <stop offset="100%" stop-color="#EAB308" />
                  </linearGradient>
                </defs>

                <!-- Phần gáy sau + tai bo cong bên trái -->
                <path
                  d="M 10 38
                     Q 10 26 22 26
                     L 26 26
                     C 34 26 36 8 48 8
                     L 116 8
                     C 128 8 130 26 138 26
                     L 238 26
                     Q 250 26 250 38
                     L 250 66
                     L 10 66 Z"
                  fill="url(#${gradBackId})"
                  stroke="#EAB308"
                  stroke-width="1.5"
                />

                <!-- Nếp gấp mép trên bìa trước -->
                <rect x="10" y="42" width="240" height="156" rx="14" ry="14" fill="url(#${gradFrontId})" stroke="#CA8A04" stroke-opacity="0.35" stroke-width="1.5" />

                <!-- Ánh sáng viền trên tạo cảm giác nổi khối 3D -->
                <line x1="22" y1="44" x2="238" y2="44" stroke="#FEF9C3" stroke-width="2" stroke-linecap="round" opacity="0.85" />
              </svg>

              <!-- Nội dung trên mặt tệp vàng -->
              <div class="absolute inset-0 pt-11 pb-4 px-5 flex flex-col items-center justify-center text-center">
                <div class="w-12 h-12 rounded-2xl bg-white/85 backdrop-blur-sm border border-amber-300 shadow-sm flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                  <span class="text-lg font-extrabold text-amber-900">${escapeHtml(displaySymbol)}</span>
                </div>
                <h3 class="font-extrabold text-base sm:text-lg text-amber-950 truncate max-w-full px-1">
                  ${escapeHtml(displayName)}
                </h3>
                <span class="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-amber-900/80 group-hover:text-blue-700 transition-colors">
                  Nhấn để mở tệp
                  <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
                </span>
              </div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  // 4. Render Pop-up Portfolio Bento đặc sắc (giữ nguyên đủ 10 mục)
  function renderPortfolioModal(portfolio, allPortfolios) {
    const idx = allPortfolios.findIndex((p) => p.id === portfolio.id);
    const prevP = idx > 0 ? allPortfolios[idx - 1] : null;
    const nextP = idx < allPortfolios.length - 1 ? allPortfolios[idx + 1] : null;

    const valOrEmpty = (val, placeholder = "Đang chờ cập nhật dữ liệu...") =>
      val && String(val).trim()
        ? `<span class="text-slate-800 font-medium">${escapeHtml(val)}</span>`
        : `<span class="italic text-slate-400">${placeholder}</span>`;

    return `
      <div class="bg-slate-50 rounded-3xl overflow-hidden shadow-2xl border border-white/60">
        <!-- Banner đầu thẻ nhận diện nguyên tố -->
        <div class="relative bg-gradient-to-br from-blue-700 via-sky-600 to-cyan-500 text-white p-6 sm:p-8 overflow-hidden">
          <div class="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-white/10 blur-2xl pointer-events-none"></div>
          <div class="absolute right-16 bottom-0 w-32 h-32 rounded-full bg-amber-400/15 blur-xl pointer-events-none"></div>

          <div class="relative flex items-start justify-between gap-4">
            <div class="flex flex-col sm:flex-row sm:items-center gap-5">
              <!-- Mục 2: KÍ HIỆU -->
              <div class="w-24 h-24 rounded-2xl bg-white/15 backdrop-blur border-2 border-white/40 flex flex-col items-center justify-center shadow-lg shrink-0">
                <span class="text-[10px] font-bold uppercase tracking-wider text-cyan-100">KÍ HIỆU:</span>
                <span class="text-3xl font-extrabold tracking-tight mt-0.5">
                  ${portfolio.kiHieu ? escapeHtml(portfolio.kiHieu) : "?"}
                </span>
              </div>

              <div class="space-y-2">
                <div class="flex flex-wrap items-center gap-2">
                  <span class="px-3 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-400 text-slate-900 uppercase tracking-wide">
                    Portfolio #0${portfolio.slotNumber}
                  </span>
                  <!-- Mục 6: PHÂN LOẠI -->
                  <span class="px-3 py-0.5 rounded-full text-xs font-semibold bg-white/20 backdrop-blur border border-white/25">
                    <strong class="text-cyan-100">PHÂN LOẠI:</strong> ${portfolio.phanLoai ? escapeHtml(portfolio.phanLoai) : "Chờ dữ liệu"}
                  </span>
                </div>

                <!-- Mục 1: TÊN -->
                <div>
                  <span class="text-[11px] font-bold uppercase tracking-wider text-cyan-100 block">TÊN:</span>
                  <h2 class="text-2xl sm:text-3xl font-extrabold leading-tight">
                    ${portfolio.ten ? escapeHtml(portfolio.ten) : `Nguyên tố Portfolio #0${portfolio.slotNumber}`}
                  </h2>
                </div>

                <!-- Mục 5: VỊ TRÍ -->
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-900/25 border border-white/15 text-xs">
                  <i data-lucide="map-pin" class="w-3.5 h-3.5 text-amber-300 shrink-0"></i>
                  <span><strong class="text-cyan-100">VỊ TRÍ:</strong> ${portfolio.viTri ? escapeHtml(portfolio.viTri) : "Chờ dữ liệu..."}</span>
                </div>
              </div>
            </div>

            <!-- Nút điều hướng & đóng Pop-up -->
            <div class="flex items-center gap-1.5 shrink-0">
              ${
                prevP
                  ? `<button type="button" data-open-portfolio="${escapeHtml(prevP.id)}" class="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors" title="Tệp trước"><i data-lucide="chevron-left" class="w-5 h-5"></i></button>`
                  : ""
              }
              ${
                nextP
                  ? `<button type="button" data-open-portfolio="${escapeHtml(nextP.id)}" class="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors" title="Tệp tiếp theo"><i data-lucide="chevron-right" class="w-5 h-5"></i></button>`
                  : ""
              }
              <button
                type="button"
                id="portfolio-modal-close"
                class="w-9 h-9 rounded-xl bg-slate-900/35 hover:bg-slate-900/60 text-white flex items-center justify-center cursor-pointer transition-colors ml-1"
                title="Đóng"
              >
                <i data-lucide="x" class="w-5 h-5"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Thân Bento Grid đặc sắc với các mục còn lại -->
        <div class="p-5 sm:p-7 space-y-5">
          <div class="grid grid-cols-1 md:grid-cols-12 gap-5">
            <!-- Mục 9: HÌNH ẢNH -->
            <div class="md:col-span-5 bg-white rounded-2xl p-4 border border-slate-200/80 shadow-sm flex flex-col">
              <div class="flex items-center gap-2 text-xs font-extrabold text-blue-800 uppercase tracking-wider mb-3">
                <span class="w-7 h-7 rounded-lg bg-sky-100 text-blue-600 flex items-center justify-center">
                  <i data-lucide="image" class="w-4 h-4"></i>
                </span>
                HÌNH ẢNH:
              </div>
              ${
                portfolio.hinhAnh
                  ? `<div class="flex-1 rounded-xl overflow-hidden bg-white border border-slate-200 min-h-[170px] max-h-[240px] flex items-center justify-center p-2">
                      <img src="${escapeHtml(portfolio.hinhAnh)}" alt="${escapeHtml(portfolio.ten)}" class="w-full h-full object-contain" />
                    </div>`
                  : `<div class="flex-1 min-h-[170px] rounded-xl bg-gradient-to-br from-sky-50 via-cyan-50 to-amber-50 border-2 border-dashed border-sky-200 flex flex-col items-center justify-center p-4 text-center">
                      <i data-lucide="image-plus" class="w-8 h-8 text-cyan-500 mb-2"></i>
                      <span class="text-xs font-semibold text-slate-600">Khung ảnh minh họa nguyên tố</span>
                      <span class="text-[11px] text-slate-400 mt-0.5">Chờ bổ sung hình ảnh</span>
                    </div>`
              }
            </div>

            <!-- Cột thông số nguyên tử & cấu hình electron -->
            <div class="md:col-span-7 flex flex-col gap-4">
              <!-- Mục 3: THÔNG TIN NGUYÊN TỬ -->
              <div class="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm flex-1">
                <div class="flex items-center gap-2 text-xs font-extrabold text-blue-800 uppercase tracking-wider mb-2">
                  <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <i data-lucide="atom" class="w-4 h-4"></i>
                  </span>
                  THÔNG TIN NGUYÊN TỬ:
                </div>
                <div class="text-sm leading-relaxed">
                  ${valOrEmpty(portfolio.thongTinNguyenTu, "Số hiệu nguyên tử (Z), nguyên tử khối, số p / n / e...")}
                </div>
              </div>

              <!-- Mục 4: CẤU HÌNH ELECTRON -->
              <div class="bg-slate-900 text-white rounded-2xl p-4 sm:p-5 border border-slate-800 shadow-sm">
                <div class="flex items-center gap-2 text-xs font-extrabold text-cyan-300 uppercase tracking-wider mb-2">
                  <span class="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-300 flex items-center justify-center">
                    <i data-lucide="cpu" class="w-4 h-4"></i>
                  </span>
                  CẤU HÌNH ELECTRON:
                </div>
                <div class="font-mono text-sm sm:text-base text-amber-300 bg-slate-950/60 px-3.5 py-2.5 rounded-xl border border-slate-800">
                  ${portfolio.cauHinhElectron ? escapeHtml(portfolio.cauHinhElectron) : "<span class='text-slate-400 italic font-sans text-xs'>1s² 2s² ... (Chờ dữ liệu)</span>"}
                </div>
              </div>
            </div>
          </div>

          <!-- Hàng 2: Tính chất & Ứng dụng -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <!-- Mục 7: TÍNH CHẤT -->
            <div class="bg-white rounded-2xl p-5 border-t-4 border-t-cyan-500 border border-slate-200/80 shadow-sm">
              <div class="flex items-center gap-2 text-xs font-extrabold text-cyan-700 uppercase tracking-wider mb-2.5">
                <span class="w-7 h-7 rounded-lg bg-cyan-50 text-cyan-600 flex items-center justify-center">
                  <i data-lucide="sparkles" class="w-4 h-4"></i>
                </span>
                TÍNH CHẤT:
              </div>
              <div class="text-sm leading-relaxed">
                ${valOrEmpty(portfolio.tinhChat, "Tính chất vật lí & tính chất hóa học đặc trưng...")}
              </div>
            </div>

            <!-- Mục 8: ỨNG DỤNG -->
            <div class="bg-white rounded-2xl p-5 border-t-4 border-t-amber-500 border border-slate-200/80 shadow-sm">
              <div class="flex items-center gap-2 text-xs font-extrabold text-amber-700 uppercase tracking-wider mb-2.5">
                <span class="w-7 h-7 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <i data-lucide="lightbulb" class="w-4 h-4"></i>
                </span>
                ỨNG DỤNG:
              </div>
              <div class="text-sm leading-relaxed">
                ${valOrEmpty(portfolio.ungDung, "Ứng dụng nổi bật trong đời sống, công nghiệp, y học...")}
              </div>
            </div>
          </div>

          <!-- Mục 10: MỐI LIÊN HỆ GIỮA VỊ TRÍ VÀ TÍNH CHẤT -->
          <div class="rounded-2xl bg-gradient-to-r from-blue-50 via-cyan-50 to-amber-50 border-l-4 border-l-blue-600 border border-sky-200 p-5 shadow-sm">
            <div class="flex items-center gap-2 text-xs font-extrabold text-blue-900 uppercase tracking-wider mb-2">
              <span class="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-sm">
                <i data-lucide="git-compare" class="w-4 h-4"></i>
              </span>
              MỐI LIÊN HỆ GIỮA VỊ TRÍ VÀ TÍNH CHẤT
            </div>
            <div class="text-sm leading-relaxed">
              ${valOrEmpty(portfolio.moiLienHe, "Suy luận logic từ cấu hình electron & vị trí (ô, chu kì, nhóm) → tính chất hóa học đặc trưng...")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  return {
    renderElementsGrid,
    renderElementDetail,
    renderPortfoliosSection,
    renderPortfolioModal
  };
})();
