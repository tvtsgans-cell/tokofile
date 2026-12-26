# Pembayaran QRIS statis

Simpan satu gambar asli di folder ini dengan nama qris.jpg, qris.jpeg atau qris.png. Jika ada beberapa file, sistem memilih sesuai urutan tadi. Muat ulang halaman checkout. Gambar harus ada di folder merchant pada server yang menjalankan Next.js dan tidak ikut Git.

Sebelum menerima pembayaran, periksa nama penerima TOKOFILE - SOFTWARE, harga katalog, dan akses ke hello@tokofile.id. Pembeli memasukkan nominal sendiri dan melampirkan bukti ke email. Periksa transaksi di aplikasi merchant sebelum mengirim produk. Situs tidak mencatat pesanan atau memverifikasi pembayaran otomatis.

QRIS hanya muncul untuk harga tunggal. Untuk menetapkan harga khusus dalam rupiah atau menambah link produk Lynk.id, isi .env.local lalu mulai ulang server. Contoh format saja, ganti angka dan URL sebelum dipakai.

    TOKOFILE_CHECKOUT='{"tokofile-farm":{"amount":100000},"digital-product-mastery":{"lynk":"https://lynk.id/contoh/produk"}}'

ID produk ada di data/catalog.js dan data/masteryLinks.js. QRIS_MERCHANT_NAME dapat mengganti nama penerima yang ditampilkan. QRIS_DIR dapat menunjuk ke folder persisten di server.
