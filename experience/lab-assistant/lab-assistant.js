/* Dedicated Lab Assistant detail page - 100% verified evidence from LAB ASSISTANT records */

const LAB_CONTENT = {
  en: {
    backHome: "Back to Portfolio",
    downloadPdf: "Download PDF",
    eyebrow: "EXPERIENCE DETAIL · CLASS IF-14-01 · GOLANG",
    title: "Algorithms & Programming 1 Lab Assistant",
    subtitle:
      "Informatics Laboratory, Telkom University Purwokerto · September 2026 - Present · Mondays 07:30-10:30 WIB",
    secOverview: "Overview",
    secSessions: "Lab Sessions",
    secSlides: "Teaching Slides",
    secSyllabus: "Syllabus & Grading",
    openSamplePdf: "Open 8-Deck Slide Sample (PDF)",
    stats: [
      { val: "35 Students", lbl: "Class IF-14-01 cohort (S1 Informatics)" },
      { val: "16 Even NIM", lbl: "Graded weekly (paired 50/50 w/ co-TA)" },
      { val: "72 Slides", lbl: "Across 8 self-authored Go decks" },
      { val: "3 Hours / Wk", lbl: "Mondays 07:30-10:30 WIB · 14 sessions" },
    ],
    overviewBullets: [
      "Co-teach Class IF-14-01 (35 undergraduate Informatics students) every Monday morning with 1 fellow assistant (Atha Muyassar), splitting classroom teaching evenly.",
      "Deliver practical Go (Golang) concepts through live coding in VS Code and step-by-step trace diagrams on the whiteboard, then assist students individually with compiler and logic errors.",
      "Author 100% of my own visual teaching decks (8 topics, 72 slides), designed around everyday analogies and annotated Go snippets rather than reading text walls from the official handbook.",
      "Split weekly grading ownership fairly: I review and grade all 16 even-NIM students (NIM genap) while my co-assistant handles the 19 odd-NIM students (NIM ganjil).",
    ],
    photos: [
      {
        src: "../../assets/lab-assistant/lab-live-teaching.jpg",
        caption: "Walking Class IF-14-01 through Go program structure in VS Code alongside modulo division traces on the whiteboard.",
      },
      {
        src: "../../assets/lab-assistant/lab-for-loop.jpg",
        caption: "Live coding a Go for-loop exercise (go run soal1.go) in front of the lab cohort.",
      },
      {
        src: "../../assets/lab-assistant/lab-classroom.jpg",
        caption: "Hands-on debugging session during conditionals practice with live terminal output on the main lab display.",
      },
    ],
    decks: [
      { topic: "Data Types", count: "5 slides", focus: "int8..int64, uint, float32/64, bool with Go syntax tables" },
      { topic: "For Loop", count: "17 slides", focus: "Iterative tracing, step mechanics, countdown launch analogy" },
      { topic: "Struct (Extra)", count: "8 slides", focus: "Week 7 custom composite types beyond the official 125-page module" },
      { topic: "If-Then", count: "5 slides", focus: "Modulo conditions anchored in odd/even traffic sign rules" },
      { topic: "Else-If", count: "6 slides", focus: "Multi-branch employee performance evaluation in Go" },
      { topic: "Switch-Case", count: "10 slides", focus: "When multi-condition if-else beats case matching, plus tagless switch" },
      { topic: "While Loop", count: "11 slides", focus: "Bridging from fixed for bounds to unknown iteration counts" },
      { topic: "Repeat-Until", count: "10 slides", focus: "Post-test loop simulation using Go 'for done := false; !done;'" },
    ],
    slides: [
      {
        src: "../../assets/lab-assistant/slide-01-data-types.png",
        title: "Data Types in Go",
        count: "5 slides",
        caption: "Slide 1/5: Integer bit-width table mapped directly to Go types with concise plain-language takeaway.",
      },
      {
        src: "../../assets/lab-assistant/slide-02-for-loop.png",
        title: "For-Loop Mechanics",
        count: "17 slides",
        caption: "Slide 16/17: Decrementing 'for i := 5; i >= 1; i--' countdown paired with a rocket launch visual.",
      },
      {
        src: "../../assets/lab-assistant/slide-03-struct.png",
        title: "Struct (Week 7 Extra)",
        count: "8 slides",
        caption: "Slide 6/8: Demonstrating field access with dot notation on a custom 'Buku' struct in Go.",
      },
      {
        src: "../../assets/lab-assistant/slide-04-if-then.png",
        title: "If-Then Branching",
        count: "5 slides",
        caption: "Slide 2/5: Mapping modulo 'nomor % 2 == 0' directly to Jakarta odd/even traffic signage.",
      },
      {
        src: "../../assets/lab-assistant/slide-05-else-if.png",
        title: "Else-If Decision Tree",
        count: "6 slides",
        caption: "Slide 4/6: Real employee KPI classification scenario combining '&&' compound conditions.",
      },
      {
        src: "../../assets/lab-assistant/slide-06-switch-case.png",
        title: "Switch-Case Comparison",
        count: "10 slides",
        caption: "Slide 4/10: Side-by-side comparison of multi-condition if/else vs single-value switch.",
      },
      {
        src: "../../assets/lab-assistant/slide-07-while-loop.png",
        title: "Transition to While-Loop",
        count: "11 slides",
        caption: "Slide 5/11: Visual prompt showing why unknown bounds break fixed 'for i := ?; i <= ?; i++' headers.",
      },
      {
        src: "../../assets/lab-assistant/slide-08-repeat-until.png",
        title: "Repeat-Until Pattern in Go",
        count: "10 slides",
        caption: "Slide 8/10: Annotated sentinel loop ('for done:=false; !done;') showing run-first evaluation order.",
      },
    ],
    syllabusBullets: [
      "Official Handbook (Modul Praktikum Alpro 1 IF REG 2627-1, 125 pages): Go setup & I/O, Data Types & Casting, Integer Division & Modulo, For-Loop, Assessments 1 & 2, If-Then, Else-If, Switch-Case, While-Loop, Repeat-Until, Composition, and Sequential Processing.",
      "Session Cadence & Attendance Rule: Weekly 3-hour labs recorded on Presensi & Nilai spreadsheets (Hadir / Lambat / Izin / Sakit / Alpa) enforcing the Informatics Lab 10-minute lateness threshold.",
      "Verified Student Assignment Topics Reviewed: Guided Journals (Konversi Nilai Angka) and Independent Assignments covering geometry kinematics (Roda Sepeda), greedy coin exchange (Mesin Koin), ASCII symbol checks (Simbol Khusus), Switch-Case vehicle lookup (Jenis Kendaraan), and bounded While-Loop delivery loops (Paket).",
    ],
    privacyNote:
      "Privacy note: Raw attendance sheets, student names, NIMs, and individual grades from Presensi & Nilai.xlsx are intentionally withheld from public web hosting. Only aggregate cohort figures, anonymized assignment topics, self-authored slides, and teaching documentation are displayed here.",
  },

  id: {
    backHome: "Kembali ke Portofolio",
    downloadPdf: "Unduh PDF",
    eyebrow: "DETAIL PENGALAMAN · KELAS IF-14-01 · GOLANG",
    title: "Asisten Praktikum Algoritma & Pemrograman 1",
    subtitle:
      "Laboratorium Informatika, Telkom University Purwokerto · September 2026 - Sekarang · Senin 07.30-10.30 WIB",
    secOverview: "Ringkasan",
    secSessions: "Bukti Praktikum",
    secSlides: "Slide Buatan Sendiri",
    secSyllabus: "Silabus & Penilaian",
    openSamplePdf: "Buka PDF Sampel 8 Deck Slide",
    stats: [
      { val: "35 Mahasiswa", lbl: "Kelas IF-14-01 (S1 Informatika)" },
      { val: "16 NIM Genap", lbl: "Mahasiswa yang saya nilai tiap modul" },
      { val: "72 Slide", lbl: "Dari 8 deck Go buatan sendiri" },
      { val: "3 Jam / Minggu", lbl: "Jadwal Senin 07.30-10.30 WIB" },
    ],
    overviewBullets: [
      "Mengajar kelas IF-14-01 (35 mahasiswa S1 Informatika) setiap Senin pagi berdua bersama satu rekan asisten (Atha Muyassar) secara bergantian penuh di setiap sesi.",
      "Menjelaskan konsep dasar bahasa Go (Golang) lewat live coding di VS Code dan penelusuran alur hitungan di papan tulis, lalu mendampingi mahasiswa satu per satu saat code mereka error.",
      "Menyusun sendiri seluruh 8 deck slide materi (total 72 slide) berisi analogi sehari-hari dan potongan code Go yang langsung fokus ke inti logika supaya mudah dicerna mahasiswa baru.",
      "Membagi tugas penilaian secara merata: saya memeriksa dan menilai Tugas Terbimbing maupun Tugas Mandiri untuk 16 mahasiswa NIM genap, sementara rekan saya menilai 19 mahasiswa NIM ganjil.",
    ],
    photos: [
      {
        src: "../../assets/lab-assistant/lab-live-teaching.jpg",
        caption: "Menjelaskan struktur program Go di VS Code bersama kelas IF-14-01 dengan coretan hitung modulo di papan tulis.",
      },
      {
        src: "../../assets/lab-assistant/lab-for-loop.jpg",
        caption: "Live coding soal latihan for-loop Go (go run soal1.go) langsung di layar TV laboratorium.",
      },
      {
        src: "../../assets/lab-assistant/lab-classroom.jpg",
        caption: "Suasana praktikum modul percabangan Go saat mahasiswa mengerjakan latihan didampingi tampilan terminal di depan kelas.",
      },
    ],
    decks: [
      { topic: "Data Types", count: "5 slide", focus: "Tabel tipe int8..int64, uint, float32/64, dan bool dalam Go" },
      { topic: "For Loop", count: "17 slide", focus: "Simulasi iterasi langkah demi langkah dan analogi hitungan mundur roket" },
      { topic: "Struct (Tambahan)", count: "8 slide", focus: "Materi Week 7 tipe data gabungan Go di luar modul resmi 125 halaman" },
      { topic: "If-Then", count: "5 slide", focus: "Kondisi modulo ganjil/genap lewat rambu lalu lintas" },
      { topic: "Else-If", count: "6 slide", focus: "Studi kasus performa karyawan multi-cabang di Go" },
      { topic: "Switch-Case", count: "10 slide", focus: "Beda batas pemakaian if/else banyak syarat dengan switch case" },
      { topic: "While Loop", count: "11 slide", focus: "Jembatan dari batas for yang pasti ke syarat berhenti belum pasti" },
      { topic: "Repeat-Until", count: "10 slide", focus: "Pola jalan dulu baru cek syarat dengan 'for done := false; !done;' di Go" },
    ],
    slides: [
      {
        src: "../../assets/lab-assistant/slide-01-data-types.png",
        title: "Tipe Data di Go",
        count: "5 slide",
        caption: "Slide 1/5: Tabel ukuran bit integer dalam Go beserta rangkuman singkatnya.",
      },
      {
        src: "../../assets/lab-assistant/slide-02-for-loop.png",
        title: "Alur For-Loop",
        count: "17 slide",
        caption: "Slide 16/17: Contoh hitungan mundur 'for i := 5; i >= 1; i--' dengan ilustrasi peluncuran roket.",
      },
      {
        src: "../../assets/lab-assistant/slide-03-struct.png",
        title: "Struct (Materi Tambahan Week 7)",
        count: "8 slide",
        caption: "Slide 6/8: Contoh pengisian field struct 'Buku' dengan tanda titik di Go.",
      },
      {
        src: "../../assets/lab-assistant/slide-04-if-then.png",
        title: "Percabangan If-Then",
        count: "5 slide",
        caption: "Slide 2/5: Pemetaan logika 'nomor % 2 == 0' ke rambu ganjil genap.",
      },
      {
        src: "../../assets/lab-assistant/slide-05-else-if.png",
        title: "Percabangan Else-If",
        count: "6 slide",
        caption: "Slide 4/6: Kasus evaluasi performa karyawan gabungan syarat '&&'.",
      },
      {
        src: "../../assets/lab-assistant/slide-06-switch-case.png",
        title: "Perbandingan Switch-Case",
        count: "10 slide",
        caption: "Slide 4/10: Perbandingan langsung blok if/else majemuk dan switch.",
      },
      {
        src: "../../assets/lab-assistant/slide-07-while-loop.png",
        title: "Transisi ke While-Loop",
        count: "11 slide",
        caption: "Slide 5/11: Pertanyaan pancingan saat batas atas perulangan for belum diketahui.",
      },
      {
        src: "../../assets/lab-assistant/slide-08-repeat-until.png",
        title: "Pola Repeat-Until di Go",
        count: "10 slide",
        caption: "Slide 8/10: Coretan blok 'for done:=false; !done;' untuk menjelaskan alur eksekusi terlebih dulu sebelum cek syarat.",
      },
    ],
    syllabusBullets: [
      "Modul Resmi (Modul Praktikum Alpro 1 IF REG 2627-1, 125 halaman): instalasi dan struktur dasar Go, I/O, Tipe Data & Casting, Integer Division & Modulo, For-Loop, Asesmen 1 & 2, If-Then, Else-If, Switch-Case, While-Loop, Repeat-Until, Komposisi, dan Pemrosesan Sekuensial.",
      "Aturan Sesi & Presensi: pertemuan rutin 3 jam tiap Senin dengan pencatatan status (Hadir / Lambat / Izin / Sakit / Alpa) mengacu aturan toleransi keterlambatan maksimal 10 menit dari Laboratorium Informatika.",
      "Topik Tugas yang Dikoreksi: Jurnal Terbimbing (Konversi Nilai Angka) dan Tugas Mandiri (Roda Sepeda, penukaran koin Mesin Koin, pengecekan ASCII Simbol Khusus, lookup Switch-Case Jenis Kendaraan, dan perulangan batas beban While-Loop Paket).",
    ],
    privacyNote:
      "Catatan privasi: data presensi mentah, nama mahasiswa, NIM, serta nilai individual dari file Presensi & Nilai.xlsx tidak diunggah ke web publik. Halaman ini hanya menampilkan angka agregat kelas, topik soal, slide materi buatan sendiri, dan foto dokumentasi mengajar.",
  },
};

let currentLang = localStorage.getItem("af-lang") === "id" ? "id" : "en";
let lastTriggerEl = null;

function openLightbox(src, caption, triggerEl) {
  lastTriggerEl = triggerEl || null;
  const modal = document.getElementById("lightboxModal");
  const img = document.getElementById("lightboxImg");
  img.src = src;
  img.alt = caption;
  document.getElementById("lightboxCap").textContent = caption;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.getElementById("lightboxCloseBtn").focus();
}

function closeLightbox() {
  const modal = document.getElementById("lightboxModal");
  if (modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastTriggerEl) {
    lastTriggerEl.focus();
    lastTriggerEl = null;
  }
}

function renderLabPage() {
  const t = LAB_CONTENT[currentLang];
  document.documentElement.lang = currentLang;
  document.getElementById("langLabel").textContent = currentLang.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  // Stat strip
  const statStrip = document.getElementById("statStrip");
  statStrip.innerHTML = "";
  t.stats.forEach((s) => {
    const box = document.createElement("div");
    box.className = "stat-box";
    box.innerHTML = `<span class="stat-val">${s.val}</span><span class="stat-lbl">${s.lbl}</span>`;
    statStrip.appendChild(box);
  });

  // Overview bullets
  const ovList = document.getElementById("overviewBullets");
  ovList.innerHTML = "";
  t.overviewBullets.forEach((b) => {
    const li = document.createElement("li");
    li.textContent = b;
    ovList.appendChild(li);
  });

  // Lab photos grid
  const photoGrid = document.getElementById("photoGrid");
  photoGrid.innerHTML = "";
  t.photos.forEach((ph) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "evidence-card";
    btn.innerHTML = `
      <div class="evidence-thumb">
        <img src="${ph.src}" alt="${ph.caption}" loading="lazy" />
      </div>
      <p class="evidence-cap">${ph.caption}</p>
    `;
    btn.addEventListener("click", () => openLightbox(ph.src, ph.caption, btn));
    photoGrid.appendChild(btn);
  });

  // 8-deck inventory table
  const deckTable = document.getElementById("deckTable");
  deckTable.innerHTML = "";
  t.decks.forEach((dk) => {
    const row = document.createElement("div");
    row.className = "deck-row";
    row.innerHTML = `
      <span class="deck-topic">${dk.topic}</span>
      <span class="deck-slides">${dk.count}</span>
      <span class="deck-focus">${dk.focus}</span>
    `;
    deckTable.appendChild(row);
  });

  // Slide preview 2x4 grid
  const slideGrid = document.getElementById("slideGrid");
  slideGrid.innerHTML = "";
  t.slides.forEach((sl) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "evidence-card";
    btn.innerHTML = `
      <div class="evidence-thumb slide-ratio">
        <img src="${sl.src}" alt="${sl.title}" loading="lazy" />
      </div>
      <div class="evidence-cap">
        <div class="slide-meta">
          <span class="slide-title">${sl.title}</span>
          <span class="slide-count">${sl.count}</span>
        </div>
        <span>${sl.caption}</span>
      </div>
    `;
    btn.addEventListener("click", () => openLightbox(sl.src, `${sl.title} (${sl.count}) - ${sl.caption}`, btn));
    slideGrid.appendChild(btn);
  });

  // Syllabus & Grading
  const sylList = document.getElementById("syllabusBullets");
  sylList.innerHTML = "";
  t.syllabusBullets.forEach((b) => {
    const li = document.createElement("li");
    li.textContent = b;
    sylList.appendChild(li);
  });

  document.getElementById("privacyNote").textContent = t.privacyNote;
}

function initLabInteractions() {
  const themeBtn = document.getElementById("themeToggle");
  const syncThemeAria = () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute("aria-pressed", String(isDark));
  };
  syncThemeAria();

  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("af-theme", next);
    syncThemeAria();
  });

  document.getElementById("langToggle").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "id" : "en";
    localStorage.setItem("af-lang", currentLang);
    renderLabPage();
  });

  document.getElementById("lightboxCloseBtn").addEventListener("click", closeLightbox);
  document.getElementById("lightboxModal").addEventListener("click", (e) => {
    if (e.target.id === "lightboxModal") closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

renderLabPage();
initLabInteractions();
