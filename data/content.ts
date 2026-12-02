export type Lang = "id" | "en";
type L = Record<Lang, string>;

export const profile = {
  name: "Angelica Regina Irvan",
  email: "angelicareginairvan16@gmail.com",
  linkedin: "https://www.linkedin.com/in/angelicareginairvan/",
  // ✏️ Opsional: tambah github: "https://github.com/username-kamu"
};

export const skills: { group: L; items: string[] }[] = [
  { group: { id: "Mobile", en: "Mobile" }, items: ["Flutter", "Kotlin", "Jetpack Compose", "Java"] },
  { group: { id: "Web", en: "Web" }, items: ["HTML", "JavaScript", "TypeScript", "PHP"] },
  { group: { id: "Data & Backend", en: "Data & Backend" }, items: ["Python"] },
  { group: { id: "Database", en: "Database" }, items: ["MySQL", "Oracle SQL"] },
  { group: { id: "Desain", en: "Design" }, items: ["Figma", "Canva", "Adobe Illustrator"] },
];

const dev = (n: string, v = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${n}/${n}-${v}.svg`;
const si = (n: string) => `https://cdn.simpleicons.org/${n}`;

export const skillIcons: Record<string, string> = {
  Kotlin: dev("kotlin"),
  "Jetpack Compose": si("jetpackcompose"),
  Java: dev("java"),
  TypeScript: dev("typescript"),
  Flutter: dev("flutter"),
  Firebase: dev("firebase"),
  HTML: dev("html5"),
  CSS: dev("css3"),
  JavaScript: dev("javascript"),
  PHP: dev("php"),
  Python: dev("python"),
  Laravel: dev("laravel"),
  Bootstrap: dev("bootstrap"),
  MySQL: dev("mysql"),
  "Oracle SQL": dev("oracle"),
  Figma: dev("figma"),
  Canva: dev("canva"),
  "Adobe Illustrator": dev("illustrator", "plain"),
  CapCut: si("capcut"),
};

export type Project = {
  title: string;
  desc: L;
  tags: string[];
  slug?: string;                        // nama URL + nama folder gambar, contoh: "new-bsb"
  features?: L[];                       // daftar fitur (centang)
  youtube?: string;                     // OPSIONAL: ID video YouTube saja, contoh: "dQw4w9WgXcQ"
  shots?: string[];                     // OPSIONAL: galeri otomatis geser, contoh: ["/projects/slug/shot-1.png"]
  shotsVariant?: "web" | "mobile";      // web = 16:10 (default), mobile = 9:19.5
  image?: string;                       // cover kartu beranda DAN gambar di samping judul detail (4:3, satu gambar untuk keduanya)
  hero?: string;                        // opsional: isi hanya jika ingin gambar detail berbeda dari cover (4:3)
  link?: string;                        // link demo / GitHub / Figma
};



// Pakai slug kalau ada; kalau tidak, dibuat otomatis dari judul
export const slugOf = (p: Project) =>
  p.slug ?? p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// ✏️ Proyek TERBARU di paling atas. Salin satu blok { ... } untuk menambah proyek.
export const projects: Project[] = [
  {
    title: "New BSB Mobile Banking",
    slug: "new-bsb",
    desc: {
      id: "Aplikasi mobile banking Bank Sumsel Babel yang dibangun native dengan Kotlin dan Jetpack Compose. Sudah masuk tahap production dengan fitur login, transfer, dan mutasi rekening.",
      en: "A Bank Sumsel Babel mobile banking app built natively with Kotlin and Jetpack Compose. Already in production with login, transfer, and account statement features.",
    },
    tags: ["Mobile", "Kotlin", "Jetpack Compose", "android", "firebase" ],
    features: [
      { id: "Login yang aman", en: "Secure login" },
      { id: "Transfer antar rekening", en: "Account transfers" },
      { id: "Mutasi rekening", en: "Account statements" },
      { id: "Terus dikembangkan, fitur baru menyusul", en: "Actively developed, more features coming" },
    ],
    shotsVariant: "mobile",
    // ✏️ Aktifkan baris di bawah satu per satu setelah filenya ada di public/projects/new-bsb/
    image: "/projects/new-bsb/cover.png",
    shots: ["/projects/new-bsb/shot-1.png", "/projects/new-bsb/shot-2.png", "/projects/new-bsb/shot-3.png", "/projects/new-bsb/shot-4.png"],
    // youtube: "hTY4CcDYsi4",
  },
  {
    title: "Sipena: Sistem Penilaian Kinerja Pegawai (KKPKP)",
    slug: "kinerja-pegawai",
    desc: {
      id: "Aplikasi web penilaian kualitas pelayanan cabang bank melalui Kertas Kerja Penilaian Kinerja Pegawai (KKPKP). Penyelia menilai, Pinca atau Wakil Pinca menyetujui atau menolak, dan Backoffice Divisi OPR mengelola data serta laporan. Peran saya: UI/UX designer dan system analyst.",
      en: "A web app for evaluating bank branch service quality through the Employee Performance Evaluation Worksheet (KKPKP). Supervisors submit the assessments, the Branch Head or Deputy approves or rejects them, and the OPR Division Backoffice manages data and reports. My role: UI/UX designer and system analyst.",
    },
    tags: ["Web", "UI/UX", "System Analysis"],
    features: [
      { id: "Penilaian oleh penyelia untuk Teller, Customer Service, Satpam, dan kondisi fisik cabang", en: "Supervisor evaluation of Tellers, Customer Service, Security, and branch facilities" },
      { id: "Persetujuan penilaian (approve/reject) oleh Pinca dan Wakil Pinca", en: "Evaluation approval (approve/reject) by the Branch Head and Deputy" },
      { id: "Backoffice untuk mengelola user, cabang, hak akses, periode, dan aspek penilaian", en: "OPR Division Backoffice to manage users, branches, access rights, periods, and evaluation aspects" },
      { id: "Laporan hasil penilaian: IKL per tugas, WOM, IKL overall, dan status penilaian", en: "Evaluation reports: IKL per task, WOM, overall IKL, and evaluation status" },
    ],
    image: "/projects/kinerja-pegawai/cover.png",
    // shots: ["/projects/kinerja-pegawai/shot-1.png", "/projects/kinerja-pegawai/shot-2.png", "/projects/kinerja-pegawai/shot-3.png", "/projects/kinerja-pegawai/shot-4.png"],
  },
  {
    title: "Helpdesk Track – Sistem ETL & Dashboard Monitoring",
    slug: "track-etl",
    desc: {
      id: "Program yang mengambil data tiket helpdesk dari API, membersihkannya, lalu menampilkannya di dashboard web berisi grafik, peringkat petugas, dan lainnya.",
      en: "A program that pulls helpdesk ticket data from an API, cleans it, and shows it on a web dashboard with charts, agent rankings, and more.",
    },
    tags: ["Python", "ETL", "HTML", "Dashboard", ],
    features: [
      { id: "Mengambil data tiket helpdesk dari API", en: "Pulls helpdesk ticket data from an API" },
      { id: "Pembersihan dan transformasi data (ETL)", en: "Data cleaning and transformation (ETL)" },
      { id: "Grafik monitoring tiket", en: "Ticket monitoring charts" },
      { id: "Peringkat kinerja petugas", en: "Agent performance ranking" },
    ],
    image: "/projects/track-etl/cover.png",
    shots: ["/projects/track-etl/shot-1.png", "/projects/track-etl/shot-2.png", "/projects/track-etl/shot-3.png"],
    youtube: "9WwjHwy5ib4"
  },
  {
    title: "Redesign Aplikasi Mobile Banking",
    slug: "redesign-mobile-banking",
    desc: {
      id: "Mendesain ulang fitur dan UI/UX aplikasi mobile perbankan dengan Flutter sesuai kebutuhan bisnis, termasuk debugging, testing, dan optimasi.",
      en: "Redesigned features and UI/UX of a mobile banking app in Flutter to match business needs, including debugging, testing, and optimization.",
    },
    tags: [ "Mobile", "Flutter", "BLoC State Management"],
    features: [
      { id: "Redesign beranda dan menu utama", en: "Redesigned home and main menu" },
      { id: "Alur login dan transaksi lebih sederhana", en: "Simpler login and transaction flow" },
      { id: "Debugging, testing, dan optimasi performa", en: "Debugging, testing, and performance tuning" },
      { id: "Dokumentasi alur fitur dan struktur kode", en: "Documented feature flows and code structure" },
    ],
    shotsVariant: "mobile",
    image: "/projects/redesign-mobile-banking/cover.png",
    shots: ["/projects/redesign-mobile-banking/shot-1.png", "/projects/redesign-mobile-banking/shot-2.png", "/projects/redesign-mobile-banking/shot-3.png"],
  },
  {
  title: "Pendaftaran SMK Jalur Prestasi",
  slug: "pendaftaran-smk",
  desc: {
    id: "PJP SMK merupakan platform berbasis web untuk memfasilitasi proses pendaftaran calon siswa SMK melalui jalur prestasi di Palembang. Sistem ini menyediakan informasi sekolah, kuota penerimaan, pengajuan pendaftaran, serta pemeringkatan berdasarkan prestasi akademik dan non-akademik.",
    en: "PJP SMK is a web-based platform that facilitates vocational high school admissions through the achievement track in Palembang. The system provides school information, admission quotas, application submissions, and ranking based on academic and non-academic achievements.",
  },
  tags: ["Web", "PHP", "Laravel", "MySQL", "HTML", "CSS",],
  features: [
    {
      id: "Informasi sekolah dan kuota penerimaan siswa",
      en: "School information and student admission quotas",
    },
    {
      id: "Pengajuan pendaftaran calon siswa melalui jalur prestasi",
      en: "Student admission applications through the achievement track",
    },
    {
      id: "Sistem pemeringkatan berdasarkan prestasi akademik dan non-akademik",
      en: "Ranking system based on academic and non-academic achievements",
    },
    {
      id: "Pemantauan dan pengawasan proses pendaftaran oleh otoritas pendidikan",
      en: "Admission monitoring and supervision by education authorities",
    },
    {
      id: "Transparansi proses seleksi sesuai ketentuan yang berlaku",
      en: "Transparent selection process in accordance with applicable regulations",
    },
  ],
  image: "/projects/smk/cover.png",
},{
  title: "Arsip SK Piutang Pajak (BAPENDA)",
  slug: "arsip-sk-bapenda",
  desc: {
    id: "Aplikasi berbasis web untuk mengelola dan mengarsipkan Surat Keputusan (SK) penghapusan dan pengurangan piutang pajak. Sistem ini membantu proses digitalisasi dokumen arsip serta mempermudah pencarian, penyimpanan, dan pemantauan data piutang pajak.",
    en: "A web-based application for managing and archiving tax receivable write-off and reduction decrees. The system supports the digitization of archival documents and simplifies document retrieval, storage, and tax receivable monitoring.",
  },
  tags: ["Web", "PHP", "MySQL"],
  features: [
    {
      id: "Pengelolaan dan penyimpanan arsip SK secara digital",
      en: "Digital management and storage of tax decrees",
    },
    {
      id: "Pencarian dan penelusuran dokumen arsip",
      en: "Archival document search and retrieval",
    },
    {
      id: "Pemantauan data piutang dan denda pajak",
      en: "Tax receivable and penalty monitoring",
    },
    {
      id: "Pembuatan dan pengunduhan laporan SK piutang berdasarkan jenis dan rentang tanggal",
      en: "Generation and download of tax receivable decree reports by type and date range",
    },
  ],
  image: "/projects/arsip-sk-bapenda/cover.png",
},
  {
    title: "Pendaftaran Pekan Olahraga POLSRI (POP)",
    slug: "pop-polsri",
    desc: {
      id: "Aplikasi berbasis web untuk memfasilitasi pendaftaran peserta Pekan Olahraga POLSRI (POP). Sistem ini dirancang untuk menyederhanakan proses pendaftaran serta membantu admin dalam mengelola data peserta secara lebih efisien.",
      en: "A web-based application for managing participant registration for the POLSRI Sports Week (POP). The system simplifies the registration process and helps administrators manage participant data efficiently.",
    },
    tags: ["Web", "HTML", "CSS", "JavaScript", "Bootstrap"],
    features: [
      {
        id: "Pendaftaran peserta Pekan Olahraga POLSRI secara online",
        en: "Online registration for POLSRI Sports Week participants",
      },
      {
        id: "Pengisian dan pengelolaan data pendaftaran peserta",
        en: "Participant registration data submission and management",
      },
      {
        id: "Pengelolaan dan pemantauan data peserta oleh admin",
        en: "Participant data management and monitoring by administrators",
      },
    ],   
    image: "/projects/pop/cover.png",
  },
  {
  title: "Sistem Informasi Pramuka PRASDUPA",
  slug: "prasdupa",
  desc: {
    id: "Sistem informasi berbasis web responsif untuk organisasi Pramuka PRASDUPA (Pramuka SMA Negeri 2 Palembang). Platform ini dikembangkan untuk mempermudah pengelolaan dan penyebaran informasi kepramukaan melalui tampilan yang modern, menarik, dan mudah digunakan.",
    en: "A responsive web-based information system for PRASDUPA (Scout Organization of SMA Negeri 2 Palembang). The platform is designed to simplify the management and distribution of scouting information through a modern, engaging, and user-friendly interface.",
  },
  tags: ["Web", "HTML", "CSS", "JavaScript", "Bootstrap"],
  features: [
    {
      id: "Penyajian informasi kegiatan dan organisasi Pramuka",
      en: "Display of scouting organization and activity information",
    },
    {
      id: "Pengelolaan dan publikasi informasi kepramukaan",
      en: "Management and publication of scouting information",
    },
    {
      id: "Tampilan web responsif dan mudah digunakan",
      en: "Responsive and user-friendly web interface",
    },
  ],
  image: "/projects/prasdupa/cover.png",
},
{
  title: "PCB Dua Lapis IoT (ESP32)",
  slug: "iot-esp32",
  desc: {
    id: "Merancang Printed Circuit Board (PCB) dua lapis untuk proyek Internet of Things (IoT) berbasis ESP32. Sistem ini mengintegrasikan sensor suhu dan kelembapan untuk pemantauan lingkungan serta kontrol lampu LED RGB secara terintegrasi.",
    en: "Designed a double-layer Printed Circuit Board (PCB) for an ESP32-based Internet of Things (IoT) project. The system integrates temperature and humidity sensors for environmental monitoring and RGB LED control.",
  },
  tags: ["IoT", "ESP32", "PCB Design", "Electronics"],
  features: [
    {
      id: "Perancangan PCB dua lapis untuk perangkat IoT berbasis ESP32",
      en: "Double-layer PCB design for an ESP32-based IoT device",
    },
    {
      id: "Integrasi sensor untuk pengukuran suhu dan kelembapan",
      en: "Sensor integration for temperature and humidity measurement",
    },
    {
      id: "Implementasi kontrol lampu LED RGB",
      en: "RGB LED lighting control implementation",
    },
    {
      id: "Integrasi komponen elektronik dalam satu rangkaian PCB",
      en: "Integration of electronic components into a single PCB circuit",
    },
  ],
  image: "/projects/iot/cover.png",
},
  {
    title: "Robot Penghindar Hambatan",
    slug: "robot-penghindar-hambatan",
    desc: { id: "Robot yang mendeteksi dan menghindari rintangan secara otomatis.", en: "A robot that detects and avoids obstacles automatically." },
    tags: ["Embedded", "Hardware"],
    image: "/projects/robotic/cover.png",
  },
  {
  title: "Go Laundry",
  slug: "go-laundry",
  desc: {
    id: "Aplikasi desktop Sistem Manajemen Go Laundry yang dikembangkan menggunakan VB.NET untuk mempermudah pengelolaan operasional bisnis laundry, meliputi data pelanggan, karyawan, dan transaksi.",
    en: "A desktop-based Go Laundry Management System developed using VB.NET to simplify laundry business operations, including customer, employee, and transaction management.",
  },
  tags: ["Desktop App", "VB.NET", "Visual Studio"],
  image: "/projects/go-laundry/cover.png",
  features: [
    {
      id: "Pengelolaan data pelanggan",
      en: "Customer data management",
    },
    {
      id: "Pengelolaan data karyawan",
      en: "Employee data management",
    },
    {
      id: "Pencatatan dan pengelolaan transaksi laundry",
      en: "Laundry transaction recording and management",
    },
    {
      id: "Pengelolaan data operasional bisnis laundry",
      en: "Laundry business operational data management",
    },
  ],
},
  {
  title: "Desain Grafis & Branding",
  slug: "desain-grafis",
  desc: {
    id: "Kumpulan karya desain: poster, undangan digital, serta branding lengkap Kemplang Lemaknyo (logo, kemasan, konten media sosial, dan infografis).",
    en: "A collection of design work: posters, digital invitations, and full Kemplang Lemaknyo branding (logo, packaging, social media, and infographics).",
  },
  tags: ["Adobe Illustrator", "Canva", "Branding"],
  shotsVariant: "web",
  image: "/projects/desain-grafis/cover.png",
},
  {
  title: "Sistem Informasi KPU (Mobile)",
  slug: "kpu-mobile",
  desc: {
    id: "Aplikasi seluler KPU-KU yang dikembangkan untuk mempermudah proses pendaftaran dan verifikasi dalam pemilu. Aplikasi ini berfokus pada pengelolaan data pemilih, verifikasi identitas, serta penyediaan informasi terkait proses pemilu guna meningkatkan transparansi dan efisiensi administrasi.",
    en: "A mobile application called KPU-KU designed to simplify election registration and verification processes. It focuses on voter data management, identity verification, and providing election-related information to improve transparency and administrative efficiency.",
  },
  tags: ["Android", "Java", "Mobile"],
  shotsVariant: "mobile",
  image: "/projects/kpu-mobile/cover.png",
},
{
  title: "Aplikasi Pemesanan Hotel",
  slug: "hotel-mobile",
  desc: {
    id: "Aplikasi mobile untuk mengelola proses reservasi hotel, mulai dari melihat daftar kamar yang tersedia, melakukan pemesanan, hingga mengakses detail transaksi. Dilengkapi antarmuka modern untuk memberikan pengalaman navigasi yang mudah dan praktis bagi pengguna.",
    en: "A mobile application for managing hotel reservations, from browsing available rooms and making bookings to viewing transaction details. It features a modern interface that provides users with a simple and convenient navigation experience.",
  },
  tags: ["Android", "Java", "Mobile"],
  shotsVariant: "mobile",
  image: "/projects/hotel-mobile/cover.png",
},
];

export const experience: { role: L; org: string; period: L; points: L[] }[] = [
  {
    role: { id: "Magang Mobile Application & Technology", en: "Mobile Application & Technology Intern" },
    org: "Bank Sumsel Babel",
    period: { id: "Jul 2025 – Sekarang", en: "Jul 2025 – Present" },
    points: [
      { id: "Redesign fitur dan UI/UX aplikasi mobile perbankan dengan Flutter.", en: "Redesigned banking mobile app features and UI/UX with Flutter." },
      { id: "Debugging, testing, dan optimasi agar aplikasi berjalan optimal.", en: "Debugged, tested, and optimized the app." },
      { id: "Berkolaborasi dengan tim backend, QA, dan UI/UX.", en: "Collaborated with backend, QA, and UI/UX teams." },
      { id: "Mendokumentasikan alur fitur, struktur kode, dan perubahan sistem.", en: "Documented feature flows, code structure, and system changes." },
    ],
  },
  {
    role: { id: "Magang", en: "Intern" },
    org: "BAPENDA Kota Palembang",
    period: { id: "Agu – Nov 2023", en: "Aug – Nov 2023" },
    points: [
      { id: "Memverifikasi data dan menyusun alur permohonan sertifikat hingga legalisasi.", en: "Verified data and mapped the certificate request flow through legalization." },
      { id: "Membantu digitalisasi lebih dari 100 arsip SK piutang pajak.", en: "Helped digitize 100+ tax receivable decrees." },
      { id: "Merancang aplikasi web pengarsipan SK berbasis web.", en: "Designed and built a web app for archiving decrees." },
    ],
  },
];
export const certs = [
  { name: "Junior Graphic Designer", img: "/certs/graphic-designer.png" },
  { name: "Junior Mobile Programmer", img: "/certs/mobile-programmer.png" },
  { name: "Database Programming", img: "/certs/database.png" },
];

export const education: {
  school: string; program: L; period: L; place: string; status?: L; thesis?: L;
}[] = [
  {
    school: "Universitas Bina Nusantara (BINUS)",
    program: { id: "S1 Teknik Informatika", en: "B.Sc. Informatics Engineering" },
    period: { id: "Agu 2026 – Sekarang", en: "Aug 2026 – Present" },
    status: { id: "Mahasiswa aktif", en: "Active student" },
    place: "Online, Indonesia",
  },
  {
    school: "Politeknik Negeri Sriwijaya",
    program: { id: "D3 Teknik Komputer · IPK 3.37/4.00", en: "D3 Computer Engineering · GPA 3.37/4.00" },
    period: { id: "Sep 2021 – Sep 2024", en: "Sep 2021 – Sep 2024" },
    place: "Palembang, Indonesia",
    thesis: {
      id: "Aplikasi Pendaftaran SMK Melalui Jalur Prestasi Secara Online",
      en: "Online Vocational High School Admission via Achievement Track Application",
    },
  },
];

export const t = {
  id: {
    nav: ["Tentang", "Keahlian", "Proyek", "Pengalaman", "Kontak"],
    role: "Software Developer",
    hero: "Saya membangun software yang rapi, cepat, dan enak dipakai, dengan keahlian khusus di aplikasi mobile.",
    cta1: "Lihat proyek", cta2: "Hubungi saya",
    aboutT: "Tentang saya",
    about: "Saya berpengalaman mengerjakan sistem informasi untuk organisasi dan instansi, dari aplikasi mobile sampai web dan basis data. Saya teliti, proaktif, cepat beradaptasi, dan nyaman bekerja mandiri maupun dalam tim. Saya terus belajar mengikuti perkembangan teknologi.",
    skillsT: "Keahlian", projectsT: "Proyek", expT: "Pengalaman",
    aboutInfo: [
      { label: "Bahasa", value: "Indonesia (aktif), Inggris (pasif)" },
      { label: "Terbuka untuk", value: "Software, Mobile, Web" },
    ],
    eduT: "Pendidikan",
    edu: "D3 Teknik Komputer, Politeknik Negeri Sriwijaya (2021–2024), IPK 3.37/4.00",
    certT: "Sertifikat kompetensi BNSP",
    contactT: "Mari bekerja sama",
    contact: "Punya peluang atau proyek? Kirim pesan, saya balas secepatnya.",
    email: "Kirim email", old: "Portofolio lama", view: "Lihat detail", cv: "Unduh CV", cvId: "Unduh CV (Indonesia)", cvEn: "Unduh CV (Inggris)",
avail: "Terbuka untuk peluang baru",
contactHead1: "Punya ide atau peluang?", contactHead2: "Ayo wujudkan bersama.",
locT: "Lokasi",
 nowT: "Sedang dikerjakan", now: "Magang Mobile Application & Technology di Bank Sumsel Babel: membangun dan menyempurnakan aplikasi mobile banking dengan Kotlin.", back: "Kembali ke proyek", overview: "Ringkasan", featT: "Fitur utama", techT: "Teknologi yang dipakai", videoT: "Video demo", shotsT: "Tampilan aplikasi", play: "Putar video demo", next: "Proyek berikutnya", repo: "Buka tautan proyek",
all: "Semua", thesisT: "Judul laporan akhir", certHint: "Klik untuk memperbesar",
  },
  en: {
    nav: ["About", "Skills", "Projects", "Experience", "Contact"],
    role: "Software Developer",
    hero: "I build software that is clean, fast, and pleasant to use, with a special focus on mobile apps.",
    cta1: "See projects", cta2: "Contact me",
    aboutT: "About me",
    about: "I have built information systems for organizations and government agencies, from mobile apps to web and databases. I'm detail-oriented, proactive, quick to adapt, and comfortable working solo or in a team. I keep learning as technology evolves.",
    skillsT: "Skills", projectsT: "Projects", expT: "Experience",
    aboutInfo: [
      { label: "Languages", value: "Indonesian (active), English (passive)" },
      { label: "Open to", value: "Software, Mobile, Web" },
    ],
    eduT: "Education & certifications",
    edu: "D3 Computer Engineering, Politeknik Negeri Sriwijaya (2021–2024), GPA 3.37/4.00",
    certT: "BNSP competency certificates",
    contactT: "Let's work together",
    contact: "Have an opportunity or a project? Send a message and I'll reply soon.",
    email: "Send email", old: "Previous portfolio", view: "View details", cv: "Download CV", cvId: "Download CV (Indonesian)", cvEn: "Download CV (English)",
avail: "Open to new opportunities",
contactHead1: "Got an idea or opportunity?", contactHead2: "Let's build it together.",
locT: "Location", nowT: "Currently", now: "Mobile Application & Technology intern at Bank Sumsel Babel: building and refining a mobile banking app with Kotlin.", back: "Back to projects", overview: "Overview", featT: "Key features", techT: "Technologies used", videoT: "Demo video", shotsT: "App screens", play: "Play demo video", next: "Next project", repo: "Open project link",
    all: "All", thesisT: "Final project title", certHint: "Click to enlarge",
  },
};
