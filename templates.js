// ============================================================================
// CV STUDIO PRO - MULTI-PLATFORM TEMPLATE ENGINE (16 TEMPLATES LINTAS PLATFORM)
// Mencakup gaya dari: Overleaf/Harvard, Kinobi/Glints, Canva, Figma/Dribbble,
// Enhancv, Novoresume, FlowCV/CakeResume, Zety/Europass, BUMN Indonesia,
// Behance Creative, McKinsey Finance, dan GitHub Tech.
// ============================================================================

const PLATFORM_TEMPLATES = [
  {
    id: 'harvard-ats',
    name: 'Harvard & Overleaf LaTeX Gold (Tanpa Foto)',
    platform: 'Overleaf / Harvard ATS • Tanpa Foto',
    category: 'ats-nophoto',
    atsScore: 100,
    noPhoto: true,
    badge: '🚫📷 100% ATS Tanpa Foto',
    badgeColor: '#059669',
    accentDefault: '#111827',
    fontDefault: "'Merriweather', Georgia, serif",
    bestFor: 'BUMN, Big Tech, Perbankan, Multinasional, Akademik',
    description: 'Standar emas global satu kolom bergaya LaTeX (Jake\'s Resume / Harvard). Murni tanpa foto dan tanpa grafik pengganggu, 100% lolos mesin ATS.'
  },
  {
    id: 'wharton-ats',
    name: 'Wharton & Stanford MBA Executive (Tanpa Foto)',
    platform: 'Wharton / Stanford GSB • Tanpa Foto',
    category: 'ats-nophoto',
    atsScore: 100,
    noPhoto: true,
    badge: '🚫📷 Eksekutif Tanpa Foto',
    badgeColor: '#0f766e',
    accentDefault: '#0f172a',
    fontDefault: "'Lora', Georgia, serif",
    bestFor: 'Manajer, Analis Keuangan, Perbankan, Konsultan, Korporasi Besar',
    description: 'Format resmi sekolah bisnis top dunia (Wharton/Stanford). Header elegan dengan garis ganda, matriks kompetensi inti, dan 100% tanpa foto.'
  },
  {
    id: 'faang-ats',
    name: 'Google & FAANG Clean Corporate (Tanpa Foto)',
    platform: 'Silicon Valley / Big Tech • Tanpa Foto',
    category: 'ats-nophoto',
    atsScore: 100,
    noPhoto: true,
    badge: '🚫📷 Modern ATS Tanpa Foto',
    badgeColor: '#2563eb',
    accentDefault: '#1d4ed8',
    fontDefault: "'Inter', sans-serif",
    bestFor: 'Perusahaan Multinasional, Tech, Startup Unicorn, Engineering, Product',
    description: 'Desain ultra-bersih rata kiri tanpa foto dan tanpa ikon. Menonjolkan metrik dampak kerja serta pengelompokan skill yang sangat mudah dipindai ATS.'
  },
  {
    id: 'big4-ats',
    name: 'Deloitte & Big 4 Consulting Pro (Tanpa Foto)',
    platform: 'Big 4 Consulting Standard • Tanpa Foto',
    category: 'ats-nophoto',
    atsScore: 100,
    noPhoto: true,
    badge: '🚫📷 Korporat Tanpa Foto',
    badgeColor: '#1e40af',
    accentDefault: '#1e3a8a',
    fontDefault: "'Plus Jakarta Sans', sans-serif",
    bestFor: 'Audit, Pajak, Perbankan, Finance, Legal, HR, Operations, Management',
    description: 'Standar profesional firma konsultan & korporasi global. Dilengkapi blok Area Keahlian 3 kolom teks murni dan sub-header beraksen rapi tanpa foto.'
  },
  {
    id: 'ats-polos-id',
    name: 'ATS Murni Profesional Indonesia (Tanpa Foto)',
    platform: 'Jobstreet / Kalibrr / BUMN ATS • Tanpa Foto',
    category: 'ats-nophoto',
    atsScore: 100,
    noPhoto: true,
    badge: '🚫📷 Favorit Portal Kerja ID',
    badgeColor: '#047857',
    accentDefault: '#0f172a',
    fontDefault: "'Plus Jakarta Sans', sans-serif",
    bestFor: 'Portal Rekrutmen Otomatis (Workday, Kalibrr, LinkedIn, FHCI BUMN)',
    description: 'Dirancang khusus untuk lolos 100% mesin pemindai CV di Indonesia. Struktur satu kolom tegas, bersih dari foto dan tabel rumit, sangat rapi & formal.'
  },
  {
    id: 'mckinsey-finance',
    name: 'McKinsey & Wall Street Executive (Tanpa Foto)',
    platform: 'Wall Street / Consulting • Tanpa Foto',
    category: 'ats-nophoto',
    atsScore: 100,
    noPhoto: true,
    badge: '🚫📷 Padat Metrik Tanpa Foto',
    badgeColor: '#334155',
    accentDefault: '#0f172a',
    fontDefault: "'Merriweather', Georgia, serif",
    bestFor: 'Keuangan, Perbankan, Audit, Konsultan Manajemen, Legal, C-Level',
    description: 'Format eksekutif padat tanpa foto dan tanpa ruang terbuang. Dirancang khusus untuk menonjolkan angka pertumbuhan, efisiensi, dan kepemimpinan.'
  },
  {
    id: 'kinobi-id',
    name: 'Kinobi & Glints Pro Indonesia',
    platform: 'Kinobi / Glints Style',
    category: 'ats',
    atsScore: 98,
    badge: 'Favorit HRD Indonesia',
    badgeColor: '#2563eb',
    accentDefault: '#1e40af',
    fontDefault: "'Plus Jakarta Sans', sans-serif",
    bestFor: 'Fresh Graduate, Management Trainee (MT), Swasta & BUMN',
    description: 'Format satu kolom modern dengan aksen warna korporat dan dukungan foto formal opsional di sudut atas. Sangat disukai rekruter di Indonesia.'
  },
  {
    id: 'bumn-formal',
    name: 'BUMN & Perbankan Nusantara',
    platform: 'Standar HRD BUMN & Bank',
    category: 'ats',
    atsScore: 97,
    badge: 'Standar BUMN & Bank',
    badgeColor: '#b45309',
    accentDefault: '#1e3a8a',
    fontDefault: "'Plus Jakarta Sans', sans-serif",
    bestFor: 'Bank Mandiri/BRI/BNI/BCA, BUMN, Instansi Pemerintahan, Korporasi',
    description: 'Dilengkapi blok Identitas Pribadi lengkap (Tempat/Tgl Lahir, Status, Kewarganegaraan), Foto Formal 4x6 proporsional, serta tabel riwayat terstruktur.'
  },
  {
    id: 'canva-creative',
    name: 'Canva Creative Studio',
    platform: 'Canva Pro Inspired',
    category: 'creative',
    atsScore: 82,
    badge: 'Visual Estetik',
    badgeColor: '#db2777',
    accentDefault: '#be185d',
    fontDefault: "'Plus Jakarta Sans', sans-serif",
    bestFor: 'Marketing, Social Media, Content Creator, Desainer, Public Relations',
    description: 'Desain 2 kolom penuh gaya dengan sidebar berwarna kontras, bingkai foto artistik, visualisasi skill bar, dan tata letak kreatif yang memikat mata.'
  },
  {
    id: 'figma-bento',
    name: 'Figma & Dribbble Bento UI',
    platform: 'Figma Community / Dribbble',
    category: 'creative',
    atsScore: 88,
    badge: 'UI/UX & Startup',
    badgeColor: '#7c3aed',
    accentDefault: '#6d28d9',
    fontDefault: "'Inter', sans-serif",
    bestFor: 'UI/UX Designer, Product Manager, Digital Agency, Startup',
    description: 'Gaya Bento Grid modern khas desainer produk Silicon Valley. Menampilkan kartu metrik pencapaian, badge keahlian, dan struktur modular bersih.'
  },
  {
    id: 'enhancv-modern',
    name: 'Enhancv Impact & Highlights',
    platform: 'Enhancv Inspired',
    category: 'modern',
    atsScore: 92,
    badge: 'Fokus Pencapaian',
    badgeColor: '#0284c7',
    accentDefault: '#0369a1',
    fontDefault: "'Plus Jakarta Sans', sans-serif",
    bestFor: 'Sales, Business Development, Account Executive, Profesional',
    description: 'Menonjolkan kartu "Pencapaian Utama / Key Highlights" di bagian atas CV agar HRD langsung melihat dampak nyata Anda dalam 6 detik pertama.'
  },
  {
    id: 'novoresume-exec',
    name: 'Novoresume Executive Hybrid',
    platform: 'Novoresume Style',
    category: 'modern',
    atsScore: 90,
    badge: 'Eksekutif Modern',
    badgeColor: '#0d9488',
    accentDefault: '#0f766e',
    fontDefault: "'Inter', sans-serif",
    bestFor: 'Supervisor, Manajer, Kepala Cabang, Profesional Menengah-Atas',
    description: 'Header tegas berwarna penuh dengan tata letak dua kolom asimetris yang menyeimbangkan riwayat pengalaman kerja dan kompetensi inti.'
  },
  {
    id: 'flowcv-minimal',
    name: 'FlowCV & CakeResume Nordic',
    platform: 'FlowCV / CakeResume',
    category: 'modern',
    atsScore: 95,
    badge: 'Minimalis Elegan',
    badgeColor: '#4f46e5',
    accentDefault: '#4338ca',
    fontDefault: "'Inter', sans-serif",
    bestFor: 'Remote Worker, Tech Startup, Analis, Konsultan Muda',
    description: 'Tipografi bersih dengan ruang kosong (whitespace) lega dan timeline tanggal di kolom kiri. Sangat nyaman dipindai oleh mata manusia maupun ATS.'
  },
  {
    id: 'europass-global',
    name: 'Zety & Europass International',
    platform: 'Europass / Zety Global',
    category: 'executive',
    atsScore: 94,
    badge: 'Standar Global & Beasiswa',
    badgeColor: '#1d4ed8',
    accentDefault: '#1e3a8a',
    fontDefault: "'Inter', sans-serif",
    bestFor: 'Lamaran Luar Negeri, Beasiswa (LPDP/Erasmus), Perusahaan Multinasional',
    description: 'Struktur berstandar internasional dengan indikator kemahiran bahasa terukur, pemisahan jelas antara kompetensi teknis, organisasi, dan sertifikasi.'
  },
  {
    id: 'behance-bold',
    name: 'Behance Editorial Creative',
    platform: 'Behance / Creative Market',
    category: 'creative',
    atsScore: 84,
    badge: 'Gaya Majalah / Editorial',
    badgeColor: '#e11d48',
    accentDefault: '#be123c',
    fontDefault: "'Plus Jakarta Sans', sans-serif",
    bestFor: 'Creative Director, Arsitek, Fotografer, Videografer, Brand Strategist',
    description: 'Tipografi header berukuran besar bergaya majalah editorial dengan kontras tinggi dan aksen geometris tegas yang mencerminkan karakter berani.'
  },
  {
    id: 'github-tech',
    name: 'GitHub & JSONResume Developer',
    platform: 'GitHub / Dev Portfolio',
    category: 'tech',
    atsScore: 96,
    badge: 'Khusus IT & Engineering',
    badgeColor: '#10b981',
    accentDefault: '#047857',
    fontDefault: "'Inter', sans-serif",
    bestFor: 'Software Engineer, Data Scientist, DevOps, QA, IT Support, Analis Sistem',
    description: 'Menonjolkan Tech Stack, link repositori/proyek, arsitektur sistem, dan sertifikasi teknis dengan badge kode modern yang disukai CTO & Tech Recruiter.'
  }
];

// Label Bahasa (Indonesia vs English)
const CV_LABELS = {
  id: {
    summary: 'PROFIL PROFESIONAL',
    experience: 'PENGALAMAN KERJA',
    education: 'RIWAYAT PENDIDIKAN',
    skills: 'KEAHLIAN & KOMPETENSI',
    hardSkills: 'Keahlian Teknis (Hard Skills)',
    softSkills: 'Keahlian Interpersonal (Soft Skills)',
    tools: 'Perangkat Lunak & Tools',
    projects: 'PROYEK & PORTOFOLIO UNGGULAN',
    certifications: 'SERTIFIKASI & PELATIHAN',
    organizations: 'ORGANISASI & KEPEMIMPINAN',
    languages: 'KEMAMPUAN BAHASA',
    awards: 'PENGHARGAAN & PRESTASI',
    highlights: 'PENCAPAIAN UTAMA (KEY HIGHLIGHTS)',
    personalInfo: 'DATA PRIBADI',
    contact: 'KONTAK & TAUTAN',
    references: 'REFERENSI KONTAK',
    hobbies: 'MINAT & AKTIVITAS',
    birthInfo: 'Tempat, Tgl Lahir',
    maritalStatus: 'Status Pernikahan',
    nationality: 'Kewarganegaraan',
    gender: 'Jenis Kelamin',
    gpa: 'IPK / Nilai',
    present: 'Sekarang',
    credential: 'ID Kredensial'
  },
  en: {
    summary: 'PROFESSIONAL SUMMARY',
    experience: 'WORK EXPERIENCE',
    education: 'EDUCATION',
    skills: 'SKILLS & COMPETENCIES',
    hardSkills: 'Technical Skills',
    softSkills: 'Core Competencies & Soft Skills',
    tools: 'Tools & Technologies',
    projects: 'KEY PROJECTS & PORTFOLIO',
    certifications: 'CERTIFICATIONS & TRAINING',
    organizations: 'LEADERSHIP & ORGANIZATIONS',
    languages: 'LANGUAGES',
    awards: 'HONORS & AWARDS',
    highlights: 'KEY ACHIEVEMENTS & HIGHLIGHTS',
    personalInfo: 'PERSONAL DETAILS',
    contact: 'CONTACT INFORMATION',
    references: 'REFERENCES',
    hobbies: 'INTERESTS & ACTIVITIES',
    birthInfo: 'Date / Place of Birth',
    maritalStatus: 'Marital Status',
    nationality: 'Nationality',
    gender: 'Gender',
    gpa: 'GPA / Score',
    present: 'Present',
    credential: 'Credential ID'
  }
};

// Helper Escape HTML
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Helper pecah baris deskripsi menjadi bullet list atau paragraf
function renderBullets(text, bulletClass = 'cv-bullets') {
  if (!text || !text.trim()) return '';
  const lines = text
    .split(/\r?\n/)
    .map(l => l.replace(/^[\s•\-\*–]+/, '').trim())
    .filter(Boolean);
  if (lines.length === 0) return '';
  if (lines.length === 1 && lines[0].length > 140 && !text.includes('\n')) {
    return `<p class="cv-desc-p">${esc(lines[0])}</p>`;
  }
  return `<ul class="${bulletClass}">${lines.map(l => `<li>${esc(l)}</li>`).join('')}</ul>`;
}

// Helper tanggal hari ini dalam format Indonesia, mis. "27 November 2026".
// Dipakai sebagai tanggal default surat lamaran (dihitung saat runtime,
// bukan hardcode) — dipakai juga oleh app.js (ensureCoverLetterDefaults).
function formatTanggalIndonesia(date = new Date()) {
  const bulan = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  return `${date.getDate()} ${bulan[date.getMonth()]} ${date.getFullYear()}`;
}

// Helper pecah string koma menjadi array item
function parseCommaList(str) {
  if (!str) return [];
  if (Array.isArray(str)) return str;
  return String(str)
    .split(/[,;\n]+/)
    .map(s => s.trim())
    .filter(Boolean);
}

// Helper Avatar / Foto Profil
function renderPhoto(data, shapeClass = 'photo-rounded', size = 88) {
  if (!data.personal.showPhoto) return '';
  const photo = data.personal.photoUrl;
  if (photo) {
    return `<div class="cv-photo-wrap ${shapeClass}" style="width:${size}px;height:${shapeClass === 'photo-formal' ? Math.round(size * 1.3) : size}px;">
      <img src="${photo}" alt="${esc(data.personal.fullName)}" class="cv-photo-img" />
    </div>`;
  }
  // Placeholder inisial elegan jika showPhoto aktif tapi belum upload foto
  const initials = (data.personal.fullName || 'CV')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0].toUpperCase())
    .join('');
  return `<div class="cv-photo-wrap cv-photo-initials ${shapeClass}" style="width:${size}px;height:${shapeClass === 'photo-formal' ? Math.round(size * 1.3) : size}px;">
    <span>${esc(initials)}</span>
  </div>`;
}

// Helper Baris Kontak
function getContactItems(p) {
  const items = [];
  if (p.phone) items.push({ icon: '📞', label: p.phone, text: p.phone });
  if (p.email) items.push({ icon: '✉️', label: p.email, text: p.email });
  if (p.location) items.push({ icon: '📍', label: p.location, text: p.location });
  if (p.linkedin) items.push({ icon: '🔗', label: p.linkedin.replace(/^https?:\/\/(www\.)?/, ''), text: p.linkedin });
  if (p.portfolio) items.push({ icon: '🌐', label: p.portfolio.replace(/^https?:\/\/(www\.)?/, ''), text: p.portfolio });
  return items;
}

// Helper Detail Pribadi (TTL, Status, dll)
function getPersonalMetaItems(p, L) {
  const meta = [];
  if (p.birthPlaceDate) meta.push({ label: L.birthInfo, value: p.birthPlaceDate });
  if (p.gender) meta.push({ label: L.gender, value: p.gender });
  if (p.maritalStatus) meta.push({ label: L.maritalStatus, value: p.maritalStatus });
  if (p.nationality) meta.push({ label: L.nationality, value: p.nationality });
  return meta;
}

// ============================================================================
// MAIN RENDERER DISPATCHER
// ============================================================================
function renderCVTemplate(templateId, data, settings = {}) {
  const lang = data.settings?.lang || settings.lang || 'id';
  const L = CV_LABELS[lang] || CV_LABELS.id;
  const accent = data.settings?.accentColor || settings.accentColor || '#1e40af';
  const font = data.settings?.fontFamily || settings.fontFamily || "'Plus Jakarta Sans', sans-serif";
  const fontSize = data.settings?.fontSize || settings.fontSize || 'normal';

  const scaleMap = { compact: '0.92', normal: '1', spacious: '1.06' };
  const fontScale = scaleMap[fontSize] || '1';

  const commonStyle = `--cv-accent: ${accent}; --cv-font: ${font}; --cv-scale: ${fontScale}; font-family: var(--cv-font);`;

  switch (templateId) {
    case 'harvard-ats':
      return renderHarvardATS(data, L, commonStyle, false);
    case 'mckinsey-finance':
      return renderHarvardATS(data, L, commonStyle, true);
    case 'wharton-ats':
      return renderWhartonATS(data, L, commonStyle);
    case 'faang-ats':
      return renderFaangATS(data, L, commonStyle);
    case 'big4-ats':
      return renderBig4ATS(data, L, commonStyle);
    case 'ats-polos-id':
      return renderAtsPolosID(data, L, commonStyle);
    case 'kinobi-id':
      return renderKinobiID(data, L, commonStyle);
    case 'canva-creative':
      return renderCanvaCreative(data, L, commonStyle);
    case 'figma-bento':
      return renderFigmaBento(data, L, commonStyle);
    case 'enhancv-modern':
      return renderEnhancvModern(data, L, commonStyle);
    case 'novoresume-exec':
      return renderNovoresumeExec(data, L, commonStyle);
    case 'flowcv-minimal':
      return renderFlowCVMinimal(data, L, commonStyle);
    case 'europass-global':
      return renderEuropassGlobal(data, L, commonStyle);
    case 'bumn-formal':
      return renderBumnFormal(data, L, commonStyle);
    case 'behance-bold':
      return renderBehanceBold(data, L, commonStyle);
    case 'github-tech':
      return renderGithubTech(data, L, commonStyle);
    default:
      return renderKinobiID(data, L, commonStyle);
  }
}

// ============================================================================
// 1 & 6. HARVARD / OVERLEAF LATEX GOLD & MCKINSEY EXECUTIVE (100% TANPA FOTO)
// ============================================================================
function renderHarvardATS(data, L, style, isMcKinsey = false) {
  const p = data.personal;
  const contacts = getContactItems(p).map(c => esc(c.label));
  const metaItems = getPersonalMetaItems(p, L).map(m => `${esc(m.label)}: ${esc(m.value)}`);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-harvard ${isMcKinsey ? 'tpl-mckinsey' : ''}" style="${style}">
    <header class="hv-header">
      <div class="hv-header-main">
        <h1 class="hv-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
        ${p.jobTitle ? `<div class="hv-title">${esc(p.jobTitle)}</div>` : ''}
        <div class="hv-contacts">${contacts.join('  •  ')}</div>
        ${metaItems.length ? `<div class="hv-meta">${metaItems.join('  |  ')}</div>` : ''}
      </div>
    </header>

    ${data.summary ? `
    <section class="hv-sec">
      <h2 class="hv-sec-title">${L.summary}</h2>
      <p class="cv-desc-p">${esc(data.summary)}</p>
    </section>` : ''}

    ${data.highlights && data.highlights.length ? `
    <section class="hv-sec">
      <h2 class="hv-sec-title">${L.highlights}</h2>
      <ul class="cv-bullets">
        ${data.highlights.filter(h => h.title || h.desc).map(h => `<li><strong>${esc(h.title)}:</strong> ${esc(h.desc)}</li>`).join('')}
      </ul>
    </section>` : ''}

    ${data.experiences && data.experiences.length ? `
    <section class="hv-sec">
      <h2 class="hv-sec-title">${L.experience}</h2>
      ${data.experiences.map(exp => `
        <div class="hv-item">
          <div class="hv-row-between">
            <span class="hv-org">${esc(exp.company)}</span>
            <span class="hv-loc">${esc(exp.location)}</span>
          </div>
          <div class="hv-row-between hv-subrow">
            <span class="hv-role">${esc(exp.role)}${exp.type ? ` (${esc(exp.type)})` : ''}</span>
            <span class="hv-date">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
          </div>
          ${renderBullets(exp.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.educations && data.educations.length ? `
    <section class="hv-sec">
      <h2 class="hv-sec-title">${L.education}</h2>
      ${data.educations.map(edu => `
        <div class="hv-item">
          <div class="hv-row-between">
            <span class="hv-org">${esc(edu.school)}</span>
            <span class="hv-loc">${esc(edu.location || '')}</span>
          </div>
          <div class="hv-row-between hv-subrow">
            <span class="hv-role">${esc(edu.degree)}${edu.gpa ? ` — ${L.gpa}: <strong>${esc(edu.gpa)}</strong>` : ''}</span>
            <span class="hv-date">${esc(edu.startDate)} – ${esc(edu.endDate)}</span>
          </div>
          ${renderBullets(edu.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.projects && data.projects.length ? `
    <section class="hv-sec">
      <h2 class="hv-sec-title">${L.projects}</h2>
      ${data.projects.map(prj => `
        <div class="hv-item">
          <div class="hv-row-between">
            <span class="hv-org">${esc(prj.name)} ${prj.role ? `<span class="hv-muted">| ${esc(prj.role)}</span>` : ''} ${prj.link ? `<span class="hv-link">(${esc(prj.link)})</span>` : ''}</span>
            <span class="hv-date">${esc(prj.date || '')}</span>
          </div>
          ${renderBullets(prj.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.organizations && data.organizations.length ? `
    <section class="hv-sec">
      <h2 class="hv-sec-title">${L.organizations}</h2>
      ${data.organizations.map(org => `
        <div class="hv-item">
          <div class="hv-row-between">
            <span class="hv-org">${esc(org.role)} — ${esc(org.name)}</span>
            <span class="hv-date">${esc(org.date || '')}</span>
          </div>
          ${renderBullets(org.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${(hardList.length || softList.length || toolList.length || (data.certifications && data.certifications.length) || (data.languages && data.languages.length)) ? `
    <section class="hv-sec">
      <h2 class="hv-sec-title">${L.skills} & ${L.certifications}</h2>
      <div class="hv-compact-lines">
        ${hardList.length ? `<div><strong>${L.hardSkills}:</strong> ${esc(hardList.join(', '))}</div>` : ''}
        ${toolList.length ? `<div><strong>${L.tools}:</strong> ${esc(toolList.join(', '))}</div>` : ''}
        ${softList.length ? `<div><strong>${L.softSkills}:</strong> ${esc(softList.join(', '))}</div>` : ''}
        ${data.certifications && data.certifications.length ? `<div><strong>${L.certifications}:</strong> ${data.certifications.map(c => `${esc(c.name)} (${esc(c.issuer)}${c.year ? `, ${esc(c.year)}` : ''})`).join('; ')}</div>` : ''}
        ${data.languages && data.languages.length ? `<div><strong>${L.languages}:</strong> ${data.languages.map(l => `${esc(l.name)} (${esc(l.level)})`).join(', ')}</div>` : ''}
        ${data.awards && data.awards.length ? `<div><strong>${L.awards}:</strong> ${data.awards.map(a => `${esc(a.title)} (${esc(a.issuer || '')} ${esc(a.year || '')})`).join('; ')}</div>` : ''}
        ${data.hobbies ? `<div><strong>${L.hobbies}:</strong> ${esc(data.hobbies)}</div>` : ''}
      </div>
    </section>` : ''}
  </div>`;
}

// ============================================================================
// 2. KINOBI & GLINTS PRO INDONESIA (ATS MODERN + ACCENT)
// ============================================================================
function renderKinobiID(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const metaItems = getPersonalMetaItems(p, L);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-kinobi" style="${style}">
    <header class="kn-header">
      <div class="kn-header-left">
        <h1 class="kn-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
        ${p.jobTitle ? `<div class="kn-role">${esc(p.jobTitle)}</div>` : ''}
        <div class="kn-contact-wrap">
          ${contacts.map(c => `<span class="kn-contact-item">${c.icon} ${esc(c.label)}</span>`).join('')}
        </div>
        ${metaItems.length ? `<div class="kn-meta-wrap">${metaItems.map(m => `<span><strong>${esc(m.label)}:</strong> ${esc(m.value)}</span>`).join(' • ')}</div>` : ''}
      </div>
      ${renderPhoto(data, 'photo-formal', 84)}
    </header>

    ${data.summary ? `
    <section class="kn-sec">
      <h2 class="kn-sec-title"><span>${L.summary}</span></h2>
      <p class="cv-desc-p">${esc(data.summary)}</p>
    </section>` : ''}

    ${data.experiences && data.experiences.length ? `
    <section class="kn-sec">
      <h2 class="kn-sec-title"><span>${L.experience}</span></h2>
      ${data.experiences.map(exp => `
        <div class="kn-item">
          <div class="kn-item-head">
            <div>
              <div class="kn-item-title">${esc(exp.role)}</div>
              <div class="kn-item-sub">${esc(exp.company)}${exp.location ? ` — ${esc(exp.location)}` : ''}${exp.type ? ` • <span class="kn-badge">${esc(exp.type)}</span>` : ''}</div>
            </div>
            <div class="kn-item-date">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</div>
          </div>
          ${renderBullets(exp.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.educations && data.educations.length ? `
    <section class="kn-sec">
      <h2 class="kn-sec-title"><span>${L.education}</span></h2>
      ${data.educations.map(edu => `
        <div class="kn-item">
          <div class="kn-item-head">
            <div>
              <div class="kn-item-title">${esc(edu.school)}</div>
              <div class="kn-item-sub">${esc(edu.degree)}${edu.gpa ? ` • <strong>${L.gpa}: ${esc(edu.gpa)}</strong>` : ''}</div>
            </div>
            <div class="kn-item-date">${esc(edu.startDate)} – ${esc(edu.endDate)}</div>
          </div>
          ${renderBullets(edu.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.projects && data.projects.length ? `
    <section class="kn-sec">
      <h2 class="kn-sec-title"><span>${L.projects}</span></h2>
      ${data.projects.map(prj => `
        <div class="kn-item">
          <div class="kn-item-head">
            <div>
              <div class="kn-item-title">${esc(prj.name)} ${prj.role ? `<span class="kn-muted">— ${esc(prj.role)}</span>` : ''}</div>
              ${prj.link ? `<div class="kn-link">${esc(prj.link)}</div>` : ''}
            </div>
            <div class="kn-item-date">${esc(prj.date || '')}</div>
          </div>
          ${renderBullets(prj.description)}
        </div>
      `).join('')}
    </section>` : ''}

    <div class="kn-two-col-bottom">
      <div class="kn-col">
        <section class="kn-sec">
          <h2 class="kn-sec-title"><span>${L.skills}</span></h2>
          ${hardList.length ? `<div class="kn-skill-group"><strong>${L.hardSkills}:</strong><div class="kn-tags">${hardList.map(s => `<span class="kn-tag">${esc(s)}</span>`).join('')}</div></div>` : ''}
          ${toolList.length ? `<div class="kn-skill-group"><strong>${L.tools}:</strong><div class="kn-tags">${toolList.map(s => `<span class="kn-tag kn-tag-outline">${esc(s)}</span>`).join('')}</div></div>` : ''}
          ${softList.length ? `<div class="kn-skill-group"><strong>${L.softSkills}:</strong><p class="kn-inline-list">${esc(softList.join(' • '))}</p></div>` : ''}
        </section>

        ${data.languages && data.languages.length ? `
        <section class="kn-sec">
          <h2 class="kn-sec-title"><span>${L.languages}</span></h2>
          <div class="kn-lang-list">
            ${data.languages.map(l => `<div class="kn-lang-item"><strong>${esc(l.name)}</strong><span>${esc(l.level)}</span></div>`).join('')}
          </div>
        </section>` : ''}
      </div>

      <div class="kn-col">
        ${data.certifications && data.certifications.length ? `
        <section class="kn-sec">
          <h2 class="kn-sec-title"><span>${L.certifications}</span></h2>
          <ul class="cv-bullets">
            ${data.certifications.map(c => `<li><strong>${esc(c.name)}</strong> — ${esc(c.issuer)} ${c.year ? `(${esc(c.year)})` : ''}</li>`).join('')}
          </ul>
        </section>` : ''}

        ${data.organizations && data.organizations.length ? `
        <section class="kn-sec">
          <h2 class="kn-sec-title"><span>${L.organizations}</span></h2>
          ${data.organizations.map(o => `
            <div class="kn-mini-item">
              <div><strong>${esc(o.role)}</strong> — ${esc(o.name)} <span class="kn-muted">(${esc(o.date || '')})</span></div>
              ${o.description ? `<div class="kn-mini-desc">${esc(o.description)}</div>` : ''}
            </div>
          `).join('')}
        </section>` : ''}

        ${data.awards && data.awards.length ? `
        <section class="kn-sec">
          <h2 class="kn-sec-title"><span>${L.awards}</span></h2>
          <ul class="cv-bullets">
            ${data.awards.map(a => `<li><strong>${esc(a.title)}</strong> — ${esc(a.issuer || '')} (${esc(a.year || '')})</li>`).join('')}
          </ul>
        </section>` : ''}
      </div>
    </div>
  </div>`;
}

// ============================================================================
// 3. CANVA CREATIVE STUDIO (2-COLUMN SIDEBAR ARTISTIC)
// ============================================================================
function renderCanvaCreative(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const metaItems = getPersonalMetaItems(p, L);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-canva" style="${style}">
    <aside class="cv-canva-side">
      <div class="canva-photo-box">
        ${renderPhoto({ personal: { ...p, showPhoto: true } }, 'photo-circle', 115)}
      </div>

      <div class="canva-side-sec">
        <h3 class="canva-side-title">${L.contact}</h3>
        <div class="canva-contact-list">
          ${contacts.map(c => `<div class="canva-contact-row"><span class="canva-ic">${c.icon}</span><span>${esc(c.label)}</span></div>`).join('')}
        </div>
      </div>

      ${metaItems.length ? `
      <div class="canva-side-sec">
        <h3 class="canva-side-title">${L.personalInfo}</h3>
        <div class="canva-meta-list">
          ${metaItems.map(m => `<div class="canva-meta-row"><small>${esc(m.label)}</small><strong>${esc(m.value)}</strong></div>`).join('')}
        </div>
      </div>` : ''}

      ${hardList.length ? `
      <div class="canva-side-sec">
        <h3 class="canva-side-title">${L.hardSkills}</h3>
        <div class="canva-skill-bars">
          ${hardList.slice(0, 8).map((s, idx) => {
            const pct = [95, 90, 88, 85, 92, 84, 80, 86][idx % 8];
            return `<div class="canva-bar-item">
              <div class="canva-bar-label"><span>${esc(s)}</span><span>${pct}%</span></div>
              <div class="canva-bar-track"><div class="canva-bar-fill" style="width:${pct}%"></div></div>
            </div>`;
          }).join('')}
        </div>
      </div>` : ''}

      ${(toolList.length || softList.length) ? `
      <div class="canva-side-sec">
        <h3 class="canva-side-title">${L.tools} & Soft Skills</h3>
        <div class="canva-pills">
          ${[...toolList, ...softList].map(s => `<span class="canva-pill">${esc(s)}</span>`).join('')}
        </div>
      </div>` : ''}

      ${data.languages && data.languages.length ? `
      <div class="canva-side-sec">
        <h3 class="canva-side-title">${L.languages}</h3>
        ${data.languages.map(l => `<div class="canva-lang-row"><span>${esc(l.name)}</span><span class="canva-lang-lvl">${esc(l.level)}</span></div>`).join('')}
      </div>` : ''}

      ${data.hobbies ? `
      <div class="canva-side-sec">
        <h3 class="canva-side-title">${L.hobbies}</h3>
        <p class="canva-side-p">${esc(data.hobbies)}</p>
      </div>` : ''}
    </aside>

    <main class="cv-canva-main">
      <div class="canva-hero">
        <h1 class="canva-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
        ${p.jobTitle ? `<div class="canva-role">${esc(p.jobTitle)}</div>` : ''}
        ${data.summary ? `<p class="canva-summary">${esc(data.summary)}</p>` : ''}
      </div>

      ${data.highlights && data.highlights.length ? `
      <section class="canva-main-sec">
        <h2 class="canva-sec-heading">${L.highlights}</h2>
        <div class="canva-highlight-grid">
          ${data.highlights.filter(h => h.title || h.desc).map(h => `
            <div class="canva-hl-card">
              <div class="canva-hl-title">✦ ${esc(h.title)}</div>
              <div class="canva-hl-desc">${esc(h.desc)}</div>
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      ${data.experiences && data.experiences.length ? `
      <section class="canva-main-sec">
        <h2 class="canva-sec-heading">${L.experience}</h2>
        <div class="canva-timeline">
          ${data.experiences.map(exp => `
            <div class="canva-tl-item">
              <div class="canva-tl-dot"></div>
              <div class="canva-tl-head">
                <strong>${esc(exp.role)}</strong>
                <span class="canva-tl-date">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
              </div>
              <div class="canva-tl-company">${esc(exp.company)}${exp.location ? ` • ${esc(exp.location)}` : ''}</div>
              ${renderBullets(exp.description)}
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      ${data.educations && data.educations.length ? `
      <section class="canva-main-sec">
        <h2 class="canva-sec-heading">${L.education}</h2>
        <div class="canva-timeline">
          ${data.educations.map(edu => `
            <div class="canva-tl-item">
              <div class="canva-tl-dot"></div>
              <div class="canva-tl-head">
                <strong>${esc(edu.degree)}</strong>
                <span class="canva-tl-date">${esc(edu.startDate)} – ${esc(edu.endDate)}</span>
              </div>
              <div class="canva-tl-company">${esc(edu.school)}${edu.gpa ? ` • ${L.gpa}: ${esc(edu.gpa)}` : ''}</div>
              ${renderBullets(edu.description)}
            </div>
          `).join('')}
        </div>
      </section>` : ''}

      ${data.projects && data.projects.length ? `
      <section class="canva-main-sec">
        <h2 class="canva-sec-heading">${L.projects}</h2>
        ${data.projects.map(prj => `
          <div class="canva-prj-item">
            <div class="canva-tl-head">
              <strong>${esc(prj.name)} ${prj.role ? `— ${esc(prj.role)}` : ''}</strong>
              <span class="canva-tl-date">${esc(prj.date || '')}</span>
            </div>
            ${renderBullets(prj.description)}
          </div>
        `).join('')}
      </section>` : ''}

      ${(data.certifications?.length || data.organizations?.length || data.awards?.length) ? `
      <section class="canva-main-sec">
        <h2 class="canva-sec-heading">${L.certifications} & ${L.organizations}</h2>
        <ul class="cv-bullets">
          ${(data.certifications || []).map(c => `<li><strong>${esc(c.name)}</strong> — ${esc(c.issuer)} (${esc(c.year || '')})</li>`).join('')}
          ${(data.organizations || []).map(o => `<li><strong>${esc(o.role)}</strong>, ${esc(o.name)} (${esc(o.date || '')})</li>`).join('')}
          ${(data.awards || []).map(a => `<li>🏆 <strong>${esc(a.title)}</strong> — ${esc(a.issuer || '')} (${esc(a.year || '')})</li>`).join('')}
        </ul>
      </section>` : ''}
    </main>
  </div>`;
}

// ============================================================================
// 4. FIGMA & DRIBBBLE BENTO UI (MODULAR BENTO CARDS)
// ============================================================================
function renderFigmaBento(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-bento" style="${style}">
    <div class="bento-top-grid">
      <div class="bento-card bento-hero-card">
        <div class="bento-hero-top">
          ${renderPhoto(data, 'photo-rounded', 70)}
          <div>
            <span class="bento-avail-badge">● Available for Opportunities</span>
            <h1 class="bento-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
            <div class="bento-role">${esc(p.jobTitle || '')}</div>
          </div>
        </div>
        ${data.summary ? `<p class="bento-summary">${esc(data.summary)}</p>` : ''}
      </div>

      <div class="bento-card bento-contact-card">
        <div class="bento-card-label">${L.contact}</div>
        <div class="bento-contact-list">
          ${contacts.map(c => `<div class="bento-c-item"><span>${c.icon}</span><span>${esc(c.label)}</span></div>`).join('')}
        </div>
      </div>
    </div>

    ${data.highlights && data.highlights.length ? `
    <div class="bento-metrics-row">
      ${data.highlights.filter(h => h.title || h.desc).slice(0, 3).map(h => `
        <div class="bento-metric-box">
          <div class="bento-metric-val">${esc(h.title)}</div>
          <div class="bento-metric-txt">${esc(h.desc)}</div>
        </div>
      `).join('')}
    </div>` : ''}

    <div class="bento-body-grid">
      <div class="bento-main-col">
        ${data.experiences && data.experiences.length ? `
        <div class="bento-card">
          <div class="bento-card-label">${L.experience}</div>
          ${data.experiences.map(exp => `
            <div class="bento-exp-item">
              <div class="bento-exp-head">
                <div>
                  <strong class="bento-exp-role">${esc(exp.role)}</strong>
                  <div class="bento-exp-comp">${esc(exp.company)} ${exp.location ? `• ${esc(exp.location)}` : ''}</div>
                </div>
                <span class="bento-date-pill">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
              </div>
              ${renderBullets(exp.description)}
            </div>
          `).join('')}
        </div>` : ''}

        ${data.projects && data.projects.length ? `
        <div class="bento-card">
          <div class="bento-card-label">${L.projects}</div>
          <div class="bento-prj-grid">
            ${data.projects.map(prj => `
              <div class="bento-prj-box">
                <div class="bento-prj-title">${esc(prj.name)} <span>${esc(prj.date || '')}</span></div>
                ${prj.role ? `<div class="bento-prj-role">${esc(prj.role)}</div>` : ''}
                ${renderBullets(prj.description)}
              </div>
            `).join('')}
          </div>
        </div>` : ''}
      </div>

      <div class="bento-side-col">
        <div class="bento-card">
          <div class="bento-card-label">${L.skills}</div>
          ${hardList.length ? `<div class="bento-sub-label">${L.hardSkills}</div><div class="bento-chips">${hardList.map(s => `<span class="bento-chip bento-chip-solid">${esc(s)}</span>`).join('')}</div>` : ''}
          ${toolList.length ? `<div class="bento-sub-label">${L.tools}</div><div class="bento-chips">${toolList.map(s => `<span class="bento-chip">${esc(s)}</span>`).join('')}</div>` : ''}
          ${softList.length ? `<div class="bento-sub-label">${L.softSkills}</div><div class="bento-chips">${softList.map(s => `<span class="bento-chip">${esc(s)}</span>`).join('')}</div>` : ''}
        </div>

        ${data.educations && data.educations.length ? `
        <div class="bento-card">
          <div class="bento-card-label">${L.education}</div>
          ${data.educations.map(edu => `
            <div class="bento-edu-item">
              <strong>${esc(edu.degree)}</strong>
              <div>${esc(edu.school)}</div>
              <small>${esc(edu.startDate)} – ${esc(edu.endDate)} ${edu.gpa ? `• ${L.gpa}: ${esc(edu.gpa)}` : ''}</small>
            </div>
          `).join('')}
        </div>` : ''}

        ${(data.certifications?.length || data.languages?.length || data.awards?.length) ? `
        <div class="bento-card">
          <div class="bento-card-label">${L.certifications} & ${L.languages}</div>
          <ul class="cv-bullets">
            ${(data.certifications || []).map(c => `<li><strong>${esc(c.name)}</strong> (${esc(c.issuer)})</li>`).join('')}
            ${(data.awards || []).map(a => `<li>🏆 ${esc(a.title)} (${esc(a.year || '')})</li>`).join('')}
          </ul>
          ${data.languages?.length ? `<div class="bento-chips" style="margin-top:6px;">${data.languages.map(l => `<span class="bento-chip">${esc(l.name)}: ${esc(l.level)}</span>`).join('')}</div>` : ''}
        </div>` : ''}
      </div>
    </div>
  </div>`;
}

// ============================================================================
// 5. ENHANCV IMPACT & HIGHLIGHTS
// ============================================================================
function renderEnhancvModern(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-enhancv" style="${style}">
    <header class="eh-header">
      <div class="eh-head-text">
        <h1 class="eh-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
        <div class="eh-role">${esc(p.jobTitle || '')}</div>
        <div class="eh-contacts">
          ${contacts.map(c => `<span>${c.icon} ${esc(c.label)}</span>`).join('')}
        </div>
      </div>
      ${renderPhoto(data, 'photo-circle', 84)}
    </header>

    ${data.summary ? `
    <div class="eh-summary-banner">
      <div class="eh-sec-label">${L.summary}</div>
      <p>${esc(data.summary)}</p>
    </div>` : ''}

    ${data.highlights && data.highlights.length ? `
    <section class="eh-sec">
      <h2 class="eh-sec-title">${L.highlights}</h2>
      <div class="eh-hl-cards">
        ${data.highlights.filter(h => h.title || h.desc).map(h => `
          <div class="eh-hl-card">
            <div class="eh-hl-icon">★</div>
            <div>
              <strong>${esc(h.title)}</strong>
              <p>${esc(h.desc)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    </section>` : ''}

    <div class="eh-grid">
      <div class="eh-main">
        ${data.experiences && data.experiences.length ? `
        <section class="eh-sec">
          <h2 class="eh-sec-title">${L.experience}</h2>
          ${data.experiences.map(exp => `
            <div class="eh-item">
              <div class="eh-item-top">
                <strong class="eh-role-txt">${esc(exp.role)}</strong>
                <span class="eh-date">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
              </div>
              <div class="eh-comp-txt">${esc(exp.company)} ${exp.location ? `• ${esc(exp.location)}` : ''}</div>
              ${renderBullets(exp.description)}
            </div>
          `).join('')}
        </section>` : ''}

        ${data.projects && data.projects.length ? `
        <section class="eh-sec">
          <h2 class="eh-sec-title">${L.projects}</h2>
          ${data.projects.map(prj => `
            <div class="eh-item">
              <div class="eh-item-top">
                <strong class="eh-role-txt">${esc(prj.name)}</strong>
                <span class="eh-date">${esc(prj.date || '')}</span>
              </div>
              ${prj.role ? `<div class="eh-comp-txt">${esc(prj.role)}</div>` : ''}
              ${renderBullets(prj.description)}
            </div>
          `).join('')}
        </section>` : ''}
      </div>

      <div class="eh-side">
        ${data.educations && data.educations.length ? `
        <section class="eh-sec">
          <h2 class="eh-sec-title">${L.education}</h2>
          ${data.educations.map(edu => `
            <div class="eh-side-item">
              <strong>${esc(edu.degree)}</strong>
              <div class="eh-comp-txt">${esc(edu.school)}</div>
              <small>${esc(edu.startDate)} – ${esc(edu.endDate)} ${edu.gpa ? `| ${L.gpa}: ${esc(edu.gpa)}` : ''}</small>
            </div>
          `).join('')}
        </section>` : ''}

        <section class="eh-sec">
          <h2 class="eh-sec-title">${L.skills}</h2>
          <div class="eh-tags">
            ${[...hardList, ...toolList, ...softList].map(s => `<span class="eh-tag">${esc(s)}</span>`).join('')}
          </div>
        </section>

        ${data.certifications && data.certifications.length ? `
        <section class="eh-sec">
          <h2 class="eh-sec-title">${L.certifications}</h2>
          ${data.certifications.map(c => `<div class="eh-side-item"><strong>${esc(c.name)}</strong><br><small>${esc(c.issuer)} (${esc(c.year || '')})</small></div>`).join('')}
        </section>` : ''}

        ${data.organizations && data.organizations.length ? `
        <section class="eh-sec">
          <h2 class="eh-sec-title">${L.organizations}</h2>
          ${data.organizations.map(o => `<div class="eh-side-item"><strong>${esc(o.role)}</strong> — ${esc(o.name)}<br><small>${esc(o.date || '')}</small></div>`).join('')}
        </section>` : ''}

        ${data.languages && data.languages.length ? `
        <section class="eh-sec">
          <h2 class="eh-sec-title">${L.languages}</h2>
          ${data.languages.map(l => `<div class="eh-lang-row"><span>${esc(l.name)}</span><strong>${esc(l.level)}</strong></div>`).join('')}
        </section>` : ''}
      </div>
    </div>
  </div>`;
}

// ============================================================================
// 6. NOVORESUME EXECUTIVE HYBRID
// ============================================================================
function renderNovoresumeExec(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-novo" style="${style}">
    <header class="nv-banner">
      <div class="nv-banner-main">
        <h1 class="nv-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
        <div class="nv-role">${esc(p.jobTitle || '')}</div>
        ${data.summary ? `<p class="nv-summary">${esc(data.summary)}</p>` : ''}
      </div>
      ${renderPhoto(data, 'photo-circle', 92)}
    </header>

    <div class="nv-contact-strip">
      ${contacts.map(c => `<span>${c.icon} ${esc(c.label)}</span>`).join('')}
    </div>

    <div class="nv-body">
      <div class="nv-left">
        ${data.experiences && data.experiences.length ? `
        <section class="nv-sec">
          <h2 class="nv-sec-title">${L.experience}</h2>
          ${data.experiences.map(exp => `
            <div class="nv-block">
              <div class="nv-block-role">${esc(exp.role)}</div>
              <div class="nv-block-comp">${esc(exp.company)} <span>${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span></div>
              ${renderBullets(exp.description)}
            </div>
          `).join('')}
        </section>` : ''}

        ${data.educations && data.educations.length ? `
        <section class="nv-sec">
          <h2 class="nv-sec-title">${L.education}</h2>
          ${data.educations.map(edu => `
            <div class="nv-block">
              <div class="nv-block-role">${esc(edu.degree)}</div>
              <div class="nv-block-comp">${esc(edu.school)} <span>${esc(edu.startDate)} – ${esc(edu.endDate)}</span></div>
              ${edu.gpa ? `<div class="nv-gpa">${L.gpa}: ${esc(edu.gpa)}</div>` : ''}
              ${renderBullets(edu.description)}
            </div>
          `).join('')}
        </section>` : ''}

        ${data.projects && data.projects.length ? `
        <section class="nv-sec">
          <h2 class="nv-sec-title">${L.projects}</h2>
          ${data.projects.map(prj => `
            <div class="nv-block">
              <div class="nv-block-role">${esc(prj.name)}</div>
              <div class="nv-block-comp">${esc(prj.role || '')} <span>${esc(prj.date || '')}</span></div>
              ${renderBullets(prj.description)}
            </div>
          `).join('')}
        </section>` : ''}
      </div>

      <div class="nv-right">
        <section class="nv-sec">
          <h2 class="nv-sec-title">${L.skills}</h2>
          <div class="nv-badges">
            ${[...hardList, ...toolList].map(s => `<span class="nv-badge">${esc(s)}</span>`).join('')}
          </div>
          ${softList.length ? `<div class="nv-sub-sec"><strong>${L.softSkills}</strong><div class="nv-badges">${softList.map(s => `<span class="nv-badge nv-badge-soft">${esc(s)}</span>`).join('')}</div></div>` : ''}
        </section>

        ${data.highlights && data.highlights.length ? `
        <section class="nv-sec">
          <h2 class="nv-sec-title">${L.highlights}</h2>
          ${data.highlights.filter(h => h.title || h.desc).map(h => `<div class="nv-side-item"><strong>▸ ${esc(h.title)}</strong><div>${esc(h.desc)}</div></div>`).join('')}
        </section>` : ''}

        ${data.certifications && data.certifications.length ? `
        <section class="nv-sec">
          <h2 class="nv-sec-title">${L.certifications}</h2>
          ${data.certifications.map(c => `<div class="nv-side-item"><strong>${esc(c.name)}</strong><div>${esc(c.issuer)} (${esc(c.year || '')})</div></div>`).join('')}
        </section>` : ''}

        ${data.organizations && data.organizations.length ? `
        <section class="nv-sec">
          <h2 class="nv-sec-title">${L.organizations}</h2>
          ${data.organizations.map(o => `<div class="nv-side-item"><strong>${esc(o.role)}</strong><div>${esc(o.name)} (${esc(o.date || '')})</div></div>`).join('')}
        </section>` : ''}

        ${data.languages && data.languages.length ? `
        <section class="nv-sec">
          <h2 class="nv-sec-title">${L.languages}</h2>
          ${data.languages.map(l => `<div class="nv-side-item"><strong>${esc(l.name)}</strong> — ${esc(l.level)}</div>`).join('')}
        </section>` : ''}
      </div>
    </div>
  </div>`;
}

// ============================================================================
// 7. FLOWCV & CAKERESUME MINIMALIST NORDIC (LEFT DATE TIMELINE)
// ============================================================================
function renderFlowCVMinimal(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-flowcv" style="${style}">
    <header class="fl-header">
      <div>
        <h1 class="fl-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
        <div class="fl-role">${esc(p.jobTitle || '')}</div>
        <div class="fl-contacts">${contacts.map(c => `<span>${esc(c.label)}</span>`).join('  ·  ')}</div>
      </div>
      ${renderPhoto(data, 'photo-rounded', 76)}
    </header>

    ${data.summary ? `
    <section class="fl-sec">
      <div class="fl-row">
        <div class="fl-left-col"><span class="fl-sec-label">${L.summary}</span></div>
        <div class="fl-right-col"><p class="cv-desc-p">${esc(data.summary)}</p></div>
      </div>
    </section>` : ''}

    ${data.experiences && data.experiences.length ? `
    <section class="fl-sec">
      <div class="fl-sec-head">${L.experience}</div>
      ${data.experiences.map(exp => `
        <div class="fl-row">
          <div class="fl-left-col">
            <div class="fl-date">${esc(exp.startDate)} –<br>${esc(exp.endDate || L.present)}</div>
            <div class="fl-loc">${esc(exp.location || '')}</div>
          </div>
          <div class="fl-right-col">
            <div class="fl-item-title">${esc(exp.role)} <span class="fl-at">@ ${esc(exp.company)}</span></div>
            ${renderBullets(exp.description)}
          </div>
        </div>
      `).join('')}
    </section>` : ''}

    ${data.educations && data.educations.length ? `
    <section class="fl-sec">
      <div class="fl-sec-head">${L.education}</div>
      ${data.educations.map(edu => `
        <div class="fl-row">
          <div class="fl-left-col">
            <div class="fl-date">${esc(edu.startDate)} – ${esc(edu.endDate)}</div>
          </div>
          <div class="fl-right-col">
            <div class="fl-item-title">${esc(edu.degree)} — ${esc(edu.school)}</div>
            ${edu.gpa ? `<div class="fl-gpa">${L.gpa}: ${esc(edu.gpa)}</div>` : ''}
            ${renderBullets(edu.description)}
          </div>
        </div>
      `).join('')}
    </section>` : ''}

    ${data.projects && data.projects.length ? `
    <section class="fl-sec">
      <div class="fl-sec-head">${L.projects}</div>
      ${data.projects.map(prj => `
        <div class="fl-row">
          <div class="fl-left-col"><div class="fl-date">${esc(prj.date || '')}</div></div>
          <div class="fl-right-col">
            <div class="fl-item-title">${esc(prj.name)} ${prj.role ? `— ${esc(prj.role)}` : ''}</div>
            ${renderBullets(prj.description)}
          </div>
        </div>
      `).join('')}
    </section>` : ''}

    <section class="fl-sec">
      <div class="fl-sec-head">${L.skills} & ${L.certifications}</div>
      <div class="fl-row">
        <div class="fl-left-col"><div class="fl-date">${L.skills}</div></div>
        <div class="fl-right-col">
          <div class="fl-skill-line"><strong>${L.hardSkills}:</strong> ${esc(hardList.join(', '))}</div>
          ${toolList.length ? `<div class="fl-skill-line"><strong>${L.tools}:</strong> ${esc(toolList.join(', '))}</div>` : ''}
          ${softList.length ? `<div class="fl-skill-line"><strong>${L.softSkills}:</strong> ${esc(softList.join(', '))}</div>` : ''}
        </div>
      </div>
      ${data.certifications && data.certifications.length ? `
      <div class="fl-row">
        <div class="fl-left-col"><div class="fl-date">${L.certifications}</div></div>
        <div class="fl-right-col">
          ${data.certifications.map(c => `<div><strong>${esc(c.name)}</strong> — ${esc(c.issuer)} (${esc(c.year || '')})</div>`).join('')}
        </div>
      </div>` : ''}
    </section>
  </div>`;
}

// ============================================================================
// 8. ZETY & EUROPASS GLOBAL STANDARD
// ============================================================================
function renderEuropassGlobal(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const metaItems = getPersonalMetaItems(p, L);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-europass" style="${style}">
    <div class="eu-top">
      <div class="eu-brand-tag">EUROPASS / INTERNATIONAL STANDARD CV</div>
      <div class="eu-header-row">
        ${renderPhoto(data, 'photo-formal', 82)}
        <div class="eu-header-info">
          <h1 class="eu-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
          <div class="eu-role">${esc(p.jobTitle || '')}</div>
          <div class="eu-contacts">${contacts.map(c => `<span>${c.icon} ${esc(c.label)}</span>`).join('  |  ')}</div>
          ${metaItems.length ? `<div class="eu-meta">${metaItems.map(m => `<span><strong>${esc(m.label)}:</strong> ${esc(m.value)}</span>`).join('  •  ')}</div>` : ''}
        </div>
      </div>
    </div>

    ${data.summary ? `<div class="eu-sec"><div class="eu-sec-title">${L.summary}</div><p class="cv-desc-p">${esc(data.summary)}</p></div>` : ''}

    ${data.experiences && data.experiences.length ? `
    <div class="eu-sec">
      <div class="eu-sec-title">${L.experience}</div>
      ${data.experiences.map(exp => `
        <div class="eu-item">
          <div class="eu-item-dates">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</div>
          <div class="eu-item-body">
            <div class="eu-item-role">${esc(exp.role)} — <span>${esc(exp.company)}${exp.location ? `, ${esc(exp.location)}` : ''}</span></div>
            ${renderBullets(exp.description)}
          </div>
        </div>
      `).join('')}
    </div>` : ''}

    ${data.educations && data.educations.length ? `
    <div class="eu-sec">
      <div class="eu-sec-title">${L.education}</div>
      ${data.educations.map(edu => `
        <div class="eu-item">
          <div class="eu-item-dates">${esc(edu.startDate)} – ${esc(edu.endDate)}</div>
          <div class="eu-item-body">
            <div class="eu-item-role">${esc(edu.degree)} — <span>${esc(edu.school)}</span> ${edu.gpa ? `(${L.gpa}: ${esc(edu.gpa)})` : ''}</div>
            ${renderBullets(edu.description)}
          </div>
        </div>
      `).join('')}
    </div>` : ''}

    <div class="eu-sec">
      <div class="eu-sec-title">${L.skills} & ${L.languages}</div>
      <div class="eu-grid-2">
        <div>
          <div><strong>${L.hardSkills}:</strong> ${esc(hardList.join(', '))}</div>
          ${toolList.length ? `<div style="margin-top:4px;"><strong>${L.tools}:</strong> ${esc(toolList.join(', '))}</div>` : ''}
          ${softList.length ? `<div style="margin-top:4px;"><strong>${L.softSkills}:</strong> ${esc(softList.join(', '))}</div>` : ''}
        </div>
        <div>
          ${data.languages?.length ? `<div><strong>${L.languages}:</strong> ${data.languages.map(l => `${esc(l.name)} (${esc(l.level)})`).join(', ')}</div>` : ''}
          ${data.certifications?.length ? `<div style="margin-top:4px;"><strong>${L.certifications}:</strong> ${data.certifications.map(c => `${esc(c.name)} (${esc(c.issuer)})`).join('; ')}</div>` : ''}
        </div>
      </div>
    </div>
  </div>`;
}

// ============================================================================
// 9. BUMN & PERBANKAN FORMAL INDONESIA
// ============================================================================
function renderBumnFormal(data, L, style) {
  const p = data.personal;
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-bumn" style="${style}">
    <div class="bumn-top-bar">CURRICULUM VITAE</div>
    <div class="bumn-head-box">
      <div class="bumn-bio-table">
        <h1 class="bumn-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
        <div class="bumn-job">${esc(p.jobTitle || '')}</div>
        <table class="bumn-kv-table">
          ${p.birthPlaceDate ? `<tr><td>${L.birthInfo}</td><td>: ${esc(p.birthPlaceDate)}</td></tr>` : ''}
          ${p.gender ? `<tr><td>${L.gender}</td><td>: ${esc(p.gender)}</td></tr>` : ''}
          ${p.maritalStatus ? `<tr><td>${L.maritalStatus}</td><td>: ${esc(p.maritalStatus)}</td></tr>` : ''}
          ${p.nationality ? `<tr><td>${L.nationality}</td><td>: ${esc(p.nationality)}</td></tr>` : ''}
          ${p.location ? `<tr><td>Domisili / Alamat</td><td>: ${esc(p.location)}</td></tr>` : ''}
          ${p.phone ? `<tr><td>No. Telepon / WA</td><td>: ${esc(p.phone)}</td></tr>` : ''}
          ${p.email ? `<tr><td>Email</td><td>: ${esc(p.email)}</td></tr>` : ''}
          ${p.linkedin ? `<tr><td>LinkedIn / Portofolio</td><td>: ${esc(p.linkedin)} ${p.portfolio ? `| ${esc(p.portfolio)}` : ''}</td></tr>` : ''}
        </table>
      </div>
      ${renderPhoto({ personal: { ...p, showPhoto: true } }, 'photo-formal', 95)}
    </div>

    ${data.summary ? `
    <section class="bumn-sec">
      <h2 class="bumn-sec-title">I. ${L.summary}</h2>
      <p class="cv-desc-p">${esc(data.summary)}</p>
    </section>` : ''}

    ${data.educations && data.educations.length ? `
    <section class="bumn-sec">
      <h2 class="bumn-sec-title">II. ${L.education}</h2>
      ${data.educations.map(edu => `
        <div class="bumn-item">
          <div class="bumn-row"><strong>${esc(edu.degree)} — ${esc(edu.school)}</strong><span>${esc(edu.startDate)} – ${esc(edu.endDate)}</span></div>
          ${edu.gpa ? `<div class="bumn-sub">${L.gpa}: <strong>${esc(edu.gpa)}</strong></div>` : ''}
          ${renderBullets(edu.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.experiences && data.experiences.length ? `
    <section class="bumn-sec">
      <h2 class="bumn-sec-title">III. ${L.experience}</h2>
      ${data.experiences.map(exp => `
        <div class="bumn-item">
          <div class="bumn-row"><strong>${esc(exp.role)} — ${esc(exp.company)}</strong><span>${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span></div>
          ${exp.location ? `<div class="bumn-sub">${esc(exp.location)} ${exp.type ? `(${esc(exp.type)})` : ''}</div>` : ''}
          ${renderBullets(exp.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.organizations && data.organizations.length ? `
    <section class="bumn-sec">
      <h2 class="bumn-sec-title">IV. ${L.organizations}</h2>
      ${data.organizations.map(org => `
        <div class="bumn-item">
          <div class="bumn-row"><strong>${esc(org.role)} — ${esc(org.name)}</strong><span>${esc(org.date || '')}</span></div>
          ${renderBullets(org.description)}
        </div>
      `).join('')}
    </section>` : ''}

    <section class="bumn-sec">
      <h2 class="bumn-sec-title">V. ${L.skills}, ${L.certifications} & ${L.languages}</h2>
      <div class="hv-compact-lines">
        ${hardList.length ? `<div>• <strong>${L.hardSkills}:</strong> ${esc(hardList.join(', '))}</div>` : ''}
        ${toolList.length ? `<div>• <strong>${L.tools}:</strong> ${esc(toolList.join(', '))}</div>` : ''}
        ${softList.length ? `<div>• <strong>${L.softSkills}:</strong> ${esc(softList.join(', '))}</div>` : ''}
        ${data.certifications?.length ? `<div>• <strong>${L.certifications}:</strong> ${data.certifications.map(c => `${esc(c.name)} - ${esc(c.issuer)} (${esc(c.year || '')})`).join('; ')}</div>` : ''}
        ${data.languages?.length ? `<div>• <strong>${L.languages}:</strong> ${data.languages.map(l => `${esc(l.name)} (${esc(l.level)})`).join(', ')}</div>` : ''}
        ${data.awards?.length ? `<div>• <strong>${L.awards}:</strong> ${data.awards.map(a => `${esc(a.title)} (${esc(a.year || '')})`).join('; ')}</div>` : ''}
      </div>
    </section>
  </div>`;
}

// ============================================================================
// 10. BEHANCE EDITORIAL CREATIVE
// ============================================================================
function renderBehanceBold(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-behance" style="${style}">
    <header class="bh-header">
      <div class="bh-header-left">
        <div class="bh-kicker">PORTFOLIO & CURRICULUM VITAE</div>
        <h1 class="bh-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
        <div class="bh-role">${esc(p.jobTitle || '')}</div>
      </div>
      ${renderPhoto(data, 'photo-rounded', 90)}
    </header>

    <div class="bh-contact-bar">
      ${contacts.map(c => `<span>${c.icon} ${esc(c.label)}</span>`).join('')}
    </div>

    ${data.summary ? `<div class="bh-quote">${esc(data.summary)}</div>` : ''}

    <div class="bh-cols">
      <div class="bh-col-main">
        ${data.experiences && data.experiences.length ? `
        <section class="bh-sec">
          <h2 class="bh-sec-title">01 / ${L.experience}</h2>
          ${data.experiences.map(exp => `
            <div class="bh-item">
              <div class="bh-item-top">
                <strong>${esc(exp.role)}</strong>
                <span>${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
              </div>
              <div class="bh-comp">${esc(exp.company)} ${exp.location ? `— ${esc(exp.location)}` : ''}</div>
              ${renderBullets(exp.description)}
            </div>
          `).join('')}
        </section>` : ''}

        ${data.projects && data.projects.length ? `
        <section class="bh-sec">
          <h2 class="bh-sec-title">02 / ${L.projects}</h2>
          ${data.projects.map(prj => `
            <div class="bh-item">
              <div class="bh-item-top">
                <strong>${esc(prj.name)}</strong>
                <span>${esc(prj.date || '')}</span>
              </div>
              ${prj.role ? `<div class="bh-comp">${esc(prj.role)} ${prj.link ? `• ${esc(prj.link)}` : ''}</div>` : ''}
              ${renderBullets(prj.description)}
            </div>
          `).join('')}
        </section>` : ''}
      </div>

      <div class="bh-col-side">
        <section class="bh-sec">
          <h2 class="bh-sec-title">03 / ${L.skills}</h2>
          <div class="bh-pills">
            ${[...hardList, ...toolList, ...softList].map(s => `<span class="bh-pill">${esc(s)}</span>`).join('')}
          </div>
        </section>

        ${data.educations && data.educations.length ? `
        <section class="bh-sec">
          <h2 class="bh-sec-title">04 / ${L.education}</h2>
          ${data.educations.map(edu => `
            <div class="bh-side-block">
              <strong>${esc(edu.degree)}</strong>
              <div>${esc(edu.school)}</div>
              <small>${esc(edu.startDate)} – ${esc(edu.endDate)}</small>
            </div>
          `).join('')}
        </section>` : ''}

        ${(data.certifications?.length || data.awards?.length) ? `
        <section class="bh-sec">
          <h2 class="bh-sec-title">05 / ${L.awards} & CERT.</h2>
          ${(data.certifications || []).map(c => `<div class="bh-side-block"><strong>${esc(c.name)}</strong><br><small>${esc(c.issuer)}</small></div>`).join('')}
          ${(data.awards || []).map(a => `<div class="bh-side-block">🏆 <strong>${esc(a.title)}</strong><br><small>${esc(a.issuer || '')}</small></div>`).join('')}
        </section>` : ''}
      </div>
    </div>
  </div>`;
}

// ============================================================================
// 12. GITHUB & JSONRESUME DEVELOPER TECH
// ============================================================================
function renderGithubTech(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-github" style="${style}">
    <header class="gh-header">
      <div>
        <div class="gh-handle">~/cv/${esc((p.fullName || 'developer').toLowerCase().replace(/\s+/g, '-'))}</div>
        <h1 class="gh-name">${esc(p.fullName || 'NAMA LENGKAP')}</h1>
        <div class="gh-role">${esc(p.jobTitle || '')}</div>
        <div class="gh-contacts">${contacts.map(c => `<span>${c.icon} ${esc(c.label)}</span>`).join('  ')}</div>
      </div>
      ${renderPhoto(data, 'photo-rounded', 76)}
    </header>

    ${data.summary ? `<div class="gh-readme"><div class="gh-readme-head">README.md — ${L.summary}</div><p>${esc(data.summary)}</p></div>` : ''}

    <section class="gh-sec">
      <h2 class="gh-sec-title"># ${L.skills} & Tech Stack</h2>
      <div class="gh-stack-grid">
        ${hardList.length ? `<div><span class="gh-key">Core / Languages:</span> ${hardList.map(s => `<code class="gh-code">${esc(s)}</code>`).join(' ')}</div>` : ''}
        ${toolList.length ? `<div><span class="gh-key">Frameworks & Tools:</span> ${toolList.map(s => `<code class="gh-code">${esc(s)}</code>`).join(' ')}</div>` : ''}
        ${softList.length ? `<div><span class="gh-key">Methodologies & Soft Skills:</span> ${softList.map(s => `<code class="gh-code gh-code-soft">${esc(s)}</code>`).join(' ')}</div>` : ''}
      </div>
    </section>

    ${data.experiences && data.experiences.length ? `
    <section class="gh-sec">
      <h2 class="gh-sec-title"># ${L.experience}</h2>
      ${data.experiences.map(exp => `
        <div class="gh-item">
          <div class="gh-item-head">
            <strong>${esc(exp.role)} <span class="gh-at">@ ${esc(exp.company)}</span></strong>
            <code class="gh-date">${esc(exp.startDate)} -> ${esc(exp.endDate || L.present)}</code>
          </div>
          ${renderBullets(exp.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.projects && data.projects.length ? `
    <section class="gh-sec">
      <h2 class="gh-sec-title"># ${L.projects}</h2>
      <div class="gh-repo-grid">
        ${data.projects.map(prj => `
          <div class="gh-repo-card">
            <div class="gh-repo-name">📦 ${esc(prj.name)} <span>${esc(prj.date || '')}</span></div>
            ${prj.role ? `<div class="gh-repo-meta">${esc(prj.role)} ${prj.link ? `• ${esc(prj.link)}` : ''}</div>` : ''}
            ${renderBullets(prj.description)}
          </div>
        `).join('')}
      </div>
    </section>` : ''}

    <div class="gh-bottom-2col">
      ${data.educations && data.educations.length ? `
      <section class="gh-sec">
        <h2 class="gh-sec-title"># ${L.education}</h2>
        ${data.educations.map(edu => `
          <div><strong>${esc(edu.degree)}</strong> — ${esc(edu.school)} (${esc(edu.startDate)}-${esc(edu.endDate)}) ${edu.gpa ? `[${L.gpa}: ${esc(edu.gpa)}]` : ''}</div>
        `).join('')}
      </section>` : ''}

      ${data.certifications && data.certifications.length ? `
      <section class="gh-sec">
        <h2 class="gh-sec-title"># ${L.certifications}</h2>
        ${data.certifications.map(c => `<div>✓ <strong>${esc(c.name)}</strong> — ${esc(c.issuer)} (${esc(c.year || '')})</div>`).join('')}
      </section>` : ''}
    </div>
  </div>`;
}

// ============================================================================
// 2. WHARTON & STANFORD MBA EXECUTIVE ATS (100% TANPA FOTO)
// ============================================================================
function renderWhartonATS(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p).map(c => esc(c.label));
  const metaItems = getPersonalMetaItems(p, L).map(m => `${esc(m.label)}: ${esc(m.value)}`);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-wharton" style="${style}">
    <header class="wh-header">
      <h1 class="wh-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
      ${p.jobTitle ? `<div class="wh-role">${esc(p.jobTitle)}</div>` : ''}
      <div class="wh-contacts">${contacts.join('   |   ')}</div>
      ${metaItems.length ? `<div class="wh-meta">${metaItems.join('   •   ')}</div>` : ''}
    </header>

    ${data.summary ? `
    <section class="wh-sec">
      <div class="wh-sec-bar">${L.summary}</div>
      <p class="cv-desc-p">${esc(data.summary)}</p>
    </section>` : ''}

    ${data.highlights && data.highlights.length ? `
    <section class="wh-sec">
      <div class="wh-sec-bar">${L.highlights}</div>
      <div class="wh-hl-row">
        ${data.highlights.filter(h => h.title || h.desc).map(h => `
          <div class="wh-hl-item">
            <strong>▪ ${esc(h.title)}:</strong> ${esc(h.desc)}
          </div>
        `).join('')}
      </div>
    </section>` : ''}

    ${data.experiences && data.experiences.length ? `
    <section class="wh-sec">
      <div class="wh-sec-bar">${L.experience}</div>
      ${data.experiences.map(exp => `
        <div class="wh-item">
          <div class="wh-row-top">
            <span class="wh-comp">${esc(exp.company)}${exp.location ? `, <span class="wh-loc">${esc(exp.location)}</span>` : ''}</span>
            <span class="wh-date">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
          </div>
          <div class="wh-job-title">${esc(exp.role)}${exp.type ? ` (${esc(exp.type)})` : ''}</div>
          ${renderBullets(exp.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.educations && data.educations.length ? `
    <section class="wh-sec">
      <div class="wh-sec-bar">${L.education}</div>
      ${data.educations.map(edu => `
        <div class="wh-item">
          <div class="wh-row-top">
            <span class="wh-comp">${esc(edu.school)}</span>
            <span class="wh-date">${esc(edu.startDate)} – ${esc(edu.endDate)}</span>
          </div>
          <div class="wh-job-title">${esc(edu.degree)}${edu.gpa ? ` — <strong>${L.gpa}: ${esc(edu.gpa)}</strong>` : ''}</div>
          ${renderBullets(edu.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${(data.projects?.length || data.organizations?.length) ? `
    <section class="wh-sec">
      <div class="wh-sec-bar">${L.projects} & ${L.organizations}</div>
      ${(data.projects || []).map(prj => `
        <div class="wh-item">
          <div class="wh-row-top">
            <span class="wh-comp">${esc(prj.name)} ${prj.role ? `— <em>${esc(prj.role)}</em>` : ''}</span>
            <span class="wh-date">${esc(prj.date || '')}</span>
          </div>
          ${renderBullets(prj.description)}
        </div>
      `).join('')}
      ${(data.organizations || []).map(org => `
        <div class="wh-item">
          <div class="wh-row-top">
            <span class="wh-comp">${esc(org.role)} — ${esc(org.name)}</span>
            <span class="wh-date">${esc(org.date || '')}</span>
          </div>
          ${renderBullets(org.description)}
        </div>
      `).join('')}
    </section>` : ''}

    <section class="wh-sec">
      <div class="wh-sec-bar">${L.skills}, ${L.certifications} & ${L.languages}</div>
      <div class="hv-compact-lines">
        ${hardList.length ? `<div><strong>${L.hardSkills}:</strong> ${esc(hardList.join(' • '))}</div>` : ''}
        ${toolList.length ? `<div><strong>${L.tools}:</strong> ${esc(toolList.join(' • '))}</div>` : ''}
        ${softList.length ? `<div><strong>${L.softSkills}:</strong> ${esc(softList.join(' • '))}</div>` : ''}
        ${data.certifications?.length ? `<div><strong>${L.certifications}:</strong> ${data.certifications.map(c => `${esc(c.name)} (${esc(c.issuer)}, ${esc(c.year || '')})`).join(' | ')}</div>` : ''}
        ${data.languages?.length ? `<div><strong>${L.languages}:</strong> ${data.languages.map(l => `${esc(l.name)} (${esc(l.level)})`).join(', ')}</div>` : ''}
        ${data.awards?.length ? `<div><strong>${L.awards}:</strong> ${data.awards.map(a => `${esc(a.title)} (${esc(a.issuer || '')} ${esc(a.year || '')})`).join(' | ')}</div>` : ''}
      </div>
    </section>
  </div>`;
}

// ============================================================================
// 3. GOOGLE & FAANG CLEAN CORPORATE ATS (100% TANPA FOTO)
// ============================================================================
function renderFaangATS(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p).map(c => esc(c.label));
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-faang" style="${style}">
    <header class="fg-header">
      <div class="fg-top-row">
        <h1 class="fg-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
        ${p.jobTitle ? `<span class="fg-role">${esc(p.jobTitle)}</span>` : ''}
      </div>
      <div class="fg-contacts">${contacts.join('  |  ')}</div>
    </header>

    ${data.summary ? `
    <section class="fg-sec">
      <h2 class="fg-sec-title">${L.summary}</h2>
      <p class="cv-desc-p">${esc(data.summary)}</p>
    </section>` : ''}

    <section class="fg-sec">
      <h2 class="fg-sec-title">${L.skills}</h2>
      <div class="fg-skill-table">
        ${hardList.length ? `<div class="fg-sk-row"><span class="fg-sk-key">${L.hardSkills}</span><span class="fg-sk-val">${esc(hardList.join(', '))}</span></div>` : ''}
        ${toolList.length ? `<div class="fg-sk-row"><span class="fg-sk-key">${L.tools}</span><span class="fg-sk-val">${esc(toolList.join(', '))}</span></div>` : ''}
        ${softList.length ? `<div class="fg-sk-row"><span class="fg-sk-key">${L.softSkills}</span><span class="fg-sk-val">${esc(softList.join(', '))}</span></div>` : ''}
      </div>
    </section>

    ${data.experiences && data.experiences.length ? `
    <section class="fg-sec">
      <h2 class="fg-sec-title">${L.experience}</h2>
      ${data.experiences.map(exp => `
        <div class="fg-item">
          <div class="fg-item-head">
            <div><strong class="fg-role-txt">${esc(exp.role)}</strong> <span class="fg-comp-txt">— ${esc(exp.company)}</span> ${exp.location ? `<span class="fg-loc">(${esc(exp.location)})</span>` : ''}</div>
            <span class="fg-date">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
          </div>
          ${renderBullets(exp.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.projects && data.projects.length ? `
    <section class="fg-sec">
      <h2 class="fg-sec-title">${L.projects}</h2>
      ${data.projects.map(prj => `
        <div class="fg-item">
          <div class="fg-item-head">
            <div><strong class="fg-role-txt">${esc(prj.name)}</strong> ${prj.role ? `<span class="fg-comp-txt">— ${esc(prj.role)}</span>` : ''} ${prj.link ? `<span class="fg-loc">[${esc(prj.link)}]</span>` : ''}</div>
            <span class="fg-date">${esc(prj.date || '')}</span>
          </div>
          ${renderBullets(prj.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.educations && data.educations.length ? `
    <section class="fg-sec">
      <h2 class="fg-sec-title">${L.education}</h2>
      ${data.educations.map(edu => `
        <div class="fg-item">
          <div class="fg-item-head">
            <div><strong class="fg-role-txt">${esc(edu.degree)}</strong> — <span class="fg-comp-txt">${esc(edu.school)}</span> ${edu.gpa ? `(${L.gpa}: <strong>${esc(edu.gpa)}</strong>)` : ''}</div>
            <span class="fg-date">${esc(edu.startDate)} – ${esc(edu.endDate)}</span>
          </div>
          ${renderBullets(edu.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${(data.certifications?.length || data.organizations?.length || data.languages?.length || data.awards?.length) ? `
    <section class="fg-sec">
      <h2 class="fg-sec-title">${L.certifications}, ${L.organizations} & ${L.languages}</h2>
      <div class="hv-compact-lines">
        ${data.certifications?.length ? `<div><strong>${L.certifications}:</strong> ${data.certifications.map(c => `${esc(c.name)} - ${esc(c.issuer)} (${esc(c.year || '')})`).join('; ')}</div>` : ''}
        ${data.organizations?.length ? `<div><strong>${L.organizations}:</strong> ${data.organizations.map(o => `${esc(o.role)} - ${esc(o.name)} (${esc(o.date || '')})`).join('; ')}</div>` : ''}
        ${data.awards?.length ? `<div><strong>${L.awards}:</strong> ${data.awards.map(a => `${esc(a.title)} (${esc(a.issuer || '')} ${esc(a.year || '')})`).join('; ')}</div>` : ''}
        ${data.languages?.length ? `<div><strong>${L.languages}:</strong> ${data.languages.map(l => `${esc(l.name)} (${esc(l.level)})`).join(', ')}</div>` : ''}
      </div>
    </section>` : ''}
  </div>`;
}

// ============================================================================
// 4. DELOITTE & BIG 4 CONSULTING PRO ATS (100% TANPA FOTO)
// ============================================================================
function renderBig4ATS(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p).map(c => esc(c.label));
  const metaItems = getPersonalMetaItems(p, L).map(m => `${esc(m.label)}: ${esc(m.value)}`);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);
  const allCompetencies = [...hardList, ...toolList, ...softList].slice(0, 12);

  return `
  <div class="cv-sheet tpl-big4" style="${style}">
    <header class="b4-header">
      <div class="b4-accent-line"></div>
      <h1 class="b4-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
      ${p.jobTitle ? `<div class="b4-role">${esc(p.jobTitle)}</div>` : ''}
      <div class="b4-contacts">${contacts.join('  •  ')}</div>
      ${metaItems.length ? `<div class="b4-meta">${metaItems.join('  |  ')}</div>` : ''}
    </header>

    ${data.summary ? `
    <section class="b4-sec">
      <h2 class="b4-sec-title">${L.summary}</h2>
      <p class="cv-desc-p">${esc(data.summary)}</p>
    </section>` : ''}

    ${allCompetencies.length ? `
    <section class="b4-sec">
      <h2 class="b4-sec-title">${L.skills}</h2>
      <div class="b4-comp-grid">
        ${allCompetencies.map(c => `<div class="b4-comp-cell">▪ ${esc(c)}</div>`).join('')}
      </div>
    </section>` : ''}

    ${data.experiences && data.experiences.length ? `
    <section class="b4-sec">
      <h2 class="b4-sec-title">${L.experience}</h2>
      ${data.experiences.map(exp => `
        <div class="b4-item">
          <div class="b4-item-head">
            <span class="b4-comp">${esc(exp.company)}${exp.location ? ` — ${esc(exp.location)}` : ''}</span>
            <span class="b4-date">${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
          </div>
          <div class="b4-role-sub">${esc(exp.role)}${exp.type ? ` • ${esc(exp.type)}` : ''}</div>
          ${renderBullets(exp.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.educations && data.educations.length ? `
    <section class="b4-sec">
      <h2 class="b4-sec-title">${L.education}</h2>
      ${data.educations.map(edu => `
        <div class="b4-item">
          <div class="b4-item-head">
            <span class="b4-comp">${esc(edu.school)}</span>
            <span class="b4-date">${esc(edu.startDate)} – ${esc(edu.endDate)}</span>
          </div>
          <div class="b4-role-sub">${esc(edu.degree)}${edu.gpa ? ` — ${L.gpa}: ${esc(edu.gpa)}` : ''}</div>
          ${renderBullets(edu.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${(data.certifications?.length || data.projects?.length || data.organizations?.length || data.languages?.length) ? `
    <section class="b4-sec">
      <h2 class="b4-sec-title">${L.certifications}, ${L.organizations} & ${L.languages}</h2>
      <div class="hv-compact-lines">
        ${data.certifications?.length ? `<div><strong>${L.certifications}:</strong> ${data.certifications.map(c => `${esc(c.name)} (${esc(c.issuer)}, ${esc(c.year || '')})`).join('; ')}</div>` : ''}
        ${data.projects?.length ? `<div><strong>${L.projects}:</strong> ${data.projects.map(pr => `${esc(pr.name)} (${esc(pr.date || '')})`).join('; ')}</div>` : ''}
        ${data.organizations?.length ? `<div><strong>${L.organizations}:</strong> ${data.organizations.map(o => `${esc(o.role)} - ${esc(o.name)} (${esc(o.date || '')})`).join('; ')}</div>` : ''}
        ${data.languages?.length ? `<div><strong>${L.languages}:</strong> ${data.languages.map(l => `${esc(l.name)} (${esc(l.level)})`).join(', ')}</div>` : ''}
      </div>
    </section>` : ''}
  </div>`;
}

// ============================================================================
// 5. ATS MURNI PROFESIONAL INDONESIA (JOBSTREET / KALIBRR / BUMN TANPA FOTO)
// ============================================================================
function renderAtsPolosID(data, L, style) {
  const p = data.personal;
  const contacts = getContactItems(p).map(c => esc(c.label));
  const metaItems = getPersonalMetaItems(p, L).map(m => `${esc(m.label)}: ${esc(m.value)}`);
  const hardList = parseCommaList(data.skills.hard);
  const softList = parseCommaList(data.skills.soft);
  const toolList = parseCommaList(data.skills.tools);

  return `
  <div class="cv-sheet tpl-atspolos" style="${style}">
    <header class="ap-header">
      <h1 class="ap-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
      ${p.jobTitle ? `<div class="ap-title">${esc(p.jobTitle)}</div>` : ''}
      <div class="ap-contacts">${contacts.join('  |  ')}</div>
      ${metaItems.length ? `<div class="ap-meta">${metaItems.join('  •  ')}</div>` : ''}
    </header>

    ${data.summary ? `
    <section class="ap-sec">
      <h2 class="ap-sec-title">${L.summary}</h2>
      <p class="cv-desc-p">${esc(data.summary)}</p>
    </section>` : ''}

    ${data.experiences && data.experiences.length ? `
    <section class="ap-sec">
      <h2 class="ap-sec-title">${L.experience}</h2>
      ${data.experiences.map(exp => `
        <div class="ap-item">
          <div class="ap-row">
            <strong>${esc(exp.role)} — ${esc(exp.company)}</strong>
            <span>${esc(exp.startDate)} – ${esc(exp.endDate || L.present)}</span>
          </div>
          ${exp.location ? `<div class="ap-sub">${esc(exp.location)}${exp.type ? ` (${esc(exp.type)})` : ''}</div>` : ''}
          ${renderBullets(exp.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.educations && data.educations.length ? `
    <section class="ap-sec">
      <h2 class="ap-sec-title">${L.education}</h2>
      ${data.educations.map(edu => `
        <div class="ap-item">
          <div class="ap-row">
            <strong>${esc(edu.degree)} — ${esc(edu.school)}</strong>
            <span>${esc(edu.startDate)} – ${esc(edu.endDate)}</span>
          </div>
          ${edu.gpa ? `<div class="ap-sub">${L.gpa}: <strong>${esc(edu.gpa)}</strong></div>` : ''}
          ${renderBullets(edu.description)}
        </div>
      `).join('')}
    </section>` : ''}

    ${data.organizations && data.organizations.length ? `
    <section class="ap-sec">
      <h2 class="ap-sec-title">${L.organizations}</h2>
      ${data.organizations.map(org => `
        <div class="ap-item">
          <div class="ap-row">
            <strong>${esc(org.role)} — ${esc(org.name)}</strong>
            <span>${esc(org.date || '')}</span>
          </div>
          ${renderBullets(org.description)}
        </div>
      `).join('')}
    </section>` : ''}

    <section class="ap-sec">
      <h2 class="ap-sec-title">${L.skills}, ${L.certifications} & ${L.languages}</h2>
      <div class="hv-compact-lines">
        ${hardList.length ? `<div>• <strong>${L.hardSkills}:</strong> ${esc(hardList.join(', '))}</div>` : ''}
        ${toolList.length ? `<div>• <strong>${L.tools}:</strong> ${esc(toolList.join(', '))}</div>` : ''}
        ${softList.length ? `<div>• <strong>${L.softSkills}:</strong> ${esc(softList.join(', '))}</div>` : ''}
        ${data.certifications?.length ? `<div>• <strong>${L.certifications}:</strong> ${data.certifications.map(c => `${esc(c.name)} - ${esc(c.issuer)} (${esc(c.year || '')})`).join('; ')}</div>` : ''}
        ${data.projects?.length ? `<div>• <strong>${L.projects}:</strong> ${data.projects.map(pr => `${esc(pr.name)} (${esc(pr.role || '')} ${esc(pr.date || '')})`).join('; ')}</div>` : ''}
        ${data.languages?.length ? `<div>• <strong>${L.languages}:</strong> ${data.languages.map(l => `${esc(l.name)} (${esc(l.level)})`).join(', ')}</div>` : ''}
        ${data.awards?.length ? `<div>• <strong>${L.awards}:</strong> ${data.awards.map(a => `${esc(a.title)} (${esc(a.year || '')})`).join('; ')}</div>` : ''}
      </div>
    </section>
  </div>`;
}

// ============================================================================
// SURAT LAMARAN PEKERJAAN (JOB APPLICATION / COVER LETTER) - 6 TEMPLATE PROFESIONAL
// ============================================================================
const COVER_LETTER_TEMPLATES = [
  {
    id: 'cl-bumn-formal',
    name: '1. Standar Formal BUMN & Perbankan Indonesia',
    platform: 'Standar HRD BUMN / Bank / Instansi',
    badge: 'Paling Populer di Indonesia',
    badgeColor: '#1e40af',
    bestFor: 'Bank Mandiri/BRI/BNI/BCA, BUMN, CPNS/PPPK, Perusahaan Nasional',
    description: 'Format resmi surat lamaran kerja Indonesia lengkap dengan blok Perihal & Lampiran, tabel Data Diri Singkat, rincian berkas lampiran bernomor, serta tanda tangan.'
  },
  {
    id: 'cl-corporate-header',
    name: '2. Executive Corporate Kop Surat Modern',
    platform: 'Executive Personal Letterhead',
    badge: 'Kop Surat Profesional',
    badgeColor: '#0f766e',
    bestFor: 'Perusahaan Swasta, Korporasi, Manajerial, Staf Profesional',
    description: 'Dilengkapi Kop Surat Pribadi (Personal Letterhead) beraksen warna elegan yang selaras dengan CV Anda, struktur paragraf bisnis modern, dan daftar lampiran rapi.'
  },
  {
    id: 'cl-harvard-ats',
    name: '3. Harvard & McKinsey Classic Cover Letter (Tanpa Grafik)',
    platform: 'Harvard / Consulting ATS Standard',
    badge: '100% ATS Murni',
    badgeColor: '#059669',
    bestFor: 'Perusahaan Multinasional, Big 4, Konsultan, Portal Kerja ATS',
    description: 'Format surat lamaran kerja klasik satu kolom bergaya Harvard Business School. 100% teks murni tanpa tabel atau elemen grafis.'
  },
  {
    id: 'cl-modern-sidebar',
    name: '4. Novoresume & Kinobi Accent Cover Letter',
    platform: 'Modern Accent Layout',
    badge: 'Modern & Berwibawa',
    badgeColor: '#2563eb',
    bestFor: 'Startup, Digital Agency, Marketing, Sales, Finance, Operations',
    description: 'Desain surat lamaran kerja modern dengan panel identitas pengirim yang tegas di bagian atas dan penonjolan poin keunggulan utama kandidat.'
  },
  {
    id: 'cl-freshgrad-pro',
    name: '5. Fresh Graduate & Management Trainee (MT) Pro',
    platform: 'Campus Hiring & MT Standard',
    badge: 'Khusus Fresh Graduate / MT',
    badgeColor: '#7c3aed',
    bestFor: 'Officer Development Program (ODP), Management Trainee, Fresh Graduate',
    description: 'Dirancang untuk menonjolkan kualifikasi pendidikan (Universitas & IPK), rekam jejak organisasi/magang, serta kotak sorotan kompetensi inti.'
  },
  {
    id: 'cl-english-global',
    name: '6. International English Cover Letter',
    platform: 'Global / Multinational Standard',
    badge: 'English / Global Standard',
    badgeColor: '#be185d',
    bestFor: 'Perusahaan Asing (MNC), Remote Global, Tech Company, Beasiswa',
    description: 'Format Cover Letter profesional standar internasional (Full Block Style) untuk melamar kerja dalam Bahasa Inggris maupun Indonesia.'
  }
];

function renderCoverLetterTemplate(clTemplateId, data) {
  const p = data.personal || {};
  const cl = data.coverLetter || {};
  const s = data.settings || {};
  const accent = s.accentColor || '#1e40af';
  const font = s.fontFamily || "'Plus Jakarta Sans', sans-serif";
  const edu = data.educations?.[0] || {};

  const cityDate = cl.cityDate !== undefined ? cl.cityDate.trim() : `${(p.location || 'Jakarta').split(',')[0].trim()}, ${formatTanggalIndonesia()}`;
  const subject = cl.subject !== undefined ? cl.subject.trim() : `Lamaran Pekerjaan — ${cl.targetPosition || p.jobTitle || 'Staf Profesional'}`;
  const recipientTitle = cl.recipientTitle !== undefined ? cl.recipientTitle.trim() : 'Yth. Bapak/Ibu Pimpinan HRD / Personalia';
  const companyName = (cl.companyName || '').trim();
  const companyAddress = cl.companyAddress !== undefined ? cl.companyAddress.trim() : 'Di Tempat';
  const salutation = cl.salutation || 'Dengan hormat,';
  const openingPara = cl.opening || '';
  const bodyPara = cl.body || '';
  const closingPara = cl.closing || '';
  const signOff = cl.signOff || 'Hormat saya,';
  const attachments = parseCommaList(cl.attachments || '');
  const showBioBlock = cl.showBioBlock !== false;

  const commonStyle = `--cv-accent: ${accent}; --cv-font: ${font}; font-family: var(--cv-font);`;

  const lastEduText = edu.degree
    ? `${edu.degree}${edu.school ? ` — ${edu.school}` : ''}${edu.gpa ? ` (IPK: ${edu.gpa})` : ''}`
    : 'Sarjana (S1)';

  const hasRecipientBlock = Boolean(recipientTitle || companyName || companyAddress);
  const recipientLinesHtml = `
    ${recipientTitle ? `<div>${esc(recipientTitle)}</div>` : ''}
    ${companyName ? `<div class="cl-rec-comp">${esc(companyName)}</div>` : ''}
    ${companyAddress ? `<div>${esc(companyAddress)}</div>` : ''}
  `;

  // Blok Data Diri Singkat (Standar Surat Lamaran Indonesia)
  const bioTableHtml = showBioBlock ? `
    <table class="cl-bio-table">
      <tr><td class="cl-bio-key">Nama Lengkap</td><td class="cl-bio-sep">:</td><td class="cl-bio-val"><strong>${esc(p.fullName || 'Nama Lengkap Anda')}</strong></td></tr>
      ${p.birthPlaceDate ? `<tr><td class="cl-bio-key">Tempat, Tanggal Lahir</td><td class="cl-bio-sep">:</td><td class="cl-bio-val">${esc(p.birthPlaceDate)}</td></tr>` : ''}
      ${p.gender ? `<tr><td class="cl-bio-key">Jenis Kelamin</td><td class="cl-bio-sep">:</td><td class="cl-bio-val">${esc(p.gender)}${p.maritalStatus ? ` (${esc(p.maritalStatus)})` : ''}</td></tr>` : ''}
      <tr><td class="cl-bio-key">Pendidikan Terakhir</td><td class="cl-bio-sep">:</td><td class="cl-bio-val">${esc(lastEduText)}</td></tr>
      ${p.location ? `<tr><td class="cl-bio-key">Alamat / Domisili</td><td class="cl-bio-sep">:</td><td class="cl-bio-val">${esc(p.location)}</td></tr>` : ''}
      <tr><td class="cl-bio-key">No. Telepon / WhatsApp</td><td class="cl-bio-sep">:</td><td class="cl-bio-val">${esc(p.phone || '-')}</td></tr>
      <tr><td class="cl-bio-key">Email</td><td class="cl-bio-sep">:</td><td class="cl-bio-val">${esc(p.email || '-')}</td></tr>
    </table>
  ` : '';

  // Blok Daftar Lampiran
  const attachmentsHtml = attachments.length ? `
    <div class="cl-attach-box">
      <div class="cl-attach-intro">Sebagai bahan pertimbangan Bapak/Ibu, bersama surat ini turut saya lampirkan:</div>
      <ol class="cl-attach-list ${attachments.length >= 6 ? 'cl-attach-2col' : ''}">
        ${attachments.map(item => `<li>${esc(item)}</li>`).join('')}
      </ol>
    </div>
  ` : '';

  // Blok Tanda Tangan
  const signatureHtml = `
    <div class="cl-sign-wrap">
      <div class="cl-sign-box">
        <div class="cl-sign-greeting">${esc(signOff)}</div>
        ${cl.signatureUrl
          ? `<img src="${cl.signatureUrl}" alt="Tanda Tangan" class="cl-sign-img" />`
          : `<div class="cl-sign-space">${esc(p.fullName || '')}</div>`
        }
        <div class="cl-sign-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</div>
        ${p.phone ? `<div class="cl-sign-sub">${esc(p.phone)}</div>` : ''}
      </div>
    </div>
  `;

  // 1. STANDAR FORMAL BUMN & PERBANKAN INDONESIA
  if (clTemplateId === 'cl-bumn-formal') {
    return `
    <div class="cv-sheet cl-sheet cl-tpl-bumn" style="${commonStyle}">
      <div class="cl-bumn-toprow">
        <div class="cl-bumn-meta">
          ${subject ? `<div><strong>Hal</strong> : ${esc(subject)}</div>` : ''}
          <div><strong>Lampiran</strong> : ${attachments.length ? `${attachments.length} (${terbilangSingkat(attachments.length)}) Berkas` : '1 (Satu) Bundel'}</div>
        </div>
        ${cityDate ? `<div class="cl-bumn-date">${esc(cityDate)}</div>` : ''}
      </div>

      ${hasRecipientBlock ? `<div class="cl-recipient-box">${recipientLinesHtml}</div>` : ''}

      <div class="cl-salutation">${esc(salutation)}</div>
      <p class="cl-para">${esc(openingPara)}</p>

      ${showBioBlock ? `<div class="cl-bio-intro">Adapun data diri singkat saya adalah sebagai berikut:</div>${bioTableHtml}` : ''}

      <p class="cl-para">${esc(bodyPara)}</p>
      ${attachmentsHtml}
      <p class="cl-para">${esc(closingPara)}</p>
      ${signatureHtml}
    </div>`;
  }

  // 2. EXECUTIVE CORPORATE KOP SURAT MODERN
  if (clTemplateId === 'cl-corporate-header') {
    const contacts = getContactItems(p).map(c => `${c.icon} ${esc(c.label)}`).join('   •   ');
    return `
    <div class="cv-sheet cl-sheet cl-tpl-corp" style="${commonStyle}">
      <header class="cl-corp-head">
        <div>
          <h1 class="cl-corp-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
          <div class="cl-corp-role">${esc(cl.targetPosition || p.jobTitle || '')}</div>
        </div>
        <div class="cl-corp-badge">SURAT LAMARAN KERJA</div>
      </header>
      <div class="cl-corp-contacts">${contacts}</div>

      <div class="cl-corp-meta-row">
        <div class="cl-recipient-box" style="margin:0;">
          ${hasRecipientBlock ? `
            <div style="font-size:8.5pt;color:#64748b;text-transform:uppercase;font-weight:700;">Kepada:</div>
            ${recipientTitle ? `<div><strong>${esc(recipientTitle)}</strong></div>` : ''}
            ${companyName ? `<div class="cl-rec-comp">${esc(companyName)}</div>` : ''}
            ${companyAddress ? `<div>${esc(companyAddress)}</div>` : ''}
          ` : ''}
        </div>
        <div style="text-align:right;">
          ${cityDate ? `<div class="cl-bumn-date">${esc(cityDate)}</div>` : ''}
          ${subject ? `<div class="cl-subject-pill">${esc(subject)}</div>` : ''}
        </div>
      </div>

      <div class="cl-salutation">${esc(salutation)}</div>
      <p class="cl-para">${esc(openingPara)}</p>
      ${bioTableHtml}
      <p class="cl-para">${esc(bodyPara)}</p>
      ${attachmentsHtml}
      <p class="cl-para">${esc(closingPara)}</p>
      ${signatureHtml}
    </div>`;
  }

  // 3. HARVARD & MCKINSEY CLASSIC COVER LETTER (100% ATS TANPA GRAFIK)
  if (clTemplateId === 'cl-harvard-ats') {
    const contacts = getContactItems(p).map(c => esc(c.label)).join('  •  ');
    return `
    <div class="cv-sheet cl-sheet cl-tpl-harvard" style="${commonStyle}">
      <header class="cl-hv-head">
        <h1 class="cl-hv-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
        <div class="cl-hv-contacts">${contacts}</div>
      </header>

      ${cityDate ? `<div class="cl-hv-date">${esc(cityDate)}</div>` : ''}

      ${hasRecipientBlock ? `<div class="cl-recipient-box">${recipientLinesHtml}</div>` : ''}

      ${subject ? `<div class="cl-hv-subject"><strong>Perihal: ${esc(subject)}</strong></div>` : ''}

      <div class="cl-salutation">${esc(salutation)}</div>
      <p class="cl-para">${esc(openingPara)}</p>
      ${bioTableHtml}
      <p class="cl-para">${esc(bodyPara)}</p>
      ${attachmentsHtml}
      <p class="cl-para">${esc(closingPara)}</p>
      ${signatureHtml}
    </div>`;
  }

  // 4. NOVORESUME & KINOBI ACCENT COVER LETTER
  if (clTemplateId === 'cl-modern-sidebar') {
    const contacts = getContactItems(p);
    return `
    <div class="cv-sheet cl-sheet cl-tpl-modern" style="${commonStyle}">
      <header class="cl-mod-banner">
        <div>
          <h1 class="cl-mod-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
          <div class="cl-mod-role">${esc(cl.targetPosition || p.jobTitle || '')}</div>
        </div>
        <div class="cl-mod-contacts">
          ${contacts.map(c => `<div>${c.icon} ${esc(c.label)}</div>`).join('')}
        </div>
      </header>

      <div class="cl-mod-body">
        <div class="cl-bumn-toprow">
          <div class="cl-recipient-box" style="margin:0;">
            ${recipientLinesHtml}
          </div>
          <div style="text-align:right;">
            ${cityDate ? `<div class="cl-bumn-date">${esc(cityDate)}</div>` : ''}
            ${subject ? `<div style="font-size:8.8pt;font-weight:700;color:var(--cv-accent);margin-top:3px;">${esc(subject)}</div>` : ''}
          </div>
        </div>

        <div class="cl-salutation" style="margin-top:10px;">${esc(salutation)}</div>
        <p class="cl-para">${esc(openingPara)}</p>
        ${bioTableHtml}
        <p class="cl-para">${esc(bodyPara)}</p>
        ${attachmentsHtml}
        <p class="cl-para">${esc(closingPara)}</p>
        ${signatureHtml}
      </div>
    </div>`;
  }

  // 5. FRESH GRADUATE & MANAGEMENT TRAINEE (MT) PRO
  if (clTemplateId === 'cl-freshgrad-pro') {
    const contacts = getContactItems(p).map(c => esc(c.label)).join('  |  ');
    const highlights = (data.highlights || []).filter(h => h.title || h.desc).slice(0, 3);
    return `
    <div class="cv-sheet cl-sheet cl-tpl-freshgrad" style="${commonStyle}">
      <header class="cl-fg-head">
        <div>
          <h1 class="cl-fg-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
          <div class="cl-fg-sub">${esc(lastEduText)}</div>
          <div class="cl-fg-contacts">${contacts}</div>
        </div>
      </header>

      <div class="cl-bumn-toprow">
        <div>${subject ? `<strong>Hal: ${esc(subject)}</strong>` : ''}</div>
        ${cityDate ? `<div class="cl-bumn-date">${esc(cityDate)}</div>` : ''}
      </div>

      ${hasRecipientBlock ? `<div class="cl-recipient-box">${recipientLinesHtml}</div>` : ''}

      <div class="cl-salutation">${esc(salutation)}</div>
      <p class="cl-para">${esc(openingPara)}</p>
      ${bioTableHtml}
      <p class="cl-para">${esc(bodyPara)}</p>

      ${highlights.length ? `
      <div class="cl-fg-highlights">
        <div class="cl-fg-hl-title">Ringkasan Kualifikasi & Pencapaian Utama:</div>
        <ul>
          ${highlights.map(h => `<li><strong>${esc(h.title)}:</strong> ${esc(h.desc)}</li>`).join('')}
        </ul>
      </div>` : ''}

      ${attachmentsHtml}
      <p class="cl-para">${esc(closingPara)}</p>
      ${signatureHtml}
    </div>`;
  }

  // 6. INTERNATIONAL ENGLISH / MULTINATIONAL COVER LETTER
  const contacts = getContactItems(p).map(c => esc(c.label)).join('  •  ');
  return `
  <div class="cv-sheet cl-sheet cl-tpl-global" style="${commonStyle}">
    <header class="cl-gl-head">
      <div class="cl-gl-bar"></div>
      <h1 class="cl-gl-name">${esc(p.fullName || 'NAMA LENGKAP ANDA')}</h1>
      <div class="cl-gl-role">${esc(cl.targetPosition || p.jobTitle || '')}</div>
      <div class="cl-gl-contacts">${contacts}</div>
    </header>

    ${cityDate ? `<div class="cl-gl-date">${esc(cityDate)}</div>` : ''}

    ${hasRecipientBlock ? `<div class="cl-recipient-box">${recipientLinesHtml}</div>` : ''}

    ${subject ? `<div class="cl-gl-subject">RE: ${esc(subject)}</div>` : ''}

    <div class="cl-salutation">${esc(salutation)}</div>
    <p class="cl-para">${esc(openingPara)}</p>
    ${bioTableHtml}
    <p class="cl-para">${esc(bodyPara)}</p>
    ${attachmentsHtml}
    <p class="cl-para">${esc(closingPara)}</p>
    ${signatureHtml}
  </div>`;
}

function terbilangSingkat(n) {
  const map = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas', 'Dua Belas'];
  return map[n] || String(n);
}


