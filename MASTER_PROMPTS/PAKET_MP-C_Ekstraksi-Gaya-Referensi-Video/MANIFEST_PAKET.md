# MANIFEST PAKET — MP-C

## Identitas
- **Kode paket:** `MP-C`
- **Nama paket:** Ekstraksi-Gaya-Referensi-Video
- **File utama:** `MASTER_PROMPT.md`
- **Trigger/prompt awal:** `PROMPT_AWAL_TRIGGER.txt` (salinan dari `../prompt-awal.txt`)
- **Sumber canonical (asli, tetap dipertahankan):** `../Master_Style_Extraction_Prompt_v1.0.md` dan `../prompt-awal.txt`
- **Nama sistem:** Master Style Extraction Prompt v1.0 — Universal, Implementation-Aware & Reusable

## Ringkasan
Paket untuk mengekstrak gaya dari video referensi menjadi `STYLE_PROFILE.md` yang reusable dan kompatibel dengan MCD v1.7. Ini bukan prompt produksi konten; outputnya adalah profil gaya baru.

## Cocok untuk
- Menganalisis video referensi dan menghasilkan style profile baru (STYLE-00X).
- Membuat style library baru yang bisa dipakai ulang oleh MP-A/MP-B.

## Tidak cocok untuk
- Langsung membuat video/konten final (pakai MP-A atau MP-B setelah profile jadi).

## Cara pakai cepat
1. Siapkan video referensi.
2. Gunakan `PROMPT_AWAL_TRIGGER.txt` sebagai pemicu awal (jika workflow Anda memakainya).
3. Jalankan `MASTER_PROMPT.md` untuk ekstraksi gaya.
4. Simpan hasil sebagai folder style baru (`STYLE-00X_.../STYLE_PROFILE.md`) dan daftarkan di index.