// Public portfolio content only. Keep repository paths and research notes in content/.
function portfolioScreenshot(name, width, id, en, height = 1080) {
  const base = 'assets/img/portfolio/' + name;
  return { src: base + '.webp', small: base + '-800.webp', thumb: base + '-thumb.webp', width, height, id, en };
}
window.arsaPortfolioProjects = [
  {
    id: 'euroindo', example: false, url: 'https://euroindolines.com/',
    images: [
      portfolioScreenshot('euroindo-home', 1920, 'Beranda Euro Indo Lines', 'Euro Indo Lines homepage'),
      portfolioScreenshot('euroindo-services', 1920, 'Layanan pengiriman kargo', 'Freight services'),
      portfolioScreenshot('euroindo-bl', 1920, 'Formulir dan pratinjau Bill of Lading', 'Bill of Lading form and live preview'),
      portfolioScreenshot('euroindo-invoice', 1920, 'Pembuatan invoice', 'Invoice editor')
    ],
    idCopy: {
      title: 'Euro Indo Lines', category: 'Website dan aplikasi web · Logistik',
      cardSummary: 'Website layanan kargo dan aplikasi internal untuk dokumen pengiriman, invoice, dan laporan keuangan.',
      summary: 'Euro Indo Lines memperkenalkan layanan angkutan laut, udara, dan darat lewat website perusahaan. Di aplikasi internal, tim operasional bisa mengisi Bill of Lading sambil memeriksa tampilan cetaknya, menyiapkan Shipping Instruction, dan membuat invoice.',
      needs: 'Calon pelanggan perlu membandingkan pilihan pengiriman sesuai jenis muatan. Di sisi operasional, beberapa staf bekerja pada dokumen yang sama. Mereka perlu tahu siapa yang mengubah data dan memastikan posisi teks sesuai dengan formulir cetak.',
      features: [
        'Halaman layanan dan proyek pengiriman dalam bahasa Indonesia dan Inggris.',
        'Formulir Bill of Lading dengan pratinjau yang mengikuti perubahan data.',
        'Pembuatan Shipping Instruction dan ekspor dokumen ke PDF.',
        'Pengaturan posisi cetak per akun dan jenis dokumen.',
        'Invoice dengan rincian biaya, jumlah, dan harga satuan.',
        'Rekap pemasukan dan pengeluaran per periode, kategori, dan mata uang.',
        'Hak akses berdasarkan peran serta riwayat aktivitas staf.'
      ]
    },
    enCopy: {
      title: 'Euro Indo Lines', category: 'Website and web application · Logistics',
      cardSummary: 'A freight services website and an internal application for shipping documents, invoices, and financial reports.',
      summary: 'The Euro Indo Lines website introduces its ocean, air, and inland freight services. In the internal application, operations staff can preview a Bill of Lading as they fill it out, prepare Shipping Instructions, and issue invoices.',
      needs: 'Customers need to compare shipping options for their cargo. Staff sharing the same documents need to track who changed each record and make sure the text lines up with the printed forms.',
      features: [
        'Freight services and project pages in Indonesian and English.',
        'A Bill of Lading editor with a live print preview.',
        'Shipping Instruction forms and PDF export.',
        'Print alignment settings for each account and document type.',
        'Itemized invoices with quantities and unit prices.',
        'Income and expense summaries by period, category, and currency.',
        'Role-based permissions and a staff activity log.'
      ]
    }
  },
  {
    id: 'fotoya', example: false, url: 'https://fotoya.web.id/',
    images: [
      portfolioScreenshot('fotoya-home', 1905, 'Beranda Fotoya', 'Fotoya homepage', 889),
      portfolioScreenshot('fotoya-studio-01', 1920, 'Pilihan layout foto', 'Photo layouts', 945),
      portfolioScreenshot('fotoya-studio-02', 1905, 'Pilihan kategori dan frame', 'Categories and frames', 945),
      portfolioScreenshot('fotoya-studio-03', 1905, 'Kamera studio', 'Studio camera', 945),
      portfolioScreenshot('fotoya-studio-04', 1905, 'Koneksi kamera ponsel lewat kode QR', 'Phone camera pairing via QR code', 945)
    ],
    idCopy: {
      title: 'Fotoya', category: 'Aplikasi web · Photobooth',
      cardSummary: 'Photobooth di browser dengan kamera HP lewat QR, frame personal, dan editor teks.',
      summary: 'Fotoya adalah aplikasi photobooth berbasis web untuk mengambil foto melalui kamera perangkat atau kamera HP yang dihubungkan lewat QR. Pengguna dapat memilih layout dan frame, menambahkan teks pada hasil foto, lalu mengunduh PNG atau menyimpannya ke galeri akun.',
      needs: 'Menyediakan alur photobooth dalam satu aplikasi browser, mulai dari pemilihan frame, pengaturan kamera, dan pengambilan foto sampai penyimpanan hasil. Pengelola juga membutuhkan panel untuk mengatur akun dan koleksi frame.',
      features: [
        'Studio foto dengan pilihan layout, kategori, dan frame.',
        'Kamera perangkat atau webcam, serta kamera HP melalui QR dan WebRTC.',
        'Hitung mundur, review dan pengambilan ulang setiap foto, mirror, rotasi, serta jeda kamera.',
        'Layar tamu untuk menampilkan sesi dan hasil foto pada monitor terpisah.',
        'Unduh template yang tersedia, unggah frame PNG sendiri, dan kelola frame personal.',
        'Editor teks dengan font, ukuran, warna, perataan, rotasi, posisi, serta undo dan redo.',
        'Komposisi foto di browser, unduh PNG, dan simpan hasil ke galeri akun.',
        'Galeri untuk melihat, mengunduh ulang, dan menghapus foto.',
        'Login Google atau email/password, pengaturan password, dan masa aktif akun.',
        'Panel admin untuk pengguna, kategori, upload frame massal, dan visibilitas frame.'
      ]
    },
    enCopy: {
      title: 'Fotoya', category: 'Web application · Photobooth',
      cardSummary: 'A browser photobooth with QR-connected phone cameras, personal frames, and a text editor.',
      summary: 'Fotoya is a web photobooth for taking pictures with a device camera or a phone camera connected through a QR code. Users can select layouts and frames, add text to their photos, and download the result as a PNG or save it to their account gallery.',
      needs: 'Bring the photobooth workflow into one browser application, from frame selection and camera setup to taking photos and saving the result. Operators also need a dashboard for managing accounts and frame collections.',
      features: [
        'Photo studio with layout, category, and frame selection.',
        'Device cameras and webcams, plus phone cameras connected through QR and WebRTC.',
        'Countdown, individual shot review and retakes, mirroring, rotation, and pause controls.',
        'A guest display for showing the session and final result on another monitor.',
        'Available template downloads, custom PNG uploads, and personal frame management.',
        'A text editor with fonts, size, colour, alignment, rotation, positioning, undo, and redo.',
        'Browser photo composition, PNG downloads, and optional account gallery saving.',
        'An account gallery for viewing, downloading, and deleting saved photos.',
        'Google or email/password sign-in, password settings, and account access periods.',
        'Admin tools for users, categories, bulk frame uploads, and frame visibility.'
      ]
    }
  },
  {
    id: 'brewlith', example: false, url: 'https://brewlith.com/',
    images: [{
      src: 'assets/img/portfolio/brewlith-800.webp',
      video: { webm: 'assets/img/portfolio/brewlith.webm', mp4: 'assets/img/portfolio/brewlith.mp4' },
      id: 'Animasi produk Brewlith', en: 'Brewlith product animation'
    }],
    idCopy: {
      title: 'Brewlith', category: 'Website brand · Food & Beverage',
      cardSummary: 'Website brand cold brew dengan animasi produk mengikuti scroll dan presentasi dua varian kopi.',
      summary: 'Website Brewlith memperkenalkan brand cold brew dalam botol melalui animasi produk yang mengikuti scroll, cerita proses seduh, dan presentasi varian Coffee serta Coffee Milk. Informasi disusun dalam satu halaman dengan tampilan yang menyesuaikan ukuran layar.',
      needs: 'Menghadirkan identitas Brewlith secara digital dan membantu pengunjung mengenal cerita brand, proses seduh, karakter produk, serta perbedaan kedua varian kopi.',
      features: [
        'Animasi botol mengikuti posisi scroll menggunakan rangkaian gambar pada canvas.',
        'Cerita brand dengan teks yang tampil bertahap.',
        'Penjelasan proses seduh dan karakter produk.',
        'Presentasi varian Cold Brew Coffee dan Cold Brew Coffee Milk.',
        'Navigasi layar penuh dengan tautan ke setiap bagian halaman.',
        'Carousel ulasan dengan tombol navigasi dan penanda posisi.',
        'Tampilan responsif untuk desktop dan perangkat seluler.'
      ]
    },
    enCopy: {
      title: 'Brewlith', category: 'Brand website · Food & Beverage',
      cardSummary: 'A cold brew brand website with scroll-driven product animation and two coffee variants.',
      summary: "Brewlith's website introduces its bottled cold brew through a scroll-driven product animation, a brewing story, and presentations of the Coffee and Coffee Milk variants. The content is arranged on a single responsive page.",
      needs: 'Establish a digital presentation for Brewlith and help visitors explore the brand story, brewing process, product characteristics, and differences between its two coffee variants.',
      features: [
        'A scroll-driven bottle animation using an image sequence rendered on canvas.',
        'Brand storytelling with progressively revealed text.',
        'Brewing process and product information sections.',
        'Cold Brew Coffee and Cold Brew Coffee Milk variant presentations.',
        'Fullscreen navigation linking to each page section.',
        'A review carousel with navigation controls and position indicators.',
        'Responsive layouts for desktop and mobile devices.'
      ]
    }
  },
  {
    id: 'wood-residence', example: false, url: 'https://woodresidence.id/',
    images: [
      portfolioScreenshot('woodresidence-home', 1530, 'Beranda Wood Residence', 'Wood Residence homepage', 708),
      portfolioScreenshot('woodresidence-kamar-107', 1914, 'Detail kamar 107', 'Room 107 details', 945),
      portfolioScreenshot('woodresidence-qr', 1920, 'Pembayaran deposit lewat kode QR', 'Deposit payment by QR code')
    ],
    idCopy: {
      title: 'Wood Residence', category: 'Aplikasi web · Properti & hunian',
      cardSummary: 'Website kos dengan katalog kamar, pengajuan booking, jadwal survei, dan pengelolaan melalui panel admin.',
      summary: 'Website Wood Residence membantu calon penghuni melihat pilihan kamar, fasilitas, harga, dan ketersediaan unit. Pengguna dapat mengajukan booking atau jadwal survei, melanjutkan komunikasi lewat WhatsApp, dan memantau pengajuannya melalui dashboard akun.',
      needs: 'Menyatukan informasi kamar dan pengajuan calon penghuni dalam satu website. Pengelola membutuhkan tempat untuk memperbarui katalog, harga, ketersediaan unit, serta status booking dan survei.',
      features: [
        'Katalog kamar dengan fasilitas, harga bulanan, harga promo, dan ketersediaan unit.',
        'Halaman detail kamar dengan galeri foto dan ulasan penghuni.',
        'Login Google dan pengaturan nama serta nomor WhatsApp pengguna.',
        'Form booking dengan tanggal masuk, catatan, dan kode booking.',
        'Pengajuan survei kamar dengan pilihan tanggal dan waktu.',
        'Tautan WhatsApp dengan ringkasan booking atau survei yang sudah terisi.',
        'Dashboard pengguna untuk status booking, riwayat, dan pengajuan survei.',
        'Rating dan ulasan untuk pengguna dengan booking berstatus ditempati.',
        'Panel admin untuk katalog, foto, fasilitas, harga, promo, dan ketersediaan kamar.',
        'Pengelolaan status booking dan survei melalui panel admin.'
      ]
    },
    enCopy: {
      title: 'Wood Residence', category: 'Web application · Property & housing',
      cardSummary: 'A residence website with room listings, booking requests, viewing appointments, and admin management.',
      summary: 'Wood Residence helps prospective tenants explore rooms, amenities, prices, and unit availability. Users can request a booking or a room viewing, continue the conversation through WhatsApp, and track their requests in an account dashboard.',
      needs: 'Bring room information and tenant enquiries into one website. The management team needs tools to update listings, prices, unit availability, and booking and viewing statuses.',
      features: [
        'Room listings with amenities, monthly pricing, promotional prices, and unit availability.',
        'Room detail pages with photo galleries and tenant reviews.',
        'Google sign-in and profile settings for names and WhatsApp numbers.',
        'Booking forms with move-in dates, notes, and booking reference codes.',
        'Room viewing requests with preferred dates and times.',
        'WhatsApp links with prefilled booking or viewing summaries.',
        'A user dashboard for booking statuses, history, and viewing requests.',
        'Ratings and reviews for users whose bookings are marked as occupied.',
        'An admin panel for listings, photos, amenities, prices, promotions, and availability.',
        'Admin management of booking and viewing request statuses.'
      ]
    }
  },
  {
    id: 'azameat', example: false, url: 'https://azameat.brewlith.com/',
    images: [
      portfolioScreenshot('azameat-home', 1920, 'Beranda Azameat', 'Azameat homepage'),
      portfolioScreenshot('azameat-quality', 1920, 'Asal dan spesifikasi daging', 'Beef origin and specifications'),
      portfolioScreenshot('azameat-catalog', 1920, 'Pilihan potongan dan harga per kilogram', 'Available cuts and prices per kilogram'),
      portfolioScreenshot('azameat-checkout', 1920, 'Pilihan pengiriman dan pengambilan pesanan', 'Delivery and pickup options'),
      portfolioScreenshot('azameat-products', 1920, 'Pengelolaan produk dan stok', 'Product and stock management')
    ],
    idCopy: {
      title: 'Azameat', category: 'Website pemesanan · Ritel pangan',
      cardSummary: 'Katalog daging sapi dengan pilihan potongan, pemesanan berdasarkan berat, dan konfirmasi lewat WhatsApp.',
      summary: 'Di Azameat, pelanggan bisa melihat asal daging sapi, membandingkan harga per kilogram, lalu memilih potongan dan berat yang dibutuhkan. Setelah menentukan waktu dan cara menerima pesanan, pelanggan melanjutkan ke WhatsApp untuk konfirmasi dengan toko.',
      needs: 'Pelanggan perlu tahu potongan apa yang tersedia sebelum memesan. Tim toko perlu menerima rincian pesanan yang lengkap, termasuk berat tiap potongan dan pilihan pengiriman atau lokasi pengambilan.',
      features: [
        'Katalog dengan foto, spesifikasi daging, harga per kilogram, dan stok.',
        'Pilihan berat tiap potongan sesuai stok yang tersedia.',
        'Pengiriman ke alamat pelanggan atau pengambilan di lokasi pilihan.',
        'Ringkasan pesanan untuk konfirmasi melalui WhatsApp.',
        'Panel admin untuk mengatur foto, harga, stok, dan titik pengambilan.',
        'Pencatatan, koreksi, pembatalan, dan penyelesaian pesanan.',
        'Laporan penjualan untuk pengelola toko.'
      ]
    },
    enCopy: {
      title: 'Azameat', category: 'Online ordering · Food retail',
      cardSummary: 'A beef catalog where customers choose cuts, order by weight, and confirm via WhatsApp.',
      summary: 'Azameat lets customers check where their beef comes from, compare prices per kilogram, and select the cuts and weights they need. They choose when and how to receive their order, then confirm the details with the store on WhatsApp.',
      needs: 'Customers need to know which cuts are available before ordering. Store staff need the requested weight for each cut and clear delivery or pickup details.',
      features: [
        'Product photos, beef specifications, prices per kilogram, and stock levels.',
        'Weight selection based on available stock for each cut.',
        'Home delivery or pickup at a selected location.',
        'An order summary for confirmation via WhatsApp.',
        'Admin tools for photos, prices, inventory, and pickup locations.',
        'Order records with options to correct, cancel, or complete an order.',
        'Sales reports for store managers.'
      ]
    }
  }
];
