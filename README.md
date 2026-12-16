# Tracker Nomor Ekor & Pintu Transjakarta

Web app sederhana (tanpa database, penyimpanan lokal via `localStorage`) untuk mencatat dan memantau armada Transjakarta:

- **Nomor Ekor / Kendaraan** (contoh: `TJ-205`, `DMR-240130`, `SAF-044`, `MYS-21224`)
- **Konfigurasi Pintu** (**2 Pintu** atau **3 Pintu**) dengan ikon visual pembeda
- **Tipe Penumpang** (**Bisa Semua / Bus Normal** atau **Khusus Wanita / TJ Pink**) beserta filter cepat
- **Multi-Assign Koridor** (1 unit dapat ditugaskan ke beberapa koridor sekaligus, termasuk koridor utama `1–14` maupun rute tambahan seperti `1A`, `6B`, `9C`, `M1`)
- **Model Bus & Operator** dengan pencocokan otomatis dari **Katalog Batch Referensi (Wikipedia & busdotid)**
- **Katalog Referensi Editable** — semua data batch maupun unit dapat diedit/dikoreksi langsung jika ada perbedaan dengan kondisi di lapangan
- **Ekspor & Impor JSON** untuk backup atau memindahkan data antar perangkat

## Akses Online

Setelah GitHub Pages aktif, aplikasi dapat diakses melalui:
`https://axelallisonofficial08.github.io/TJ-Door-Dataset/`

## Menjalankan Secara Lokal

Buka langsung `index.html` di browser, atau jalankan static server lokal di folder proyek.
