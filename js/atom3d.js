/**
 * MÔ HÌNH NGUYÊN TỬ 3D TƯƠNG TÁC (HTML5 CANVAS)
 * ---------------------------------------------
 * - Hạt nhân gồm Proton (+, cam) và Neutron (xanh dương)
 * - Các lớp electron (K, L, M, N...) quay quanh các mặt phẳng quỹ đạo 3D
 * - Hỗ trợ kéo chuột / chạm cảm ứng để xoay 360 độ, zoom, tạm dừng, bật/tắt nhãn
 */

window.ChemLabAtom3D = (function () {
  class Atom3DViewer {
    constructor(canvas, config = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.protons = config.protons || 6;
      this.neutrons = config.neutrons || 6;
      this.shells = Array.isArray(config.shells) && config.shells.length > 0 ? config.shells : [2, 4];
      this.showLabels = config.showLabels !== undefined ? config.showLabels : true;
      this.isPlaying = true;
      this.zoom = config.zoom || 1;

      this.rotX = 0.42;
      this.rotY = 0.35;
      this.autoRotateSpeed = config.autoRotateSpeed !== undefined ? config.autoRotateSpeed : 0.004;
      this.time = 0;

      this.isDragging = false;
      this.lastX = 0;
      this.lastY = 0;
      this.rafId = null;

      this.nucleons = this._generateNucleons();
      this._bindEvents();
      this.resize();
      this.start();
    }

    updateConfig(newConfig) {
      if (newConfig.protons !== undefined) this.protons = Math.max(1, Math.min(118, newConfig.protons));
      if (newConfig.neutrons !== undefined) this.neutrons = Math.max(0, Math.min(180, newConfig.neutrons));
      if (Array.isArray(newConfig.shells) && newConfig.shells.length > 0) {
        this.shells = newConfig.shells;
      }
      this.nucleons = this._generateNucleons();
    }

    _generateNucleons() {
      const total = Math.min(this.protons + this.neutrons, 64); // Giới hạn hiển thị trực quan mượt mà
      const pRatio = this.protons / Math.max(1, this.protons + this.neutrons);
      const list = [];
      const radiusBase = Math.min(22, 7 + Math.pow(total, 0.36) * 3.8);

      // Phân bố điểm theo Fibonacci sphere để hạt nhân tròn đều
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < total; i++) {
        const t = (i + 0.5) / total;
        const y = 1 - 2 * t;
        const r = Math.sqrt(Math.max(0, 1 - y * y));
        const theta = goldenAngle * i;
        const layerScale = i < total * 0.3 ? 0.42 : 0.92;
        const dist = radiusBase * layerScale;

        list.push({
          x: Math.cos(theta) * r * dist,
          y: y * dist,
          z: Math.sin(theta) * r * dist,
          isProton: i / total < pRatio
        });
      }
      return list;
    }

    _bindEvents() {
      const getPos = (e) => {
        if (e.touches && e.touches.length > 0) {
          return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
        return { x: e.clientX, y: e.clientY };
      };

      const onDown = (e) => {
        this.isDragging = true;
        const pos = getPos(e);
        this.lastX = pos.x;
        this.lastY = pos.y;
      };

      const onMove = (e) => {
        if (!this.isDragging) return;
        const pos = getPos(e);
        const dx = pos.x - this.lastX;
        const dy = pos.y - this.lastY;
        this.rotY += dx * 0.008;
        this.rotX += dy * 0.008;
        this.lastX = pos.x;
        this.lastY = pos.y;
      };

      const onUp = () => {
        this.isDragging = false;
      };

      const onWheel = (e) => {
        e.preventDefault();
        const delta = e.deltaY > 0 ? -0.08 : 0.08;
        this.setZoom(this.zoom + delta);
      };

      this._handlers = { onDown, onMove, onUp, onWheel };
      this.canvas.addEventListener("mousedown", onDown);
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);

      this.canvas.addEventListener("touchstart", onDown, { passive: true });
      window.addEventListener("touchmove", onMove, { passive: true });
      window.addEventListener("touchend", onUp);

      this.canvas.addEventListener("wheel", onWheel, { passive: false });
      this._resizeHandler = () => this.resize();
      window.addEventListener("resize", this._resizeHandler);

      if (typeof ResizeObserver !== "undefined" && this.canvas.parentElement) {
        this._resizeObserver = new ResizeObserver(() => this.resize());
        this._resizeObserver.observe(this.canvas.parentElement);
      }
    }

    resize() {
      const parent = this.canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const width = Math.round(rect.width);
      const height = Math.round(rect.height);
      if (width <= 0 || height <= 0) return;

      const dpr = window.devicePixelRatio || 1;
      this.canvas.style.width = `${width}px`;
      this.canvas.style.height = `${height}px`;
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.width = width;
      this.height = height;
    }

    setZoom(val) {
      this.zoom = Math.max(0.55, Math.min(1.85, val));
    }

    togglePlay() {
      this.isPlaying = !this.isPlaying;
      return this.isPlaying;
    }

    toggleLabels() {
      this.showLabels = !this.showLabels;
      return this.showLabels;
    }

    resetView() {
      this.rotX = 0.42;
      this.rotY = 0.35;
      this.zoom = 1;
    }

    _rotatePoint(x, y, z) {
      // Rotate around X
      const cosX = Math.cos(this.rotX);
      const sinX = Math.sin(this.rotX);
      const y1 = y * cosX - z * sinX;
      const z1 = y * sinX + z * cosX;

      // Rotate around Y
      const cosY = Math.cos(this.rotY);
      const sinY = Math.sin(this.rotY);
      const x2 = x * cosY + z1 * sinY;
      const z2 = -x * sinY + z1 * cosY;

      return { x: x2, y: y1, z: z2 };
    }

    _project(p) {
      const fov = 460;
      const scale = (fov / (fov + p.z)) * this.zoom;
      return {
        x: this.width / 2 + p.x * scale,
        y: this.height / 2 + p.y * scale,
        scale,
        z: p.z
      };
    }

    draw() {
      if (!this.width || !this.height) return;
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      const maxRadius = Math.min(this.width, this.height) * 0.41;
      const shellCount = this.shells.length;
      const shellNames = ["K", "L", "M", "N", "O", "P", "Q"];

      // Vẽ quỹ đạo 3D cho từng lớp electron
      const drawables = [];

      this.shells.forEach((electronCount, sIdx) => {
        const radius =
          shellCount === 1
            ? maxRadius * 0.72
            : maxRadius * (0.38 + (sIdx / Math.max(1, shellCount - 1)) * 0.62);
        const tiltX = (sIdx % 3 === 0 ? 0.25 : sIdx % 3 === 1 ? -0.48 : 0.65) + sIdx * 0.14;
        const tiltZ = sIdx * 0.55;

        // Vẽ đường quỹ đạo bằng các đoạn thẳng 3D
        const segments = 64;
        ctx.beginPath();
        for (let i = 0; i <= segments; i++) {
          const ang = (i / segments) * Math.PI * 2;
          let lx = Math.cos(ang) * radius;
          let ly = Math.sin(ang) * radius;
          let lz = 0;

          // Nghiêng quỹ đạo
          const yT = ly * Math.cos(tiltX) - lz * Math.sin(tiltX);
          const zT = ly * Math.sin(tiltX) + lz * Math.cos(tiltX);
          const xR = lx * Math.cos(tiltZ) - yT * Math.sin(tiltZ);
          const yR = lx * Math.sin(tiltZ) + yT * Math.cos(tiltZ);

          const rot = this._rotatePoint(xR, yR, zT);
          const proj = this._project(rot);
          if (i === 0) ctx.moveTo(proj.x, proj.y);
          else ctx.lineTo(proj.x, proj.y);
        }
        ctx.strokeStyle = "rgba(34, 211, 238, 0.36)";
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Nhãn lớp electron
        if (this.showLabels) {
          const lx = radius;
          const ly = 0;
          const xR = lx * Math.cos(tiltZ);
          const yR = lx * Math.sin(tiltZ);
          const rotLabel = this._rotatePoint(xR, yR, 0);
          const projLabel = this._project(rotLabel);
          ctx.fillStyle = "rgba(186, 230, 253, 0.9)";
          ctx.font = "600 11px 'Be Vietnam Pro', sans-serif";
          ctx.fillText(
            `Lớp ${shellNames[sIdx] || sIdx + 1} (${electronCount}e⁻)`,
            projLabel.x + 6,
            projLabel.y - 4
          );
        }

        // Thêm các electron vào danh sách Z-sort
        const speed = (1.1 - sIdx * 0.16) * 0.022;
        for (let eIdx = 0; eIdx < electronCount; eIdx++) {
          const angle = (eIdx / electronCount) * Math.PI * 2 + this.time * speed * (sIdx % 2 === 0 ? 1 : -1);
          const lx = Math.cos(angle) * radius;
          const ly = Math.sin(angle) * radius;
          const lz = 0;

          const yT = ly * Math.cos(tiltX) - lz * Math.sin(tiltX);
          const zT = ly * Math.sin(tiltX) + lz * Math.cos(tiltX);
          const xR = lx * Math.cos(tiltZ) - yT * Math.sin(tiltZ);
          const yR = lx * Math.sin(tiltZ) + yT * Math.cos(tiltZ);

          const rot = this._rotatePoint(xR, yR, zT);
          drawables.push({
            type: "electron",
            ...rot
          });
        }
      });

      // Thêm các hạt nhân (proton & neutron) vào danh sách Z-sort
      this.nucleons.forEach((n) => {
        const rot = this._rotatePoint(n.x, n.y, n.z);
        drawables.push({
          type: n.isProton ? "proton" : "neutron",
          ...rot
        });
      });

      // Sắp xếp từ xa tới gần (Z lớn vẽ trước)
      drawables.sort((a, b) => b.z - a.z);

      drawables.forEach((item) => {
        const p = this._project(item);
        if (item.type === "electron") {
          const r = Math.max(3.5, 5.2 * p.scale);
          // Glow
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 2.4);
          grad.addColorStop(0, "rgba(34, 211, 238, 0.95)");
          grad.addColorStop(0.5, "rgba(6, 182, 212, 0.45)");
          grad.addColorStop(1, "rgba(6, 182, 212, 0)");
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = "#ecfeff";
          ctx.fill();
        } else {
          const r = Math.max(4.5, 6.2 * p.scale);
          const isProton = item.type === "proton";
          const grad = ctx.createRadialGradient(p.x - r * 0.3, p.y - r * 0.3, r * 0.1, p.x, p.y, r);
          if (isProton) {
            grad.addColorStop(0, "#fed7aa");
            grad.addColorStop(0.5, "#f97316");
            grad.addColorStop(1, "#c2410c");
          } else {
            grad.addColorStop(0, "#bfdbfe");
            grad.addColorStop(0.5, "#3b82f6");
            grad.addColorStop(1, "#1d4ed8");
          }
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
        }
      });
    }

    start() {
      const loop = () => {
        if (this.isPlaying) {
          this.time += 1;
          if (!this.isDragging) {
            this.rotY += this.autoRotateSpeed;
          }
        }
        this.draw();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    destroy() {
      if (this.rafId) cancelAnimationFrame(this.rafId);
      if (this._handlers) {
        this.canvas.removeEventListener("mousedown", this._handlers.onDown);
        window.removeEventListener("mousemove", this._handlers.onMove);
        window.removeEventListener("mouseup", this._handlers.onUp);
        this.canvas.removeEventListener("touchstart", this._handlers.onDown);
        window.removeEventListener("touchmove", this._handlers.onMove);
        window.removeEventListener("touchend", this._handlers.onUp);
        this.canvas.removeEventListener("wheel", this._handlers.onWheel);
      }
      if (this._resizeHandler) {
        window.removeEventListener("resize", this._resizeHandler);
      }
      if (this._resizeObserver) {
        this._resizeObserver.disconnect();
      }
    }
  }

  return { Atom3DViewer };
})();
