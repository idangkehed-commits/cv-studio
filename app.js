// ============================================================================
// CV STUDIO PRO - SMART INTERVIEWER, AUTO-GENERATOR & LIVE STUDIO ENGINE
// ============================================================================

const STORAGE_KEY = 'cv_studio_pro_data_v1';

// 3 Preset Profil Profesional (Perbankan/BUMN, Tech/Creative, Fresh Graduate MT)
const SAMPLE_PROFILES = {
  banking: {
    settings: {
      templateId: 'kinobi-id',
      accentColor: '#1e40af',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontSize: 'normal',
      lang: 'id',
      targetIndustry: 'Perbankan, Keuangan & BUMN'
    },
    personal: {
      fullName: 'Rizky Pratama Wijaya, S.E., M.M.',
      jobTitle: 'Senior Relationship Manager & Credit Analyst',
      email: 'rizky.wijaya@email.id',
      phone: '+62 812-3456-7890',
      location: 'Jakarta Selatan, DKI Jakarta',
      linkedin: 'linkedin.com/in/rizkypratamawijaya',
      portfolio: 'rizkywijaya-portfolio.id',
      birthPlaceDate: 'Bandung, 14 Mei 1996',
      gender: 'Laki-laki',
      maritalStatus: 'Menikah',
      nationality: 'Indonesia',
      showPhoto: true,
      photoUrl: ''
    },
    summary: 'Profesional Perbankan dan Analisis Kredit dengan pengalaman lebih dari 5 tahun dalam pengelolaan portofolio kredit konsumer (KSM/KPR) serta pembiayaan UMKM (KUR & KUM). Terbukti berhasil meningkatkan pertumbuhan penyaluran kredit sebesar 142% YoY dengan rasio kredit bermasalah (NPL) terjaga di bawah 0,8%. Memiliki keahlian mendalam dalam analisis kelayakan finansial (5C), akuisisi nasabah korporat/payroll, negosiasi strategis, dan kepemimpinan tim pemasaran.',
    highlights: [
      { title: 'Rp 68,5 Miliar Booking Kredit', desc: 'Melampaui target tahunan hingga 142% pada segmen Kredit Serbaguna Mikro (KSM) & KUR.' },
      { title: 'NPL 0,65% (Sangat Sehat)', desc: 'Menjaga kualitas aset kredit jauh di bawah batas toleransi risiko cabang melalui mitigasi 5C ketat.' },
      { title: 'Best Sales Performer 2025', desc: 'Peringkat 1 Relationship Manager Terbaik tingkat Regional atas pencapaian akuisisi payroll instansi.' }
    ],
    experiences: [
      {
        company: 'PT Bank Mandiri (Persero) Tbk',
        role: 'Relationship Manager KSM & Mikro',
        type: 'Full-Time',
        location: 'Jakarta',
        startDate: 'Jan 2023',
        endDate: 'Sekarang',
        description: '• Mengelola portofolio kredit konsumer (KSM) dan UMKM (KUR/KUM) senilai total Rp 68,5 Miliar dengan pencapaian 142% dari target tahunan.\n• Melakukan akuisisi kerja sama payroll dan sosialisasi fasilitas kredit pada 35+ instansi BUMN, rumah sakit, dan perusahaan swasta.\n• Menyusun analisis kelayakan kredit berbasis prinsip 5C dan verifikasi lapangan sehingga rasio NPL terjaga di angka 0,65%.\n• Membimbing 6 staf Junior Sales & Telemarketing dalam strategi pendekatan nasabah berbasis WhatsApp CRM dan portal digital.'
      },
      {
        company: 'PT Bank Central Asia Tbk (BCA)',
        role: 'Credit Analyst & Account Officer',
        type: 'Full-Time',
        location: 'Bandung',
        startDate: 'Mar 2020',
        endDate: 'Des 2022',
        description: '• Menganalisis lebih dari 250 pengajuan kredit modal kerja dan investasi per kuartal dengan waktu pemrosesan (SLA) 30% lebih cepat.\n• Melakukan evaluasi laporan keuangan (neraca, laba rugi, arus kas) dan penilaian agunan nasabah komersial.\n• Meningkatkan retensi nasabah prioritas dan top-up fasilitas kredit hingga 28% melalui pelayanan konsultatif.'
      }
    ],
    educations: [
      {
        school: 'Universitas Padjadjaran (UNPAD)',
        degree: 'S1 Manajemen Keuangan (Fakultas Ekonomi & Bisnis)',
        location: 'Bandung',
        startDate: '2015',
        endDate: '2019',
        gpa: '3.78 / 4.00 (Cum Laude)',
        description: '• Fokus Studi: Manajemen Risiko Perbankan, Analisis Laporan Keuangan, & Pasar Modal.\n• Penerima Beasiswa Unggulan Akademik selama 4 semester berturut-turut.'
      }
    ],
    skills: {
      hard: 'Analisis Kredit (5C), Manajemen Risiko Perbankan, Akuisisi Nasabah B2B & B2C, Analisis Laporan Keuangan, Negosiasi Komersial, Kredit Konsumer (KSM/KPR) & UMKM (KUR)',
      soft: 'Kepemimpinan Tim, Komunikasi Persuasif, Problem Solving, Orientasi Target Tinggi, Manajemen Waktu, Berpikir Analitis',
      tools: 'Microsoft Excel Advance (Pivot/VLOOKUP/Macro), Sistem Informasi Debitur (SLIK OJK), Core Banking System, Power BI, Canva, CRM Digital'
    },
    projects: [
      {
        name: 'Digitalisasi Portal Leads & Kalkulator Simulasi KSM',
        role: 'Project Initiator',
        date: '2025',
        link: 'portal-nasabah-ksm.id',
        description: '• Merancang sistem simulasi angsuran KSM instan dan database prospek nasabah terintegrasi untuk mempercepat respons penawaran sales dari 2 hari menjadi 5 menit.'
      }
    ],
    certifications: [
      { name: 'Sertifikasi Manajemen Risiko Perbankan (SMRP) Level 2', issuer: 'LSPP / BNSP', year: '2024' },
      { name: 'Certified Credit & Financial Statement Analyst', issuer: 'Ikatan Bankir Indonesia (IBI)', year: '2023' },
      { name: 'Wakil Agen Penjual Efek Reksa Dana (WAPERD)', issuer: 'OJK / TICMI', year: '2022' }
    ],
    organizations: [
      {
        name: 'Himpunan Mahasiswa Manajemen FEB UNPAD',
        role: 'Kepala Divisi Kemitraan & Kewirausahaan',
        date: '2017 – 2018',
        description: '• Berhasil menghimpun dana sponsorship Rp 120 Juta untuk konferensi ekonomi nasional mahasiswa.'
      }
    ],
    languages: [
      { name: 'Bahasa Indonesia', level: 'Penutur Asli (Native)' },
      { name: 'Bahasa Inggris', level: 'Profesional (TOEFL ITP: 565)' }
    ],
    awards: [
      { title: 'Best Relationship Manager Regional 1', issuer: 'Bank Mandiri', year: '2025' },
      { title: 'Juara 2 National Financial Case Competition', issuer: 'Universitas Indonesia', year: '2018' }
    ],
    hobbies: 'Olahraga Lari Maraton, Investasi Pasar Modal, Membaca Buku Ekonomi & Bisnis, Kegiatan Sosial UMKM'
  },

  creativeTech: {
    settings: {
      templateId: 'canva-creative',
      accentColor: '#be185d',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontSize: 'normal',
      lang: 'id',
      targetIndustry: 'Kreatif, Digital Marketing, UI/UX & Teknologi'
    },
    personal: {
      fullName: 'Nadia Larasati Putri, S.Ds.',
      jobTitle: 'Senior Digital Marketing & Creative Brand Strategist',
      email: 'nadia.larasati@creative.id',
      phone: '+62 813-9876-5432',
      location: 'Jakarta & Remote',
      linkedin: 'linkedin.com/in/nadialarasati',
      portfolio: 'behance.net/nadialarasati',
      birthPlaceDate: 'Surabaya, 22 Agustus 1998',
      gender: 'Perempuan',
      maritalStatus: 'Belum Menikah',
      nationality: 'Indonesia',
      showPhoto: true,
      photoUrl: ''
    },
    summary: 'Creative Brand Strategist & Spesialis Digital Marketing dengan 4+ tahun pengalaman memimpin kampanye 360-derajat, desain identitas visual, dan optimasi media sosial untuk brand FMCG serta startup teknologi. Berhasil meningkatkan pertumbuhan audiens organik hingga 320% dan menghasilkan ROAS 5,4x pada kampanye iklan berbayar. Menggabungkan kepekaan estetika desain dengan pengambilan keputusan berbasis data.',
    highlights: [
      { title: '+320% Pertumbuhan Organik', desc: 'Membangun komunitas TikTok & Instagram brand dari 15.000 menjadi 210.000+ pengikut aktif.' },
      { title: '5,4x Return on Ad Spend', desc: 'Mengoptimalkan kreatif iklan Meta Ads & TikTok Ads dengan konversi penjualan Rp 4,2 Miliar.' },
      { title: '40+ Kampanye Brand', desc: 'Memimpin arahan visual dan copywriting untuk peluncuran produk nasional.' }
    ],
    experiences: [
      {
        company: 'Lumina Creative Agency & Tech',
        role: 'Lead Creative & Social Media Strategist',
        type: 'Full-Time',
        location: 'Jakarta',
        startDate: 'Feb 2023',
        endDate: 'Sekarang',
        description: '• Memimpin tim kreatif beranggotakan 8 desainer grafis, videografer, dan copywriter dalam menangani 12 klien korporat dan startup.\n• Merancang strategi konten viral yang menghasilkan lebih dari 25 juta tayangan organik dalam 6 bulan.\n• Berkolaborasi dengan tim Performance Marketing meningkatkan CTR iklan sebesar 48% melalui eksperimen A/B testing visual.'
      },
      {
        company: 'Nusantara Beauty Group',
        role: 'Brand & Visual Designer',
        type: 'Full-Time',
        location: 'Surabaya',
        startDate: 'Jul 2021',
        endDate: 'Jan 2023',
        description: '• Meremajakan identitas visual (rebranding) untuk 5 lini produk utama sehingga meningkatkan daya tarik kemasan di ritel modern.\n• Memproduksi aset kampanye digital, UI landing page promosi, dan materi KOL/Influencer marketing.'
      }
    ],
    educations: [
      {
        school: 'Institut Teknologi Sepuluh Nopember (ITS)',
        degree: 'S1 Desain Komunikasi Visual (DKV)',
        location: 'Surabaya',
        startDate: '2017',
        endDate: '2021',
        gpa: '3.84 / 4.00',
        description: '• Tugas Akhir Terbaik kategori Branding & Media Interaktif Digital.'
      }
    ],
    skills: {
      hard: 'Brand Strategy, Social Media Management, Copywriting, UI/UX Design, Content Marketing, Meta & TikTok Ads, Art Direction, SEO Content',
      soft: 'Kreativitas Tinggi, Storytelling Visual, Kolaborasi Lintas Tim, Adaptif terhadap Tren, Presentasi Klien',
      tools: 'Figma, Adobe Photoshop, Adobe Illustrator, Premiere Pro, Canva Pro, Google Analytics 4, Meta Business Suite, Notion'
    },
    projects: [
      {
        name: 'Kampanye Nasional #BanggaKaryaLokal 2025',
        role: 'Creative Lead',
        date: '2025',
        link: 'behance.net/gallery/banggakaryalokal',
        description: '• Kampanye kolaborasi 50+ kreator yang meraih 12 juta impresi dan memenangkan penghargaan Best Digital Campaign.'
      }
    ],
    certifications: [
      { name: 'Meta Certified Digital Marketing Associate', issuer: 'Meta', year: '2024' },
      { name: 'Google UX Design Professional Certificate', issuer: 'Google / Coursera', year: '2023' }
    ],
    organizations: [
      {
        name: 'Komunitas Desainer Muda Indonesia',
        role: 'Koordinator Program & Workshop',
        date: '2020 – 2022',
        description: '• Menyelenggarakan 15 webinar desain dan portofolio review bagi 3.000+ mahasiswa.'
      }
    ],
    languages: [
      { name: 'Bahasa Indonesia', level: 'Native' },
      { name: 'Bahasa Inggris', level: 'Fluent (IELTS 7.5)' }
    ],
    awards: [
      { title: 'Bronze Winner Citra Pariwara Digital Category', issuer: 'Citra Pariwara', year: '2024' }
    ],
    hobbies: 'Fotografi Analog, Eksplorasi Pameran Seni, Ilustrasi Digital, Cafe Hopping'
  },

  freshgrad: {
    settings: {
      templateId: 'harvard-ats',
      accentColor: '#111827',
      fontFamily: "'Merriweather', Georgia, serif",
      fontSize: 'normal',
      lang: 'id',
      targetIndustry: 'Fresh Graduate / Management Trainee (MT) / Umum'
    },
    personal: {
      fullName: 'Dimas Aditya Saputra, S.T.',
      jobTitle: 'Fresh Graduate Teknik Industri — Management Trainee & Operations',
      email: 'dimas.aditya@alumni.ac.id',
      phone: '+62 857-1122-3344',
      location: 'Yogyakarta / Siap Ditempatkan di Seluruh Indonesia',
      linkedin: 'linkedin.com/in/dimasadityasaputra',
      portfolio: 'github.com/dimasaditya',
      birthPlaceDate: 'Yogyakarta, 10 November 2003',
      gender: 'Laki-laki',
      maritalStatus: 'Belum Menikah',
      nationality: 'Indonesia',
      showPhoto: false,
      photoUrl: ''
    },
    summary: 'Lulusan baru (Fresh Graduate) S1 Teknik Industri dengan predikat Cum Laude (IPK 3,86/4,00) yang memiliki fondasi kuat dalam analisis data operasional, manajemen rantai pasok (Supply Chain), dan perbaikan proses berkelanjutan (Lean Six Sigma). Memiliki pengalaman magang di perusahaan multinasional serta rekam jejak kepemimpinan organisasi mahasiswa. Cepat belajar, berorientasi pada solusi berbasis data, dan siap berkontribusi penuh dalam program Management Trainee maupun posisi operasional/analis.',
    highlights: [
      { title: 'IPK 3,86 / 4,00 (Cum Laude)', desc: 'Lulus dalam 3,5 tahun sebagai wisudawan terbaik tingkat departemen.' },
      { title: 'Efisiensi Proses 18%', desc: 'Proyek magang berhasil memangkas waktu tunggu lini pengemasan sebesar 18%.' },
      { title: 'Ketua Umum Organisasi', desc: 'Memimpin 85 pengurus aktif dan mengelola anggaran program kerja Rp 150 Juta.' }
    ],
    experiences: [
      {
        company: 'PT Astra Otoparts Tbk',
        role: 'Supply Chain & Continuous Improvement Intern',
        type: 'Magang / Internship',
        location: 'Jakarta Utara',
        startDate: 'Jul 2025',
        endDate: 'Des 2025',
        description: '• Menganalisis hambatan (bottleneck) pada alur logistik gudang menggunakan metode Value Stream Mapping dan menurunkan waktu tunggu sebesar 18%.\n• Membuat dashboard pemantauan stok harian menggunakan Microsoft Excel Macro dan Power BI yang menghemat 4 jam kerja administrasi per minggu.\n• Berpartisipasi aktif dalam audit 5R/5S dan penyusunan SOP keselamatan kerja lini produksi.'
      },
      {
        company: 'Laboratorium Sistem Produksi & Optimasi UGM',
        role: 'Asisten Dosen & Praktikum',
        type: 'Paruh Waktu',
        location: 'Yogyakarta',
        startDate: 'Agu 2024',
        endDate: 'Jun 2025',
        description: '• Membimbing 120+ mahasiswa dalam praktikum Perencanaan & Pengendalian Produksi, Statistika Industri, dan Simulasi Sistem.\n• Menyusun modul pembelajaran analisis data menggunakan Python dan Minitab.'
      }
    ],
    educations: [
      {
        school: 'Universitas Gadjah Mada (UGM)',
        degree: 'S1 Teknik Industri',
        location: 'Yogyakarta',
        startDate: '2022',
        endDate: '2026',
        gpa: '3.86 / 4.00 (Cum Laude)',
        description: '• Skripsi: Optimasi Rute Distribusi Logistik Menggunakan Algoritma Heuristik untuk Menurunkan Biaya Transportasi sebesar 14%.\n• Penerima Beasiswa Prestasi Akademik.'
      }
    ],
    skills: {
      hard: 'Supply Chain Management, Lean Six Sigma, Analisis Data & Statistik, Perencanaan Produksi (PPIC), Project Management, Quality Control, Business Process Improvement',
      soft: 'Kepemimpinan (Leadership), Berpikir Kritis, Kerja Sama Tim, Public Speaking, Manajemen Waktu, Adaptabilitas Cepat',
      tools: 'Microsoft Excel (Advanced), Power BI, Python (Pandas/NumPy), SQL Dasar, SAP ERP (Fundamental), Minitab, AutoCAD'
    },
    projects: [
      {
        name: 'Dashboard Prediksi Permintaan & Inventori UMKM Ritel',
        role: 'Ketua Tim Peneliti',
        date: '2025',
        link: '',
        description: '• Membantu mitra UMKM menurunkan risiko kehabisan stok (stockout) hingga 25% melalui model peramalan permintaan musiman.'
      }
    ],
    certifications: [
      { name: 'Lean Six Sigma Yellow Belt Certification', issuer: 'Council for Six Sigma Certification', year: '2025' },
      { name: 'Google Data Analytics Professional Certificate', issuer: 'Google / Coursera', year: '2025' },
      { name: 'SAP ERP Fundamental Training', issuer: 'EduGate Partner', year: '2024' }
    ],
    organizations: [
      {
        name: 'Himpunan Mahasiswa Teknik Industri',
        role: 'Ketua Umum',
        date: '2024 – 2025',
        description: '• Memimpin 85 staf pengurus dalam menyelenggarakan 14 program kerja nasional, kompetisi keilmuan, dan pengabdian masyarakat.'
      }
    ],
    languages: [
      { name: 'Bahasa Indonesia', level: 'Penutur Asli (Native)' },
      { name: 'Bahasa Inggris', level: 'Lancar / Menguasai (TOEFL ITP: 580)' }
    ],
    awards: [
      { title: 'Juara 1 Industrial Engineering Case Competition Tingkat Nasional', issuer: 'ITB', year: '2025' }
    ],
    hobbies: 'Bulutangkis, Catur, Membaca Literatur Sains & Teknologi, Volunteering Pendidikan'
  },

  // 4. GLOBAL TECH / FAANG SENIOR SOFTWARE ENGINEER (100% ENGLISH)
  englishTech: {
    settings: {
      templateId: 'faang-ats',
      accentColor: '#2563eb',
      fontFamily: "'Inter', sans-serif",
      fontSize: 'normal',
      lang: 'en',
      targetIndustry: 'Software Engineering, Distributed Systems & Cloud Architecture'
    },
    personal: {
      fullName: 'Alexander Kevin Chen, B.Comp.Sc.',
      jobTitle: 'Senior Full-Stack Software Engineer & Tech Lead',
      email: 'alex.chen.dev@globaltech.com',
      phone: '+1 (415) 890-2341',
      location: 'San Francisco, CA (Open to Worldwide Remote)',
      linkedin: 'linkedin.com/in/alexkchendev',
      portfolio: 'github.com/alexkchen',
      birthPlaceDate: '',
      gender: '',
      maritalStatus: '',
      nationality: 'International / Citizen',
      showPhoto: false,
      photoUrl: ''
    },
    summary: 'Results-driven Senior Full-Stack Engineer with 5+ years of experience architecting resilient distributed systems, event-driven microservices, and modern web applications. Proven track record of boosting system throughput by 45%, reducing cloud compute expenditures by 28%, and sustaining 99.98% platform uptime across multi-region deployments. Expert in TypeScript, Python, Go, and AWS cloud orchestration with deep commitment to clean architecture, automated testing, and agile engineering leadership.',
    highlights: [
      { title: '+45% API Throughput Speed', desc: 'Refactored backend microservices architecture to asynchronous queues and Redis distributed caching.' },
      { title: '99.98% System Uptime SLA', desc: 'Maintained strict high-availability SLAs for 2.4M monthly active users across AWS multi-region.' },
      { title: '28% Cloud Cost Savings', desc: 'Optimized Docker container resource limits and automated AWS EC2/ECS auto-scaling policies.' }
    ],
    experiences: [
      {
        company: 'Apex Cloud Technologies Inc.',
        role: 'Senior Software Engineer & Tech Lead',
        type: 'Full-Time',
        location: 'San Francisco, CA / Remote',
        startDate: 'Jan 2023',
        endDate: 'Present',
        description: '• Architected and deployed scalable payment ingestion microservices processing over $120M in annualized transactions with zero downtime.\n• Led a squad of 7 cross-functional engineers; established rigorous CI/CD quality gates, reducing deployment defect escape rates by 40%.\n• Spearheaded migration from legacy monolithic codebase to event-driven Kafka and Go microservices, slashing P99 API latency from 480ms to 65ms.\n• Mentored 4 junior and mid-level software developers through weekly code reviews, technical design workshops, and pair-programming sessions.'
      },
      {
        company: 'Vanguard Digital Solutions',
        role: 'Full-Stack Software Engineer',
        type: 'Full-Time',
        location: 'Remote',
        startDate: 'Jul 2020',
        endDate: 'Dec 2022',
        description: '• Developed responsive, accessible single-page web applications using Next.js, React, and TypeScript serving 850k+ daily active users.\n• Implemented complex GraphQL schemas and RESTful API endpoints backed by PostgreSQL and Redis with comprehensive automated test suites (Jest/Cypress, 92% coverage).\n• Collaborated closely with Product Managers and UI/UX designers to translate customer journey maps into performant web interfaces.'
      }
    ],
    educations: [
      {
        school: 'University of Washington (UW)',
        degree: 'B.S. in Computer Science & Software Engineering',
        location: 'Seattle, WA',
        startDate: '2016',
        endDate: '2020',
        gpa: '3.89 / 4.00 (Cum Laude)',
        description: '• Core Focus: Distributed Systems, Advanced Algorithms, Database Systems, & Network Security.\n• President of ACM Student Chapter; 1st Place Winner at Northwest Collegiate Hackathon 2019.'
      }
    ],
    skills: {
      hard: 'Distributed Systems, Microservices Architecture, REST & GraphQL APIs, Database Query Optimization, System Design, CI/CD Pipelines, Test-Driven Development (TDD), Cloud Infrastructure',
      soft: 'Technical Leadership, Agile / Scrum Methodology, Cross-Functional Collaboration, Complex Problem Solving, Code Review Mentorship, Strategic Planning',
      tools: 'TypeScript, JavaScript, React / Next.js, Node.js, Python, Go, PostgreSQL, Redis, Docker, Kubernetes, AWS (ECS / S3 / Lambda), Git, GitHub Actions, Kafka'
    },
    projects: [
      {
        name: 'Distributed Resilient Payment Webhook Engine',
        role: 'Lead Architect',
        date: '2025',
        link: 'github.com/alexkchen/payment-engine',
        description: '• Designed an idempotent, fault-tolerant webhook processing engine handling 15,000 requests/sec with automatic dead-letter queue retries.'
      }
    ],
    certifications: [
      { name: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services (AWS)', year: '2024' },
      { name: 'Certified Kubernetes Administrator (CKA)', issuer: 'Cloud Native Computing Foundation (CNCF)', year: '2023' }
    ],
    organizations: [
      {
        name: 'Open Source Developer Community',
        role: 'Core Maintainer',
        date: '2021 – Present',
        description: '• Contributed performance patches and documentation to leading open-source developer tooling and Node.js utility libraries.'
      }
    ],
    languages: [
      { name: 'English', level: 'Native / Full Professional Proficiency' },
      { name: 'Indonesian', level: 'Native Speaker' }
    ],
    awards: [
      { title: 'Annual Engineering Excellence Award', issuer: 'Apex Cloud Technologies', year: '2025' },
      { title: '1st Place Winner - Northwest Collegiate Hackathon', issuer: 'University of Washington', year: '2019' }
    ],
    hobbies: 'Open Source Software, Long-Distance Cycling, Technical Writing & Blogging, IoT Hardware'
  },

  // 5. GLOBAL BUSINESS / MCKINSEY & WHARTON STRATEGY CONSULTANT (100% ENGLISH)
  englishBusiness: {
    settings: {
      templateId: 'wharton-ats',
      accentColor: '#1e3a8a',
      fontFamily: "'Merriweather', Georgia, serif",
      fontSize: 'normal',
      lang: 'en',
      targetIndustry: 'Management Consulting, Corporate Strategy & Finance'
    },
    personal: {
      fullName: 'Sarah Jessica Hartono, B.B.A., M.Sc.',
      jobTitle: 'Senior Strategy & Management Consultant',
      email: 'sarah.hartono@consulting.global',
      phone: '+1 (212) 555-0198',
      location: 'New York, NY / Singapore',
      linkedin: 'linkedin.com/in/sarahjhartono',
      portfolio: 'sarahhartono-portfolio.com',
      birthPlaceDate: '',
      gender: '',
      maritalStatus: '',
      nationality: 'International',
      showPhoto: false,
      photoUrl: ''
    },
    summary: 'High-performing Strategy Consultant and Business Analyst with 5+ years of experience driving large-scale digital transformation, financial modeling (DCF / LBO), and commercial due diligence for Fortune 500 enterprises and private equity firms. Recognized for structuring complex business ambiguity into actionable executive frameworks, uncovering $14.5M in operational cost savings, and accelerating post-merger integration timelines by 25%. Experienced in guiding C-suite stakeholders and managing cross-border client engagements.',
    highlights: [
      { title: '$14.5M Value Creation', desc: 'Identified supply chain and overhead cost reduction opportunities for Global 1000 manufacturing client.' },
      { title: '18 Enterprise Engagements', desc: 'Successfully delivered commercial due diligence, market entry, and pricing optimization projects.' },
      { title: 'Top Performer Rating 2025', desc: 'Ranked in top 5% of consulting cohort for client satisfaction and high-impact analytical deliverables.' }
    ],
    experiences: [
      {
        company: 'Bainbridge & Partners Management Consulting',
        role: 'Senior Strategy Consultant',
        type: 'Full-Time',
        location: 'New York & Singapore',
        startDate: 'Jan 2023',
        endDate: 'Present',
        description: '• Spearheaded end-to-end operational diagnostic for an international retail conglomerate, restructuring business processes to generate $14.5M in annual bottom-line savings.\n• Built dynamic multi-scenario financial models and valuation frameworks for 4 target acquisitions ranging from $80M to $350M enterprise value.\n• Authored comprehensive C-level presentation decks and conducted executive alignment workshops for board members and senior management.\n• Managed project workstreams and coached 5 junior associates in rigorous problem structuring, MECE hypothesis testing, and quantitative synthesis.'
      },
      {
        company: 'Citadel Horizon Financial Advisory',
        role: 'Corporate Finance & Strategy Analyst',
        type: 'Full-Time',
        location: 'Singapore',
        startDate: 'Aug 2020',
        endDate: 'Dec 2022',
        description: '• Formulated 3-statement financial models, discounted cash flow (DCF) analyses, and sensitivity tables for corporate M&A transactions.\n• Automated monthly executive KPI reporting using Power BI and advanced Excel macros, saving 18 analyst hours per monthly reporting cycle.\n• Conducted detailed competitor bench-marking and market sizing research covering Southeast Asian fintech and e-commerce sectors.'
      }
    ],
    educations: [
      {
        school: 'National University of Singapore (NUS) Business School',
        degree: 'B.B.A. in Finance & Economics (Honours with Highest Distinction)',
        location: 'Singapore',
        startDate: '2016',
        endDate: '2020',
        gpa: '4.85 / 5.00 (Dean’s List All Semesters)',
        description: '• Valedictorian Nominee; President of NUS Investment Banking & Consulting Club.\n• Semester Exchange Scholar at Wharton School, University of Pennsylvania.'
      }
    ],
    skills: {
      hard: 'Financial Modeling & Valuation, Strategic Planning, Business Process Reengineering, Market Sizing & Feasibility, Commercial Due Diligence, KPI Dashboarding, Stakeholder Management',
      soft: 'Executive Presentation, C-Suite Stakeholder Management, Critical Thinking, Cross-Border Leadership, Commercial Negotiation, High Resilience Under Pressure',
      tools: 'Advanced Microsoft Excel (VBA/Financial Modeling), Power BI, Tableau, SQL, SAP S/4HANA, Bloomberg Terminal, Capital IQ, Think-Cell'
    },
    projects: [
      {
        name: 'Southeast Asia Market Expansion Playbook',
        role: 'Engagement Lead',
        date: '2025',
        link: '',
        description: '• Formulated a $60M omnichannel market penetration strategy for a consumer electronics brand, achieving breakeven within 14 months.'
      }
    ],
    certifications: [
      { name: 'Chartered Financial Analyst (CFA) Level II Passed', issuer: 'CFA Institute', year: '2024' },
      { name: 'Certified Management Consultant (CMC)', issuer: 'International Council of Management Consulting Institutes', year: '2023' }
    ],
    organizations: [
      {
        name: 'Women in Management & Finance Network',
        role: 'Regional Mentor',
        date: '2022 – Present',
        description: '• Mentored 35+ aspiring young female professionals in business analytics and case interview mastery.'
      }
    ],
    languages: [
      { name: 'English', level: 'Native / Bilingual (IELTS Academic 8.5)' },
      { name: 'Indonesian', level: 'Native Speaker' },
      { name: 'Mandarin Chinese', level: 'Professional Working Proficiency' }
    ],
    awards: [
      { title: 'Outstanding Consultant of the Year', issuer: 'Bainbridge & Partners Consulting', year: '2025' },
      { title: 'Global Case Competition Champion', issuer: 'Harvard Business School Association', year: '2020' }
    ],
    hobbies: 'Competitive Tennis, Classical Piano, Angel Investing & Mentorship, Economic History Literature'
  },

  // 6. GLOBAL FRESH GRADUATE / HARVARD ATS ENTRY-LEVEL ANALYST (100% ENGLISH)
  englishFreshgrad: {
    settings: {
      templateId: 'harvard-ats',
      accentColor: '#111827',
      fontFamily: "'Merriweather', Georgia, serif",
      fontSize: 'normal',
      lang: 'en',
      targetIndustry: 'Data Analytics, Operations & Technology (Entry-Level)'
    },
    personal: {
      fullName: 'Michael Rayhan Prasetya, B.Sc.',
      jobTitle: 'Junior Data & Operations Analyst — Management Trainee',
      email: 'michael.prasetya@alumni.edu',
      phone: '+1 (617) 495-1000',
      location: 'Boston, MA (Open to Relocation)',
      linkedin: 'linkedin.com/in/michaelrprasetya',
      portfolio: 'github.com/michaelrprasetya',
      birthPlaceDate: '',
      gender: '',
      maritalStatus: '',
      nationality: 'International',
      showPhoto: false,
      photoUrl: ''
    },
    summary: 'Proactive and analytical Bachelor of Science graduate (GPA 3.88/4.00, Dean’s List) with a solid foundation in data analytics, statistical modeling, and workflow automation. Demonstrates practical internship experience delivering predictive analytics models and business intelligence dashboards that boosted process efficiency by 22%. Fast learner with strong proficiency in Python, SQL, Tableau, and Advanced Excel, eager to drive data-informed solutions and measurable business impact in a fast-paced global team.',
    highlights: [
      { title: 'GPA 3.88 / 4.00 (Cum Laude)', desc: 'Graduated in top 5% of class; recipient of Dean’s Academic Merit Scholarship.' },
      { title: '22% Efficiency Improvement', desc: 'Automated weekly inventory forecasting reports using Python and SQL during internship.' },
      { title: 'Student Council President', desc: 'Elected leader representing 2,500+ undergraduate students and managing $75k annual budget.' }
    ],
    experiences: [
      {
        company: 'Starlight Global Logistics',
        role: 'Business Intelligence & Operations Intern',
        type: 'Internship',
        location: 'Boston, MA',
        startDate: 'Jun 2025',
        endDate: 'Dec 2025',
        description: '• Developed interactive Tableau dashboards monitoring daily delivery throughput across 14 distribution hubs, saving 6 hours of manual spreadsheet work per week.\n• Cleaned, transformed, and queried datasets exceeding 1.2M rows utilizing SQL and Python (Pandas/NumPy) to pinpoint logistics bottlenecks.\n• Presented analytical findings to VP of Operations; proposed routing optimizations that decreased transit delays by 12%.\n• Authored comprehensive technical documentation and standardized operating procedures (SOP) for automated daily reporting scripts.'
      },
      {
        company: 'University Center for Applied Analytics',
        role: 'Undergraduate Research Assistant',
        type: 'Part-Time',
        location: 'Boston, MA',
        startDate: 'Sep 2024',
        endDate: 'May 2025',
        description: '• Conducted econometric regressions and statistical significance testing on regional economic datasets using R and Python.\n• Synthesized academic literature and drafted data visualization charts for peer-reviewed publication.'
      }
    ],
    educations: [
      {
        school: 'Boston University (BU)',
        degree: 'B.S. in Data Science & Operations Management',
        location: 'Boston, MA',
        startDate: '2022',
        endDate: '2026',
        gpa: '3.88 / 4.00 (Cum Laude)',
        description: '• Senior Thesis: Predictive Demand Forecasting in Multi-Echelon Supply Chains Using Machine Learning.\n• Coursework: Database Management (SQL), Applied Machine Learning, Operations Strategy, Financial Accounting.'
      }
    ],
    skills: {
      hard: 'Data Analysis & Statistics, SQL Querying, Business Intelligence Reporting, Machine Learning Fundamentals, Process Mapping, Supply Chain Analytics, Data Cleaning & ETL',
      soft: 'Analytical Problem Solving, Fast Learner & Adaptability, Clear Technical Communication, Cross-Functional Teamwork, Critical Thinking, Time Management',
      tools: 'Python (Pandas, NumPy, Scikit-learn), SQL (PostgreSQL, MySQL), Tableau, Microsoft Excel (Pivot/VLOOKUP/XLOOKUP), R, Git, Google Workspace, Jira'
    },
    projects: [
      {
        name: 'Predictive E-Commerce Customer Churn Classification',
        role: 'Lead Researcher',
        date: '2025',
        link: 'github.com/michaelrprasetya/churn-prediction',
        description: '• Trained machine learning models achieving 88% ROC-AUC accuracy to identify churn risks and recommend retention strategies.'
      }
    ],
    certifications: [
      { name: 'Google Advanced Data Analytics Professional Certificate', issuer: 'Google / Coursera', year: '2025' },
      { name: 'Tableau Certified Desktop Specialist', issuer: 'Tableau / Salesforce', year: '2025' }
    ],
    organizations: [
      {
        name: 'Undergraduate Student Government',
        role: 'Student Body President',
        date: '2024 – 2025',
        description: '• Spearheaded student welfare initiatives, coordinated with university administration, and allocated annual budget for 40+ student organizations.'
      }
    ],
    languages: [
      { name: 'English', level: 'Full Professional Proficiency / Bilingual' },
      { name: 'Indonesian', level: 'Native Speaker' }
    ],
    awards: [
      { title: 'Dean’s Honor List (6 Consecutive Semesters)', issuer: 'Boston University', year: '2022 – 2026' },
      { title: '1st Place Winner - Regional Data Analytics Hackathon', issuer: 'Boston Tech Coalition', year: '2025' }
    ],
    hobbies: 'Marathon Running, Chess & Strategy Games, Data Visualization Design, STEM Mentorship'
  }
};

// ============================================================================
// PAKET SKILL SIAP PAKAI PER PROFESI (ENGLISH & INDONESIA)
// ============================================================================
const PROFESSION_SKILL_PACKAGES = {
  'en-software': {
    name: '💻 Software Engineer & Full-Stack (English)',
    hard: 'Distributed Systems, Microservices, REST & GraphQL APIs, Database Query Optimization, System Design, CI/CD Automation, Test-Driven Development (TDD), Cloud Infrastructure',
    tools: 'TypeScript, JavaScript, React / Next.js, Node.js, Python, Go, PostgreSQL, Redis, Docker, Kubernetes, AWS, Git, GitHub Actions',
    soft: 'Technical Leadership, Agile / Scrum Methodology, Cross-Functional Collaboration, Code Review Mentorship, Complex Problem Solving'
  },
  'en-data': {
    name: '📊 Data Analyst & Business Intelligence (English)',
    hard: 'Data Analysis, Statistical Modeling, Business Intelligence, Data Cleaning & ETL, KPI Dashboarding, A/B Testing, Quantitative Research',
    tools: 'SQL (PostgreSQL / BigQuery), Python (Pandas/NumPy), Tableau, Power BI, Advanced Microsoft Excel, Google Looker Studio, Git',
    soft: 'Analytical Critical Thinking, Data Storytelling, Business Acumen, Problem Solving, Stakeholder Presentation'
  },
  'en-consulting': {
    name: '💼 Business Consultant & Financial Analyst (English)',
    hard: 'Financial Modeling (DCF / 3-Statement), Strategic Planning, Business Process Reengineering, Market Sizing, Commercial Due Diligence, Valuation',
    tools: 'Advanced Microsoft Excel (VBA / Financial Modeling), Power BI, Tableau, SQL, SAP S/4HANA, Bloomberg Terminal, Think-Cell',
    soft: 'Executive C-Suite Presentation, Stakeholder Negotiation, Critical Thinking, Structured Problem Solving, High Resilience'
  },
  'en-marketing': {
    name: '📈 Digital Marketing & Growth Specialist (English)',
    hard: 'Digital Marketing Strategy, Performance Marketing, SEO / SEM, Content Strategy, Conversion Rate Optimization (CRO), Social Media Advertising, Email Marketing',
    tools: 'Meta Ads Manager, Google Ads, Google Analytics 4, TikTok Ads, SEMrush, HubSpot, Mailchimp, Canva Pro, Notion',
    soft: 'Creative Direction, Persuasive Copywriting, Data-Driven Mindset, Trend Awareness, Cross-Team Collaboration'
  },
  'en-design': {
    name: '🎨 UI/UX & Product Designer (English)',
    hard: 'User Research, Wireframing & Prototyping, Design Systems, Usability Testing, Information Architecture, Interaction Design, Mobile App UX',
    tools: 'Figma, FigJam, Adobe Illustrator, Adobe Photoshop, Webflow, Miro, Whimsical, Jira',
    soft: 'User Empathy, Visual Storytelling, Design Critique Collaboration, Cross-Functional Facilitation, Attention to Detail'
  },
  'en-freshgrad': {
    name: '🎓 Global Fresh Graduate & Management Trainee (English)',
    hard: 'Business Process Analysis, Quantitative Research, Project Management, Operational Planning, Market Feasibility, Automated Reporting',
    tools: 'Microsoft Excel (Advanced), PowerPoint, Google Workspace, Trello, Notion, Canva, Slack',
    soft: 'Fast Learner & Adaptability, Leadership Potential, Critical Problem Solving, Public Speaking, Teamwork Excellence'
  },
  'id-banking': {
    name: '🏦 Perbankan, Analisis Kredit & BUMN (Indonesia)',
    hard: 'Analisis Kredit (5C), Manajemen Risiko Perbankan, Analisis Laporan Keuangan, Akuisisi Nasabah B2B & B2C, Kredit Konsumer (KSM/KPR) & UMKM (KUR)',
    tools: 'Microsoft Excel (Pivot/VLOOKUP), SLIK OJK, Core Banking System, Power BI, SAP ERP, Canva',
    soft: 'Kepemimpinan Tim, Komunikasi Persuasif, Orientasi Target Tinggi, Manajemen Waktu, Ketelitian Tinggi'
  },
  'id-creative': {
    name: '🎨 Kreatif, Brand & Media Digital (Indonesia)',
    hard: 'Brand Strategy, Social Media Management, Copywriting, Content Marketing, Art Direction, Meta & TikTok Ads, SEO Content',
    tools: 'Figma, Adobe Photoshop, Adobe Illustrator, Premiere Pro, Canva Pro, Meta Business Suite, Google Analytics',
    soft: 'Kreativitas Tinggi, Visual Storytelling, Adaptif terhadap Tren, Kolaborasi Tim, Presentasi Klien'
  },
  'id-operations': {
    name: '⚙️ Teknik Industri & Supply Chain (Indonesia)',
    hard: 'Supply Chain Management, Lean Six Sigma, Analisis Data Operasional, Perencanaan Produksi (PPIC), Quality Control, Standarisasi SOP',
    tools: 'Microsoft Excel (Advanced), Power BI, Python Dasar, SAP ERP Fundamental, Minitab, AutoCAD',
    soft: 'Kepemimpinan Lapangan, Berpikir Analitis, Kerja Sama Tim, Problem Solving, Disiplin Kerja'
  },
  'id-admin': {
    name: '📋 Administrasi Bisnis & Human Resources (Indonesia)',
    hard: 'Administrasi Perkantoran, Manajemen Arsip Digital, Rekrutmen & Onboarding, Payroll & PPh 21, Customer Service, Tata Kelola Surat Dinas',
    tools: 'Microsoft Office (Word/Excel/PowerPoint), Google Workspace, Accurate / Jurnal.id, HRIS System, Canva',
    soft: 'Komunikasi Ramah & Profesional, Manajemen Waktu, Ketelitian Administrasi, Integritas, Kerja Mandiri'
  }
};

// ============================================================================
// BANK CONTOH DESKRIPSI DIRI (SUMMARY INSPIRATION LIBRARY - EN & ID)
// ============================================================================
const SUMMARY_TEMPLATES_LIBRARY = [
  {
    category: 'en',
    role: 'Senior Software Engineer / IT Professional',
    tag: '🇬🇧 Global Tech',
    text: 'Results-driven Senior Software Engineer with 5+ years of experience architecting resilient distributed systems, scalable microservices, and modern cloud applications. Proven track record of improving API throughput by 45% and reducing cloud infrastructure costs by 28%. Adept at leading agile cross-functional teams, technical mentorship, and driving CI/CD automation.'
  },
  {
    category: 'en',
    role: 'Management Consultant / Business Strategy Analyst',
    tag: '🇬🇧 Global Business',
    text: 'High-performing Strategy Consultant with 4+ years of experience driving financial modeling (DCF / 3-Statement), business process reengineering, and market feasibility studies for multinational enterprises. Demonstrated success in identifying $14.5M in cost-saving opportunities and delivering executive C-suite business intelligence dashboards.'
  },
  {
    category: 'en',
    role: 'Data Analyst & Business Intelligence Specialist',
    tag: '🇬🇧 Global Data',
    text: 'Analytical and detail-oriented Data Analyst with extensive experience transforming complex multi-source datasets into actionable commercial strategies. Expert in SQL, Python, Tableau, and automated reporting pipelines that reduce decision turnaround times by 40%. Passionate about data storytelling and cross-functional business impact.'
  },
  {
    category: 'en',
    role: 'Digital Marketing & Growth Strategist',
    tag: '🇬🇧 Global Marketing',
    text: 'Creative and data-driven Digital Marketing Specialist with 4+ years of experience leading multi-channel user acquisition, SEO/SEM campaigns, and brand storytelling. Proven history of generating 5.4x ROAS on paid media campaigns and scaling organic social communities by over 300%.'
  },
  {
    category: 'en',
    role: 'Finance & Accounting Specialist',
    tag: '🇬🇧 Global Finance',
    text: 'Meticulous Finance and Accounting Professional with deep expertise in financial reporting, budgetary control, audit compliance, and corporate valuation. Recognized for streamlining month-end close cycles by 30% while ensuring 100% regulatory accuracy and transparent cash flow governance.'
  },
  {
    category: 'en',
    role: 'International Fresh Graduate / Management Trainee',
    tag: '🇬🇧 Global Freshgrad',
    text: 'Ambitious and proactive Bachelor of Science graduate (Cum Laude, GPA 3.88/4.00) with a solid analytical foundation in quantitative research, process optimization, and project coordination. Completed competitive multinational internships with hands-on proficiency in Python, SQL, and Advanced Excel. Eager to contribute immediate value to a dynamic global team.'
  },
  {
    category: 'id',
    role: 'Eksekutif Perbankan, Keuangan & BUMN',
    tag: '🇮🇩 Bank & BUMN',
    text: 'Profesional Perbankan dan Analisis Kredit dengan pengalaman lebih dari 5 tahun dalam pengelolaan portofolio kredit konsumer serta pembiayaan UMKM. Terbukti berhasil meningkatkan pertumbuhan penyaluran kredit sebesar 142% YoY dengan rasio kredit bermasalah (NPL) terjaga di bawah 0,8%. Menguasai analisis kelayakan finansial 5C, akuisisi nasabah payroll, dan kepemimpinan tim pemasaran.'
  },
  {
    category: 'id',
    role: 'Desain Kreatif, Media & Brand Strategist',
    tag: '🇮🇩 Kreatif & Brand',
    text: 'Creative Brand Strategist & Spesialis Digital Marketing dengan 4+ tahun pengalaman memimpin kampanye 360-derajat, desain identitas visual, dan optimasi media sosial untuk brand FMCG serta startup teknologi. Berhasil meningkatkan pertumbuhan audiens organik hingga 320% dan menghasilkan ROAS 5,4x pada kampanye iklan berbayar.'
  },
  {
    category: 'id',
    role: 'Fresh Graduate Teknik Industri & Management Trainee',
    tag: '🇮🇩 Fresh Graduate MT',
    text: 'Lulusan baru (Fresh Graduate) S1 Teknik Industri dengan predikat Cum Laude (IPK 3,86/4,00) yang memiliki fondasi kuat dalam analisis data operasional, manajemen rantai pasok (Supply Chain), dan perbaikan proses berkelanjutan (Lean Six Sigma). Cepat belajar, berorientasi pada data, dan siap berkontribusi penuh dalam program Management Trainee.'
  },
  {
    category: 'id',
    role: 'Staf Administrasi Bisnis & Human Resources (HR)',
    tag: '🇮🇩 Administrasi & HR',
    text: 'Staf Administrasi dan HR Operasional yang berorientasi pada ketelitian tinggi dengan pengalaman 3+ tahun mengelola tata kelola persuratan dinas, rekrutmen karyawan, administrasi absensi & payroll, serta pengarsipan data digital. Terampil menggunakan Microsoft Office tingkat lanjut dan sistem HRIS untuk memastikan operasional harian kantor berjalan tertib dan efisien.'
  }
];

// Rekomendasi Skill Cepat (Quick-Add Chips) Berdasarkan Bahasa
const QUICK_SKILLS = {
  id: {
    hard: [
      'Analisis Kredit (5C)', 'Manajemen Risiko', 'Akuisisi Nasabah & Sales', 'Analisis Laporan Keuangan',
      'Digital Marketing', 'Project Management', 'Data Analysis', 'Public Relations',
      'Customer Relationship Management (CRM)', 'Supply Chain & Logistik', 'Quality Control',
      'Rekrutmen & HR Operations', 'Administrasi Perkantoran', 'UI/UX Design', 'Web Development',
      'Business Development', 'Negosiasi Komersial', 'Penyusunan SOP & Audit'
    ],
    soft: [
      'Kepemimpinan Tim (Leadership)', 'Komunikasi Persuasif', 'Problem Solving',
      'Berpikir Kritis & Analitis', 'Manajemen Waktu', 'Kerja Sama Tim (Teamwork)',
      'Orientasi pada Target', 'Adaptabilitas Cepat', 'Negosiasi & Mediasi', 'Public Speaking',
      'Ketelitian Tinggi (Attention to Detail)', 'Pengambilan Keputusan Strategis'
    ],
    tools: [
      'Microsoft Excel (Pivot/VLOOKUP)', 'Microsoft Word & PowerPoint', 'Google Workspace',
      'Canva Pro', 'Figma', 'Power BI / Looker Studio', 'SAP ERP', 'Accurate / Jurnal.id',
      'SLIK OJK & Core Banking', 'Python / SQL', 'Meta & TikTok Ads Manager', 'Adobe Photoshop / Illustrator'
    ]
  },
  en: {
    hard: [
      'Distributed Systems', 'Microservices Architecture', 'REST & GraphQL APIs', 'Database Optimization',
      'Financial Modeling (DCF)', 'Strategic Planning', 'Data Analytics & Statistics', 'Machine Learning Fundamentals',
      'Performance Marketing', 'SEO / SEM Optimization', 'User Research & Wireframing', 'Supply Chain Analytics',
      'Commercial Due Diligence', 'Process Reengineering', 'A/B Testing & CRO', 'Cloud Infrastructure (AWS)'
    ],
    soft: [
      'Technical Leadership', 'Cross-Functional Collaboration', 'Agile / Scrum Methodology', 'Complex Problem Solving',
      'C-Suite Executive Presentations', 'Strategic Decision Making', 'Fast Learner & Adaptability', 'Data Storytelling',
      'Commercial Negotiation', 'Code Review Mentorship', 'High Attention to Detail', 'Time Management'
    ],
    tools: [
      'TypeScript / JavaScript', 'Python (Pandas / NumPy)', 'SQL (PostgreSQL / BigQuery)', 'Docker & Kubernetes',
      'React / Next.js', 'AWS (ECS / S3 / Lambda)', 'Advanced Microsoft Excel (VBA)', 'Tableau / Power BI',
      'Figma & FigJam', 'Git & GitHub Actions', 'Meta & Google Ads Manager', 'SAP S/4HANA / Bloomberg'
    ]
  }
};

let activeSkillChipLang = 'id';

// Tahapan Wawancara (10 Langkah Terstruktur)
const WIZARD_STEPS = [
  { num: 1, key: 'target', title: 'Target Karir & Gaya CV', icon: '🎯', subtitle: 'Tentukan bidang kerja, bahasa, dan gaya CV Anda' },
  { num: 2, key: 'personal', title: 'Identitas Diri & Foto', icon: '👤', subtitle: 'Nama, kontak, domisili, data pribadi & foto profil' },
  { num: 3, key: 'summary', title: 'Deskripsi Diri (Summary)', icon: '✨', subtitle: 'Ringkasan profil memikat + AI Auto-Generator' },
  { num: 4, key: 'experience', title: 'Pengalaman Kerja / Magang', icon: '💼', subtitle: 'Riwayat kerja, jabatan & poin pencapaian terukur' },
  { num: 5, key: 'education', title: 'Riwayat Pendidikan', icon: '🎓', subtitle: 'Kampus/sekolah, jurusan, IPK & prestasi akademik' },
  { num: 6, key: 'skills', title: 'Skill & Alat Kerja', icon: '⚡', subtitle: 'Hard skills, soft skills & penguasaan software/tools' },
  { num: 7, key: 'projects', title: 'Proyek & Pencapaian Utama', icon: '🚀', subtitle: 'Portofolio unggulan & 3 sorotan angka pencapaian' },
  { num: 8, key: 'certs', title: 'Sertifikasi & Organisasi', icon: '🏅', subtitle: 'Sertifikat kompetensi, pelatihan & kepemimpinan' },
  { num: 9, key: 'extras', title: 'Bahasa, Penghargaan & Minat', icon: '🌍', subtitle: 'Kemampuan bahasa, prestasi juara & hobi relevan' },
  { num: 10, key: 'template', title: 'Pilih Template & Unduh PDF', icon: '🎨', subtitle: 'Coba 16 template lintas platform & cetak CV A4' }
];

// Pertanyaan Mode Chat Interaktif (Tanya-Jawab Satu Per Satu)
const CHAT_QUESTIONS = [
  { id: 'fullName', q: 'Halo! Saya Konsultan CV Pintar Anda. Mari kita buat CV terbaik untuk Anda! Pertama, **siapa nama lengkap Anda** (beserta gelar jika ingin dicantumkan)?', placeholder: 'Contoh: Budi Santoso, S.E.', field: 'personal.fullName' },
  { id: 'jobTitle', q: 'Senang berkenalan dengan Anda! **Posisi pekerjaan apa yang sedang Anda lamar** atau apa keahlian/jabatan utama Anda saat ini?', placeholder: 'Contoh: Relationship Manager / Staff Administrasi / Fresh Graduate Manajemen', field: 'personal.jobTitle' },
  { id: 'contact', q: 'Bagaimana HRD bisa menghubungi Anda? Ketikkan **Nomor WhatsApp/HP, Email, dan Kota Domisili** Anda (pisahkan dengan koma).', placeholder: 'Contoh: 0812-3456-7890, budi@email.com, Jakarta Selatan', customHandler: 'contact' },
  { id: 'personalExtra', q: 'Apakah Anda ingin mencantumkan **Tempat/Tanggal Lahir dan Status Pernikahan** (sering dibutuhkan untuk lamaran BUMN/Bank/Perusahaan Indonesia)? Jika ya, tuliskan di bawah (atau ketik "-" untuk melewati).', placeholder: 'Contoh: Semarang, 12 April 1998 | Belum Menikah', customHandler: 'personalExtra' },
  { id: 'summaryInput', q: 'Ceritakan singkat tentang diri Anda: **Berapa lama pengalaman Anda (atau lulusan jurusan apa), apa keahlian terkuat Anda, dan apa pencapaian yang paling Anda banggakan?** (Nanti saya rangkai menjadi kalimat Deskripsi Diri yang sangat profesional!)', placeholder: 'Contoh: Pengalaman 3 tahun di bidang marketing perbankan, ahli akuisisi nasabah dan analisis kredit, pernah mencapai target 130%.', customHandler: 'summaryInput' },
  { id: 'educationInput', q: 'Sekarang tentang **Pendidikan Terakhir** Anda: Tuliskan **Nama Universitas/Sekolah, Jenjang & Jurusan, Tahun Lulus, dan IPK/Nilai** Anda.', placeholder: 'Contoh: Universitas Diponegoro, S1 Ekonomi Pembangunan, 2018-2022, IPK 3.72', customHandler: 'educationInput' },
  { id: 'experienceInput', q: 'Ceritakan **Pengalaman Kerja atau Magang terbaru** Anda: Tuliskan **Nama Perusahaan, Jabatan, Periode Kerja, dan apa saja tugas/pencapaian Anda** di sana.', placeholder: 'Contoh: PT Bank Mandiri | Credit Officer | 2022 - Sekarang | Mengelola kredit mikro, menganalisis 5C nasabah, mencapai target 125%', customHandler: 'experienceInput' },
  { id: 'skillsInput', q: 'Sebutkan **Keahlian Teknis (Hard Skills) dan Aplikasi/Tools** yang Anda kuasai (pisahkan dengan koma).', placeholder: 'Contoh: Analisis Kredit, Microsoft Excel, Negosiasi, Canva, SAP, Digital Marketing', customHandler: 'skillsInput' },
  { id: 'softSkillsInput', q: 'Apa saja **Keahlian Interpersonal (Soft Skills)** unggulan Anda?', placeholder: 'Contoh: Kepemimpinan, Komunikasi Persuasif, Problem Solving, Kerja Sama Tim', customHandler: 'softSkillsInput' },
  { id: 'certsOrgInput', q: 'Apakah Anda memiliki **Sertifikasi/Pelatihan, Pengalaman Organisasi, atau Prestasi/Penghargaan**? Tuliskan jika ada!', placeholder: 'Contoh: Sertifikasi Manajemen Risiko Level 1 (2024), Ketua Himpunan Mahasiswa (2021)', customHandler: 'certsOrgInput' },
  { id: 'langInput', q: 'Terakhir, **Bahasa apa saja yang Anda kuasai** beserta tingkat kemahirannya?', placeholder: 'Contoh: Bahasa Indonesia (Native), Bahasa Inggris (Profesional - TOEFL 550)', customHandler: 'langInput' }
];

// State Aplikasi
let cvData = null;
let currentStep = 1;
let activeTemplateFilter = 'all';
let activeDocMode = 'cv'; // 'cv' | 'coverletter'
let chatStepIndex = 0;
let chatHistory = [];

// ============================================================================
// INITIALIZATION
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  loadInitialData();
  ensureCoverLetterDefaults();
  renderWizardStepper();
  renderFormInputsFromData();
  renderSkillQuickChips();
  renderTemplateGallery();
  renderCoverLetterGallery();
  updateCVPreview();
  initChatInterviewer();
  showWizardStep(1);
});

function loadInitialData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      cvData = normalizeCVData(JSON.parse(saved));
      ensureCoverLetterDefaults();
      return;
    }
  } catch (e) {
    console.warn('Gagal membaca localStorage:', e);
  }
  cvData = JSON.parse(JSON.stringify(SAMPLE_PROFILES.banking));
  ensureCoverLetterDefaults();
}

function ensureCoverLetterDefaults() {
  if (!cvData) return;
  const p = cvData.personal || {};
  const edu = cvData.educations?.[0] || {};
  if (!cvData.coverLetter) {
    cvData.coverLetter = {
      templateId: 'cl-bumn-formal',
      cityDate: `${(p.location || 'Jakarta').split(',')[0].trim()}, ${formatTanggalIndonesia()}`,
      subject: `Lamaran Pekerjaan${p.jobTitle ? ` — ${p.jobTitle}` : ''}`,
      targetPosition: p.jobTitle || '',
      jobSource: 'informasi lowongan pekerjaan',
      recipientTitle: 'Yth. Bapak/Ibu Pimpinan HRD / Personalia',
      companyName: '',
      companyAddress: 'Di Tempat',
      salutation: 'Dengan hormat,',
      opening: `Sehubungan dengan informasi lowongan pekerjaan yang saya peroleh, bersama surat ini saya yang bertanda tangan di bawah ini bermaksud mengajukan permohonan kerja untuk bergabung di Perusahaan/Instansi yang Bapak/Ibu pimpin${p.jobTitle ? ` pada posisi ${p.jobTitle}` : ' sesuai dengan kualifikasi yang dibutuhkan'}.`,
      body: `Saya merupakan lulusan ${edu.degree || 'S1 Manajemen'} dari ${edu.school || 'Universitas Padjadjaran'}${edu.gpa ? ` dengan IPK ${edu.gpa}` : ''} serta memiliki pengalaman profesional di bidang analisis kelayakan kredit, pengelolaan portofolio pembiayaan, dan akuisisi nasabah. Dalam peran terakhir saya, saya terbukti mampu melampaui target kinerja hingga 142% sekaligus menjaga kualitas kredit tetap sehat. Saya juga menguasai berbagai perangkat kerja pendukung, mampu bekerja secara terstruktur di bawah target tinggi, serta memiliki kemampuan komunikasi dan negosiasi yang sangat baik.`,
      closing: `Besar harapan saya untuk diberikan kesempatan mengikuti tahapan seleksi dan wawancara guna menjelaskan lebih mendalam mengenai kualifikasi serta kontribusi nyata yang dapat saya berikan bagi kemajuan Perusahaan/Instansi yang Bapak/Ibu pimpin. Atas perhatian dan kesempatan yang Bapak/Ibu berikan, saya ucapkan terima kasih.`,
      signOff: 'Hormat saya,',
      attachments: 'Curriculum Vitae (CV) Terbaru, Salinan Ijazah & Transkrip Nilai Akademik, Salinan KTP & NPWP, Pas Foto Formal Terbaru, Sertifikat Kompetensi & Pelatihan, Surat Pengalaman Kerja (Paklaring)',
      showBioBlock: true,
      signatureUrl: ''
    };
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cvData));
  } catch (e) {
    console.warn('Gagal menyimpan ke localStorage:', e);
  }
}

// ============================================================================
// NAVIGATION & MODE SWITCHING
// ============================================================================
function switchAppTab(tabName) {
  document.querySelectorAll('.app-tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.app-panel-view').forEach(view => {
    view.classList.toggle('active', view.id === `view-${tabName}`);
  });
  if (tabName === 'templates') {
    activeDocMode = 'cv';
    renderTemplateGallery();
    updateCVPreview();
  } else if (tabName === 'coverletter') {
    activeDocMode = 'coverletter';
    renderCoverLetterGallery();
    updateCVPreview();
  } else {
    activeDocMode = 'cv';
    updateCVPreview();
  }
}

function switchDocPreviewMode(mode) {
  activeDocMode = mode === 'coverletter' ? 'coverletter' : 'cv';
  updateCVPreview();
}

function showWizardStep(stepNum) {
  if (stepNum < 1) stepNum = 1;
  if (stepNum > WIZARD_STEPS.length) stepNum = WIZARD_STEPS.length;
  currentStep = stepNum;

  document.querySelectorAll('.wiz-step-pane').forEach(pane => {
    pane.classList.toggle('active', Number(pane.dataset.step) === currentStep);
  });

  renderWizardStepper();
  const activeStepMeta = WIZARD_STEPS[currentStep - 1];
  const headerEl = document.getElementById('wizCurrentTitle');
  const subEl = document.getElementById('wizCurrentSubtitle');
  if (headerEl && activeStepMeta) {
    headerEl.textContent = `Tahap ${activeStepMeta.num}/10: ${activeStepMeta.title}`;
    subEl.textContent = activeStepMeta.subtitle;
  }

  const prevBtn = document.getElementById('btnWizPrev');
  const nextBtn = document.getElementById('btnWizNext');
  if (prevBtn) prevBtn.disabled = currentStep === 1;
  if (nextBtn) {
    nextBtn.innerHTML = currentStep === WIZARD_STEPS.length
      ? '🖨️ Cetak / Simpan PDF Sekarang'
      : `Lanjut ke Tahap ${currentStep + 1} →`;
  }
}

function nextWizardStep() {
  if (currentStep === WIZARD_STEPS.length) {
    printCVDocument();
  } else {
    showWizardStep(currentStep + 1);
  }
}

function prevWizardStep() {
  showWizardStep(currentStep - 1);
}

function renderWizardStepper() {
  const container = document.getElementById('wizardStepperNav');
  if (!container) return;
  container.innerHTML = WIZARD_STEPS.map(s => `
    <button type="button" class="wiz-step-pill ${s.num === currentStep ? 'active' : ''} ${s.num < currentStep ? 'done' : ''}" onclick="showWizardStep(${s.num})">
      <span class="wiz-pill-num">${s.num < currentStep ? '✓' : s.num}</span>
      <span class="wiz-pill-txt">${s.title}</span>
    </button>
  `).join('');
}

// ============================================================================
// FORM BINDING & DYNAMIC LISTS
// ============================================================================
function renderFormInputsFromData() {
  const p = cvData.personal || {};
  const s = cvData.settings || {};

  setVal('inp_lang', s.lang || 'id');
  setVal('inp_industry', s.targetIndustry || 'Perbankan, Keuangan & BUMN');
  setVal('inp_fontFamily', s.fontFamily || "'Plus Jakarta Sans', sans-serif");
  setVal('inp_fontSize', s.fontSize || 'normal');
  setVal('inp_accentColor', s.accentColor || '#1e40af');

  setVal('inp_fullName', p.fullName || '');
  setVal('inp_jobTitle', p.jobTitle || '');
  setVal('inp_email', p.email || '');
  setVal('inp_phone', p.phone || '');
  setVal('inp_location', p.location || '');
  setVal('inp_linkedin', p.linkedin || '');
  setVal('inp_portfolio', p.portfolio || '');
  setVal('inp_birthPlaceDate', p.birthPlaceDate || '');
  setVal('inp_gender', p.gender || '');
  setVal('inp_maritalStatus', p.maritalStatus || '');
  setVal('inp_nationality', p.nationality || '');
  const showPhotoEl = document.getElementById('inp_showPhoto');
  if (showPhotoEl) showPhotoEl.checked = Boolean(p.showPhoto);

  setVal('inp_summary', cvData.summary || '');
  setVal('inp_hardSkills', cvData.skills?.hard || '');
  setVal('inp_softSkills', cvData.skills?.soft || '');
  setVal('inp_toolsSkills', cvData.skills?.tools || '');
  setVal('inp_hobbies', cvData.hobbies || '');

  renderExperienceFormList();
  renderEducationFormList();
  renderProjectsFormList();
  renderHighlightsFormList();
  renderCertificationsFormList();
  renderOrganizationsFormList();
  renderLanguagesFormList();
  renderAwardsFormList();

  ensureCoverLetterDefaults();
  const cl = cvData.coverLetter || {};
  setVal('cl_cityDate', cl.cityDate || '');
  setVal('cl_subject', cl.subject || '');
  setVal('cl_targetPosition', cl.targetPosition || '');
  setVal('cl_jobSource', cl.jobSource || '');
  setVal('cl_recipientTitle', cl.recipientTitle || '');
  setVal('cl_companyName', cl.companyName || '');
  setVal('cl_companyAddress', cl.companyAddress || '');
  setVal('cl_salutation', cl.salutation || '');
  setVal('cl_opening', cl.opening || '');
  setVal('cl_body', cl.body || '');
  setVal('cl_closing', cl.closing || '');
  setVal('cl_signOff', cl.signOff || '');
  setVal('cl_attachments', cl.attachments || '');
  const bioChk = document.getElementById('cl_showBioBlock');
  if (bioChk) bioChk.checked = cl.showBioBlock !== false;
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}

function onStaticInputChange() {
  // Pengaman: cvData harus selalu punya struktur lengkap, apa pun sumbernya.
  cvData = normalizeCVData(cvData);
  cvData.settings.lang = document.getElementById('inp_lang')?.value || 'id';
  cvData.settings.targetIndustry = document.getElementById('inp_industry')?.value || '';
  cvData.settings.fontFamily = document.getElementById('inp_fontFamily')?.value || "'Plus Jakarta Sans', sans-serif";
  cvData.settings.fontSize = document.getElementById('inp_fontSize')?.value || 'normal';
  cvData.settings.accentColor = document.getElementById('inp_accentColor')?.value || '#1e40af';

  cvData.personal.fullName = document.getElementById('inp_fullName')?.value || '';
  cvData.personal.jobTitle = document.getElementById('inp_jobTitle')?.value || '';
  cvData.personal.email = document.getElementById('inp_email')?.value || '';
  cvData.personal.phone = document.getElementById('inp_phone')?.value || '';
  cvData.personal.location = document.getElementById('inp_location')?.value || '';
  cvData.personal.linkedin = document.getElementById('inp_linkedin')?.value || '';
  cvData.personal.portfolio = document.getElementById('inp_portfolio')?.value || '';
  cvData.personal.birthPlaceDate = document.getElementById('inp_birthPlaceDate')?.value || '';
  cvData.personal.gender = document.getElementById('inp_gender')?.value || '';
  cvData.personal.maritalStatus = document.getElementById('inp_maritalStatus')?.value || '';
  cvData.personal.nationality = document.getElementById('inp_nationality')?.value || '';
  cvData.personal.showPhoto = Boolean(document.getElementById('inp_showPhoto')?.checked);

  cvData.summary = document.getElementById('inp_summary')?.value || '';
  cvData.skills.hard = document.getElementById('inp_hardSkills')?.value || '';
  cvData.skills.soft = document.getElementById('inp_softSkills')?.value || '';
  cvData.skills.tools = document.getElementById('inp_toolsSkills')?.value || '';
  cvData.hobbies = document.getElementById('inp_hobbies')?.value || '';

  updateCVPreview();
}

function setAccentColorPreset(hex) {
  cvData.settings.accentColor = hex;
  setVal('inp_accentColor', hex);
  updateCVPreview();
}

// Upload Foto Profil (Base64 agar tersimpan offline & ter-cetak ke PDF)
function handlePhotoUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    cvData.personal.photoUrl = e.target.result;
    cvData.personal.showPhoto = true;
    const chk = document.getElementById('inp_showPhoto');
    if (chk) chk.checked = true;
    updateCVPreview();
  };
  reader.readAsDataURL(file);
}

function removePhoto() {
  cvData.personal.photoUrl = '';
  updateCVPreview();
}

// ============================================================================
// DYNAMIC ARRAYS (EXPERIENCE, EDUCATION, PROJECTS, CERTS, ORGS, LANGS, AWARDS)
// ============================================================================
function renderExperienceFormList() {
  const box = document.getElementById('list_experiences');
  if (!box) return;
  if (!cvData.experiences) cvData.experiences = [];
  box.innerHTML = cvData.experiences.map((exp, idx) => `
    <div class="dyn-card">
      <div class="dyn-card-head">
        <strong>💼 Pengalaman #${idx + 1}: ${esc(exp.role || 'Jabatan Baru')}</strong>
        <div class="dyn-actions">
          <button type="button" class="btn-mini btn-polish" onclick="polishExperienceBullets(${idx})" title="Perkuat kalimat dengan kata kerja aktif & metrik HRD">✨ Perkuat Kalimat HRD</button>
          <button type="button" class="btn-mini btn-del" onclick="removeArrayItem('experiences', ${idx})">🗑️ Hapus</button>
        </div>
      </div>
      <div class="form-grid-2">
        <div>
          <label>Posisi / Jabatan</label>
          <input type="text" value="${esc(exp.role)}" placeholder="Contoh: Relationship Manager" oninput="updateArrayField('experiences', ${idx}, 'role', this.value)">
        </div>
        <div>
          <label>Nama Perusahaan / Instansi</label>
          <input type="text" value="${esc(exp.company)}" placeholder="Contoh: PT Bank Mandiri (Persero) Tbk" oninput="updateArrayField('experiences', ${idx}, 'company', this.value)">
        </div>
        <div>
          <label>Jenis Pekerjaan & Lokasi</label>
          <input type="text" value="${esc(exp.location)}" placeholder="Contoh: Jakarta (Full-Time / Magang)" oninput="updateArrayField('experiences', ${idx}, 'location', this.value)">
        </div>
        <div class="form-grid-2">
          <div>
            <label>Mulai</label>
            <input type="text" value="${esc(exp.startDate)}" placeholder="Jan 2023" oninput="updateArrayField('experiences', ${idx}, 'startDate', this.value)">
          </div>
          <div>
            <label>Selesai</label>
            <input type="text" value="${esc(exp.endDate)}" placeholder="Sekarang" oninput="updateArrayField('experiences', ${idx}, 'endDate', this.value)">
          </div>
        </div>
      </div>
      <div style="margin-top:8px;">
        <label>Deskripsi Tugas & Pencapaian Terukur (Gunakan baris baru untuk tiap poin)</label>
        <textarea rows="4" placeholder="• Mengelola portofolio...\n• Meningkatkan penjualan sebesar 35%..." oninput="updateArrayField('experiences', ${idx}, 'description', this.value)">${esc(exp.description)}</textarea>
      </div>
    </div>
  `).join('');
}

function renderEducationFormList() {
  const box = document.getElementById('list_educations');
  if (!box) return;
  if (!cvData.educations) cvData.educations = [];
  box.innerHTML = cvData.educations.map((edu, idx) => `
    <div class="dyn-card">
      <div class="dyn-card-head">
        <strong>🎓 Pendidikan #${idx + 1}: ${esc(edu.school || 'Institusi Pendidikan')}</strong>
        <button type="button" class="btn-mini btn-del" onclick="removeArrayItem('educations', ${idx})">🗑️ Hapus</button>
      </div>
      <div class="form-grid-2">
        <div>
          <label>Nama Universitas / Sekolah</label>
          <input type="text" value="${esc(edu.school)}" placeholder="Contoh: Universitas Indonesia" oninput="updateArrayField('educations', ${idx}, 'school', this.value)">
        </div>
        <div>
          <label>Jenjang & Jurusan / Program Studi</label>
          <input type="text" value="${esc(edu.degree)}" placeholder="Contoh: S1 Manajemen" oninput="updateArrayField('educations', ${idx}, 'degree', this.value)">
        </div>
        <div>
          <label>IPK / Nilai Rata-rata</label>
          <input type="text" value="${esc(edu.gpa)}" placeholder="Contoh: 3.78 / 4.00 (Cum Laude)" oninput="updateArrayField('educations', ${idx}, 'gpa', this.value)">
        </div>
        <div class="form-grid-2">
          <div>
            <label>Tahun Masuk</label>
            <input type="text" value="${esc(edu.startDate)}" placeholder="2018" oninput="updateArrayField('educations', ${idx}, 'startDate', this.value)">
          </div>
          <div>
            <label>Tahun Lulus</label>
            <input type="text" value="${esc(edu.endDate)}" placeholder="2022" oninput="updateArrayField('educations', ${idx}, 'endDate', this.value)">
          </div>
        </div>
      </div>
      <div style="margin-top:8px;">
        <label>Fokus Studi / Judul Skripsi / Prestasi Akademik (Opsional)</label>
        <textarea rows="2" placeholder="• Fokus Studi: Manajemen Keuangan...\n• Penerima Beasiswa..." oninput="updateArrayField('educations', ${idx}, 'description', this.value)">${esc(edu.description)}</textarea>
      </div>
    </div>
  `).join('');
}

function renderProjectsFormList() {
  const box = document.getElementById('list_projects');
  if (!box) return;
  if (!cvData.projects) cvData.projects = [];
  box.innerHTML = cvData.projects.map((prj, idx) => `
    <div class="dyn-card">
      <div class="dyn-card-head">
        <strong>🚀 Proyek / Portofolio #${idx + 1}</strong>
        <button type="button" class="btn-mini btn-del" onclick="removeArrayItem('projects', ${idx})">🗑️ Hapus</button>
      </div>
      <div class="form-grid-2">
        <div>
          <label>Nama Proyek / Karya</label>
          <input type="text" value="${esc(prj.name)}" placeholder="Contoh: Sistem Otomasi Laporan Keuangan" oninput="updateArrayField('projects', ${idx}, 'name', this.value)">
        </div>
        <div>
          <label>Peran Anda & Tahun</label>
          <input type="text" value="${esc(prj.role)}" placeholder="Contoh: Ketua Tim (2025)" oninput="updateArrayField('projects', ${idx}, 'role', this.value)">
        </div>
      </div>
      <div style="margin-top:8px;">
        <label>Hasil & Dampak Proyek</label>
        <textarea rows="2" oninput="updateArrayField('projects', ${idx}, 'description', this.value)">${esc(prj.description)}</textarea>
      </div>
    </div>
  `).join('');
}

function renderHighlightsFormList() {
  const box = document.getElementById('list_highlights');
  if (!box) return;
  if (!cvData.highlights) cvData.highlights = [];
  box.innerHTML = cvData.highlights.map((hl, idx) => `
    <div class="dyn-card dyn-card-compact">
      <div class="form-grid-2">
        <div>
          <label>Angka / Judul Sorotan #${idx + 1}</label>
          <input type="text" value="${esc(hl.title)}" placeholder="Contoh: 142% Pencapaian Target" oninput="updateArrayField('highlights', ${idx}, 'title', this.value)">
        </div>
        <div>
          <label>Penjelasan Singkat</label>
          <div style="display:flex;gap:6px;">
            <input type="text" value="${esc(hl.desc)}" placeholder="Contoh: Melampaui target kredit tahunan cabang" oninput="updateArrayField('highlights', ${idx}, 'desc', this.value)">
            <button type="button" class="btn-mini btn-del" onclick="removeArrayItem('highlights', ${idx})">✕</button>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

function renderCertificationsFormList() {
  const box = document.getElementById('list_certifications');
  if (!box) return;
  if (!cvData.certifications) cvData.certifications = [];
  box.innerHTML = cvData.certifications.map((c, idx) => `
    <div class="dyn-card dyn-card-compact">
      <div class="form-grid-3">
        <input type="text" value="${esc(c.name)}" placeholder="Nama Sertifikasi / Pelatihan" oninput="updateArrayField('certifications', ${idx}, 'name', this.value)">
        <input type="text" value="${esc(c.issuer)}" placeholder="Penerbit (BNSP, Google, dll)" oninput="updateArrayField('certifications', ${idx}, 'issuer', this.value)">
        <div style="display:flex;gap:6px;">
          <input type="text" value="${esc(c.year)}" placeholder="Tahun (2025)" oninput="updateArrayField('certifications', ${idx}, 'year', this.value)">
          <button type="button" class="btn-mini btn-del" onclick="removeArrayItem('certifications', ${idx})">✕</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderOrganizationsFormList() {
  const box = document.getElementById('list_organizations');
  if (!box) return;
  if (!cvData.organizations) cvData.organizations = [];
  box.innerHTML = cvData.organizations.map((o, idx) => `
    <div class="dyn-card dyn-card-compact">
      <div class="form-grid-3">
        <input type="text" value="${esc(o.role)}" placeholder="Jabatan (Ketua Divisi, dll)" oninput="updateArrayField('organizations', ${idx}, 'role', this.value)">
        <input type="text" value="${esc(o.name)}" placeholder="Nama Organisasi / Komunitas" oninput="updateArrayField('organizations', ${idx}, 'name', this.value)">
        <div style="display:flex;gap:6px;">
          <input type="text" value="${esc(o.date)}" placeholder="Periode (2023-2024)" oninput="updateArrayField('organizations', ${idx}, 'date', this.value)">
          <button type="button" class="btn-mini btn-del" onclick="removeArrayItem('organizations', ${idx})">✕</button>
        </div>
      </div>
      <input type="text" style="margin-top:6px;" value="${esc(o.description || '')}" placeholder="Kontribusi singkat (opsional)" oninput="updateArrayField('organizations', ${idx}, 'description', this.value)">
    </div>
  `).join('');
}

function renderLanguagesFormList() {
  const box = document.getElementById('list_languages');
  if (!box) return;
  if (!cvData.languages) cvData.languages = [];
  box.innerHTML = cvData.languages.map((l, idx) => `
    <div class="dyn-card dyn-card-compact">
      <div class="form-grid-2">
        <input type="text" value="${esc(l.name)}" placeholder="Nama Bahasa (Inggris, Mandarin, dll)" oninput="updateArrayField('languages', ${idx}, 'name', this.value)">
        <div style="display:flex;gap:6px;">
          <input type="text" value="${esc(l.level)}" placeholder="Level / Skor (Fluent / TOEFL 560)" oninput="updateArrayField('languages', ${idx}, 'level', this.value)">
          <button type="button" class="btn-mini btn-del" onclick="removeArrayItem('languages', ${idx})">✕</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderAwardsFormList() {
  const box = document.getElementById('list_awards');
  if (!box) return;
  if (!cvData.awards) cvData.awards = [];
  box.innerHTML = cvData.awards.map((a, idx) => `
    <div class="dyn-card dyn-card-compact">
      <div class="form-grid-3">
        <input type="text" value="${esc(a.title)}" placeholder="Nama Penghargaan / Kejuaraan" oninput="updateArrayField('awards', ${idx}, 'title', this.value)">
        <input type="text" value="${esc(a.issuer)}" placeholder="Penyelenggara / Instansi" oninput="updateArrayField('awards', ${idx}, 'issuer', this.value)">
        <div style="display:flex;gap:6px;">
          <input type="text" value="${esc(a.year)}" placeholder="Tahun" oninput="updateArrayField('awards', ${idx}, 'year', this.value)">
          <button type="button" class="btn-mini btn-del" onclick="removeArrayItem('awards', ${idx})">✕</button>
        </div>
      </div>
    </div>
  `).join('');
}

function updateArrayField(arrKey, idx, field, val) {
  if (!cvData[arrKey] || !cvData[arrKey][idx]) return;
  cvData[arrKey][idx][field] = val;
  updateCVPreview();
}

function addArrayItem(arrKey) {
  if (!cvData[arrKey]) cvData[arrKey] = [];
  const defaults = {
    experiences: { company: '', role: '', type: 'Full-Time', location: '', startDate: '', endDate: 'Sekarang', description: '• ' },
    educations: { school: '', degree: '', location: '', startDate: '', endDate: '', gpa: '', description: '' },
    projects: { name: '', role: '', date: '2026', link: '', description: '• ' },
    highlights: { title: '', desc: '' },
    certifications: { name: '', issuer: '', year: '2026' },
    organizations: { name: '', role: '', date: '', description: '' },
    languages: { name: '', level: 'Profesional' },
    awards: { title: '', issuer: '', year: '2026' }
  };
  cvData[arrKey].push(defaults[arrKey] || {});
  renderFormInputsFromData();
  updateCVPreview();
}

function removeArrayItem(arrKey, idx) {
  if (!cvData[arrKey]) return;
  cvData[arrKey].splice(idx, 1);
  renderFormInputsFromData();
  updateCVPreview();
}

// ============================================================================
// QUICK SKILL CHIPS & AI SMART GENERATOR (SUMMARY + BULLET POLISHER)
// ============================================================================
function setSkillChipLanguage(lang) {
  activeSkillChipLang = lang;
  document.querySelectorAll('.skill-lang-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  renderSkillQuickChips();
}

function renderSkillQuickChips() {
  const lang = activeSkillChipLang || 'id';
  const skillSet = QUICK_SKILLS[lang] || QUICK_SKILLS.id;
  const map = [
    { id: 'chips_hard', list: skillSet.hard, targetId: 'inp_hardSkills', key: 'hard' },
    { id: 'chips_soft', list: skillSet.soft, targetId: 'inp_softSkills', key: 'soft' },
    { id: 'chips_tools', list: skillSet.tools, targetId: 'inp_toolsSkills', key: 'tools' }
  ];
  map.forEach(group => {
    const el = document.getElementById(group.id);
    if (!el) return;
    el.innerHTML = group.list.map(skill => `
      <button type="button" class="skill-chip-btn" onclick="appendSkillItem('${group.key}', '${group.targetId}', '${skill.replace(/'/g, "\\'")}')">+ ${esc(skill)}</button>
    `).join('');
  });
}

function appendSkillItem(key, inputId, skillName) {
  const current = parseCommaList(cvData.skills[key] || '');
  if (!current.some(s => s.toLowerCase() === skillName.toLowerCase())) {
    current.push(skillName);
    cvData.skills[key] = current.join(', ');
    setVal(inputId, cvData.skills[key]);
    updateCVPreview();
  }
}

// 1-Klik terapkan seluruh paket keahlian sesuai profesi target (Hard, Tools & Soft Skills)
function applySkillPackage(packageKey) {
  const pkg = PROFESSION_SKILL_PACKAGES[packageKey];
  if (!pkg) return;
  cvData.skills.hard = pkg.hard;
  cvData.skills.tools = pkg.tools;
  cvData.skills.soft = pkg.soft;
  setVal('inp_hardSkills', pkg.hard);
  setVal('inp_toolsSkills', pkg.tools);
  setVal('inp_softSkills', pkg.soft);
  if (packageKey.startsWith('en-') && cvData.settings.lang !== 'en') {
    cvData.settings.lang = 'en';
    setVal('inp_lang', 'en');
    setSkillChipLanguage('en');
  } else if (packageKey.startsWith('id-') && cvData.settings.lang !== 'id') {
    cvData.settings.lang = 'id';
    setVal('inp_lang', 'id');
    setSkillChipLanguage('id');
  }
  updateCVPreview();
}

// Smart AI Summary Generator (Mendukung Bahasa Indonesia & English)
function generateSmartSummary(styleType = 'executive') {
  const isEn = styleType.startsWith('en-') || cvData.settings?.lang === 'en';
  const role = cvData.personal.jobTitle || (isEn ? 'Professional' : 'Profesional');
  const edu = cvData.educations?.[0];
  const exp = cvData.experiences?.[0];
  const hardSkills = parseCommaList(cvData.skills.hard).slice(0, 4).join(', ') ||
    (isEn ? 'strategic planning, quantitative analysis, and project execution' : 'analisis strategi, manajemen proyek, dan operasional');
  const softSkills = parseCommaList(cvData.skills.soft).slice(0, 2).join(isEn ? ' and ' : ' serta ') ||
    (isEn ? 'cross-functional leadership and persuasive communication' : 'komunikasi persuasif serta kepemimpinan tim');

  let text = '';
  if (styleType === 'en-executive' || (isEn && styleType === 'executive')) {
    text = `Results-driven and strategic ${role} with a proven track record${exp?.company ? ` at ${exp.company}` : ''} in optimizing business performance, scaling operations, and exceeding core targets. Possesses comprehensive expertise in ${hardSkills}, coupled with ${softSkills}. Demonstrated ability to streamline operational workflows and deliver measurable bottom-line value.`;
  } else if (styleType === 'en-tech' || (isEn && styleType === 'tech')) {
    text = `Innovative and analytical ${role} with extensive hands-on experience designing, developing, and deploying robust scalable systems. Deeply proficient in ${hardSkills}, backed by ${softSkills}. Committed to clean architecture, automated testing, continuous integration, and translating complex business requirements into high-impact software solutions.`;
  } else if (styleType === 'en-freshgrad' || (isEn && styleType === 'freshgrad')) {
    const degreeTxt = edu ? `graduate holding a ${edu.degree} from ${edu.school}${edu.gpa ? ` (GPA ${edu.gpa})` : ''}` : 'high-achieving university graduate';
    text = `Proactive and ambitious ${degreeTxt} with a strong academic and practical foundation in ${hardSkills}. Developed hands-on competency through internships, research projects, and student leadership roles that honed ${softSkills}. Fast learner and critical thinker eager to deliver immediate value to a dynamic global team.`;
  } else if (styleType === 'en-data') {
    text = `Analytical and detail-oriented ${role} with proven background in turning complex multi-source datasets into clear, actionable commercial strategies. Expert in ${hardSkills}, leveraging ${softSkills} to accelerate decision-making turnaround and optimize core operational KPIs.`;
  } else if (styleType === 'en-creative' || (isEn && styleType === 'creative')) {
    text = `Creative and growth-focused ${role} dedicated to blending strategic vision with high-standard visual execution. Expert in ${hardSkills}, utilizing ${softSkills} to craft compelling experiences that amplify brand awareness, drive user acquisition, and build lasting customer engagement.`;
  } else if (styleType === 'freshgrad') {
    const degreeTxt = edu ? `lulusan ${edu.degree} dari ${edu.school}${edu.gpa ? ` (IPK ${edu.gpa})` : ''}` : 'lulusan perguruan tinggi berprestasi';
    text = `Talenta muda profesional dan ${degreeTxt} dengan fondasi kuat dalam ${hardSkills}. Memiliki pengalaman praktis melalui proyek strategis, magang, serta kepemimpinan organisasi yang mengasah kemampuan ${softSkills}. Cepat beradaptasi, berorientasi pada data, dan siap memberikan dampak positif sejak hari pertama bekerja.`;
  } else if (styleType === 'creative') {
    text = `Spesialis kreatif dan inovatif di bidang ${role} yang menggabungkan ketajaman strategi dengan eksekusi berkualitas tinggi. Menguasai ${hardSkills} untuk menghadirkan solusi yang relevan, berdampak luas, dan meningkatkan nilai tambah produk maupun kepuasan klien secara berkelanjutan.`;
  } else {
    text = `${role} berorientasi hasil dengan rekam jejak teruji${exp?.company ? ` di ${exp.company}` : ''} dalam mengoptimalkan kinerja bisnis dan pencapaian target strategis. Memiliki keahlian mendalam di bidang ${hardSkills}, dipadukan dengan kemampuan ${softSkills}. Terbukti mampu meningkatkan efisiensi operasional dan memberikan kontribusi terukur bagi pertumbuhan perusahaan.`;
  }

  cvData.summary = text;
  setVal('inp_summary', text);
  updateCVPreview();
}

// Buka/Tutup Modal Bank Contoh Deskripsi Diri
function toggleSummaryLibraryModal(show) {
  const el = document.getElementById('summaryLibraryModal');
  if (el) {
    el.classList.toggle('active', Boolean(show));
    if (show) renderSummaryLibraryCards();
  }
}

function renderSummaryLibraryCards() {
  const container = document.getElementById('summaryLibraryCards');
  if (!container) return;
  container.innerHTML = SUMMARY_TEMPLATES_LIBRARY.map((item, idx) => `
    <div class="summary-lib-card ${item.category === 'en' ? 'card-en' : 'card-id'}">
      <div class="summary-lib-head">
        <span class="summary-lib-tag ${item.category === 'en' ? 'tag-en' : 'tag-id'}">${esc(item.tag)}</span>
        <strong>${esc(item.role)}</strong>
      </div>
      <p class="summary-lib-text">${esc(item.text)}</p>
      <div style="display:flex;justify-content:flex-end;">
        <button type="button" class="btn-mini btn-polish" onclick="applySummaryFromLibrary(${idx})">📋 Gunakan Contoh Ini</button>
      </div>
    </div>
  `).join('');
}

function applySummaryFromLibrary(idx) {
  const item = SUMMARY_TEMPLATES_LIBRARY[idx];
  if (!item) return;
  cvData.summary = item.text;
  setVal('inp_summary', item.text);
  if (item.category === 'en' && cvData.settings.lang !== 'en') {
    cvData.settings.lang = 'en';
    setVal('inp_lang', 'en');
  }
  toggleSummaryLibraryModal(false);
  updateCVPreview();
}

// Smart Bullet Polisher untuk Pengalaman Kerja (Bilingual Strong Action Verbs)
function polishExperienceBullets(idx) {
  const exp = cvData.experiences?.[idx];
  if (!exp) return;
  const isEn = cvData.settings?.lang === 'en';
  const raw = (exp.description || '').trim();

  const actionPrefixesId = [
    'Mengelola dan mengoptimalkan ',
    'Berhasil meningkatkan kinerja melalui ',
    'Berkoordinasi lintas divisi dalam ',
    'Menyusun analisis mendalam serta evaluasi ',
    'Memimpin inisiatif strategis untuk '
  ];

  const actionPrefixesEn = [
    'Spearheaded and executed ',
    'Successfully improved core performance through ',
    'Collaborated cross-functionally to deliver ',
    'Architected and implemented strategic solutions for ',
    'Conducted comprehensive quantitative analysis to optimize '
  ];

  const prefixes = isEn ? actionPrefixesEn : actionPrefixesId;

  if (!raw || raw === '•') {
    if (isEn) {
      exp.description = `• Directed daily operational workflows and key deliverables as ${exp.role || 'Senior Professional'} with high precision.\n• Increased team performance throughput by 25% through agile workflow optimizations and cross-functional alignment.\n• Produced executive reporting and key analytical findings to support strategic leadership decision-making.`;
    } else {
      exp.description = `• Mengelola operasional harian dan portofolio kerja sebagai ${exp.role || 'staf profesional'} dengan tingkat akurasi tinggi.\n• Meningkatkan pencapaian target tim hingga 25% melalui optimalisasi alur kerja dan komunikasi efektif.\n• Menyusun laporan evaluasi berkala sebagai dasar pengambilan keputusan manajemen.`;
    }
  } else {
    const lines = raw.split(/\r?\n/).map(l => l.replace(/^[\s•\-\*]+/, '').trim()).filter(Boolean);
    exp.description = lines.map((line, i) => {
      const startsWithStrongVerb = isEn
        ? /^(Spearheaded|Architected|Engineered|Led|Developed|Implemented|Optimized|Designed|Directed|Conducted|Achieved|Formulated|Coordinated)/i.test(line)
        : /^(Mengelola|Meningkatkan|Memimpin|Merancang|Menganalisis|Menyusun|Mengembangkan|Berhasil|Melakukan|Mencapai)/i.test(line);

      if (startsWithStrongVerb) return `• ${line.charAt(0).toUpperCase() + line.slice(1)}`;
      const prefix = prefixes[i % prefixes.length];
      return `• ${prefix}${line.charAt(0).toLowerCase() + line.slice(1)}`;
    }).join('\n');
  }
  renderExperienceFormList();
  updateCVPreview();
}

// ============================================================================
// INTERACTIVE CHAT INTERVIEWER ("TANYAKAN SEMUANYA SEPERTI KONSULTAN HRD")
// ============================================================================
function initChatInterviewer() {
  chatStepIndex = 0;
  chatHistory = [
    {
      sender: 'bot',
      text: '👋 **Selamat datang di Mode Wawancara Pintar!**\nSaya akan menanyakan identitas, deskripsi diri, pendidikan, pengalaman kerja, hingga skill Anda satu per satu, lalu langsung menyulapnya menjadi CV yang sangat bagus dan kreatif.\n\n' + CHAT_QUESTIONS[0].q
    }
  ];
  renderChatMessages();
  updateChatPlaceholder();
}

function renderChatMessages() {
  const box = document.getElementById('chatMessagesBox');
  if (!box) return;
  box.innerHTML = chatHistory.map(m => `
    <div class="chat-bubble-row ${m.sender === 'user' ? 'chat-user' : 'chat-bot'}">
      <div class="chat-avatar">${m.sender === 'user' ? '🧑' : '🤖'}</div>
      <div class="chat-bubble">${formatSimpleMarkdown(m.text)}</div>
    </div>
  `).join('');
  box.scrollTop = box.scrollHeight;
}

function formatSimpleMarkdown(str) {
  return esc(str)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
}

function updateChatPlaceholder() {
  const inp = document.getElementById('chatUserInput');
  const prog = document.getElementById('chatProgressBadge');
  if (!inp) return;
  if (chatStepIndex < CHAT_QUESTIONS.length) {
    inp.placeholder = CHAT_QUESTIONS[chatStepIndex].placeholder || 'Ketik jawaban Anda di sini...';
    if (prog) prog.textContent = `Pertanyaan ${chatStepIndex + 1} dari ${CHAT_QUESTIONS.length}`;
  } else {
    inp.placeholder = 'Wawancara selesai! Anda dapat mengetik tambahan informasi kapan saja...';
    if (prog) prog.textContent = 'Selesai ✓';
  }
}

function submitChatAnswer(e) {
  if (e) e.preventDefault();
  const inp = document.getElementById('chatUserInput');
  if (!inp) return;
  const val = inp.value.trim();
  if (!val) return;

  chatHistory.push({ sender: 'user', text: val });
  inp.value = '';

  if (chatStepIndex < CHAT_QUESTIONS.length) {
    const qObj = CHAT_QUESTIONS[chatStepIndex];
    applyChatAnswerToCV(qObj, val);
    chatStepIndex++;

    if (chatStepIndex < CHAT_QUESTIONS.length) {
      chatHistory.push({
        sender: 'bot',
        text: `✅ Tercatat dan langsung dipasang ke CV Anda!\n\n${CHAT_QUESTIONS[chatStepIndex].q}`
      });
    } else {
      chatHistory.push({
        sender: 'bot',
        text: '🎉 **Luar biasa! Seluruh data CV Anda sudah lengkap dan terformat secara profesional di sebelah kanan!**\n\nSekarang Anda bisa memilih **16 Template Lintas Platform** di tab Galeri Template atau langsung klik tombol **Cetak / Download PDF** di pojok kanan atas.'
      });
    }
  } else {
    // Jika sudah selesai tapi user masih mengetik, tambahkan ke summary atau catatan
    cvData.summary = (cvData.summary ? cvData.summary + ' ' : '') + val;
    chatHistory.push({
      sender: 'bot',
      text: '👍 Informasi tambahan telah saya masukkan ke dalam Deskripsi Diri CV Anda!'
    });
  }

  renderFormInputsFromData();
  updateCVPreview();
  renderChatMessages();
  updateChatPlaceholder();
}

function skipChatQuestion() {
  if (chatStepIndex >= CHAT_QUESTIONS.length) return;
  chatStepIndex++;
  if (chatStepIndex < CHAT_QUESTIONS.length) {
    chatHistory.push({
      sender: 'bot',
      text: `Baik, kita lewati langkah tersebut.\n\n${CHAT_QUESTIONS[chatStepIndex].q}`
    });
  } else {
    // Pertanyaan terakhir dilewati: wawancara selesai, tampilkan pesan
    // penutup yang sama seperti saat pertanyaan terakhir dijawab.
    chatHistory.push({
      sender: 'bot',
      text: '🎉 **Luar biasa! Seluruh data CV Anda sudah lengkap dan terformat secara profesional di sebelah kanan!**\n\nSekarang Anda bisa memilih **16 Template Lintas Platform** di tab Galeri Template atau langsung klik tombol **Cetak / Download PDF** di pojok kanan atas.'
    });
  }
  renderFormInputsFromData();
  updateCVPreview();
  renderChatMessages();
  updateChatPlaceholder();
}

function applyChatAnswerToCV(qObj, answer) {
  if (qObj.field === 'personal.fullName') {
    cvData.personal.fullName = answer;
  } else if (qObj.field === 'personal.jobTitle') {
    cvData.personal.jobTitle = answer;
  } else if (qObj.customHandler === 'contact') {
    const parts = answer.split(/[,|]+/).map(s => s.trim()).filter(Boolean);
    parts.forEach(part => {
      if (part.includes('@')) cvData.personal.email = part;
      else if (/^(\+62|62|08|\d{4})/.test(part.replace(/[\s\-]/g, ''))) cvData.personal.phone = part;
      else cvData.personal.location = part;
    });
  } else if (qObj.customHandler === 'personalExtra') {
    if (answer !== '-') {
      const parts = answer.split(/[|,]+/).map(s => s.trim()).filter(Boolean);
      if (parts[0]) cvData.personal.birthPlaceDate = parts[0];
      if (parts[1]) cvData.personal.maritalStatus = parts[1];
    }
  } else if (qObj.customHandler === 'summaryInput') {
    const role = cvData.personal.jobTitle || 'Profesional';
    cvData.summary = `${role} dengan latar belakang kuat dalam ${answer.replace(/\.$/, '')}. Berkomitmen tinggi dalam menghadirkan kinerja terbaik, kolaborasi tim yang solid, serta pencapaian target perusahaan secara terukur dan berkelanjutan.`;
  } else if (qObj.customHandler === 'educationInput') {
    const parts = answer.split(/[|,]+/).map(s => s.trim()).filter(Boolean);
    cvData.educations = [{
      school: parts[0] || answer,
      degree: parts[1] || 'Sarjana / Diploma',
      startDate: parts[2]?.split('-')[0]?.trim() || '2019',
      endDate: parts[2]?.split('-')[1]?.trim() || '2023',
      gpa: parts[3]?.replace(/IPK/i, '').trim() || '',
      description: ''
    }];
  } else if (qObj.customHandler === 'experienceInput') {
    const parts = answer.split(/[|]+/).map(s => s.trim()).filter(Boolean);
    if (parts.length >= 2) {
      cvData.experiences = [{
        company: parts[0],
        role: parts[1] || cvData.personal.jobTitle || 'Staf Profesional',
        location: 'Indonesia',
        startDate: parts[2]?.split('-')[0]?.trim() || '2023',
        endDate: parts[2]?.split('-')[1]?.trim() || 'Sekarang',
        description: parts.slice(3).join('\n') || `• Bertanggung jawab atas operasional dan pencapaian target sebagai ${parts[1] || 'profesional'}.`
      }];
    } else {
      cvData.experiences = [{
        company: 'Perusahaan / Instansi',
        role: cvData.personal.jobTitle || 'Profesional',
        location: 'Indonesia',
        startDate: '2023',
        endDate: 'Sekarang',
        description: `• ${answer}`
      }];
    }
  } else if (qObj.customHandler === 'skillsInput') {
    cvData.skills.hard = answer;
  } else if (qObj.customHandler === 'softSkillsInput') {
    cvData.skills.soft = answer;
  } else if (qObj.customHandler === 'certsOrgInput') {
    if (answer !== '-') {
      cvData.certifications = [{ name: answer, issuer: 'Lembaga Resmi', year: '2025' }];
    }
  } else if (qObj.customHandler === 'langInput') {
    const parts = answer.split(/[,;]+/).map(s => s.trim()).filter(Boolean);
    cvData.languages = parts.map(p => {
      const m = p.match(/^(.+?)\s*\((.+)\)$/);
      return m ? { name: m[1].trim(), level: m[2].trim() } : { name: p, level: 'Aktif / Profesional' };
    });
  }
}

// ============================================================================
// TEMPLATE GALLERY & SELECTION
// ============================================================================
function filterTemplatesByCategory(cat) {
  activeTemplateFilter = cat;
  document.querySelectorAll('.tpl-filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  renderTemplateGallery();
}

function renderTemplateGallery() {
  const grids = [
    document.getElementById('templateGalleryGrid'),
    document.getElementById('wizStep10TemplateGrid')
  ].filter(Boolean);

  const filtered = activeTemplateFilter === 'all'
    ? PLATFORM_TEMPLATES
    : PLATFORM_TEMPLATES.filter(t => t.category === activeTemplateFilter);

  const html = filtered.map(tpl => {
    const isSelected = cvData.settings.templateId === tpl.id;
    return `
      <div class="tpl-card ${isSelected ? 'selected' : ''}" onclick="selectTemplate('${tpl.id}')">
        <div class="tpl-card-top">
          <span class="tpl-platform-tag">${esc(tpl.platform)}</span>
          <span class="tpl-ats-badge" style="background:${tpl.badgeColor}18;color:${tpl.badgeColor};border:1px solid ${tpl.badgeColor}40;">
            ${esc(tpl.badge)} • ATS ${tpl.atsScore}%
          </span>
        </div>
        <h3 class="tpl-card-name">${esc(tpl.name)}</h3>
        <p class="tpl-card-desc">${esc(tpl.description)}</p>
        <div class="tpl-card-best"><strong>Cocok untuk:</strong> ${esc(tpl.bestFor)}</div>
        <div class="tpl-card-foot">
          <button type="button" class="btn-select-tpl ${isSelected ? 'active' : ''}">
            ${isSelected ? '✓ Sedang Digunakan' : 'Gunakan Template Ini'}
          </button>
        </div>
      </div>
    `;
  }).join('');

  grids.forEach(g => { g.innerHTML = html; });
}

function selectTemplate(templateId) {
  const tpl = PLATFORM_TEMPLATES.find(t => t.id === templateId);
  if (!tpl) return;
  cvData.settings.templateId = tpl.id;
  if (tpl.accentDefault) {
    cvData.settings.accentColor = tpl.accentDefault;
    setVal('inp_accentColor', tpl.accentDefault);
  }
  if (tpl.fontDefault) {
    cvData.settings.fontFamily = tpl.fontDefault;
    setVal('inp_fontFamily', tpl.fontDefault);
  }
  renderTemplateGallery();
  updateCVPreview();
}

// ============================================================================
// CV SCORE & LIVE PREVIEW RENDERER
// ============================================================================
function calculateCVScore() {
  let score = 0;
  const tips = [];

  if (cvData.personal?.fullName && cvData.personal?.jobTitle) score += 15;
  else tips.push('Lengkapi Nama & Headline Jabatan');

  if (cvData.personal?.email && cvData.personal?.phone && cvData.personal?.location) score += 12;
  else tips.push('Tambahkan Email, No. WA & Domisili');

  if (cvData.summary && cvData.summary.length >= 90) score += 18;
  else tips.push('Perkuat Deskripsi Diri minimal 2-3 kalimat');

  if (cvData.experiences && cvData.experiences.length > 0 && cvData.experiences[0].description?.length > 40) score += 22;
  else tips.push('Tambahkan poin pencapaian di Pengalaman Kerja');

  if (cvData.educations && cvData.educations.length > 0) score += 13;
  else tips.push('Isi Riwayat Pendidikan');

  if (parseCommaList(cvData.skills?.hard).length >= 4) score += 10;
  else tips.push('Tambahkan minimal 4 Hard Skills utama');

  if ((cvData.certifications && cvData.certifications.length > 0) || (cvData.projects && cvData.projects.length > 0)) score += 10;
  else tips.push('Tambahkan Sertifikasi atau Proyek Unggulan');

  return { score: Math.min(100, score), tips };
}

function updateCVPreview() {
  ensureCoverLetterDefaults();
  saveData();
  const mount = document.getElementById('cvPreviewMount');
  if (!mount) return;

  const btnModeCV = document.getElementById('btnDocModeCV');
  const btnModeCL = document.getElementById('btnDocModeCL');
  if (btnModeCV) btnModeCV.classList.toggle('active', activeDocMode === 'cv');
  if (btnModeCL) btnModeCL.classList.toggle('active', activeDocMode === 'coverletter');

  const quickSelectCV = document.getElementById('quickTemplateSelect');
  const quickSelectCL = document.getElementById('quickCoverLetterSelect');

  if (activeDocMode === 'coverletter') {
    const clTplId = cvData.coverLetter?.templateId || 'cl-bumn-formal';
    mount.innerHTML = renderCoverLetterTemplate(clTplId, cvData);
    fitCVToSinglePage();

    const clMeta = (typeof COVER_LETTER_TEMPLATES !== 'undefined' && COVER_LETTER_TEMPLATES.find(t => t.id === clTplId)) || { name: 'Surat Lamaran Profesional', platform: 'Standar HRD' };
    const tplBadge = document.getElementById('activeTemplateBadge');
    if (tplBadge) {
      tplBadge.textContent = `✉️ ${clMeta.name} • 🔒 1 Halaman A4`;
    }
    if (quickSelectCV) quickSelectCV.style.display = 'none';
    if (quickSelectCL) {
      quickSelectCL.style.display = 'inline-block';
      quickSelectCL.value = clTplId;
    }
  } else {
    const tplId = cvData.settings?.templateId || 'kinobi-id';
    mount.innerHTML = renderCVTemplate(tplId, cvData, cvData.settings);
    fitCVToSinglePage();

    const tplMeta = PLATFORM_TEMPLATES.find(t => t.id === tplId) || PLATFORM_TEMPLATES[0];
    const tplBadge = document.getElementById('activeTemplateBadge');
    if (tplBadge && tplMeta) {
      tplBadge.textContent = `${tplMeta.name} (${tplMeta.platform}) • ATS ${tplMeta.atsScore}% • 🔒 1 Halaman A4`;
    }
    if (quickSelectCV) {
      quickSelectCV.style.display = 'inline-block';
      if (quickSelectCV.value !== tplId) quickSelectCV.value = tplId;
    }
    if (quickSelectCL) quickSelectCL.style.display = 'none';
  }

  // Update CV Score Meter
  const { score, tips } = calculateCVScore();
  const scoreValEl = document.getElementById('cvScoreValue');
  const scoreFillEl = document.getElementById('cvScoreBarFill');
  const scoreTipEl = document.getElementById('cvScoreTipText');
  if (scoreValEl) scoreValEl.textContent = `${score}/100`;
  if (scoreFillEl) {
    scoreFillEl.style.width = `${score}%`;
    scoreFillEl.style.background = score >= 85 ? '#10b981' : score >= 65 ? '#f59e0b' : '#ef4444';
  }
  if (scoreTipEl) {
    scoreTipEl.textContent = tips.length === 0
      ? '✨ Luar biasa! CV Anda sudah sangat kuat, pas 1 halaman A4 & siap kirim ke HRD.'
      : `💡 Saran HRD: ${tips[0]}`;
  }
}

// ============================================================================
// SURAT LAMARAN PEKERJAAN (COVER LETTER) STUDIO FUNCTIONS
// ============================================================================
function onCoverLetterInputChange() {
  ensureCoverLetterDefaults();
  const cl = cvData.coverLetter;
  const prevComp = (cl.companyName || '').trim();
  const newComp = (document.getElementById('cl_companyName')?.value || '').trim();

  cl.cityDate = document.getElementById('cl_cityDate')?.value ?? '';
  cl.subject = document.getElementById('cl_subject')?.value ?? '';
  cl.targetPosition = document.getElementById('cl_targetPosition')?.value ?? '';
  cl.jobSource = document.getElementById('cl_jobSource')?.value ?? '';
  cl.recipientTitle = document.getElementById('cl_recipientTitle')?.value ?? '';
  cl.companyName = newComp;
  cl.companyAddress = document.getElementById('cl_companyAddress')?.value ?? '';
  cl.salutation = document.getElementById('cl_salutation')?.value ?? '';
  cl.opening = document.getElementById('cl_opening')?.value ?? '';
  cl.body = document.getElementById('cl_body')?.value ?? '';
  cl.closing = document.getElementById('cl_closing')?.value ?? '';
  cl.signOff = document.getElementById('cl_signOff')?.value ?? '';
  cl.attachments = document.getElementById('cl_attachments')?.value ?? '';
  cl.showBioBlock = Boolean(document.getElementById('cl_showBioBlock')?.checked);

  // Jika pengguna menghapus Nama Perusahaan, otomatis ganti penyebutan nama perusahaan lama di dalam isi paragraf
  if (prevComp && !newComp) {
    const universalTarget = 'Perusahaan/Instansi yang Bapak/Ibu pimpin';
    cl.opening = cl.opening.split(prevComp).join(universalTarget);
    cl.closing = cl.closing.split(prevComp).join(universalTarget);
    setVal('cl_opening', cl.opening);
    setVal('cl_closing', cl.closing);
    if (cl.companyAddress && cl.companyAddress !== 'Di Tempat') {
      cl.companyAddress = 'Di Tempat';
      setVal('cl_companyAddress', 'Di Tempat');
    }
  }

  activeDocMode = 'coverletter';
  updateCVPreview();
}

// 1-Klik ubah Surat Lamaran menjadi Umum / Fleksibel (Tanpa Nama Perusahaan / Instansi Tertentu)
function makeCoverLetterGeneral() {
  ensureCoverLetterDefaults();
  const cl = cvData.coverLetter;
  const prevComp = (cl.companyName || '').trim();
  const expComp = (cvData.experiences?.[0]?.company || '').trim();
  const candidatesToReplace = [
    prevComp,
    expComp,
    'PT Bank Mandiri (Persero) Tbk'
  ].filter(Boolean);

  cl.companyName = '';
  cl.companyAddress = 'Di Tempat';
  if (!cl.recipientTitle || cl.recipientTitle.includes('Bank') || cl.recipientTitle.includes('PT ')) {
    cl.recipientTitle = 'Yth. Bapak/Ibu Pimpinan HRD / Personalia';
  }

  const isEnglish = (cl.salutation || '').toLowerCase().includes('dear');
  const universalPhrase = isEnglish
    ? 'your esteemed organization'
    : 'Perusahaan/Instansi yang Bapak/Ibu pimpin';

  candidatesToReplace.forEach(compStr => {
    if (cl.opening && cl.opening.includes(compStr)) {
      cl.opening = cl.opening.split(compStr).join(universalPhrase);
    }
    if (cl.closing && cl.closing.includes(compStr)) {
      cl.closing = cl.closing.split(compStr).join(universalPhrase);
    }
  });

  renderFormInputsFromData();
  activeDocMode = 'coverletter';
  updateCVPreview();
}

function renderCoverLetterGallery() {
  const grid = document.getElementById('coverLetterGalleryGrid');
  if (!grid || typeof COVER_LETTER_TEMPLATES === 'undefined') return;
  ensureCoverLetterDefaults();
  const currentId = cvData.coverLetter?.templateId || 'cl-bumn-formal';

  grid.innerHTML = COVER_LETTER_TEMPLATES.map(tpl => {
    const isSelected = currentId === tpl.id;
    return `
      <div class="tpl-card ${isSelected ? 'selected' : ''}" onclick="selectCoverLetterTemplate('${tpl.id}')">
        <div class="tpl-card-top">
          <span class="tpl-platform-tag">${esc(tpl.platform)}</span>
          <span class="tpl-ats-badge" style="background:${tpl.badgeColor}18;color:${tpl.badgeColor};border:1px solid ${tpl.badgeColor}40;">
            ${esc(tpl.badge)}
          </span>
        </div>
        <h3 class="tpl-card-name">${esc(tpl.name)}</h3>
        <p class="tpl-card-desc">${esc(tpl.description)}</p>
        <div class="tpl-card-best"><strong>Cocok untuk:</strong> ${esc(tpl.bestFor)}</div>
        <div class="tpl-card-foot">
          <button type="button" class="btn-select-tpl ${isSelected ? 'active' : ''}">
            ${isSelected ? '✓ Template Surat Aktif' : 'Gunakan Template Surat Ini'}
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function selectCoverLetterTemplate(clTplId) {
  ensureCoverLetterDefaults();
  cvData.coverLetter.templateId = clTplId;
  activeDocMode = 'coverletter';
  renderCoverLetterGallery();
  updateCVPreview();
}

function generateSmartCoverLetter(styleType = 'bumn') {
  ensureCoverLetterDefaults();
  const p = cvData.personal || {};
  const cl = cvData.coverLetter;
  const edu = cvData.educations?.[0] || {};
  const exp = cvData.experiences?.[0] || {};

  if (styleType === 'general') {
    cl.companyName = '';
    cl.companyAddress = 'Di Tempat';
    cl.recipientTitle = 'Yth. Bapak/Ibu Pimpinan HRD / Personalia';
  }

  const rawPos = (cl.targetPosition || '').trim();
  const pos = rawPos || p.jobTitle || 'posisi yang sesuai dengan kualifikasi saya';
  const hasSpecificCompany = Boolean((cl.companyName || '').trim());
  const compId = hasSpecificCompany ? cl.companyName.trim() : 'Perusahaan/Instansi yang Bapak/Ibu pimpin';
  const compEn = hasSpecificCompany ? cl.companyName.trim() : 'your esteemed organization';
  const src = (cl.jobSource || '').trim() || 'informasi lowongan pekerjaan';
  const hardSkills = parseCommaList(cvData.skills?.hard).slice(0, 4).join(', ') || 'analisis strategi, manajemen operasional, dan komunikasi bisnis';
  const tools = parseCommaList(cvData.skills?.tools).slice(0, 3).join(', ') || 'Microsoft Office dan sistem kerja digital';

  if (styleType === 'general' || styleType === 'bumn') {
    cl.subject = rawPos ? `Lamaran Pekerjaan — ${rawPos}` : 'Lamaran Pekerjaan';
    cl.salutation = 'Dengan hormat,';
    cl.opening = `Sehubungan dengan ${src} yang saya peroleh, bersama surat ini saya yang bertanda tangan di bawah ini bermaksud mengajukan permohonan kerja untuk bergabung di ${compId}${rawPos ? ` sebagai ${rawPos}` : ' pada posisi yang sesuai dengan kualifikasi dan kompetensi saya'}.`;
    cl.body = `Saya merupakan lulusan ${edu.degree || 'Sarjana (S1)'} dari ${edu.school || 'Perguruan Tinggi Terakreditasi'}${edu.gpa ? ` dengan IPK ${edu.gpa}` : ''}${exp.role ? ` serta memiliki pengalaman kerja sebagai ${exp.role}${exp.company ? ` di ${exp.company}` : ''}` : ''}. Saya memiliki kompetensi mendalam di bidang ${hardSkills}, serta terampil mengoperasikan ${tools}. Saya terbiasa bekerja dengan integritas tinggi, berorientasi pada pencapaian target, dan mampu bekerja sama secara efektif di dalam tim maupun secara mandiri.`;
    cl.closing = `Besar harapan saya untuk diberikan kesempatan mengikuti tahapan seleksi dan wawancara guna menjelaskan lebih mendalam mengenai potensi serta kontribusi yang dapat saya berikan bagi kemajuan ${compId}. Atas perhatian dan kesempatan yang Bapak/Ibu berikan, saya ucapkan terima kasih.`;
    cl.signOff = 'Hormat saya,';
    cl.showBioBlock = true;
  } else if (styleType === 'corporate') {
    cl.subject = rawPos ? `Lamaran Pekerjaan — ${rawPos}` : `Lamaran Pekerjaan — ${p.fullName || ''}`;
    cl.salutation = 'Dengan hormat,';
    cl.opening = `Melalui surat ini, saya menyampaikan ketertarikan yang tinggi untuk melamar pekerjaan${rawPos ? ` pada posisi ${rawPos}` : ''} di ${compId} sebagaimana diinformasikan melalui ${src}. Komitmen ${compId} dalam inovasi dan keunggulan kinerja sangat selaras dengan latar belakang profesional saya.`;
    cl.body = `Dengan pengalaman kerja sebagai ${exp.role || 'profesional'}${exp.company ? ` di ${exp.company}` : ''} serta latar belakang pendidikan ${edu.degree || 'S1'} di ${edu.school || 'universitas'}, saya telah mengembangkan keahlian kuat dalam ${hardSkills}. Dalam perjalanan karir saya, saya secara konsisten berfokus pada peningkatan efisiensi kerja, kualitas layanan, serta pencapaian target kinerja yang terukur. Kombinasi keahlian teknis pada ${tools} dan kemampuan komunikasi persuasif menjadikan saya siap memberikan dampak positif secara cepat.`;
    cl.closing = `Saya sangat antusias untuk mendiskusikan lebih lanjut bagaimana pengalaman dan keahlian saya dapat mendukung target strategis ${compId} melalui sesi wawancara. Terima kasih atas waktu dan pertimbangan Bapak/Ibu.`;
    cl.signOff = 'Hormat saya,';
    cl.showBioBlock = false;
  } else if (styleType === 'freshgrad') {
    cl.subject = rawPos ? `Lamaran Pekerjaan — ${rawPos}` : 'Lamaran Pekerjaan';
    cl.salutation = 'Dengan hormat,';
    cl.opening = `Berdasarkan ${src}, bersama ini saya mengajukan diri untuk mengikuti proses seleksi penerimaan karyawan${rawPos ? ` pada posisi ${rawPos}` : ''} di ${compId}.`;
    cl.body = `Saya merupakan lulusan ${edu.degree || 'S1'} dari ${edu.school || 'Universitas'}${edu.gpa ? ` dengan capaian IPK ${edu.gpa}` : ''}. Selama masa studi, saya aktif mengasah kompetensi di bidang ${hardSkills} melalui kegiatan magang, proyek riset, serta kepemimpinan organisasi. Selain menguasai penggunaan ${tools}, saya dikenal sebagai pribadi yang cepat belajar (fast learner), adaptif, disiplin, dan memiliki semangat juang tinggi untuk berkembang bersama ${compId}.`;
    cl.closing = `Demikian surat lamaran pekerjaan ini saya sampaikan. Besar harapan saya untuk dapat diberikan kesempatan mengikuti tahap wawancara pada waktu yang Bapak/Ibu tentukan. Atas perhatian Bapak/Ibu, saya ucapkan terima kasih.`;
    cl.signOff = 'Hormat saya,';
    cl.showBioBlock = true;
  } else if (styleType === 'english') {
    cl.subject = rawPos ? `Job Application — ${rawPos}` : 'Job Application';
    cl.recipientTitle = 'Dear Hiring Manager / Talent Acquisition Team,';
    if (!hasSpecificCompany) cl.companyAddress = '';
    cl.salutation = 'Dear Hiring Manager,';
    cl.opening = `I am writing to express my strong interest in joining ${compEn}${rawPos ? ` for the ${rawPos} position` : ''}. With my academic background in ${edu.degree || 'my field'} from ${edu.school || 'university'} and hands-on experience as a ${exp.role || 'professional'}, I am confident in my ability to deliver immediate value to your team.`;
    cl.body = `Throughout my career and academic journey, I have built solid expertise in ${hardSkills}, supported by strong proficiency in ${tools}. In my previous role${exp.company ? ` at ${exp.company}` : ''}, I consistently achieved key performance targets while maintaining high quality and operational excellence. I pride myself on my analytical thinking, collaborative mindset, and strong commitment to continuous improvement.`;
    cl.closing = `Thank you very much for considering my application. I have attached my Curriculum Vitae and supporting documents for your review, and I would welcome the opportunity to discuss how my skills and experiences align with the goals of ${compEn} in an interview.`;
    cl.signOff = 'Sincerely,';
    cl.showBioBlock = false;
  }

  renderFormInputsFromData();
  activeDocMode = 'coverletter';
  updateCVPreview();
}

function handleSignatureUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    ensureCoverLetterDefaults();
    cvData.coverLetter.signatureUrl = e.target.result;
    activeDocMode = 'coverletter';
    updateCVPreview();
  };
  reader.readAsDataURL(file);
}

function removeSignature() {
  ensureCoverLetterDefaults();
  cvData.coverLetter.signatureUrl = '';
  activeDocMode = 'coverletter';
  updateCVPreview();
}

// ============================================================================
// SMART 1-PAGE A4 AUTO-FIT ENGINE (PASTIKAN SEMUA TEMPLATE PAS 1 HALAMAN A4)
// ============================================================================
function fitCVToSinglePage() {
  const mount = document.getElementById('cvPreviewMount');
  if (!mount) return;
  const sheet = mount.querySelector('.cv-sheet');
  if (!sheet) return;

  const sizePref = cvData?.settings?.fontSize || 'normal';
  const baseScaleMap = { compact: 0.92, normal: 1.0, spacious: 1.05 };
  const baseScale = baseScaleMap[sizePref] || 1.0;

  // Reset ke ukuran standar untuk mengukur tinggi asli konten
  sheet.style.transform = 'none';
  sheet.style.width = '210mm';
  sheet.style.minHeight = '0px';
  sheet.style.height = 'auto';
  sheet.style.setProperty('--cv-scale', String(baseScale));
  sheet.style.setProperty('--cv-space', '1');
  sheet.style.setProperty('--cv-lh', '1.38');

  const targetHeight = (mount.clientHeight || 1122) - 4;
  let currentHeight = sheet.scrollHeight;

  // Tahap 1: Jika melebihi 1 halaman A4, rapatkan spasi & ukuran font secara bertahap
  if (currentHeight > targetHeight) {
    const steps = [
      { scale: baseScale * 0.96, space: 0.85, lh: 1.34 },
      { scale: baseScale * 0.92, space: 0.75, lh: 1.30 },
      { scale: baseScale * 0.88, space: 0.65, lh: 1.26 },
      { scale: baseScale * 0.84, space: 0.58, lh: 1.22 }
    ];
    for (const st of steps) {
      sheet.style.setProperty('--cv-scale', st.scale.toFixed(3));
      sheet.style.setProperty('--cv-space', st.space.toFixed(2));
      sheet.style.setProperty('--cv-lh', st.lh.toFixed(2));
      currentHeight = sheet.scrollHeight;
      if (currentHeight <= targetHeight) break;
    }
  }

  // Tahap 2: Jika konten sangat banyak dan masih melebihi 1 halaman A4,
  // lakukan kompensasi lebar + transform scale proporsional agar tetap penuh 210mm x 297mm tanpa terpotong
  if (currentHeight > targetHeight) {
    let low = 0.55;
    let high = 0.99;
    let bestRatio = 0.85;
    for (let i = 0; i < 6; i++) {
      const mid = (low + high) / 2;
      sheet.style.width = `${(210 / mid).toFixed(2)}mm`;
      const scaledH = sheet.scrollHeight * mid;
      if (scaledH <= targetHeight) {
        bestRatio = mid;
        low = mid;
      } else {
        high = mid;
      }
    }
    sheet.style.width = `${(210 / bestRatio).toFixed(2)}mm`;
    sheet.style.minHeight = `${(296.5 / bestRatio).toFixed(2)}mm`;
    sheet.style.transform = `scale(${bestRatio.toFixed(4)})`;
  } else {
    sheet.style.width = '210mm';
    sheet.style.minHeight = '296.5mm';
    sheet.style.transform = 'none';
  }
}

window.addEventListener('resize', () => {
  fitCVToSinglePage();
});

window.addEventListener('beforeprint', () => {
  fitCVToSinglePage();
});

// ============================================================================
// PRESET PROFILES, CLEAR FORM, EXPORT/IMPORT JSON & PRINT PDF
// ============================================================================
function loadPresetProfile(profileKey) {
  const preset = SAMPLE_PROFILES[profileKey];
  if (!preset) return;
  cvData = JSON.parse(JSON.stringify(preset));
  if (preset.settings && preset.settings.templateId) {
    cvData.settings.templateId = preset.settings.templateId;
  }
  if (profileKey.startsWith('english')) {
    activeSkillChipLang = 'en';
  } else {
    activeSkillChipLang = 'id';
  }
  ensureCoverLetterDefaults();
  if (profileKey.startsWith('english')) {
    generateSmartCoverLetter('english');
  }
  renderFormInputsFromData();
  renderSkillQuickChips();
  renderTemplateGallery();
  updateCVPreview();
}

// Struktur data CV kosong (dipakai reset & sebagai default normalisasi impor).
function getBlankCVData(templateId = 'kinobi-id') {
  return {
    settings: {
      templateId,
      accentColor: '#1e40af',
      fontFamily: "'Plus Jakarta Sans', sans-serif",
      fontSize: 'normal',
      lang: 'id',
      targetIndustry: 'Umum'
    },
    personal: {
      fullName: '',
      jobTitle: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      portfolio: '',
      birthPlaceDate: '',
      gender: '',
      maritalStatus: '',
      nationality: 'Indonesia',
      showPhoto: false,
      photoUrl: ''
    },
    summary: '',
    highlights: [{ title: '', desc: '' }],
    experiences: [{ company: '', role: '', type: 'Full-Time', location: '', startDate: '', endDate: 'Sekarang', description: '' }],
    educations: [{ school: '', degree: '', location: '', startDate: '', endDate: '', gpa: '', description: '' }],
    skills: { hard: '', soft: '', tools: '' },
    projects: [],
    certifications: [],
    organizations: [],
    languages: [{ name: 'Bahasa Indonesia', level: 'Native' }, { name: 'Bahasa Inggris', level: 'Profesional' }],
    awards: [],
    hobbies: ''
  };
}

// Normalisasi data CV hasil impor / localStorage: gabungkan ke struktur kosong
// supaya field yang dipakai render & form (settings, personal, skills, dst.)
// selalu ada. Tanpa ini, JSON impor tanpa `settings`/`skills` membuat
// onStaticInputChange melempar TypeError dan semua input berhenti merespons.
function normalizeCVData(data) {
  const base = getBlankCVData(data?.settings?.templateId || 'kinobi-id');
  if (!data || typeof data !== 'object' || Array.isArray(data)) return base;
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  if (isObj(data.settings)) base.settings = { ...base.settings, ...data.settings };
  if (isObj(data.personal)) base.personal = { ...base.personal, ...data.personal };
  if (isObj(data.skills)) base.skills = { ...base.skills, ...data.skills };
  if (isObj(data.coverLetter)) base.coverLetter = data.coverLetter;
  ['highlights', 'experiences', 'educations', 'projects', 'certifications', 'organizations', 'languages', 'awards'].forEach(key => {
    if (Array.isArray(data[key])) base[key] = data[key];
  });
  if (typeof data.summary === 'string') base.summary = data.summary;
  if (typeof data.hobbies === 'string') base.hobbies = data.hobbies;
  return base;
}

function resetBlankCVForInterview() {
  const currentTpl = cvData?.settings?.templateId || 'kinobi-id';
  cvData = getBlankCVData(currentTpl);
  renderFormInputsFromData();
  initChatInterviewer();
  showWizardStep(1);
  updateCVPreview();
}

function printCVDocument() {
  fitCVToSinglePage();
  setTimeout(() => {
    window.print();
  }, 60);
}

function exportCVJson() {
  const blob = new Blob([JSON.stringify(cvData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const cleanName = (cvData.personal.fullName || 'cv-saya').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  a.href = url;
  a.download = `data-cv-${cleanName}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

function importCVJson(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const parsed = JSON.parse(e.target.result);
      if (parsed && parsed.personal) {
        cvData = normalizeCVData(parsed);
        ensureCoverLetterDefaults();
        renderFormInputsFromData();
        renderTemplateGallery();
        updateCVPreview();
      }
    } catch (err) {
      alert('Format file JSON tidak valid.');
    }
  };
  reader.readAsText(file);
}
