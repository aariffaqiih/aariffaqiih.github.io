/* Dedicated HUMIC detail page - verified facts from CetakSertif-FE-main and CetakSertif-BE-main */

const HUMIC_CONTENT = {
  en: {
    backHome: "Back to Portfolio",
    downloadPdf: "Download PDF",
    eyebrow: "COE HUMIC · BANDUNG WFA · MAY 2025",
    title: "Frontend Developer & UI/UX Designer",
    subtitle: "CoE Human Centric Engineering (HUMIC) · Intern Batch 3 Certificate Portal · May 2025",
    secOverview: "Overview",
    secArch: "Architecture",
    secRoutes: "Routes & API",
    secTemplates: "UI Templates",
    stats: [
      { val: "Next.js 14", lbl: "App Router + Tailwind + Flowbite UI" },
      { val: "2 Role Groups", lbl: "(superAdmin) & (user) layouts" },
      { val: "SheetJS .xlsx", lbl: "Client Excel parser (<= 3 MB)" },
      { val: "Bearer JWT", lbl: "Axios client for Express/MySQL BE" },
    ],
    overviewBullets: [
      "Owned UI/UX design in Figma and implemented the Next.js 14.2.23 + React 18 frontend (CetakSertif-FE-main) for CoE HUMIC Engineering Intern Batch 3, while teammates developed the Express.js + MySQL backend (CetakSertif-BE-main).",
      "Built the custom Tailwind CSS design system around HUMIC brand tokens (#AD141A primary, #E61A22 secondary, #FCE8E8 surfaces), responsive Flowbite components, adaptive navigation switching (< 1468px mobile drawer vs top navbar), and step-by-step onboarding modals.",
      "Implemented client-side Excel roster ingestion using SheetJS (xlsx 0.18.5) with MIME & 3 MB guards, reading worksheet rows via FileReader and passing sanitized form + participant arrays over sessionStorage into the generated certificate outline.",
      "Prepared the shared Axios HTTP client (src/utils/request.js) with cookie Bearer JWT injection, 401 expiry redirect to /login, and multipart/form-data header handling alongside the team's Express JWT (2h expiry) & MySQL REST API.",
    ],
    archCards: [
      {
        title: "Figma UI System & Next.js Role Routing",
        badge: "Next.js 14 · Tailwind",
        desc: "Separated admin and end-user workflows cleanly via App Router route groups without leaking sidebar chrome across layouts.",
        items: [
          "Route group (superAdmin): Sidebar navigation across /dashboard, /daftar-pengguna, /template-humic, /dashboard/tambah-sertifikat, and /dashboard/input-data-sertifikat.",
          "Route group (user): Adaptive Navbar + SidebarUser across /cetak-sertifikat, /riwayat-sertifikat, /humic-template, /tambah-sertifikat, /input-data-sertifikat, /edit-data-sertifikat, and /generated-sertifikat.",
          "Shared components: UserDataTable search/edit/delete modals, password visibility toggle in /login, and 5-step Cara Kerja guide dialog.",
        ],
      },
      {
        title: "Client Excel Parser & Team Backend Contract",
        badge: "SheetJS · Axios",
        desc: "Paired fast browser-side participant spreadsheet validation with an Axios JWT wrapper targeting the team's backend architecture.",
        items: [
          "SheetJS pipeline: Validates .xlsx MIME type and 3 MB cap, extracts worksheet array rows client-side, captures 3 optional signature files + event dates, and stores payload in sessionStorage.",
          "Axios wrapper (request.js): Reads cookie 'token' to attach Authorization Bearer headers, resets local storage + redirects on HTTP 401, and auto-strips Content-Type for multipart uploads.",
          "Team backend (CetakSertif-BE-main): Express 4.21 + MySQL2, bcrypt + jsonwebtoken (2h TTL), Multer disk upload (<= 5 MB PNG/JPG migrated from Firebase), 2-table schema, and GitHub Actions SSH/PM2 deploy.",
        ],
      },
    ],
    routes: [
      {
        domain: "(superAdmin) Routes",
        volume: "5 routes",
        scope: "/dashboard, /daftar-pengguna, /template-humic, and nested certificate creation routes with responsive Sidebar drawer.",
      },
      {
        domain: "(user) Workflow Routes",
        volume: "7 routes",
        scope: "/cetak-sertifikat, /riwayat-sertifikat, /humic-template, /tambah-sertifikat, /input-data-sertifikat, /edit-data-sertifikat, and /generated-sertifikat.",
      },
      {
        domain: "Axios Auth Client (request.js)",
        volume: "JWT Bearer",
        scope: "Configured Bearer token request interceptor + 401 auto-logout/redirect on NEXT_PUBLIC_HOST/api/v1 base path.",
      },
      {
        domain: "Team Backend API (Reference)",
        volume: "Express/MySQL",
        scope: "Mounts /api-auth (login, addUser, addAdmin, me), /api-user, and /api-sertifikat (Multer CRUD) with 2 MySQL tables.",
      },
    ],
    templates: [
      {
        src: "../../assets/humic/humic-template-02.png",
        title: "Dummy Event Certificate Layout A",
        count: "1280 x 907",
        caption: "Red-white HUMIC template variant populated with synthetic dummy participant and committee placeholder names.",
      },
      {
        src: "../../assets/humic/humic-template-03.png",
        title: "Dummy Award Certificate Layout B",
        count: "1280 x 907",
        caption: "Batik-accented landscape award certificate variant using synthetic university & dummy recipient placeholders.",
      },
    ],
    scopeNote:
      "Scope & Privacy Note: Certificate Template 1 is withheld because it contains an institutional director's name, stamp, and signature. Additionally, this repo snapshot runs table lists, login UI, and history cards on prototype mock state, and /generated-sertifikat renders a structured outline (Kerangka Sertifikat) rather than final PNG/PDF export, with live API path alignment (/api/v1 vs root Express routes) left unfinished in the archived snapshot.",
  },

  id: {
    backHome: "Kembali ke Portofolio",
    downloadPdf: "Unduh PDF",
    eyebrow: "COE HUMIC · BANDUNG WFA · MEI 2025",
    title: "Frontend Developer & UI/UX Designer",
    subtitle: "CoE Human Centric Engineering (HUMIC) · Portal Cetak Sertifikat Intern Batch 3 · Mei 2025",
    secOverview: "Ringkasan",
    secArch: "Arsitektur",
    secRoutes: "Peta Rute & API",
    secTemplates: "Template UI",
    stats: [
      { val: "Next.js 14", lbl: "App Router + Tailwind + Flowbite" },
      { val: "2 Grup Peran", lbl: "Rute (superAdmin) & (user)" },
      { val: "SheetJS .xlsx", lbl: "Parser Excel klien (maks 3 MB)" },
      { val: "Bearer JWT", lbl: "Klien Axios u/ Express/MySQL BE" },
    ],
    overviewBullets: [
      "Merancang UI/UX di Figma sekaligus mengembangkan frontend Next.js 14.2.23 + React 18 (CetakSertif-FE-main) pada proyek Intern HUMIC Batch 3, sementara backend Express.js + MySQL (CetakSertif-BE-main) dikerjakan oleh rekan tim.",
      "Menyusun sistem desain Tailwind CSS khusus token HUMIC (#AD141A primer, #E61A22 sekunder, #FCE8E8 permukaan), komponen Flowbite responsif, perpindahan navigasi adaptif (< 1468px drawer mobile vs navbar desktop), dan modal panduan interaktif.",
      "Mengimplementasikan pembacaan file Excel (.xlsx, maks 3 MB) langsung di browser memakai SheetJS (xlsx 0.18.5) dan FileReader, lalu meneruskan metadata acara & daftar peserta melalui sessionStorage ke halaman kerangka sertifikat.",
      "Menyiapkan klien HTTP Axios (src/utils/request.js) dengan interceptor cookie Bearer JWT, auto-redirect ke /login saat 401, dan penyesuaian header multipart/form-data agar selaras dengan backend JWT 2 jam milik tim.",
    ],
    archCards: [
      {
        title: "Desain Figma & Routing Peran Next.js",
        badge: "Next.js 14 · Tailwind",
        desc: "Memisahkan tampilan admin dan pengguna biasa secara rapi memakai route group App Router tanpa mencampur navigasi antar peran.",
        items: [
          "Grup (superAdmin): Navigasi Sidebar untuk /dashboard, /daftar-pengguna, /template-humic, serta rute tambah/input sertifikat bersarang.",
          "Grup (user): Navbar & SidebarUser adaptif pada /cetak-sertifikat, /riwayat-sertifikat, /humic-template, /tambah-sertifikat, /input-data-sertifikat, /edit-data-sertifikat, dan /generated-sertifikat.",
          "Komponen bersama: Tabel pengguna interaktif (UserDataTable) dengan modal edit/hapus, toggle lihat password di /login, dan modal panduan 5 langkah.",
        ],
      },
      {
        title: "Parser SheetJS & Kontrak Backend Tim",
        badge: "SheetJS · Axios",
        desc: "Menggabungkan validasi daftar peserta di sisi klien dengan konfigurasi klien API berbasis Bearer JWT untuk arsitektur server tim.",
        items: [
          "Alur SheetJS: Validasi tipe MIME .xlsx & batas 3 MB, membaca baris Excel via array buffer di browser, input 3 opsi tanda tangan, dan transfer sessionStorage.",
          "Klien Axios (request.js): Membaca cookie 'token' ke header Authorization Bearer, membersihkan sesi pada error 401, dan mendukung unggahan multipart.",
          "Backend tim (CetakSertif-BE-main): Express 4.21 + MySQL2, hash bcrypt & JWT 2 jam, upload disk Multer (maks 5 MB pasca migrasi dari Firebase), skema 2 tabel, serta deploy GitHub Actions PM2.",
        ],
      },
    ],
    routes: [
      {
        domain: "Rute (superAdmin)",
        volume: "5 rute",
        scope: "/dashboard, /daftar-pengguna, /template-humic, dan rute pembuatan sertifikat dengan Sidebar responsif.",
      },
      {
        domain: "Rute Alur (user)",
        volume: "7 rute",
        scope: "/cetak-sertifikat, /riwayat-sertifikat, /humic-template, /tambah-sertifikat, /input-data-sertifikat, /edit-data-sertifikat, dan /generated-sertifikat.",
      },
      {
        domain: "Klien Auth Axios (request.js)",
        volume: "JWT Bearer",
        scope: "Interceptor Authorization Bearer token + redirect otomatis HTTP 401 dengan base path NEXT_PUBLIC_HOST/api/v1.",
      },
      {
        domain: "API Backend Tim (Referensi)",
        volume: "Express/MySQL",
        scope: "Endpoint /api-auth (login, register user/admin, me), /api-user, dan /api-sertifikat (CRUD Multer) pada 2 tabel MySQL.",
      },
    ],
    templates: [
      {
        src: "../../assets/humic/humic-template-02.png",
        title: "Desain Template Sertifikat A (Dummy)",
        count: "1280 x 907",
        caption: "Varian desain sertifikat tema merah-putih HUMIC dengan nama peserta dan panitia fiktif untuk pratinjau UI.",
      },
      {
        src: "../../assets/humic/humic-template-03.png",
        title: "Desain Template Sertifikat B (Dummy)",
        count: "1280 x 907",
        caption: "Varian desain sertifikat penghargaan aksen batik menggunakan placeholder universitas dan nama fiktif.",
      },
    ],
    scopeNote:
      "Catatan Privasi & Status Kode: Template sertifikat 1 tidak ditampilkan demi menjaga privasi karena memuat nama, stempel, dan tanda tangan asli pejabat CoE. Pada snapshot repositori ini, halaman login, daftar pengguna, dashboard, dan riwayat sertifikat masih berjalan dengan state mock lokal, /generated-sertifikat menampilkan kerangka daftar peserta (belum termasuk ekspor PNG/PDF final), serta base URL /api/v1 pada klien Axios masih berbeda dari mount root /api-auth & /api-sertifikat di backend tim.",
  },
};

let currentLang = localStorage.getItem("af-lang") === "id" ? "id" : "en";

function renderHumicPage() {
  const t = HUMIC_CONTENT[currentLang];
  const { renderI18n, renderStats, renderBullets, renderArchCards, renderDatasetRows, openLightbox } = window.SubpageCore;

  renderI18n(t, currentLang);
  renderStats("statStrip", t.stats);
  renderBullets("overviewBullets", t.overviewBullets);
  renderArchCards("archGrid", t.archCards);
  renderDatasetRows("routesTable", t.routes);

  const templateGrid = document.getElementById("templateGrid");
  templateGrid.innerHTML = "";
  t.templates.forEach((tpl) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "evidence-card";
    btn.innerHTML = `
      <div class="evidence-thumb template-ratio">
        <img src="${tpl.src}" alt="${tpl.title}" loading="lazy" />
      </div>
      <div class="evidence-cap">
        <div class="slide-meta">
          <span class="slide-title">${tpl.title}</span>
          <span class="slide-count">${tpl.count}</span>
        </div>
        <span>${tpl.caption}</span>
      </div>
    `;
    btn.addEventListener("click", () => openLightbox(tpl.src, `${tpl.title} - ${tpl.caption}`, btn));
    templateGrid.appendChild(btn);
  });

  document.getElementById("scopeNote").textContent = t.scopeNote;
}

renderHumicPage();
window.SubpageCore.initControls(
  () => currentLang,
  (next) => { currentLang = next; },
  renderHumicPage
);
