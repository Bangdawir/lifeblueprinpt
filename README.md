# Life Blueprint PWA

Aplikasi perencanaan hidup 2027–2031 dengan penyimpanan lokal.

## Fitur
- Dashboard perkembangan dan 8 pilar kehidupan
- Roadmap lima tahun
- CRUD target dan checklist
- Pencatatan pemasukan/pengeluaran dan target dana darurat
- Jurnal refleksi
- Evaluasi bulanan 8 pilar
- Life Mentor lokal berbasis panduan respons
- Ekspor/impor cadangan JSON
- PWA dan cache offline

## Menjalankan
PWA dan service worker membutuhkan HTTPS atau localhost. Cara termudah:
1. Ekstrak ZIP.
2. Unggah seluruh isi folder ke repository GitHub.
3. Aktifkan GitHub Pages pada branch utama.
4. Buka URL HTTPS dari HP Android/Chrome.
5. Pilih menu browser **Tambahkan ke layar utama** atau tombol pasang jika tersedia.

Bisa juga diuji lokal dengan server statis, misalnya `python -m http.server 8000`, lalu buka `http://localhost:8000`.

## Penyimpanan dan privasi
Data disimpan di localStorage browser/perangkat. Data tidak otomatis tersinkron antarperangkat. Ekspor file JSON secara berkala. Menghapus data browser dapat menghapus data aplikasi.

## Catatan AI Mentor
Mentor pada versi ini adalah asisten panduan lokal berbasis aturan, bukan model AI generatif dan tidak memanggil API eksternal. Integrasi AI sungguhan memerlukan backend/API dan pengamanan kunci API.
