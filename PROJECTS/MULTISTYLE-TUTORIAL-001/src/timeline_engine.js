/* MULTISTYLE-TUTORIAL-001 — Pure Deterministic Timeline Engine f(t)
 * Canonical clock: t = frameIndex / 30 (92.00s = 2760 frames).
 * Per-card perspective(1800px) with flat compositing guarantees crisp 2.5D tilt
 * with zero Chromium 3D Z-plane intersection clipping, and non-overlapping transitions.
 */

(function () {
  "use strict";

  const FPS = 30;
  const DURATION = 92.0;
  const TOTAL_FRAMES = 2760;

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function norm(t, t0, t1) {
    if (t1 <= t0) return t >= t1 ? 1 : 0;
    return clamp((t - t0) / (t1 - t0), 0, 1);
  }

  function easeOutCubic(x) {
    const u = 1 - clamp(x, 0, 1);
    return 1 - u * u * u;
  }

  function easeInOutCubic(x) {
    const u = clamp(x, 0, 1);
    return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  }

  function lerp(a, b, x) {
    return a + (b - a) * x;
  }

  function card25D(tx, ty, scale, rx, ry) {
    return `perspective(1800px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  }

  function setPathProgress(el, progress) {
    if (!el) return;
    const len = el.getTotalLength ? el.getTotalLength() : 200;
    const p = clamp(progress, 0, 1);
    el.style.strokeDasharray = `${len}`;
    el.style.strokeDashoffset = `${len * (1 - p)}`;
    el.style.opacity = p > 0.01 ? "1" : "0";
  }

  function setTypewriter(el, fullText, progress, showCaret, t) {
    if (!el) return;
    const count = Math.round(clamp(progress, 0, 1) * fullText.length);
    const visible = fullText.slice(0, count);
    const blinkOn = Math.floor(t * 2.2) % 2 === 0;
    if (showCaret && blinkOn) {
      el.innerHTML = `${visible}<span class="caret"></span>`;
    } else if (showCaret) {
      el.innerHTML = `${visible}<span class="caret" style="opacity:0.15"></span>`;
    } else {
      el.textContent = visible;
    }
  }

  function setSceneOpacity(id, opacity) {
    const el = document.getElementById(id);
    if (!el) return;
    const op = clamp(opacity, 0, 1);
    el.style.opacity = op.toFixed(4);
    el.style.visibility = op > 0.002 ? "visible" : "hidden";
    return el;
  }

  /* ==================== Persistent Context Rail (CORE-05) ==================== */
  function updateContextRail(t) {
    const rail = document.getElementById("context-rail");
    const badge = document.getElementById("rail-lock-badge");
    const steps = document.querySelectorAll("#rail-steps .rail-step");

    const fadeIn = easeOutCubic(norm(t, 14.10, 14.65));
    const fadeOut = 1 - easeInOutCubic(norm(t, 85.40, 86.25));
    const op = fadeIn * fadeOut;
    rail.style.opacity = op.toFixed(4);
    rail.style.transform = `translate3d(0, ${lerp(-18, 0, fadeIn).toFixed(2)}px, 0)`;

    let activeStep = 0;
    if (t >= 14.25 && t < 25.30) activeStep = 1;
    else if (t >= 25.30 && t < 36.30) activeStep = 2;
    else if (t >= 36.30 && t < 48.10) activeStep = 3;
    else if (t >= 48.10 && t < 64.80) activeStep = 4;
    else if (t >= 64.80 && t < 76.85) activeStep = 5;
    else if (t >= 76.85) activeStep = 6;

    steps.forEach((stepEl) => {
      const idx = Number(stepEl.dataset.step);
      stepEl.classList.toggle("done", idx < activeStep);
      stepEl.classList.toggle("active", idx === activeStep);
    });

    if (t < 28.8) badge.textContent = "PROJECT · TUTORIAL-001";
    else if (t < 46.2) badge.textContent = "STYLE-002 v1.0 · TERIKAT";
    else if (t < 61.2) badge.textContent = "STYLE-002 + MCD";
    else badge.textContent = "STYLE-002 + MCD + EXEC PROMPT";
  }

  /* ==================== Cursor Helper (CORE-03) ==================== */
  function updateCursor(t) {
    const cur = document.getElementById("ui-cursor");
    let x = 0, y = 0, op = 0, scale = 1;

    if (t >= 27.2 && t <= 30.6) {
      const enter = easeOutCubic(norm(t, 27.2, 27.7));
      const exit = 1 - easeOutCubic(norm(t, 29.8, 30.6));
      const move = easeInOutCubic(norm(t, 27.5, 28.5));
      x = lerp(1180, 748, move);
      y = lerp(690, 446, move);
      op = enter * exit;
      const click = norm(t, 28.55, 28.80);
      if (click > 0 && click < 1) {
        scale = 1 - 0.16 * Math.sin(click * Math.PI);
      }
    } else if (t >= 45.0 && t <= 47.2) {
      const enter = easeOutCubic(norm(t, 45.0, 45.45));
      const exit = 1 - easeOutCubic(norm(t, 46.7, 47.2));
      const move = easeInOutCubic(norm(t, 45.2, 46.05));
      x = lerp(1120, 415, move);
      y = lerp(740, 560, move);
      op = enter * exit;
      const click = norm(t, 46.12, 46.38);
      if (click > 0 && click < 1) {
        scale = 1 - 0.16 * Math.sin(click * Math.PI);
      }
    }

    cur.style.opacity = op.toFixed(4);
    cur.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
  }

  /* ==================== SC-01 (0.00s - 14.22s) ==================== */
  function renderSC01(t) {
    const enterOp = easeOutCubic(norm(t, 0.0, 0.45));
    const exitP = easeInOutCubic(norm(t, 13.72, 14.22));
    const op = enterOp * (1 - exitP);
    const layer = setSceneOpacity("scene-sc01", op);
    if (op <= 0.002) return;

    const dolly = easeOutCubic(norm(t, 0.0, 13.8));
    const camScale = lerp(0.985, 1.012, dolly) + exitP * 0.025;
    const camY = -exitP * 36;
    layer.style.transform = `translate3d(0, ${camY.toFixed(2)}px, 0) scale(${camScale.toFixed(4)})`;

    const badge = document.getElementById("sc01-badge");
    const bp = easeOutCubic(norm(t, 0.05, 0.65));
    badge.style.opacity = bp.toFixed(4);
    badge.style.transform = `translate3d(0, ${lerp(18, 0, bp).toFixed(2)}px, 0)`;

    const titleEl = document.getElementById("sc01-title");
    const fullTitle = "Membuat Animasi AI Tidak Harus Dimulai dari Menulis Kode";
    setTypewriter(titleEl, fullTitle, norm(t, 0.25, 3.6), t < 4.5, t);

    const sub = document.getElementById("sc01-sub");
    const subP = easeOutCubic(norm(t, 4.6, 5.5));
    sub.style.opacity = subP.toFixed(4);
    sub.style.transform = `translate3d(0, ${lerp(20, 0, subP).toFixed(2)}px, 0)`;

    const cards = [
      { id: "sc01-card-1", t0: 7.20, yaw: 5.8, pitch: 2.2 },
      { id: "sc01-card-2", t0: 8.55, yaw: 0.0, pitch: 2.4 },
      { id: "sc01-card-3", t0: 9.95, yaw: -5.8, pitch: 2.2 },
    ];
    cards.forEach((c, idx) => {
      const card = document.getElementById(c.id);
      const p = easeOutCubic(norm(t, c.t0, c.t0 + 0.85));
      const yOff = lerp(56, 0, p) - exitP * (28 + idx * 8);
      const sc = lerp(0.94, idx === 1 ? 1.015 : 1.0, p);
      const yaw = lerp(c.yaw * 1.35, c.yaw, p) + Math.sin(t * 0.35 + idx) * 0.35;
      card.style.opacity = p.toFixed(4);
      card.style.transform = card25D(0, yOff, sc, c.pitch, yaw);
      card.classList.toggle("is-selected", t >= 11.4);
    });

    setPathProgress(document.getElementById("sc01-link-1"), easeInOutCubic(norm(t, 11.15, 11.95)));
    setPathProgress(document.getElementById("sc01-link-2"), easeInOutCubic(norm(t, 11.65, 12.45)));
  }

  /* ==================== SC-02 (14.28s - 25.25s) ==================== */
  function renderSC02(t) {
    const enterP = easeOutCubic(norm(t, 14.28, 14.88));
    const exitP = easeInOutCubic(norm(t, 24.80, 25.25));
    const op = enterP * (1 - exitP);
    const layer = setSceneOpacity("scene-sc02", op);
    if (op <= 0.002) return;

    const lateralP = easeInOutCubic(norm(t, 21.4, 22.8));
    const camX = lerp(18, -20, lateralP);
    const camScale = lerp(0.985, 1.0, enterP) + exitP * 0.045;
    layer.style.transform = `translate3d(${camX.toFixed(2)}px, 0, 0) scale(${camScale.toFixed(4)})`;

    const header = document.getElementById("sc02-header");
    header.style.opacity = enterP.toFixed(4);
    header.style.transform = `translate3d(0, ${lerp(20, 0, enterP).toFixed(2)}px, 0)`;

    const as01 = document.getElementById("as01-topic");
    const p1 = easeOutCubic(norm(t, 14.55, 15.35));
    as01.style.opacity = p1.toFixed(4);
    as01.style.transform = card25D(lerp(-44, 0, p1), lerp(24, 0, p1), 1.0, 2.0, lerp(7.2, 4.8, p1));

    setTypewriter(
      document.getElementById("as01-topic-text"),
      "Tutorial Multistyle Konten",
      norm(t, 14.9, 16.5),
      t < 17.6,
      t
    );

    const as02 = document.getElementById("as02-audience");
    const p2 = easeOutCubic(norm(t, 15.65, 16.50));
    as02.style.opacity = p2.toFixed(4);
    as02.style.transform = card25D(lerp(44, 0, p2), lerp(24, 0, p2), 1.0, 2.0, lerp(-7.2, -3.8, p2));

    setPathProgress(document.getElementById("sc02-link"), easeInOutCubic(norm(t, 16.25, 17.05)));

    const optPemula = document.getElementById("aud-opt-pemula");
    const optPro = document.getElementById("aud-opt-pro");
    const pemulaFocus = t >= 18.2 && t < 21.8;
    const proFocus = t >= 21.8;

    optPemula.classList.toggle("active-blue", pemulaFocus || t < 18.2);
    optPro.classList.toggle("active-amber", proFocus);

    optPemula.style.opacity = (proFocus ? 0.52 : 1.0).toFixed(3);
    optPemula.style.transform = `scale(${pemulaFocus ? 1.022 : 1.0})`;
    optPro.style.opacity = (pemulaFocus ? 0.48 : 1.0).toFixed(3);
    optPro.style.transform = `scale(${proFocus ? 1.022 : 1.0})`;
  }

  /* ==================== SC-03 (25.32s - 36.25s) ==================== */
  function renderSC03(t) {
    const enterP = easeOutCubic(norm(t, 25.32, 25.92));
    const exitP = easeInOutCubic(norm(t, 35.80, 36.25));
    const op = enterP * (1 - exitP);
    const layer = setSceneOpacity("scene-sc03", op);
    if (op <= 0.002) return;

    const drift = norm(t, 25.3, 36.2);
    const camScale = lerp(0.965, 1.0, enterP) + drift * 0.014 + exitP * 0.03;
    layer.style.transform = `translate3d(0, ${(-exitP * 24).toFixed(2)}px, 0) scale(${camScale.toFixed(4)})`;

    const shell = document.getElementById("as03-library");
    const yaw = lerp(3.4, 1.4, easeInOutCubic(norm(t, 28.4, 33.5)));
    shell.style.transform = card25D(0, 0, 1.0, 2.0, yaw);

    const isSelected = t >= 28.65;
    for (let i = 1; i <= 5; i++) {
      const tile = document.getElementById(`style-tile-${i}`);
      const tp = easeOutCubic(norm(t, 25.75 + (i - 1) * 0.18, 26.45 + (i - 1) * 0.18));
      const dimOthers = isSelected && i !== 2 ? 0.42 : 1.0;
      const lift = isSelected && i === 2 ? -6 : 0;
      tile.style.opacity = (tp * dimOthers).toFixed(4);
      tile.style.transform = `translate3d(0, ${(lerp(22, 0, tp) + lift).toFixed(2)}px, 0) scale(${isSelected && i === 2 ? 1.02 : 1.0})`;
      tile.classList.toggle("selected", isSelected && i === 2);
    }

    const insp = document.getElementById("sc03-inspector");
    const inspP = easeOutCubic(norm(t, 28.7, 29.55));
    insp.style.opacity = lerp(0.28, 1.0, inspP).toFixed(4);
    insp.style.transform = `translate3d(${lerp(18, 0, inspP).toFixed(2)}px, 0, 0)`;

    [
      { id: "sc03-rule-1", t0: 29.8 },
      { id: "sc03-rule-2", t0: 31.1 },
      { id: "sc03-rule-3", t0: 32.3 },
    ].forEach((r) => {
      const el = document.getElementById(r.id);
      const rp = easeOutCubic(norm(t, r.t0, r.t0 + 0.65));
      el.style.opacity = rp.toFixed(4);
      el.style.transform = `translate3d(0, ${lerp(16, 0, rp).toFixed(2)}px, 0)`;
    });

    const bind = document.getElementById("sc03-bind");
    const bp = easeOutCubic(norm(t, 33.4, 34.2));
    bind.style.opacity = bp.toFixed(4);
    bind.style.transform = `translate3d(0, ${lerp(18, 0, bp).toFixed(2)}px, 0)`;
  }

  /* ==================== SC-04 (36.32s - 48.05s) ==================== */
  function renderSC04(t) {
    const enterP = easeOutCubic(norm(t, 36.32, 36.92));
    const exitP = easeInOutCubic(norm(t, 47.58, 48.05));
    const op = enterP * (1 - exitP);
    const layer = setSceneOpacity("scene-sc04", op);
    if (op <= 0.002) return;

    const camScale = lerp(0.98, 1.0, enterP) + exitP * 0.065;
    const camX = exitP * 110;
    layer.style.transform = `translate3d(${camX.toFixed(2)}px, 0, 0) scale(${camScale.toFixed(4)})`;

    const mcd = document.getElementById("mp-card-mcd");
    const mvcd = document.getElementById("mp-card-mvcd");
    const mse = document.getElementById("mp-card-mse");

    const locked = t >= 46.2;
    const activeIdx =
      t >= 39.4 && t < 41.9 ? 1 :
      t >= 41.9 && t < 44.0 ? 2 :
      t >= 44.0 && t < 46.2 ? 3 :
      locked ? 1 : 0;

    [
      { el: mcd, idx: 1, t0: 36.55, baseYaw: 5.5 },
      { el: mvcd, idx: 2, t0: 36.85, baseYaw: 0.0 },
      { el: mse, idx: 3, t0: 37.15, baseYaw: -5.5 },
    ].forEach((it) => {
      const p = easeOutCubic(norm(t, it.t0, it.t0 + 0.75));
      const isFocus = activeIdx === it.idx;
      const isDimmed = (activeIdx !== 0 && !isFocus) || (locked && it.idx !== 1);
      const targetOp = isDimmed ? (locked ? 0.30 : 0.56) : 1.0;
      const yLift = isFocus ? -12 : 0;
      const sc = isFocus ? 1.028 : 1.0;

      it.el.style.opacity = (p * targetOp).toFixed(4);
      it.el.style.transform = card25D(0, lerp(44, 0, p) + yLift, sc, 2.2, it.baseYaw);
      it.el.classList.toggle("is-selected", isFocus);
    });

    document.getElementById("mp-mcd-badge").textContent = locked ? "TERPILIH · LANJUT" : "REKOMENDASI";
  }

  /* ==================== SC-05 (48.12s - 64.72s) ==================== */
  function renderSC05(t) {
    const enterP = easeOutCubic(norm(t, 48.12, 48.72));
    const exitP = easeInOutCubic(norm(t, 64.22, 64.72));
    const op = enterP * (1 - exitP);
    const layer = setSceneOpacity("scene-sc05", op);
    if (op <= 0.002) return;

    const focusDocP = easeInOutCubic(norm(t, 60.8, 62.6));
    const camX = lerp(14, -22, focusDocP);
    const camScale = lerp(0.975, 1.0, enterP);
    layer.style.transform = `translate3d(${camX.toFixed(2)}px, 0, 0) scale(${camScale.toFixed(4)})`;

    const ws = document.getElementById("as05-workspace");
    ws.style.opacity = (enterP * (1 - exitP)).toFixed(4);
    ws.style.transform = card25D(-exitP * 90, 0, 1.0, 1.8, lerp(4.8, 3.4, focusDocP));

    const rowStarts = [51.9, 52.9, 53.8, 54.7, 55.6];
    const allApproved = t >= 59.4;

    rowStarts.forEach((st, i) => {
      const row = document.getElementById(`plan-row-${i + 1}`);
      const badge = document.getElementById(`plan-st-${i + 1}`);
      const active = t >= st && !allApproved;
      const locked = allApproved && t >= 59.4 + i * 0.18;

      row.classList.toggle("is-active", active);
      row.classList.toggle("is-locked", locked);
      if (locked) badge.textContent = "DISETUJUI";
      else if (active) badge.textContent = "DIRENCANAKAN";
      else badge.textContent = "MENUNGGU";
    });

    const convP = easeInOutCubic(norm(t, 60.7, 62.0));
    for (let i = 1; i <= 5; i++) {
      setPathProgress(document.getElementById(`sc05-conv-${i}`), convP * (1 - exitP));
    }

    const doc = document.getElementById("as06-doc-sc05");
    const docAppear = easeOutCubic(norm(t, 61.1, 62.1));
    const handoffX = lerp(0, -420, exitP);
    const handoffY = lerp(0, -80, exitP);
    doc.style.opacity = docAppear.toFixed(4);
    doc.style.transform = card25D(lerp(48, 0, docAppear) + handoffX, handoffY, lerp(0.95, 1.015, docAppear), 1.8, lerp(-6.5, -4.0, docAppear));
    doc.classList.toggle("is-approved", docAppear > 0.5);
  }

  /* ==================== SC-06 (64.78s - 76.78s) ==================== */
  function renderSC06(t) {
    const enterP = easeOutCubic(norm(t, 64.78, 65.42));
    const exitP = easeInOutCubic(norm(t, 76.30, 76.78));
    const op = enterP * (1 - exitP);
    const layer = setSceneOpacity("scene-sc06", op);
    if (op <= 0.002) return;

    const camScale = lerp(0.985, 1.0, enterP) - exitP * 0.045;
    layer.style.transform = `translate3d(0, 0, 0) scale(${camScale.toFixed(4)})`;

    const d1 = document.getElementById("as06-doc-sc06");
    const p1 = easeOutCubic(norm(t, 64.82, 65.50));
    d1.style.opacity = p1.toFixed(4);
    d1.style.transform = card25D(lerp(180, 0, p1), 0, 1.0, 1.6, 4.5);

    const d2 = document.getElementById("sc06-input-style");
    const p2 = easeOutCubic(norm(t, 68.10, 68.90));
    d2.style.opacity = p2.toFixed(4);
    d2.style.transform = card25D(lerp(-44, 0, p2), 0, 1.0, 1.6, 4.5);
    d2.classList.toggle("is-selected", p2 > 0.6);

    const d3 = document.getElementById("sc06-input-audio");
    const p3 = easeOutCubic(norm(t, 69.70, 70.50));
    d3.style.opacity = p3.toFixed(4);
    d3.style.transform = card25D(lerp(-44, 0, p3), 0, 1.0, 1.6, 4.5);
    d3.classList.toggle("is-selected", p3 > 0.6);

    setPathProgress(document.getElementById("sc06-link-1"), easeInOutCubic(norm(t, 65.6, 66.5)));
    setPathProgress(document.getElementById("sc06-link-2"), easeInOutCubic(norm(t, 68.6, 69.4)));
    setPathProgress(document.getElementById("sc06-link-3"), easeInOutCubic(norm(t, 70.2, 71.0)));

    const ws = document.getElementById("as07-workspace");
    const wsp = easeOutCubic(norm(t, 65.15, 66.05));
    ws.style.opacity = wsp.toFixed(4);
    ws.style.transform = card25D(lerp(36, 0, wsp), 0, 1.0, 1.8, -3.4);

    [
      { id: "sc06-layer-1", t0: 71.2 },
      { id: "sc06-layer-2", t0: 72.2 },
      { id: "sc06-layer-3", t0: 73.2 },
    ].forEach((ly) => {
      const el = document.getElementById(ly.id);
      const lp = easeOutCubic(norm(t, ly.t0, ly.t0 + 0.75));
      el.style.opacity = lp.toFixed(4);
      el.style.transform = `translate3d(0, ${lerp(22, 0, lp).toFixed(2)}px, 0)`;
    });

    const prog = easeInOutCubic(norm(t, 71.4, 75.8));
    document.getElementById("sc06-progress-bar").style.width = `${(prog * 100).toFixed(1)}%`;
    document.getElementById("sc06-progress-pct").textContent = `${Math.round(prog * 100)}%`;
  }

  /* ==================== SC-07 (76.85s - 92.00s) ==================== */
  function renderSC07(t) {
    const enterP = easeOutCubic(norm(t, 76.85, 77.50));
    const op = enterP;
    const layer = setSceneOpacity("scene-sc07", op);
    if (op <= 0.002) return;

    // Sequential clean handoff from QC Checklist (out 85.45-86.05) -> Finale System (in 86.10-86.80)
    const qcOut = easeInOutCubic(norm(t, 85.45, 86.05));
    const finIn = easeOutCubic(norm(t, 86.10, 86.80));

    const qcPhase = document.getElementById("sc07-qc-phase");
    qcPhase.style.opacity = (1 - qcOut).toFixed(4);
    qcPhase.style.transform = `translate3d(0, ${(-qcOut * 32).toFixed(2)}px, 0) scale(${lerp(1.0, 0.96, qcOut).toFixed(4)})`;

    const checklist = document.getElementById("as08-checklist");
    checklist.style.transform = card25D(0, 0, 1.0, 1.8, lerp(2.8, 0.0, norm(t, 77.0, 84.5)));

    [77.9, 79.5, 80.7, 81.7].forEach((qt, idx) => {
      const item = document.getElementById(`qc-item-${idx + 1}`);
      const p = easeOutCubic(norm(t, qt - 0.35, qt + 0.25));
      item.style.opacity = lerp(0.38, 1.0, p).toFixed(4);
      item.classList.toggle("checked", t >= qt + 0.1);
    });

    const banner = document.getElementById("qc-ready-banner");
    const bp = easeOutCubic(norm(t, 83.9, 84.7));
    banner.style.opacity = bp.toFixed(4);
    banner.style.transform = `translate3d(0, ${lerp(18, 0, bp).toFixed(2)}px, 0)`;

    const finPhase = document.getElementById("sc07-finale-phase");
    finPhase.style.opacity = finIn.toFixed(4);
    const holdScale = lerp(0.96, 1.0, easeOutCubic(norm(t, 86.1, 90.2)));
    finPhase.style.transform = `scale(${holdScale.toFixed(4)})`;

    [
      { id: "fin-card-1", yaw: 5.2, t0: 86.15 },
      { id: "fin-card-2", yaw: 0.0, t0: 86.40 },
      { id: "fin-card-3", yaw: -5.2, t0: 86.65 },
    ].forEach((fc) => {
      const card = document.getElementById(fc.id);
      const fp = easeOutCubic(norm(t, fc.t0, fc.t0 + 0.85));
      card.style.opacity = fp.toFixed(4);
      card.style.transform = card25D(0, lerp(34, 0, fp), 1.0, 1.8, fc.yaw);
      card.classList.toggle("is-selected", t >= 87.6);
    });

    setPathProgress(document.getElementById("fin-link-1"), easeInOutCubic(norm(t, 87.2, 88.0)));
    setPathProgress(document.getElementById("fin-link-2"), easeInOutCubic(norm(t, 87.5, 88.3)));

    const tag = document.getElementById("finale-tagline");
    const tp = easeOutCubic(norm(t, 87.4, 88.4));
    tag.style.opacity = tp.toFixed(4);
    tag.style.transform = `translate3d(0, ${lerp(24, 0, tp).toFixed(2)}px, 0)`;
  }

  /* ==================== Canonical Render Entrypoint ==================== */
  function renderAtTime(rawT) {
    const t = clamp(Number(rawT) || 0, 0, DURATION);
    updateContextRail(t);
    updateCursor(t);
    renderSC01(t);
    renderSC02(t);
    renderSC03(t);
    renderSC04(t);
    renderSC05(t);
    renderSC06(t);
    renderSC07(t);
    window.__currentTime = t;
    return t;
  }

  function renderFrame(frameIndex) {
    const idx = clamp(Math.round(frameIndex), 0, TOTAL_FRAMES - 1);
    return renderAtTime(idx / FPS);
  }

  /* ==================== Interactive Preview Mode (?preview=1) ==================== */
  function initPreviewMode() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("preview") !== "1") return;

    document.body.classList.add("preview-mode");
    const frame = document.getElementById("viewport-frame");
    function fitViewport() {
      const scale = Math.min((window.innerWidth - 32) / 1920, (window.innerHeight - 92) / 1080);
      frame.style.transform = `scale(${Math.max(0.2, scale).toFixed(4)})`;
    }
    window.addEventListener("resize", fitViewport);
    fitViewport();

    const btn = document.getElementById("btn-play");
    const scrub = document.getElementById("scrubber");
    const readout = document.getElementById("time-readout");
    const audio = document.getElementById("vo-audio");
    audio.src = "../audio/mix/tutorial_mix_vo_sfx.wav";

    let playing = false;
    let rafId = null;

    function syncReadout(t) {
      scrub.value = String(Math.min(TOTAL_FRAMES - 1, Math.round(t * FPS)));
      readout.textContent = `${t.toFixed(2)}s / ${DURATION.toFixed(2)}s`;
    }

    function tick() {
      if (!playing) return;
      const t = audio.currentTime;
      renderAtTime(t);
      syncReadout(t);
      if (t >= DURATION || audio.ended) {
        playing = false;
        btn.textContent = "Play";
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    btn.addEventListener("click", () => {
      if (playing) {
        playing = false;
        audio.pause();
        if (rafId) cancelAnimationFrame(rafId);
        btn.textContent = "Play";
      } else {
        playing = true;
        audio.play().catch(() => {});
        btn.textContent = "Pause";
        rafId = requestAnimationFrame(tick);
      }
    });

    scrub.addEventListener("input", () => {
      const frameIdx = Number(scrub.value);
      const t = frameIdx / FPS;
      audio.currentTime = Math.min(t, audio.duration || DURATION);
      renderFrame(frameIdx);
      syncReadout(t);
    });
  }

  window.MultistyleAssets.mountAll();
  window.renderAtTime = renderAtTime;
  window.renderFrame = renderFrame;
  window.ANIMATION_META = {
    projectId: "MULTISTYLE-TUTORIAL-001",
    width: 1920,
    height: 1080,
    fps: FPS,
    durationSec: DURATION,
    totalFrames: TOTAL_FRAMES,
  };

  renderFrame(0);
  initPreviewMode();
})();
