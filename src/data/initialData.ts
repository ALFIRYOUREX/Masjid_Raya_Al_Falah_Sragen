import { SiteData } from '../types';

export const IMAGES = {
  hero: '/src/assets/images/hero_masjid_alfalah_1797695554404.jpg',
  prayerHall: '/src/assets/images/interior_ruang_salat_1797695553226.jpg',
  sleepingBox: '/src/assets/images/penginapan_sleeping_box_1797695555008.jpg',
  freeMeal: '/src/assets/images/program_makan_gratis_1797695554253.jpg',
  studySession: '/src/assets/images/kajian_jamaah_masjid_1797695556852.jpg',
  wuduGarden: '/src/assets/images/fasilitas_wudu_taman_1797695553929.jpg',
} as const;

export const INITIAL_SITE_DATA: SiteData = {
  profile: {
    name: 'Masjid Raya Al Falah Sragen',
    shortName: 'Al Falah Sragen',
    orgType: 'AUM Sosial',
    slogan: 'Melayani, Membahagiakan, Mencerahkan',
    sloganMeaning:
      'Prinsip pelayanan umat 3M yang menempatkan masjid sebagai rumah singgah penuh kenyamanan, pusat kepedulian sosial, dan sumber pencerahan ilmu bagi seluruh lapisan masyarakat.',
    tagline:
      'Rumah ibadah terbuka 24 jam di jantung Kota Sragen yang merawat tradisi dakwah, kemandirian sosial, dan keramahan bagi setiap jamaah maupun musafir.',
    parentOrgName: 'Pimpinan Daerah Muhammadiyah (PDM) Sragen',
    parentOrgDescription:
      'Tercatat sebagai amal usaha sosial berbasis masjid di bawah koordinasi Persyarikatan Muhammadiyah Sragen dan bersinergi dengan Pemerintah Kabupaten Sragen dalam pengelolaan aset serta kemakmuran umat.',
    establishedYear: '1956',
    chairpersonName: 'Kusnadi Ikhwani, S.P.',
    chairpersonTitle: 'Ketua Takmir Masjid Raya Al Falah Sragen',
    greetingTitle: 'Masjid Bukan Sekadar Bangunan Megah, Melainkan Rumah yang Memeluk Umat',
    greetingParagraphs: [
      'Assalamu’alaikum warahmatullahi wabarakatuh. Segala puji bagi Allah Subhanahu wa Ta’ala yang telah memudahkan langkah kita untuk terus memakmurkan rumah-Nya. Masjid Raya Al Falah Sragen hadir dengan tekad sederhana: setiap orang yang melangkah masuk harus merasakan sambutan hangat, rasa aman, dan kebermanfaatan nyata.',
      'Melalui semangat 3M — Melayani, Membahagiakan, dan Mencerahkan — seluruh amanah infak serta sedekah dari para dermawan kami kelola secara terbuka dan segera kami kembalikan kepada umat. Mulai dari jamuan makan gratis, penginapan kapsul gratis 24 jam bagi musafir, hingga layanan sosial dan kajian rutin.',
      'Portal ini menjadi pintu informasi resmi agar jamaah, musafir dari berbagai kota, maupun para dermawan dapat mengakses jadwal salat, agenda kajian, layanan masjid, berita kegiatan, dan saluran komunikasi takmir dengan mudah.',
    ],
    historyLead:
      'Perjalanan lebih dari enam dekade transformasi dari masjid sederhana menjadi pusat layanan umat 24 jam yang dirujuk banyak takmir di Indonesia.',
    historyParagraphs: [
      'Masjid Raya Al Falah Sragen berakar dari tahun 1956 ketika sebidang tanah diberikan oleh Pabrik Gula Mojo Sragen untuk menjadi sarana ibadah masyarakat di pusat kota. Pada masa awal berdirinya, masjid ini dikenal dengan nama Masjid Al-Ittihad dan dirintis pengelolaannya oleh para tokoh Muhammadiyah Sragen.',
      'Pada dekade 1960-an, masjid ini diikutsertakan dalam penilaian manajemen masjid tingkat provinsi Jawa Tengah. Sejak periode tersebut, status aset tanah dicatat sebagai milik Pemerintah Daerah Kabupaten Sragen sementara pemakmuran masjid tetap dijaga bersama umat.',
      'Titik balik modernisasi berlangsung sejak 2015 di bawah kepemimpinan takmir baru yang mendorong tata kelola profesional, pelayanan ramah musafir 24 jam, serta konsep perputaran infak yang cepat untuk kebutuhan masyarakat. Dari semangat itulah lahir program makan gratis, 55 unit sleeping box musafir, Brigade Bersih Masjid, dan kajian rutin harian.',
    ],
    vision:
      'Menjadi masjid percontohan tingkat nasional yang memakmurkan ibadah, menghidupkan dakwah pencerahan, dan melayani kebutuhan sosial umat secara terbuka selama 24 jam.',
    missions: [
      'Menyelenggarakan peribadatan yang khusyuk, tertib, bersih, dan ramah bagi seluruh usia serta penyandang disabilitas.',
      'Menghadirkan pelayanan musafir dan program sosial berkelanjutan dengan mengutamakan amanah infak jamaah.',
      'Mengembangkan kajian keislaman rutin, pendidikan Al-Qur’an, dan pembinaan generasi muda yang berakhlak.',
      'Menerapkan manajemen takmir yang transparan, akuntabel, dan memberdayakan tim operasional secara profesional.',
    ],
    philosophies: [
      {
        title: 'Melayani',
        description:
          'Setiap fasilitas — dari ruang salat sejuk, tempat wudu bersih, teh jahe hangat, hingga penginapan musafir — dijaga siap pakai 24 jam tanpa diskriminasi.',
      },
      {
        title: 'Membahagiakan',
        description:
          'Menjadikan masjid tempat pulang yang menenangkan hati; anak-anak disambut ramah, musafir beristirahat tenang, dan warga sekitar ikut merasakan kebahagiaan berbagi.',
      },
      {
        title: 'Mencerahkan',
        description:
          'Menghidupkan tradisi ilmu melalui kajian Subuh, kajian tematik, khutbah Jumat terkurasi, serta halaqah Al-Qur’an yang membangun nalar dan akhlak mulia.',
      },
      {
        title: 'Kas Infak Cepat Berputar',
        description:
          'Amanah sedekah jamaah tidak ditimbun lama, melainkan segera disalurkan kembali dalam bentuk layanan umat, santunan, operasional dakwah, dan perawatan fasilitas.',
      },
    ],
    // Tepat 3 angka penting sesuai ketentuan model Profil Tugas 2 TIF1336
    stats: [
      {
        id: 'stat-1',
        label: 'Kapasitas Jamaah',
        value: '2.500+',
        detail: 'Ruang salat utama & serambi luas',
      },
      {
        id: 'stat-2',
        label: 'Sleeping Box Musafir',
        value: '55 Unit',
        detail: 'Kapsul istirahat gratis buka 24 jam',
      },
      {
        id: 'stat-3',
        label: 'Berdiri Sejak',
        value: '1956',
        detail: 'Pusat dakwah & sosial Kota Sragen',
      },
    ],
    timeline: [
      {
        year: '1956',
        title: 'Pendirian Awal Masjid Al-Ittihad',
        description:
          'Berdiri di atas lahan pemberian Pabrik Gula Mojo Sragen dengan pengelola awal dari kalangan aktivis Muhammadiyah setempat.',
      },
      {
        year: '1965',
        title: 'Pencatatan Aset Daerah',
        description:
          'Masjid diikutsertakan dalam lomba manajemen masjid tingkat Jawa Tengah dan menjadi salah satu masjid rujukan Kabupaten Sragen.',
      },
      {
        year: '2015',
        title: 'Era Modernisasi & Pelayanan 3M',
        description:
          'Pembaruan manajemen takmir meluncurkan konsep pelayanan 24 jam, keterbukaan infak cepat berputar, serta tim layanan kebersihan dan keamanan penuh waktu.',
      },
      {
        year: '2020–Sekarang',
        title: 'Rujukan Masjid Ramah Musafir Nasional',
        description:
          'Pengembangan Warung Makan Rakyat, 55 unit sleeping box musafir, Brigade Bersih Masjid, dan kunjungan studi banding dari berbagai daerah.',
      },
    ],
    relatedLinks: [
      {
        id: 'lnk-1',
        name: 'PP Muhammadiyah',
        url: 'https://muhammadiyah.or.id',
        order: 1,
      },
      {
        id: 'lnk-2',
        name: 'PDM Kabupaten Sragen',
        url: 'https://pdmsragen.org',
        order: 2,
      },
      {
        id: 'lnk-3',
        name: 'PWM Jawa Tengah',
        url: 'https://pwmjateng.com',
        order: 3,
      },
      {
        id: 'lnk-4',
        name: 'Lazismu',
        url: 'https://lazismu.org',
        order: 4,
      },
    ],
    address: 'Jl. Raya Sukowati, Kebayan 3, Sragen Tengah, Kec. Sragen',
    city: 'Kabupaten Sragen, Jawa Tengah',
    postalCode: '57211',
    whatsapp: '6281234567890',
    whatsappDisplay: '+62 812-3456-7890',
    email: 'sekretariat@alfalahsragen.id',
    serviceHours: 'Buka 24 Jam Setiap Hari (Sekretariat: 08.00 – 21.00 WIB)',
    mapsUrl: 'https://maps.google.com/?q=Masjid+Raya+Al+Falah+Sragen',
    mapsEmbedUrl:
      'https://maps.google.com/maps?q=Masjid+Raya+Al+Falah+Sragen&t=&z=16&ie=UTF8&iwloc=&output=embed',
    socials: [
      {
        label: 'Instagram',
        handle: '@masjidalfalahsragen',
        url: 'https://instagram.com',
      },
      {
        label: 'YouTube',
        handle: 'Al Falah Sragen Official',
        url: 'https://youtube.com',
      },
      {
        label: 'Facebook',
        handle: 'Masjid Raya Al Falah Sragen',
        url: 'https://facebook.com',
      },
    ],
  },
  takmir: [
    {
      id: 'tkm-1',
      name: 'Kusnadi Ikhwani, S.P.',
      role: 'Ketua Takmir',
      division: 'Pimpinan Harian',
      tenure: '2015 – Sekarang',
      bio: 'Penggerak transformasi manajemen masjid modern dan pelayanan sosial 24 jam berbasis prinsip 3M di Masjid Raya Al Falah Sragen.',
      order: 1,
    },
    {
      id: 'tkm-2',
      name: 'H. Ahmad Fauzan, M.Pd.',
      role: 'Wakil Ketua Bidang Dakwah',
      division: 'Dakwah & Peribadatan',
      tenure: '2018 – Sekarang',
      bio: 'Mengkoordinasikan kurikulum kajian rutin harian, penjadwalan imam rawatib, serta daftar khatib Jumat mingguan.',
      order: 2,
    },
    {
      id: 'tkm-3',
      name: 'Ir. Hendra Prasetyo',
      role: 'Sekretaris Umum',
      division: 'Kesekretariatan & Humas',
      tenure: '2019 – Sekarang',
      bio: 'Menangani administrasi persuratan, layanan kunjungan studi banding DKM luar daerah, serta publikasi resmi masjid.',
      order: 3,
    },
    {
      id: 'tkm-4',
      name: 'H. Slamet Raharjo',
      role: 'Bendahara & Pengelolaan Amanah',
      division: 'Keuangan & Transparansi',
      tenure: '2016 – Sekarang',
      bio: 'Mengelola pencatatan infak, sedekah, dan laporan perputaran kas umat secara berkala dan akuntabel.',
      order: 4,
    },
    {
      id: 'tkm-5',
      name: 'Ustadz Muhammad Yusuf, Lc.',
      role: 'Koordinator Pendidikan Al-Qur’an',
      division: 'Pendidikan & Pembinaan',
      tenure: '2020 – Sekarang',
      bio: 'Membimbing kelas tahsin dewasa, TPA anak-anak, dan halaqah remaja masjid setiap pekan.',
      order: 5,
    },
    {
      id: 'tkm-6',
      name: 'Dwi Santoso',
      role: 'Kepala Operasional & Layanan Musafir',
      division: 'Sosial & Fasilitas',
      tenure: '2017 – Sekarang',
      bio: 'Memimpin kesiapsiagaan tim kebersihan, keamanan 24 jam, pengelolaan 55 sleeping box, serta dapur makan gratis.',
      order: 6,
    },
  ],
  programs: [
    {
      id: 'prg-1',
      slug: 'makan-gratis-warung-rakyat',
      title: 'Makan Gratis & Warung Rakyat',
      category: 'Sosial & Kemanusiaan',
      schedule: 'Setiap hari sesuai sesi siang & teh hangat 24 jam',
      location: 'Paviliun Makan Rakyat, Sayap Timur',
      shortDescription:
        'Hidangan halal bergizi gratis bagi jamaah, musafir, tukang becak, pekerja harian, dan masyarakat sekitar masjid.',
      fullDescription:
        'Dapur mandiri Masjid Raya Al Falah Sragen menyiapkan ratusan porsi hidangan rumahan setiap hari secara higienis. Selain jamuan makan gratis terjadwal, tersedia pula dispenser teh hangat dan wedang jahe tanpa biaya yang dapat dinikmati jamaah maupun musafir kapan saja sepanjang hari.',
      beneficiaries: 'Terbuka untuk seluruh jamaah & musafir',
      featured: true,
      image: IMAGES.freeMeal,
      order: 1,
    },
    {
      id: 'prg-2',
      slug: 'penginapan-musafir-sleeping-box',
      title: 'Penginapan Musafir (55 Sleeping Box)',
      category: 'Layanan Musafir',
      schedule: 'Buka 24 Jam (Check-in registrasi di pos penjagaan)',
      location: 'Lantai Istirahat Musafir, Sayap Selatan',
      shortDescription:
        'Fasilitas istirahat kapsul kayu bersih dengan kasur, bantal, selimut, dan pencahayaan hangat secara gratis bagi pejalan jauh.',
      fullDescription:
        'Sebagai masjid yang terletak strategis di jalur utama Sragen dekat stasiun kereta, Al Falah menyediakan sekitar 55 unit sleeping box khusus musafir yang kemalaman atau pemudik. Setiap bilik dilengkapi kasur bersih, bantal, selimut, colokan daya, dan akses dekat kamar mandi serta tempat wudu.',
      beneficiaries: 'Musafir, pemudik & tamu luar kota',
      featured: true,
      image: IMAGES.sleepingBox,
      order: 2,
    },
    {
      id: 'prg-3',
      slug: 'kajian-rutin-harian-tematik',
      title: 'Kajian Rutin Harian & Tematik',
      category: 'Dakwah & Kajian',
      schedule: 'Bakda Subuh, Bakda Maghrib & Ahad Pagi',
      location: 'Ruang Salat Utama Masjid Raya Al Falah',
      shortDescription:
        'Rangkaian majelis ilmu membahas tafsir, fiqih ibadah, akhlak keluarga, dan wawasan keislaman bersama ustadz pilihan.',
      fullDescription:
        'Program kajian disusun terstruktur agar mudah diikuti pekerja, pelajar, maupun keluarga. Setiap sesi dibuka untuk umum, dilengkapi sarana tata suara yang jernih, area khusus jamaah putri yang nyaman, serta siaran dokumentasi bagi yang berhalangan hadir.',
      beneficiaries: 'Jamaah umum, keluarga & pemuda',
      featured: true,
      image: IMAGES.studySession,
      order: 3,
    },
    {
      id: 'prg-4',
      slug: 'layanan-sosial-brigade-bersih-masjid',
      title: 'Layanan Sosial & Brigade Bersih Masjid',
      category: 'Sosial & Kemanusiaan',
      schedule: 'Penyaluran mingguan & layanan panggilan wilayah Sragen',
      location: 'Sekretariat Sosial & Seluruh Wilayah Sragen',
      shortDescription:
        'Bantuan sembako, ATM beras untuk dhuafa, santunan warga, serta armada relawan pembersih masjid gratis di Kabupaten Sragen.',
      fullDescription:
        'Melalui sinergi infak jamaah, divisi sosial menyalurkan paket bahan pangan pokok melalui program belanja gratis dan ATM beras bagi warga membutuhkan. Armada Brigade Bersih Masjid juga berkeliling membantu perawatan karpet, tempat wudu, dan sanitasi mushala maupun masjid di desa-desa sekitar Sragen.',
      beneficiaries: 'Warga dhuafa & masjid sekitar Sragen',
      featured: false,
      image: IMAGES.wuduGarden,
      order: 4,
    },
    {
      id: 'prg-5',
      slug: 'pendidikan-al-quran-tahsin',
      title: 'Pendidikan Al-Qur’an & Tahsin',
      category: 'Pendidikan',
      schedule: 'Senin – Jumat, 16.00 – 17.30 WIB & Kelas Dewasa Malam',
      location: 'Ruang Kelas Serbaguna Lantai 2',
      shortDescription:
        'Pembelajaran membaca Al-Qur’an bagi anak-anak TPA, tahsin makharijul huruf untuk dewasa, serta bimbingan hafalan dasar.',
      fullDescription:
        'Didampingi pengajar berpengalaman, program pendidikan Al-Qur’an menanamkan kecintaan membaca, memahami adab, serta praktik ibadah harian sejak dini. Kelas dewasa dibuka di waktu sore dan malam hari agar tetap ramah bagi karyawan dan ibu rumah tangga.',
      beneficiaries: 'Anak usia sekolah, remaja & jamaah dewasa',
      featured: false,
      image: IMAGES.prayerHall,
      order: 5,
    },
    {
      id: 'prg-6',
      slug: 'kampung-ramadan-dan-iktikaf',
      title: 'Kampung Ramadan & Iktikaf',
      category: 'Ramadan',
      schedule: 'Sepanjang Bulan Suci Ramadan (1–30 Ramadan)',
      location: 'Seluruh Area Masjid & Pelataran Utama',
      shortDescription:
        'Buka puasa bersama ribuan jamaah, sahur gratis sepuluh malam terakhir, tarawih berjamaah, dan layanan iktikaf penuh kenyamanan.',
      fullDescription:
        'Setiap bulan Ramadan, seluruh lini pelayanan masjid ditingkatkan. Ratusan hingga ribuan porsi takjil dan makan berbuka disajikan setiap sore, dilanjutkan salat tarawih yang khusyuk, tadarus Al-Qur’an, serta fasilitasi iktikaf bersama santap sahur pada sepuluh hari terakhir.',
      beneficiaries: 'Masyarakat Sragen & musafir Ramadan',
      featured: false,
      image: IMAGES.hero,
      order: 6,
    },
  ],
  facilities: [
    {
      id: 'fac-1',
      name: 'Ruang Salat Utama & Mezzanine',
      category: 'Ruang Salat',
      capacity: '2.500+ Jamaah',
      availability: 'Buka 24 Jam',
      description:
        'Ruang ibadah utama yang luas berlapis karpet hijau zamrud lembut, pendingin udara merata, sistem akustik jernih, serta batas shaf muslimah yang tertata nyaman.',
      highlights: [
        'Karpet tebal dibersihkan rutin setiap hari',
        'Akses kursi lipat bagi lansia & difabel',
        'Pencahayaan alami dari jendela tinggi',
      ],
      image: IMAGES.prayerHall,
    },
    {
      id: 'fac-2',
      name: 'Area Tempat Wudu & Taman Asri',
      category: 'Tempat Wudu',
      capacity: '60+ Titik Kran',
      availability: 'Buka 24 Jam',
      description:
        'Zona wudu pria dan wanita terpisah dengan material batu alam tidak licin, aliran air bersih lancar, pencahayaan baik, dan sirkulasi udara taman tropis yang menenangkan.',
      highlights: [
        'Jalur pijakan anti-selip & ramah lansia',
        'Area wudu duduk bagi jamaah berkebutuhan khusus',
        'Terpisah penuh antara jamaah putra & putri',
      ],
      image: IMAGES.wuduGarden,
    },
    {
      id: 'fac-3',
      name: 'Kamar Mandi & Toilet Bersih',
      category: 'Toilet',
      capacity: '24 Bilik Terawat',
      availability: 'Buka 24 Jam',
      description:
        'Fasilitas sanitasi berstandar kebersihan tinggi dengan petugas piket berkala setiap jam, dilengkapi sabun cair, sandal wudu tertata, dan kamar mandi bilas bagi musafir.',
      highlights: [
        'Pembersihan terjadwal oleh tim khusus 24 jam',
        'Tersedia bilik kloset duduk & jongkok',
        'Kamar mandi bersih untuk musafir menginap',
      ],
      image: IMAGES.wuduGarden,
    },
    {
      id: 'fac-4',
      name: 'Area Parkir Luas & Terjaga',
      category: 'Area Parkir',
      capacity: '80 Mobil & 250+ Motor',
      availability: 'Buka 24 Jam',
      description:
        'Lahan parkir tertata di pelataran masjid untuk kendaraan roda dua, mobil pribadi, hingga bus rombongan pengajian dengan penerangan penuh pada malam hari.',
      highlights: [
        'Petugas keamanan & pengaturan lalu lintas',
        'Titik penurunan penumpang dekat pintu utama',
        'Penerangan merata di seluruh sudut halaman',
      ],
      image: IMAGES.hero,
    },
    {
      id: 'fac-5',
      name: 'Ruang Istirahat & Sleeping Box Musafir',
      category: 'Ruang Istirahat',
      capacity: '55 Unit Kapsul',
      availability: 'Buka 24 Jam',
      description:
        'Ruang istirahat kapsul kayu minimalis lengkap dengan kasur, bantal, selimut bersih, lampu baca hangat, serta ruang tunggu santai sebelum melanjutkan perjalanan.',
      highlights: [
        'Gratis dengan registrasi identitas sederhana',
        'Tersedia loker barang & titik pengisian daya',
        'Suasana tenang terpisah dari jalur lalu-lalang',
      ],
      image: IMAGES.sleepingBox,
    },
    {
      id: 'fac-6',
      name: 'Sudut Ramah Anak & Keluarga',
      category: 'Ramah Anak',
      capacity: 'Area Pendampingan',
      availability: '05.00 – 21.00 WIB',
      description:
        'Area pendampingan ramah keluarga yang memudahkan orang tua tetap khusyuk beribadah, dilengkapi rak buku bacaan anak islami, ruang menyusui tertutup, dan papan informasi.',
      highlights: [
        'Ruang laktasi bersih & tertutup untuk ibu',
        'Koleksi buku cerita nabi & edukasi anak',
        'Lingkungan aman jauh dari kendaraan lalu-lalang',
      ],
      image: IMAGES.studySession,
    },
    {
      id: 'fac-7',
      name: 'Paviliun Makan Gratis & Pojok Minum',
      category: 'Lainnya',
      capacity: '150+ Kursi',
      availability: 'Teh & Jahe 24 Jam',
      description:
        'Area bersantap bersih beratap teduh yang menjadi lokasi layanan makan gratis harian sekaligus sudut minum teh dan wedang jahe hangat gratis untuk semua jamaah.',
      highlights: [
        'Meja kayu panjang tertata & selalu dibersihkan',
        'Dispenser teh hangat & air minum higienis',
        'Berdampingan langsung dengan taman halaman',
      ],
      image: IMAGES.freeMeal,
    },
  ],
  articles: [
    {
      id: 'art-1',
      slug: 'semangat-kas-cepat-berputar-layanan-24-jam',
      title:
        'Semangat Kas Cepat Berputar: Bagaimana Infak Jamaah Dihadirkan Kembali Menjadi Layanan 24 Jam',
      category: 'Berita Terbaru',
      date: '14 Desember 2026',
      isoDate: '2026-12-14',
      author: 'Humas Masjid Raya Al Falah',
      readTime: '4 menit baca',
      summary:
        'Laporan ringkas pemanfaatan infak umat sepanjang kuartal akhir untuk menjaga layanan makan gratis, 55 sleeping box musafir, dan kebersihan fasilitas masjid.',
      content: [
        'Setiap rupiah infak yang dititipkan jamaah di Masjid Raya Al Falah Sragen dikelola dengan satu komitmen utama: segera menghadirkan manfaat nyata di tengah umat. Sejak pagi hingga larut malam, amanah tersebut bergerak menjaga nyala dapur makan gratis, kebersihan 24 bilik sanitasi, hingga lampu baca di ruang istirahat musafir.',
        'Takmir secara rutin merangkum arus penerimaan dan penyaluran dalam papan informasi terbuka serta pertemuan evaluasi bulanan. Dengan cara ini, jamaah dan para dermawan dapat merasakan langsung dampak kebaikan dari setiap sedekah yang disalurkan.',
        'Ke depan, manajemen menargetkan peningkatan kapasitas pendidikan Al-Qur’an anak serta perluasan jangkauan armada Brigade Bersih Masjid bagi mushala di pelosok kecamatan wilayah Kabupaten Sragen.',
      ],
      image: IMAGES.hero,
      featured: true,
      status: 'terbit',
    },
    {
      id: 'art-2',
      slug: 'warung-makan-rakyat-300-porsi-jumat-berkah',
      title: 'Warung Makan Rakyat Bagikan Lebih dari 300 Porsi Siang di Hari Jumat Penuh Berkah',
      category: 'Kegiatan Sosial',
      date: '11 Desember 2026',
      isoDate: '2026-12-11',
      author: 'Tim Sosial & Dapur',
      readTime: '3 menit baca',
      summary:
        'Usai pelaksanaan salat Jumat, ratusan jamaah, pengemudi ojek daring, tukang becak, dan musafir menikmati hidangan hangat bersama di paviliun timur.',
      content: [
        'Suasana hangat tampak sejak menjelang pukul 11.30 WIB ketika para relawan mulai menata ratusan porsi nasi lengkap dengan lauk bergizi, sayur segar, dan gelas-gelas teh hangat di meja kayu panjang paviliun timur.',
        'Program makan gratis ini tidak membedakan latar belakang penerima. Siapa pun yang hadir ke masjid — baik warga sekitar, pelajar, pekerja harian, maupun pejalan luar kota — dipersilakan duduk makan bersama dalam suasana penuh persaudaraan.',
      ],
      image: IMAGES.freeMeal,
      featured: false,
      status: 'terbit',
    },
    {
      id: 'art-3',
      slug: 'persiapan-55-sleeping-box-musafir-libur-akhir-tahun',
      title:
        'Menyambut Libur Akhir Tahun, 55 Unit Sleeping Box Musafir Siap Layani Pemudik 24 Jam',
      category: 'Pengumuman Resmi',
      date: '08 Desember 2026',
      isoDate: '2026-12-08',
      author: 'Sekretariat Takmir',
      readTime: '2 menit baca',
      summary:
        'Tim operasional telah menyelesaikan pencucian menyeluruh seluruh seprai, bantal, dan selimut ruang kapsul guna menyambut peningkatan arus perjalanan akhir tahun.',
      content: [
        'Menjelang puncak mobilitas libur sekolah dan akhir tahun, seluruh fasilitas istirahat musafir Masjid Raya Al Falah Sragen telah melalui inspeksi kebersihan dan pencahayaan. Sebanyak 55 unit sleeping box dipastikan dalam kondisi prima dan gratis digunakan.',
        'Musafir yang ingin beristirahat cukup melakukan registrasi singkat dengan menunjukkan kartu identitas di pos petugas piket sayap selatan. Demi kenyamanan bersama, seluruh tamu dimohon menjaga ketenangan dan kebersihan selama berada di area istirahat.',
      ],
      image: IMAGES.sleepingBox,
      featured: false,
      status: 'terbit',
    },
    {
      id: 'art-4',
      slug: 'masjid-tempat-pulang-ramah-anak-generasi-muda',
      title: 'Menjadikan Masjid sebagai Tempat Pulang yang Ramah bagi Anak dan Generasi Muda',
      category: 'Artikel Keislaman',
      date: '03 Desember 2026',
      isoDate: '2026-12-03',
      author: 'Ustadz Muhammad Yusuf, Lc.',
      readTime: '5 menit baca',
      summary:
        'Refleksi singkat tentang pentingnya menumbuhkan kecintaan anak pada masjid melalui sapaan hangat, keteladanan lembut, dan fasilitas yang bersahabat.',
      content: [
        'Sering kali kita berharap generasi muda rajin memakmurkan masjid, namun lupa bahwa kenangan pertama mereka terhadap rumah Allah sangat ditentukan oleh sikap kita sebagai orang dewasa. Sapaan ramah dan teguran lembut jauh lebih menancap di hati dibandingkan hardikan.',
        'Di Masjid Raya Al Falah Sragen, orang tua diajak mendampingi putra-putrinya mengenal adab masjid dengan sabar. Dengan sudut baca anak dan suasana ramah keluarga, semoga tumbuh generasi yang hatinya selalu terpaut pada masjid.',
      ],
      image: IMAGES.studySession,
      featured: false,
      status: 'terbit',
    },
    {
      id: 'art-5',
      slug: 'persiapan-peringatan-hari-besar-islam-tabligh-akbar',
      title: 'Persiapan Rangkaian Peringatan Hari Besar Islam dan Tabligh Akbar Awal Tahun',
      category: 'Hari Besar Islam',
      date: '29 November 2026',
      isoDate: '2026-11-29',
      author: 'Bidang Dakwah',
      readTime: '3 menit baca',
      summary:
        'Takmir mulai menyusun jadwal penceramah, pengaturan parkir, dan layanan kesehatan ringan guna mendukung kelancaran kegiatan hari besar umat.',
      content: [
        'Rangkaian kegiatan Hari Besar Islam menjadi momentum mempererat silaturahmi lintas warga di Kabupaten Sragen. Panitia dakwah telah berkoordinasi dengan petugas keamanan dan relawan parkir guna memastikan arus kedatangan jamaah berlangsung tertib.',
        'Informasi lengkap mengenai tanggal pasti, tema kajian, serta tautan poster kegiatan akan diperbarui secara berkala melalui halaman Agenda Masjid pada portal ini.',
      ],
      image: IMAGES.prayerHall,
      featured: false,
      status: 'terbit',
    },
    {
      id: 'art-6',
      slug: 'aksi-brigade-bersih-masjid-desa-sragen',
      title: 'Armada Brigade Bersih Masjid Selesaikan Perawatan Enam Mushala di Wilayah Sragen Timur',
      category: 'Kegiatan Sosial',
      date: '24 November 2026',
      isoDate: '2026-11-24',
      author: 'Tim Brigade Bersih Masjid',
      readTime: '3 menit baca',
      summary:
        'Relawan membersihkan karpet, kipas angin, tempat wudu, serta sanitasi mushala warga secara gratis bersama pengurus setempat.',
      content: [
        'Program Brigade Bersih Masjid terus menyasar mushala dan masjid desa yang membutuhkan dukungan peralatan kebersihan profesional. Dalam pekan terakhir November, enam lokasi selesai dirawat dengan penuh kekeluargaan.',
        'Pengurus mushala di wilayah Kabupaten Sragen dapat mengajukan jadwal kunjungan melalui formulir kontak resmi pada website ini.',
      ],
      image: IMAGES.wuduGarden,
      featured: false,
      status: 'terbit',
    },
    {
      id: 'art-7',
      slug: 'kunjungan-studi-banding-takmir-lintas-provinsi',
      title: 'Rombongan Takmir dari Tiga Kabupaten Kunjungi Al Falah untuk Belajar Manajemen 3M',
      category: 'Berita Terbaru',
      date: '18 November 2026',
      isoDate: '2026-11-18',
      author: 'Sekretariat Takmir',
      readTime: '4 menit baca',
      summary:
        'Diskusi terbuka membahas struktur kerja tim operasional harian, transparansi infak, dan penyelenggaraan layanan ramah musafir 24 jam.',
      content: [
        'Kunjungan silaturahmi dibuka di ruang pertemuan utama dengan paparan singkat mengenai sejarah transformasi Masjid Raya Al Falah Sragen sejak 2015. Peserta kemudian meninjau langsung dapur makan rakyat dan area istirahat kapsul.',
        'Diharapkan berbagi pengalaman ini dapat melahirkan lebih banyak masjid yang hadir hangat melayani masyarakat di daerah masing-masing.',
      ],
      image: IMAGES.hero,
      featured: false,
      status: 'terbit',
    },
    {
      id: 'art-8',
      slug: 'panduan-registrasi-penginapan-ramadan-2027',
      title: 'Draf: Panduan Pendaftaran Iktikaf dan Layanan Sahur Ramadan 1448 H',
      category: 'Pengumuman Resmi',
      date: '18 Desember 2026',
      isoDate: '2026-12-18',
      author: 'Sekretariat Takmir',
      readTime: '2 menit baca',
      summary:
        'Artikel draf internal pengurus untuk menyusun mekanisme pendaftaran peserta iktikaf sepuluh malam terakhir.',
      content: [
        'Dokumen ini masih berstatus draf internal sehingga tidak muncul pada halaman berita publik dan hanya terlihat di dashboard /kelola.',
        'Setelah jadwal final disahkan, pengurus dapat mengubah status menjadi Terbit.',
      ],
      image: IMAGES.prayerHall,
      featured: false,
      status: 'draf',
    },
  ],
  agendas: [
    {
      id: 'agd-1',
      title: 'Kajian Subuh: Menjaga Kejernihan Hati di Tengah Kesibukan Dunia',
      type: 'Kajian Rutin',
      speaker: 'Ustadz Dr. H. Ahmad Fauzan, M.Pd.',
      dateLabel: 'Ahad, 20 Desember 2026',
      isoDate: '2026-12-20',
      time: '05.00 – 06.15 WIB',
      location: 'Ruang Salat Utama',
      description:
        'Kajian pembinaan jiwa rutin setiap Ahad pagi dilanjutkan ramah tamah sarapan hangat bersama jamaah di pelataran timur.',
      image: IMAGES.studySession,
    },
    {
      id: 'agd-2',
      title: 'Kajian Tematik Maghrib: Fikih Perjalanan & Kemudahan bagi Musafir',
      type: 'Kajian Rutin',
      speaker: 'Ustadz Muhammad Yusuf, Lc.',
      dateLabel: 'Rabu, 23 Desember 2026',
      isoDate: '2026-12-23',
      time: '18.10 – 19.00 WIB',
      location: 'Ruang Salat Utama',
      description:
        'Membahas panduan praktis salat jamak, qashar, dan adab bersafar bagi masyarakat yang sering bepergian jauh.',
      image: IMAGES.sleepingBox,
    },
    {
      id: 'agd-3',
      title: 'Khutbah Jumat: Amanah Harta dan Keberkahan Berbagi untuk Sesama',
      type: 'Khatib Jumat',
      speaker: 'Ustadz Kusnadi Ikhwani, S.P.',
      dateLabel: 'Jumat, 25 Desember 2026',
      isoDate: '2026-12-25',
      time: '11.40 – 12.35 WIB',
      location: 'Ruang Salat Utama & Mezzanine',
      description:
        'Pelaksanaan salat Jumat berjamaah dilanjutkan jamuan makan gratis di Paviliun Makan Rakyat bagi seluruh jamaah.',
      image: IMAGES.prayerHall,
    },
    {
      id: 'agd-4',
      title: 'Kerja Bakti & Aksi Brigade Bersih Masjid Lingkungan Sragen',
      type: 'Kegiatan Rutin',
      speaker: 'Tim Relawan Brigade Bersih Masjid',
      dateLabel: 'Sabtu, 26 Desember 2026',
      isoDate: '2026-12-26',
      time: '07.00 – 10.00 WIB',
      location: 'Titik Kumpul Pelataran Barat Al Falah',
      description:
        'Agenda rutin pembersihan karpet, tempat wudu, dan sanitasi mushala/masjid sasaran di wilayah Kabupaten Sragen.',
      image: IMAGES.wuduGarden,
    },
    {
      id: 'agd-5',
      title: 'Khutbah Jumat: Menyiapkan Bekal Ilmu dan Keluarga Memasuki Tahun Baru',
      type: 'Khatib Jumat',
      speaker: 'Ustadz H. Ridwan Hakim, S.Ag.',
      dateLabel: 'Jumat, 1 Januari 2027',
      isoDate: '2027-01-01',
      time: '11.42 – 12.35 WIB',
      location: 'Ruang Salat Utama & Mezzanine',
      description:
        'Refleksi pergantian waktu dalam timbangan iman, amal shalih, dan tanggung jawab membina rumah tangga islami.',
      image: IMAGES.hero,
    },
    {
      id: 'agd-6',
      title: 'Kajian Ahad Pagi: Merawat Ukhuwah dan Kepedulian Sosial Bertetangga',
      type: 'Kajian Rutin',
      speaker: 'Ustadz H. Arif Wibowo, M.Ag.',
      dateLabel: 'Ahad, 13 Desember 2026',
      isoDate: '2026-12-13',
      time: '05.00 – 06.15 WIB',
      location: 'Ruang Salat Utama',
      description:
        'Telah terlaksana dengan dihadiri jamaah lintas wilayah dan ditutup dengan pembagian sarapan hangat.',
      image: IMAGES.studySession,
    },
    {
      id: 'agd-7',
      title: 'Khutbah Jumat: Syukur dan Tanggung Jawab Menjaga Rumah Allah',
      type: 'Khatib Jumat',
      speaker: 'Ustadz Dr. H. Ahmad Fauzan, M.Pd.',
      dateLabel: 'Jumat, 11 Desember 2026',
      isoDate: '2026-12-11',
      time: '11.38 – 12.30 WIB',
      location: 'Ruang Salat Utama & Mezzanine',
      description:
        'Telah terlaksana dilanjutkan makan gratis lebih dari 300 porsi di Paviliun Makan Rakyat.',
      image: IMAGES.freeMeal,
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      title: 'Pelataran Utama Saat Senja Hangat',
      category: 'Bangunan',
      date: 'Desember 2026',
      caption:
        'Tampilan muka dan menara Masjid Raya Al Falah Sragen di Jl. Raya Sukowati pada cahaya sore yang tenang.',
      mediaType: 'image',
      image: IMAGES.hero,
    },
    {
      id: 'gal-2',
      title: 'Interior Ruang Salat Utama & Mihrab',
      category: 'Bangunan',
      date: 'Desember 2026',
      caption:
        'Karpet hijau zamrud berpadu dinding hangat kayu jati dan pencahayaan alami di ruang ibadah utama.',
      mediaType: 'image',
      image: IMAGES.prayerHall,
    },
    {
      id: 'gal-3',
      title: 'Deretan Sleeping Box Gratis Musafir',
      category: 'Fasilitas',
      date: 'November 2026',
      caption:
        'Unit kapsul kayu bersih lengkap dengan bantal, selimut, dan lampu baca bagi pejalan jauh yang singgah.',
      mediaType: 'image',
      image: IMAGES.sleepingBox,
    },
    {
      id: 'gal-4',
      title: 'Area Wudu Batu Alam & Taman Tropis',
      category: 'Fasilitas',
      date: 'November 2026',
      caption:
        'Sirkulasi udara terbuka dengan taman hijau asri menghadirkan kesegaran sebelum menunaikan salat.',
      mediaType: 'image',
      image: IMAGES.wuduGarden,
    },
    {
      id: 'gal-5',
      title: 'Suasana Majelis Kajian Rutin Jamaah',
      category: 'Kegiatan',
      date: 'Desember 2026',
      caption:
        'Jamaah dari berbagai lapisan usia duduk tertib menyimak kajian keislaman di ruang salat utama.',
      mediaType: 'image',
      image: IMAGES.studySession,
    },
    {
      id: 'gal-6',
      title: 'Kebersamaan di Paviliun Makan Rakyat',
      category: 'Kegiatan',
      date: 'Desember 2026',
      caption:
        'Program makan gratis dan sajian teh jahe hangat yang selalu terbuka bagi jamaah dan masyarakat sekitar.',
      mediaType: 'image',
      image: IMAGES.freeMeal,
    },
    {
      id: 'gal-7',
      title: 'Koordinasi Rutin Pengurus Takmir & Relawan',
      category: 'Pengurus',
      date: 'November 2026',
      caption:
        'Pertemuan berkala evaluasi layanan umat, kebersihan fasilitas, dan kesiapan agenda dakwah bulanan.',
      mediaType: 'image',
      image: IMAGES.studySession,
    },
    {
      id: 'gal-8',
      title: 'Video Dokumentasi: Sehari Bersama Layanan 24 Jam Al Falah',
      category: 'Video',
      date: 'Desember 2026',
      caption:
        'Liputan singkat suasana salat Subuh, dapur makan rakyat, pelayanan musafir, hingga kajian malam hari.',
      mediaType: 'video',
      image: IMAGES.hero,
      videoDuration: '04:32',
      videoNote:
        'Dokumentasi ringkas profil layanan umat Masjid Raya Al Falah Sragen. Tautan video resmi dapat diperbarui melalui dashboard /kelola.',
    },
  ],
  messages: [
    {
      id: 'msg-1',
      name: 'Bapak Budi Santoso',
      email: 'budi.santoso@email.id',
      contact: '0812-2789-4410',
      subject: 'Permohonan Jadwal Kunjungan Studi Banding DKM',
      body: 'Assalamu’alaikum pengurus takmir. Kami dari pengurus masjid di Karanganyar berencana melakukan silaturahmi dan belajar manajemen layanan musafir pada bulan Januari mendatang. Mohon informasi prosedur penjadwalannya.',
      createdAt: '16 Des 2026 · 09:15',
      isRead: false,
      status: 'baru',
    },
    {
      id: 'msg-2',
      name: 'Ibu Ratna Wijaya',
      email: 'ratna.wijaya@email.id',
      contact: 'ratna.wijaya@email.id',
      subject: 'Informasi Sedekah Makan Jumat',
      body: 'Assalamu’alaikum, izin bertanya untuk teknis titip amanah makan gratis hari Jumat apakah bisa berkoordinasi langsung dengan bagian dapur atau sekretariat?',
      createdAt: '14 Des 2026 · 14:40',
      isRead: true,
      status: 'dibaca',
    },
  ],
};
