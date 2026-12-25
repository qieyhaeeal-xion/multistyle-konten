# STYLE LIBRARY — Panduan Pemilihan & Kecocokan Style

Dokumen ini merangkum style yang tersedia di `ANIMATION_PRODUCTION/STYLE_LIBRARY/` beserta **kecocokan jenis video/animasi**, kelebihan, batasan, dan cara cepat memilihnya sebelum masuk ke alur **MCD v1.7 / MVCD v1.0**.

> **Pembaruan struktur (Opsi A):** Setiap style sekarang punya folder paket `PAKET_STYLE-...` (nama Bahasa Indonesia + `style_id`) sebagai pintu masuk utama. Folder lama `STYLE-00X_...` dipertahankan untuk kompatibilitas (profil lama/junction/stub).
>
> **Catatan Penamaan:** Awalan `STYLE-001` s/d `STYLE-005` tetap dipertahankan sebagai `style_id` resmi agar kompatibel dengan MCD v1.7, Master Style Extraction Prompt, dan proyek sebelumnya.

📌 Lihat index paket: [`INDEX_PAKET_STYLE.md`](INDEX_PAKET_STYLE.md)

---

## 1. Ringkasan Style yang Tersedia

| ID & Paket (Utama) | Nama Profil | Versi & Status | Visual Utama | Stack Teknis Rekomendasi |
|---|---|---|---|---|
| **`STYLE-001`**<br>[`PAKET_STYLE-001_Animasi-Cerita-Eksplainer-3D-dengan-Karakter-2D`](PAKET_STYLE-001_Animasi-Cerita-Eksplainer-3D-dengan-Karakter-2D/STYLE_PROFILE.md) | *Hybrid 2D-Cutout in Stylized 3D Kinetic Storytelling* | `v1.1` (`partial_verified`, `untested`) | Karakter kartun 2D (kepala bulat putih, garis luar tebal hitam, badan kapsul, lengan/kaki garis) di dalam **dunia 3D CG** penuh dengan bayangan nyata, kabut kedalaman, dan kamera 3D sinematik. | **Three.js / React Three Fiber** + shader + caption overlay (lebih berat secara 3D). |
| **`STYLE-002`**<br>[`PAKET_STYLE-002_Animasi-Lirik-Lagu-UI-Kartu-2.5D-Tipografi-Kinetik`](PAKET_STYLE-002_Animasi-Lirik-Lagu-UI-Kartu-2.5D-Tipografi-Kinetik/STYLE_PROFILE.md) | *2.5D UI-Metaphor & Kinetic Typography Storytelling* | `v1.0` (`partial_verified`, `untested` di profil; pernah diujicoba di `EXP-STYLE-002-001`) | Kartu-kartu antarmuka digital miring 2.5D (Chat, Notes, Calendar, Control Center, Vinyl Player, Document, Lock Screen), tipografi kinetik, transisi whip-blur, opsional siluet *stick figure* tipis. | **HTML5 + CSS3 3D + SVG + Canvas 2D** (ringan, teks sangat tajam). |
| **`STYLE-003`**<br>[`PAKET_STYLE-003_Animasi-Lirik-Lagu-Kode-Editor-3D-Gelap-Tipografi-Kinetik`](PAKET_STYLE-003_Animasi-Lirik-Lagu-Kode-Editor-3D-Gelap-Tipografi-Kinetik/STYLE_PROFILE.md) | *3D Macro Code-Editor Kinetic Typography & Terminal Storytelling* | `v1.0` (`partial_verified`, `untested`) | Satu panggung IDE/code-editor mode gelap dengan sudut 3D miring (`~8°–18°`), *Depth-of-Field* dangkal (baris aktif tajam, baris lain blur), kursor menyala, pantulan garis aktif, plus panel `TERMINAL` saat kamera menjauh. **Tanpa karakter.** | **HTML5/CSS3 3D + High-DPI DOM/Canvas 2D** (tajam saat zoom makro). |
| **`STYLE-004`**<br>[`PAKET_STYLE-004_Animasi-Eksplainer-2D-Stickman-Minimalis-Tipografi-Kinetik`](PAKET_STYLE-004_Animasi-Eksplainer-2D-Stickman-Minimalis-Tipografi-Kinetik/STYLE_PROFILE.md) | *2D Minimalist Editorial Stick-Figure & Kinetic-Typography Explainer* | `v1.0` (`complete`, `untested`) | Kanvas putih bersih, figur stickman tinta hitam, tipografi kinetik campuran bold/light, aksen satu warna, diagram/prop metaforis sederhana. | **HTML5 + SVG/Canvas 2D + CSS/JS** (ringan, deterministik). |
| **`STYLE-005`**<br>[`PAKET_STYLE-005_Animasi-Simulasi-Fisika-2D-Perbandingan-Layar-Terbelah`](PAKET_STYLE-005_Animasi-Simulasi-Fisika-2D-Perbandingan-Layar-Terbelah/STYLE_PROFILE.md) | *2D Dark-Mode Split-Screen Physics Simulation & Quantitative Comparison* | `v1.0` (`partial_verified`, `untested`) | Simulasi 2D dark-mode dengan dua kolom/lane perbandingan, progress bar/HP numerik yang menyusut, aksen warna berlawanan, dan "break/split" saat pemenang mencapai target. | **HTML5 Canvas 2D / DOM+SVG** (2D deterministik, ringan). |

> **File profil canonical per style (paket):**
> - `STYLE-001`: [`PAKET_STYLE-001.../STYLE_PROFILE.md`](PAKET_STYLE-001_Animasi-Cerita-Eksplainer-3D-dengan-Karakter-2D/STYLE_PROFILE.md) (v1.1; arsip v1.0 ada di paket yang sama).
> - `STYLE-002`: [`PAKET_STYLE-002.../STYLE_PROFILE.md`](PAKET_STYLE-002_Animasi-Lirik-Lagu-UI-Kartu-2.5D-Tipografi-Kinetik/STYLE_PROFILE.md).
> - `STYLE-003`: [`PAKET_STYLE-003.../STYLE_PROFILE.md`](PAKET_STYLE-003_Animasi-Lirik-Lagu-Kode-Editor-3D-Gelap-Tipografi-Kinetik/STYLE_PROFILE.md).
> - `STYLE-004`: [`PAKET_STYLE-004.../STYLE_PROFILE.md`](PAKET_STYLE-004_Animasi-Eksplainer-2D-Stickman-Minimalis-Tipografi-Kinetik/STYLE_PROFILE.md) *(evidence asli belum ditemukan)*.
> - `STYLE-005`: [`PAKET_STYLE-005.../STYLE_PROFILE.md`](PAKET_STYLE-005_Animasi-Simulasi-Fisika-2D-Perbandingan-Layar-Terbelah/STYLE_PROFILE.md) (dipulihkan dari folder lama yang salah nama).
>
> **Kompatibilitas path lama:** folder `STYLE-001_...` s/d `STYLE-005_...` tetap ada (isi lama/junction/stub). Gunakan paket baru untuk pekerjaan baru.

---

## 2. Panduan Kecocokan: Pilih Style yang Mana?

### Gunakan `STYLE-001` (`3D-World-2D-Cartoon-Story-Explainer`) jika:
- **Jenis video:** Cerita naratif, *explainer* sebab-akibat, sejarah, sains populer, teknik sipil/fisika, ekonomi/psikologi berupa perumpamaan/parabel, atau perbandingan dua kubu ("mengapa pendekatan A gagal dan B berhasil").
- **Kekuatan utama:** Bisa memvisualisasikan **ruang fisik, mesin, tempat nyata/imajinatif, aksi karakter, ekspresi komedi/slapstick**, dan metafora fisik (termometer, jangka sorong, warna panas yang menyala, ledakan).
- **Contoh topik cocok:**
  - *"Kenapa jembatan bisa runtuh karena resonansi"*
  - *"Bagaimana cara kerja sistem antrean bank vs restoran cepat saji"*
  - *"Kisah penemuan atau kesalahan desain teknik terkenal"*
  - Animasi edukasi berkarakter untuk YouTube Shorts / Reels / TikTok.
- **Kurang cocok untuk:** Demo aplikasi/UI software, tutorial kode murni, atau video minimalis berbasis teks/layar HP.
- **Master prompt:** MP-A (MCD v1.7).

---

### Gunakan `STYLE-002` (`2.5D-UI-Cards-Kinetic-Type-Digital-Story`) jika:
- **Jenis video:** Cerita kehidupan digital/modern, video lirik/emosional, esai produktivitas/kebiasaan, keuangan personal, peluncuran fitur/produk SaaS/aplikasi, atau *explainer* yang idenya paling pas diwakili lewat **tampilan layar HP/OS**.
- **Kekuatan utama:** Setiap ide langsung diterjemahkan menjadi **metafora antarmuka** (chat tak dibalas, jadwal kalender padat, slider persentase perbandingan, catatan tengah malam, pemutar musik), dengan teks yang sangat terbaca dan nuansa modern-elegan.
- **Karakter:** Opsional (boleh tanpa karakter sama sekali, atau memakai *stick figure* minimalis di tepi kartu UI).
- **Contoh topik cocok:**
  - *"Kenapa context switching menghancurkan fokus kerja"* (notifikasi -> terminal -> kalender -> slider fokus)
  - *"Peluncuran fitur baru aplikasi / changelog produk"*
  - *"Micro-story emosional atau video lirik bertema kenangan / pesan digital"*
  - *"Perbandingan anggaran/kebiasaan harian"* (pakai kartu ledger & slider).
- **Kurang cocok untuk:** Cerita yang butuh dunia fisik luas (gunung, gedung, kendaraan, aksi fisik karakter) atau tutorial sintaks pemrograman baris demi baris.
- **Master prompt:** MP-B (MVCD v1.0) untuk lirik lagu/music video; MP-A untuk non-musik.

---

### Gunakan `STYLE-003` (`3D-Macro-Code-Editor-Tech-and-Terminal`) jika:
- **Jenis video:** Konten teknis pemrograman, *architecture postmortem* ("kenapa sistem down"), panduan API/CLI/changelog developer, pemikiran/filosofi produktivitas yang ditulis sebagai *pseudo-code*, atau video lirik/puisi bertema "kode di layar gelap".
- **Kekuatan utama:** Fokus penuh pada **teks kode berwarna sintaks yang diketik langsung** oleh kursor menyala, lengkap dengan mekanik IDE (*autocomplete* untuk menunjukkan pilihan, garis merah bergelombang untuk masalah/error, *pull-back* ke `TERMINAL` untuk menunjukkan hasil eksekusi).
- **Karakter:** **Tanpa karakter sama sekali** (murni tipografi kode & UI editor).
- **Contoh topik cocok:**
  - *"Cara kerja Rate Limiter menyelamatkan server dari crash"*
  - *"Bug kecil yang bikin kerugian jutaan dolar"*
  - *"Refleksi hidup / kebiasaan fokus dalam bentuk pseudo-code yang puitis"*
  - *"Walkthrough rilis API / library baru untuk audiens developer"*.
- **Kurang cocok untuk:** Audiens umum yang tidak akrab dengan tampilan editor kode/terminal, cerita berkarakter, atau cerita yang butuh banyak jenis aplikasi selain IDE (untuk banyak jenis UI, pilih `STYLE-002`).
- **Master prompt:** MP-B (MVCD v1.0) untuk lirik lagu/music video; MP-A untuk non-musik.

---

### Gunakan `STYLE-004` (`2D-Minimalist-Stickman-Kinetic-Type-Explainer`) jika:
- **Jenis video:** Explainer singkat, esai visual, insight edukasi, hook konten pendek yang butuh kejelasan tinggi.
- **Kekuatan utama:** Kanvas putih editorial, stickman ekspresif, tipografi kinetik, diagram sederhana, rendering ringan.
- **Contoh topik cocok:**
  - *"Kenapa multitasking bikin lambat"*
  - *"Efek compounding dalam 20 detik"*
  - *"Kebiasaan kecil yang bikin fokus hancur"*
- **Kurang cocok untuk:** Dunia 3D sinematik, UI app spesifik, atau visual kode/terminal.
- **Master prompt:** MP-A (MCD v1.7).
- **Catatan:** evidence asli belum ditemukan saat restrukturisasi; profil sudah tersedia di paket.

---

### Gunakan `STYLE-005` (`2D-Dark-Split-Screen-Physics-Simulation-Comparison`) jika:
- **Jenis video:** Simulasi/perbandingan kuantitatif A vs B (fisika, probabilitas, matematika, performa sistem), "mana yang menang/lebih dulu" dengan hitungan nyata.
- **Kekuatan utama:** Layout split-screen simetris, progress bar/HP numerik live, kontras dua warna berlawanan, feedback visual saat barrier pecah/selesai.
- **Contoh topik cocok:**
  - *"Mana yang lebih dulu habis: 1 juta langkah kecil vs 100 langkah besar?"*
  - *"Perbandingan laju pendinginan dua material"*
  - *"Antrian 1 server cepat vs 3 server lambat"*
- **Kurang cocok untuk:** Cerita karakter naratif, lirik lagu UI-card, atau tutorial kode/editor.
- **Master prompt:** MP-A (MCD v1.7).

---

## 3. Matriks Keputusan Cepat

| Pertanyaan Penentu | STYLE-001 | STYLE-002 | STYLE-003 | STYLE-004 | STYLE-005 |
|---|---|---|---|---|---|
| Butuh **dunia fisik / ruang 3D**? | **Ya** | Tidak | Tidak | Tidak | Tidak |
| Butuh **karakter berekspresi**? | **Ya (utama)** | Opsional | Tidak | Opsional (stickman) | Perlu verifikasi |
| Butuh **UI/app metaphor** (chat, calendar, notes)? | Tidak | **Ya** | Terbatas (IDE/terminal) | Tidak | Tidak |
| Butuh **kode/pseudo-code + terminal**? | Tidak | Sebagian | **Ya** | Tidak | Tidak |
| Butuh **explainer 2D minimalis cepat dibaca**? | Bisa | Bisa | Tidak umum | **Ya** | Mungkin (perbandingan) |
| Butuh **split-screen simulasi/perbandingan fisika**? | Mungkin | Tidak | Tidak | Tidak | **Ya (sementara)** |
| Format paling sering cocok dengan music video lirik lagu? | Jarang | **Sering (MP-B)** | **Sering (MP-B)** | Jarang | Jarang |

---

## 4. Cara Pakai di Proyek Baru

1. Tentukan dulu **topik & audiens**.
2. Cocokkan dengan tabel di atas.
3. Ambil dari **folder paket** (bukan folder lama):
   - Style: `STYLE_LIBRARY/PAKET_STYLE-.../STYLE_PROFILE.md`
   - Master prompt: `MASTER_PROMPTS/PAKET_MP-.../MASTER_PROMPT.md`
4. Pilih master prompt:
   - **MP-A (MCD v1.7)** untuk animasi umum/non-music-video.
   - **MP-B (MVCD v1.0)** untuk music video/lirik lagu (audio-first, beat-synced).
   - **MP-C (MSE v1.0)** hanya untuk ekstraksi gaya dari video referensi (bukan produksi konten).
5. Ikuti gate perencanaan sampai lock sebelum eksekusi.

## 5. Jika Menambah Style Baru

- Gunakan `MASTER_PROMPTS/PAKET_MP-C_Ekstraksi-Gaya-Referensi-Video/` (MSE v1.0).
- Simpan hasil sebagai paket baru `STYLE-00X_<Nama-Deskriptif-Bahasa-Indonesia>/` dan pertahankan `style_id`.
- Tambahkan entri ke `INDEX_PAKET_STYLE.md` dan update README ini.
- Untuk kompatibilitas MCD, pertahankan juga path/folder lama sesuai konvensi yang dipakai project.
