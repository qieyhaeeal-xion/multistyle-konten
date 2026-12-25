/* MULTISTYLE-TUTORIAL-001 — Procedural Asset Builders (AS-01..AS-10)
 * 100% procedural DOM + SVG assets. Zero generative images, zero characters.
 */

(function () {
  "use strict";

  function buildChrome(label, tagText, tagClass) {
    return `
      <div class="card-chrome">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="chrome-dots">
            <span class="chrome-dot"></span>
            <span class="chrome-dot"></span>
            <span class="chrome-dot"></span>
          </div>
          <span class="chrome-label">${label}</span>
        </div>
        ${tagText ? `<span class="chrome-tag ${tagClass || ""}">${tagText}</span>` : ""}
      </div>
    `;
  }

  function buildScene01() {
    const el = document.getElementById("scene-sc01");
    el.innerHTML = `
      <svg class="connector-svg" id="sc01-connectors" viewBox="0 0 1920 1080">
        <defs>
          <marker id="arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1.5L8.5 5L1 8.5" fill="none" stroke="#60a5fa" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          </marker>
        </defs>
        <path id="sc01-link-1" d="M 642 742 C 676 742, 682 742, 706 742" fill="none" stroke="#60a5fa" stroke-width="3.2" stroke-linecap="round" marker-end="url(#arrow-blue)" />
        <path id="sc01-link-2" d="M 1216 742 C 1250 742, 1256 742, 1280 742" fill="none" stroke="#60a5fa" stroke-width="3.2" stroke-linecap="round" marker-end="url(#arrow-blue)" />
      </svg>

      <div class="sc01-wrap" id="sc01-world">
        <div class="sc01-hero">
          <div class="sc01-hero-card" id="sc01-badge">
            <span class="rail-brand-mark"></span>
            <span class="kicker" style="color:#93c5fd;">SISTEM ALUR KERJA ANIMASI AI</span>
          </div>
          <h1 class="scene-title" id="sc01-title" style="min-height:118px;"></h1>
          <p class="scene-subtitle" id="sc01-sub" style="margin-top:16px;max-width:1060px;">
            Tiga bagian terpisah yang saling terhubung — tanpa harus memulai dari menulis kode.
          </p>
        </div>

        <div class="sc01-cards-row">
          <!-- Pillar 1: Gaya Visual -->
          <article class="ui-card sc01-pillar" id="sc01-card-1">
            ${buildChrome("BAGIAN 01", "STYLE LIBRARY", "blue")}
            <div class="sc01-pillar-body">
              <div class="pillar-num">01 · GAYA VISUAL</div>
              <h2 class="card-heading">Gaya Visual Reusable</h2>
              <p class="card-body">Aturan tampilan, tipografi, perspektif, dan ritme yang tersimpan rapi untuk dipakai ulang.</p>
              <div class="pillar-visual-mini">
                <div class="mini-bar-row"><span class="mini-bar-dot"></span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:82%"></div></div></div>
                <div class="mini-bar-row"><span class="mini-bar-dot" style="background:#94a3b8"></span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:58%;background:#64748b"></div></div></div>
              </div>
            </div>
          </article>

          <!-- Pillar 2: Perencanaan Kreatif -->
          <article class="ui-card sc01-pillar" id="sc01-card-2">
            ${buildChrome("BAGIAN 02", "MASTER PROMPT", "blue")}
            <div class="sc01-pillar-body">
              <div class="pillar-num">02 · PERENCANAAN KREATIF</div>
              <h2 class="card-heading">Perencanaan Terstruktur</h2>
              <p class="card-body">Konsep, naskah, visual, gerakan, dan audio dikunci dulu sebelum masuk ke produksi.</p>
              <div class="pillar-visual-mini">
                <div class="mini-bar-row"><span class="mini-bar-dot"></span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:90%"></div></div></div>
                <div class="mini-bar-row"><span class="mini-bar-dot" style="background:#34d399"></span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:74%;background:#10b981"></div></div></div>
              </div>
            </div>
          </article>

          <!-- Pillar 3: Proses Produksi -->
          <article class="ui-card sc01-pillar" id="sc01-card-3">
            ${buildChrome("BAGIAN 03", "ANTIGRAVITY", "emerald")}
            <div class="sc01-pillar-body">
              <div class="pillar-num" style="color:#34d399;">03 · PROSES PRODUKSI</div>
              <h2 class="card-heading">Implementasi &amp; Render</h2>
              <p class="card-body">Menjalankan keputusan kreatif yang sudah disetujui hingga sinkronisasi dan ekspor video.</p>
              <div class="pillar-visual-mini">
                <div class="mini-bar-row"><span class="mini-bar-dot" style="background:#34d399"></span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:94%;background:linear-gradient(90deg,#3b82f6,#10b981)"></div></div></div>
                <div class="mini-bar-row"><span class="mini-bar-dot" style="background:#60a5fa"></span><div class="mini-bar-track"><div class="mini-bar-fill" style="width:68%"></div></div></div>
              </div>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  function buildScene02() {
    const el = document.getElementById("scene-sc02");
    el.innerHTML = `
      <svg class="connector-svg" id="sc02-connectors" viewBox="0 0 1920 1080">
        <path id="sc02-link" d="M 684 610 C 714 610, 720 610, 748 610" fill="none" stroke="#60a5fa" stroke-width="3.2" stroke-linecap="round" marker-end="url(#arrow-blue)" />
      </svg>

      <div class="sc02-wrap" id="sc02-world">
        <div id="sc02-header">
          <div class="kicker">LANGKAH 01 · FONDASI KONTEN</div>
          <h2 class="scene-title" style="margin-top:8px;">Tentukan Topik &amp; Siapa yang Menonton</h2>
        </div>

        <div class="sc02-grid">
          <!-- AS-01: Topic Card -->
          <article class="ui-card" id="as01-topic">
            ${buildChrome("AS-01 · TOPIK KONTEN", "AKTIF", "blue")}
            <div class="as01-body">
              <div class="kicker" style="color:var(--text-muted);">TOPIK PROYEK</div>
              <div class="topic-input-box" id="as01-topic-text"></div>
              <p class="card-body">Satu topik yang sama dapat disampaikan dengan cara berbeda — semuanya ditentukan oleh kebutuhan penontonnya.</p>
              <div class="meta-pill-row" style="margin-top:auto;">
                <span class="meta-pill">Format: 16:9 Landscape</span>
                <span class="meta-pill">Jenis: Tutorial Edukatif</span>
                <span class="meta-pill">Bahasa: Indonesia</span>
              </div>
            </div>
          </article>

          <!-- AS-02: Audience Card -->
          <article class="ui-card" id="as02-audience">
            ${buildChrome("AS-02 · TARGET AUDIENS", "ADAPTASI PENDEKATAN", "blue")}
            <div class="as02-body">
              <p class="card-body">Bandingkan bagaimana perlakuan visual dan penjelasan berubah mengikuti profil penonton:</p>
              <div class="audience-switch" style="flex:1;">
                <div class="audience-option" id="aud-opt-pemula">
                  <div style="display:flex;align-items:center;justify-content:space-between;">
                    <span class="chrome-tag blue">PILIHAN PROYEK INI</span>
                    <span class="mono-code" style="font-size:13px;color:#93c5fd;">MODE A</span>
                  </div>
                  <div class="audience-title">Pemula</div>
                  <ul class="trait-list">
                    <li style="color:#dbeafe;"><span class="trait-bullet" style="color:#60a5fa;"></span>Alur visual langkah demi langkah</li>
                    <li style="color:#dbeafe;"><span class="trait-bullet" style="color:#60a5fa;"></span>Istilah jelas tanpa syarat coding</li>
                    <li style="color:#dbeafe;"><span class="trait-bullet" style="color:#60a5fa;"></span>Tempo tenang &amp; fokus konsep inti</li>
                  </ul>
                </div>

                <div class="audience-option" id="aud-opt-pro">
                  <div style="display:flex;align-items:center;justify-content:space-between;">
                    <span class="chrome-tag amber">PERBANDINGAN</span>
                    <span class="mono-code" style="font-size:13px;color:#fcd34d;">MODE B</span>
                  </div>
                  <div class="audience-title">Berpengalaman</div>
                  <ul class="trait-list">
                    <li><span class="trait-bullet" style="color:#f59e0b;"></span>Struktur folder &amp; parameter teknis</li>
                    <li><span class="trait-bullet" style="color:#f59e0b;"></span>Ringkasan cepat antar tahap pipeline</li>
                    <li><span class="trait-bullet" style="color:#f59e0b;"></span>Fokus kustomisasi &amp; otomatisasi</li>
                  </ul>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  function buildScene03() {
    const el = document.getElementById("scene-sc03");
    el.innerHTML = `
      <div class="sc03-wrap" id="sc03-world">
        <div id="sc03-header">
          <div class="kicker">LANGKAH 02 · STYLE LIBRARY</div>
          <h2 class="scene-title" style="margin-top:8px;">Pilih Gaya Visual yang Dapat Digunakan Kembali</h2>
        </div>

        <!-- AS-03: Style Library Interface -->
        <article class="ui-card as03-shell" id="as03-library">
          ${buildChrome("AS-03 · STYLE_LIBRARY / PAKET_STYLE", "5 PROFIL TERSEDIA", "blue")}
          <div class="as03-content">
            <div class="style-shelf">
              <!-- STYLE-001 abstract thumb -->
              <div class="style-tile" id="style-tile-1">
                <div class="style-thumb">
                  <svg width="140" height="72" viewBox="0 0 140 72">
                    <polygon points="70,12 114,28 70,44 26,28" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
                    <polygon points="26,28 70,44 70,62 26,46" fill="#172030" stroke="#334155" stroke-width="1.5"/>
                    <polygon points="114,28 70,44 70,62 114,46" fill="#111827" stroke="#334155" stroke-width="1.5"/>
                  </svg>
                </div>
                <span class="style-id-tag">STYLE-001</span>
                <div class="style-name-txt">Dunia 3D &amp; Eksplainer</div>
                <div class="style-desc-txt">Cerita naratif &amp; metafora ruang fisik.</div>
              </div>

              <!-- STYLE-002 abstract thumb (SELECTED) -->
              <div class="style-tile" id="style-tile-2">
                <div class="style-thumb" style="background:#10192b;">
                  <svg width="150" height="76" viewBox="0 0 150 76">
                    <rect x="26" y="16" width="84" height="44" rx="7" fill="#1b2840" stroke="#3b82f6" stroke-width="1.8" transform="skewY(-5)"/>
                    <rect x="44" y="22" width="80" height="40" rx="7" fill="#233350" stroke="#60a5fa" stroke-width="1.8" transform="skewY(-5)"/>
                    <line x1="54" y1="34" x2="96" y2="30" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
                    <line x1="54" y1="43" x2="84" y2="40" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>
                  </svg>
                </div>
                <span class="style-id-tag">STYLE-002 · v1.0</span>
                <div class="style-name-txt">Kartu UI 2.5D &amp; Tipografi</div>
                <div class="style-desc-txt">Antarmuka miring 2.5D &amp; teks kinetik.</div>
              </div>

              <!-- STYLE-003 abstract thumb -->
              <div class="style-tile" id="style-tile-3">
                <div class="style-thumb">
                  <svg width="140" height="72" viewBox="0 0 140 72">
                    <rect x="18" y="12" width="104" height="48" rx="6" fill="#0b1019" stroke="#334155" stroke-width="1.4"/>
                    <line x1="30" y1="26" x2="72" y2="26" stroke="#60a5fa" stroke-width="3" stroke-linecap="round"/>
                    <line x1="38" y1="36" x2="98" y2="36" stroke="#64748b" stroke-width="3" stroke-linecap="round"/>
                    <line x1="30" y1="46" x2="64" y2="46" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
                  </svg>
                </div>
                <span class="style-id-tag">STYLE-003</span>
                <div class="style-name-txt">Editor Kode 3D Gelap</div>
                <div class="style-desc-txt">Fokus sintaks &amp; panel terminal makro.</div>
              </div>

              <!-- STYLE-004 abstract thumb -->
              <div class="style-tile" id="style-tile-4">
                <div class="style-thumb">
                  <svg width="140" height="72" viewBox="0 0 140 72">
                    <rect x="22" y="14" width="96" height="44" rx="6" fill="#1e2736" stroke="#475569" stroke-width="1.4"/>
                    <circle cx="48" cy="36" r="10" fill="none" stroke="#cbd5e1" stroke-width="2"/>
                    <line x1="66" y1="36" x2="104" y2="36" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
                  </svg>
                </div>
                <span class="style-id-tag">STYLE-004</span>
                <div class="style-name-txt">Eksplainer 2D Minimalis</div>
                <div class="style-desc-txt">Diagram bersih &amp; pesan cepat dibaca.</div>
              </div>

              <!-- STYLE-005 abstract thumb -->
              <div class="style-tile" id="style-tile-5">
                <div class="style-thumb">
                  <svg width="140" height="72" viewBox="0 0 140 72">
                    <rect x="20" y="14" width="46" height="44" rx="5" fill="#142136" stroke="#3b82f6" stroke-width="1.3"/>
                    <rect x="74" y="14" width="46" height="44" rx="5" fill="#231c15" stroke="#f59e0b" stroke-width="1.3"/>
                    <rect x="28" y="38" width="30" height="8" rx="3" fill="#60a5fa"/>
                    <rect x="82" y="28" width="30" height="8" rx="3" fill="#fbbf24"/>
                  </svg>
                </div>
                <span class="style-id-tag">STYLE-005</span>
                <div class="style-name-txt">Simulasi Layar Terbelah</div>
                <div class="style-desc-txt">Perbandingan kuantitatif A lawan B.</div>
              </div>
            </div>

            <!-- Selected Profile Inspector -->
            <div class="style-inspector" id="sc03-inspector">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <span class="kicker">PROFIL TERPILIH</span>
                <span class="chrome-tag blue">STYLE-002 v1.0</span>
              </div>
              <div class="card-heading" style="font-size:26px;">2.5D UI-Metaphor &amp; Kinetic Type</div>

              <div class="rule-chip" id="sc03-rule-1">
                <span class="rule-chip-title">Karakteristik Terdefinisi</span>
                <span class="rule-chip-sub">Kartu UI miring 2.5D, kedalaman bersih, &amp; tipografi tajam.</span>
              </div>
              <div class="rule-chip" id="sc03-rule-2">
                <span class="rule-chip-title">Aturan Dapat Digunakan Kembali</span>
                <span class="rule-chip-sub">Satu profil gaya bisa dipakai lintas topik &amp; proyek baru.</span>
              </div>
              <div class="rule-chip" id="sc03-rule-3">
                <span class="rule-chip-title">Bebas Isi Video Referensi</span>
                <span class="rule-chip-sub">Hanya mengambil gramatika visual, bukan menyalin cerita aslinya.</span>
              </div>

              <div class="project-bind-box" id="sc03-bind">
                <div>
                  <div style="font-size:13px;font-family:var(--font-mono);color:#6ee7b7;">TERHUBUNG KE PROYEK</div>
                  <div style="font-size:18px;font-weight:700;color:#f8fafc;">MULTISTYLE-TUTORIAL-001</div>
                </div>
                <span class="chrome-tag emerald">TERIKAT</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function buildScene04() {
    const el = document.getElementById("scene-sc04");
    el.innerHTML = `
      <div class="sc04-wrap" id="sc04-world">
        <div id="sc04-header">
          <div class="kicker">LANGKAH 03 · MASTER PROMPT</div>
          <h2 class="scene-title" style="margin-top:8px;">Pilih Master Prompt Sesuai Jenis Konten</h2>
        </div>

        <!-- AS-04: Three Master Prompt Cards -->
        <div class="sc04-cards">
          <article class="ui-card" id="mp-card-mcd">
            ${buildChrome("MP-A · ANIMASI UMUM", "DIPILIH", "blue")}
            <div class="mp-card-body">
              <div class="mp-code">MCD</div>
              <div class="mp-role">Master Creative Director</div>
              <p class="card-body">Perencanaan menyeluruh untuk video tutorial, eksplainer, cerita, dan animasi non-musik.</p>
              <ul class="mp-use-list">
                <li><span class="trait-bullet" style="color:#60a5fa;"></span>Alur 6 tahap dengan persetujuan</li>
                <li><span class="trait-bullet" style="color:#60a5fa;"></span>Mengikat profil dari Style Library</li>
                <li><span class="trait-bullet" style="color:#60a5fa;"></span>Menghasilkan Execution Prompt</li>
              </ul>
              <div class="mp-footer">
                <span>COCOK UNTUK TUTORIAL</span>
                <span style="color:#93c5fd;" id="mp-mcd-badge">AKTIF</span>
              </div>
            </div>
          </article>

          <article class="ui-card" id="mp-card-mvcd">
            ${buildChrome("MP-B · MUSIC VIDEO", "AUDIO-FIRST", "")}
            <div class="mp-card-body">
              <div class="mp-code">MVCD</div>
              <div class="mp-role" style="color:#cbd5e1;">Music Video Director</div>
              <p class="card-body">Khusus animasi lirik lagu dan video musik yang tersinkronisasi langsung dengan ritme audio.</p>
              <ul class="mp-use-list">
                <li><span class="trait-bullet" style="color:#94a3b8;"></span>Sinkronisasi beat &amp; frasa lirik</li>
                <li><span class="trait-bullet" style="color:#94a3b8;"></span>Struktur berbasis track musik</li>
                <li><span class="trait-bullet" style="color:#94a3b8;"></span>Ideal untuk STYLE-002 &amp; STYLE-003</li>
              </ul>
              <div class="mp-footer">
                <span>KHUSUS LIRIK LAGU</span>
                <span>OPSI B</span>
              </div>
            </div>
          </article>

          <article class="ui-card" id="mp-card-mse">
            ${buildChrome("MP-C · EKSTRAKSI GAYA", "REFERENSI", "")}
            <div class="mp-card-body">
              <div class="mp-code">MSE</div>
              <div class="mp-role" style="color:#cbd5e1;">Master Style Extraction</div>
              <p class="card-body">Menganalisis video referensi untuk membangun dokumen Style Profile baru yang reusable.</p>
              <ul class="mp-use-list">
                <li><span class="trait-bullet" style="color:#94a3b8;"></span>Memisahkan gaya dari isi cerita</li>
                <li><span class="trait-bullet" style="color:#94a3b8;"></span>Menyusun aturan CORE &amp; QC</li>
                <li><span class="trait-bullet" style="color:#94a3b8;"></span>Menambah entri Style Library</li>
              </ul>
              <div class="mp-footer">
                <span>BUKAN PRODUKSI KONTEN</span>
                <span>OPSI C</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  function buildScene05() {
    const el = document.getElementById("scene-sc05");
    el.innerHTML = `
      <svg class="connector-svg" id="sc05-connectors" viewBox="0 0 1920 1080">
        <path id="sc05-conv-1" d="M 1226 390 C 1272 390, 1276 560, 1322 560" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round"/>
        <path id="sc05-conv-2" d="M 1226 485 C 1272 485, 1276 575, 1322 575" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round"/>
        <path id="sc05-conv-3" d="M 1226 580 C 1272 580, 1276 590, 1322 590" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round"/>
        <path id="sc05-conv-4" d="M 1226 675 C 1272 675, 1276 605, 1322 605" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round"/>
        <path id="sc05-conv-5" d="M 1226 770 C 1272 770, 1276 620, 1322 620" fill="none" stroke="#60a5fa" stroke-width="2.6" stroke-linecap="round"/>
      </svg>

      <div class="sc05-wrap" id="sc05-world">
        <div id="sc05-header">
          <div class="kicker">LANGKAH 04 · PERENCANAAN KREATIF (MCD DI CHATGPT)</div>
          <h2 class="scene-title" style="margin-top:8px;">Kunci Semua Keputusan Sebelum Produksi</h2>
        </div>

        <div class="sc05-split">
          <!-- AS-05: Creative Planning Workspace -->
          <article class="ui-card" id="as05-workspace">
            ${buildChrome("AS-05 · MCD WORKSPACE · CHATGPT", "PERENCANAAN", "blue")}
            <div class="plan-list">
              <div class="plan-row" id="plan-row-1">
                <div class="plan-row-left">
                  <span class="plan-idx">01</span>
                  <div>
                    <div class="plan-name">Konsep</div>
                    <div class="plan-sub">Tujuan tutorial, audiens pemula, &amp; struktur 7 scene</div>
                  </div>
                </div>
                <span class="plan-status" id="plan-st-1">MENUNGGU</span>
              </div>

              <div class="plan-row" id="plan-row-2">
                <div class="plan-row-left">
                  <span class="plan-idx">02</span>
                  <div>
                    <div class="plan-name">Naskah</div>
                    <div class="plan-sub">Narasi verbatim Bahasa Indonesia yang natural &amp; jelas</div>
                  </div>
                </div>
                <span class="plan-status" id="plan-st-2">MENUNGGU</span>
              </div>

              <div class="plan-row" id="plan-row-3">
                <div class="plan-row-left">
                  <span class="plan-idx">03</span>
                  <div>
                    <div class="plan-name">Visual</div>
                    <div class="plan-sub">Kartu UI 2.5D, panggung gelap, &amp; aset stabil AS-01–AS-10</div>
                  </div>
                </div>
                <span class="plan-status" id="plan-st-3">MENUNGGU</span>
              </div>

              <div class="plan-row" id="plan-row-4">
                <div class="plan-row-left">
                  <span class="plan-idx">04</span>
                  <div>
                    <div class="plan-name">Gerakan</div>
                    <div class="plan-sub">Kamera terkendali, transisi bermotivasi, &amp; timeline 30 FPS</div>
                  </div>
                </div>
                <span class="plan-status" id="plan-st-4">MENUNGGU</span>
              </div>

              <div class="plan-row" id="plan-row-5">
                <div class="plan-row-left">
                  <span class="plan-idx">05</span>
                  <div>
                    <div class="plan-name">Audio</div>
                    <div class="plan-sub">Arah voiceover, musik latar tenang, &amp; SFX antarmuka halus</div>
                  </div>
                </div>
                <span class="plan-status" id="plan-st-5">MENUNGGU</span>
              </div>
            </div>
          </article>

          <!-- AS-06: Execution Document (Persistent Identity -> SC-06) -->
          <article class="ui-card" id="as06-doc-sc05">
            ${buildChrome("AS-06 · EXECUTION DOCUMENT", "SIAP PRODUKSI", "emerald")}
            <div class="exec-doc-body">
              <div class="kicker" style="color:#34d399;">OUTPUT A · HANDOFF</div>
              <div class="card-heading" style="font-size:30px;">Execution Prompt</div>
              <p class="card-body" style="font-size:19px;">Merangkum seluruh keputusan kreatif yang telah disetujui menjadi satu panduan implementasi.</p>
              <div style="display:flex;flex-direction:column;gap:12px;padding:18px;border-radius:12px;background:rgba(9,13,20,0.68);border:1px solid rgba(255,255,255,0.06);">
                <div class="doc-line accent" style="width:78%;"></div>
                <div class="doc-line" style="width:92%;"></div>
                <div class="doc-line" style="width:66%;"></div>
                <div class="doc-line accent" style="width:54%;"></div>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;padding-top:8px;">
                <span class="mono-code" style="font-size:14px;color:#93c5fd;">STYLE-002 · 16:9 · 30FPS</span>
                <span class="chrome-tag emerald">DIKUNCI</span>
              </div>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  function buildScene06() {
    const el = document.getElementById("scene-sc06");
    el.innerHTML = `
      <svg class="connector-svg" id="sc06-connectors" viewBox="0 0 1920 1080">
        <path id="sc06-link-1" d="M 556 368 C 578 368, 580 412, 598 412" fill="none" stroke="#34d399" stroke-width="2.8" stroke-linecap="round"/>
        <path id="sc06-link-2" d="M 556 565 C 578 565, 580 565, 598 565" fill="none" stroke="#60a5fa" stroke-width="2.8" stroke-linecap="round"/>
        <path id="sc06-link-3" d="M 556 760 C 578 760, 580 715, 598 715" fill="none" stroke="#60a5fa" stroke-width="2.8" stroke-linecap="round"/>
      </svg>

      <div class="sc06-wrap" id="sc06-world">
        <div id="sc06-header">
          <div class="kicker" style="color:#34d399;">LANGKAH 05 · PRODUKSI DI ANTIGRAVITY</div>
          <h2 class="scene-title" style="margin-top:8px;">Implementasi Sesuai Keputusan yang Dikunci</h2>
        </div>

        <div class="sc06-layout">
          <!-- Left Input Rail: AS-06 + Style Profile + Audio Asset -->
          <div class="sc06-inputs">
            <article class="ui-card is-approved" id="as06-doc-sc06">
              ${buildChrome("AS-06 · EXECUTION DOCUMENT", "DIKUNCI", "emerald")}
              <div class="input-dock-card">
                <div style="font-size:22px;font-weight:700;">Execution Prompt</div>
                <div style="font-size:16px;color:var(--text-secondary);">Blueprint 7 scene, aset stabil, &amp; aturan transisi.</div>
              </div>
            </article>

            <article class="ui-card" id="sc06-input-style">
              ${buildChrome("STYLE PROFILE", "v1.0", "blue")}
              <div class="input-dock-card">
                <div style="font-size:20px;font-weight:700;">STYLE-002 Profile</div>
                <div style="font-size:16px;color:var(--text-secondary);">Kartu 2.5D, tipografi kinetik, &amp; batas eksklusi.</div>
              </div>
            </article>

            <article class="ui-card" id="sc06-input-audio">
              ${buildChrome("ASET AUDIO", "48 KHZ WAV", "blue")}
              <div class="input-dock-card">
                <div style="font-size:20px;font-weight:700;">Narasi &amp; SFX</div>
                <div style="font-size:16px;color:var(--text-secondary);">tutorial_vo_id.wav + efek antarmuka prosedural.</div>
              </div>
            </article>
          </div>

          <!-- AS-07: Antigravity Production Workspace -->
          <article class="ui-card" id="as07-workspace">
            ${buildChrome("AS-07 · ANTIGRAVITY PRODUCTION WORKSPACE", "IMPLEMENTASI PROSEDURAL", "emerald")}
            <div class="as07-body">
              <div>
                <div class="kicker" style="color:#6ee7b7;">KONSTRUKSI LAPISAN VISUAL</div>
                <div class="card-heading" style="margin-top:6px;">Membangun Animasi Secara Deterministik</div>
              </div>

              <div class="layer-stack">
                <div class="build-layer-box" id="sc06-layer-1">
                  <span class="chrome-tag blue" style="align-self:flex-start;">LAYER 01</span>
                  <div style="font-size:21px;font-weight:700;">Panggung &amp; Kartu 2.5D</div>
                  <div style="font-size:16px;color:var(--text-secondary);">Perspektif, bayangan lembut, &amp; jarak aman 1080p.</div>
                </div>
                <div class="build-layer-box" id="sc06-layer-2">
                  <span class="chrome-tag blue" style="align-self:flex-start;">LAYER 02</span>
                  <div style="font-size:21px;font-weight:700;">Tipografi &amp; Konektor</div>
                  <div style="font-size:16px;color:var(--text-secondary);">Teks diegetik tajam &amp; jalur alur kerja AS-09.</div>
                </div>
                <div class="build-layer-box" id="sc06-layer-3">
                  <span class="chrome-tag emerald" style="align-self:flex-start;">LAYER 03</span>
                  <div style="font-size:21px;font-weight:700;">Sinkronisasi Audio</div>
                  <div style="font-size:16px;color:var(--text-secondary);">Pemetaan beat narasi ke satu timeline kanonik.</div>
                </div>
              </div>

              <div class="timeline-track-panel">
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <span class="mono-code" style="font-size:15px;color:#cbd5e1;">TIMELINE KANONIK · 1920×1080 · 30 FPS</span>
                  <span class="mono-code" id="sc06-progress-pct" style="font-size:16px;font-weight:700;color:#6ee7b7;">0%</span>
                </div>
                <div class="timeline-bar-bg">
                  <div class="timeline-bar-fill" id="sc06-progress-bar" style="width:0%;"></div>
                </div>
                <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:13px;color:var(--text-muted);">
                  <span>SC-01</span><span>SC-02</span><span>SC-03</span><span>SC-04</span><span>SC-05</span><span>SC-06</span><span>SC-07</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    `;
  }

  function buildScene07() {
    const el = document.getElementById("scene-sc07");
    el.innerHTML = `
      <div class="sc07-wrap" id="sc07-qc-phase">
        <div id="sc07-header">
          <div class="kicker" style="color:#34d399;">LANGKAH 06 · QUALITY CONTROL</div>
          <h2 class="scene-title" style="margin-top:8px;">Periksa Sebelum Publikasi</h2>
        </div>

        <!-- AS-08: Quality-Control Checklist -->
        <article class="ui-card" id="as08-checklist" style="padding-bottom:8px;">
          ${buildChrome("AS-08 · DAFTAR PEMERIKSAAN QC", "4 KATEGORI UTAMA", "emerald")}
          <div style="padding:28px 30px;display:flex;flex-direction:column;gap:22px;">
            <div class="qc-grid">
              <div class="qc-item" id="qc-item-1">
                <div>
                  <div class="card-heading" style="font-size:26px;">Sinkronisasi Audio</div>
                  <div class="card-body" style="font-size:18px;margin-top:4px;">Narasi, jeda, dan transisi selaras pada timeline utama.</div>
                </div>
                <div class="qc-check-circle">&#10003;</div>
              </div>

              <div class="qc-item" id="qc-item-2">
                <div>
                  <div class="card-heading" style="font-size:26px;">Keterbacaan Teks</div>
                  <div class="card-body" style="font-size:18px;margin-top:4px;">Kontras tinggi, margin aman, tanpa teks tumpang tindih.</div>
                </div>
                <div class="qc-check-circle">&#10003;</div>
              </div>

              <div class="qc-item" id="qc-item-3">
                <div>
                  <div class="card-heading" style="font-size:26px;">Gerakan &amp; Transisi</div>
                  <div class="card-body" style="font-size:18px;margin-top:4px;">Perspektif konsisten, bayangan stabil, dan alur halus.</div>
                </div>
                <div class="qc-check-circle">&#10003;</div>
              </div>

              <div class="qc-item" id="qc-item-4">
                <div>
                  <div class="card-heading" style="font-size:26px;">Hasil Render</div>
                  <div class="card-body" style="font-size:18px;margin-top:4px;">Inspeksi file akhir 1920×1080 30 FPS dan stream audio.</div>
                </div>
                <div class="qc-check-circle">&#10003;</div>
              </div>
            </div>

            <div class="qc-ready-banner" id="qc-ready-banner">
              <div>
                <div class="kicker" style="color:#6ee7b7;">STATUS TARGET ALUR KERJA</div>
                <div style="font-size:26px;font-weight:700;color:#f8fafc;margin-top:4px;">Jika semua pemeriksaan sesuai — video siap dipublikasikan</div>
              </div>
              <span class="chrome-tag emerald" style="font-size:15px;padding:10px 16px;">SIAP PUBLIKASI</span>
            </div>
          </div>
        </article>
      </div>

      <!-- Finale Resolved Connected Workflow Overview -->
      <div class="sc07-finale-overlay" id="sc07-finale-phase">
        <svg class="connector-svg" id="sc07-finale-links" viewBox="0 0 1920 1080" style="z-index:5;">
          <path id="fin-link-1" d="M 689 522 L 733 522" fill="none" stroke="#60a5fa" stroke-width="3.4" stroke-linecap="round" marker-end="url(#arrow-blue)" />
          <path id="fin-link-2" d="M 1185 522 L 1229 522" fill="none" stroke="#60a5fa" stroke-width="3.4" stroke-linecap="round" marker-end="url(#arrow-blue)" />
        </svg>

        <div id="finale-kicker" class="kicker" style="font-size:17px;">MULTISTYLE KONTEN</div>

        <div class="finale-system-row">
          <article class="ui-card finale-pillar-card" id="fin-card-1">
            <span class="chrome-tag blue" style="align-self:flex-start;">01 · STYLE LIBRARY</span>
            <div class="card-heading" style="font-size:28px;">Gaya Visual</div>
            <div class="card-body" style="font-size:19px;">Reusable &amp; terpisah dari isi cerita.</div>
          </article>

          <article class="ui-card finale-pillar-card" id="fin-card-2">
            <span class="chrome-tag blue" style="align-self:flex-start;">02 · MASTER PROMPT</span>
            <div class="card-heading" style="font-size:28px;">Perencanaan Kreatif</div>
            <div class="card-body" style="font-size:19px;">Terstruktur &amp; dikunci di ChatGPT.</div>
          </article>

          <article class="ui-card finale-pillar-card" id="fin-card-3">
            <span class="chrome-tag emerald" style="align-self:flex-start;">03 · ANTIGRAVITY</span>
            <div class="card-heading" style="font-size:28px;">Proses Produksi</div>
            <div class="card-body" style="font-size:19px;">Implementasi prosedural &amp; terverifikasi.</div>
          </article>
        </div>

        <div id="finale-tagline" style="max-width:1100px;">
          <div class="scene-title" style="font-size:52px;">Satu sistem, berbagai gaya.</div>
          <div class="scene-subtitle" style="margin-top:12px;">Tanpa mengulang proses kreatif dari awal.</div>
        </div>
      </div>
    `;
  }

  window.MultistyleAssets = {
    mountAll: function () {
      buildScene01();
      buildScene02();
      buildScene03();
      buildScene04();
      buildScene05();
      buildScene06();
      buildScene07();
    },
  };
})();
