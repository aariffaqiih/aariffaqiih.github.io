/* Dedicated Eklipse.gg internship page - verified facts sanitized strictly under company NDA */

const EKLIPSE_CONTENT = {
  en: {
    backHome: "Back to Portfolio",
    downloadPdf: "Download PDF",
    eyebrow: "EKLIPSE.GG · JAKARTA WFO · AUG - SEP 2026",
    title: "AI & Data Optimization Intern",
    subtitle: "Eklipse.gg (AI Gaming Highlight Platform) · Jakarta, Indonesia (WFO) · August 3 - September 3, 2026",
    secOverview: "Overview",
    secTooling: "Data Tooling",
    secEval: "LLM & NLP Eval",
    secDataset: "CV & Datasets",
    secResearch: "Study & SQL",
    openStudyPdf: "Open MLBB Research Deck (14-Page PDF)",
    stats: [
      { val: "3,140", lbl: "Game frames & clips collected" },
      { val: "1,591", lbl: "YOLO frames annotated (3,903 boxes)" },
      { val: "92.00%", lbl: "Manual QA across 150 audio transcripts" },
      { val: "1,609", lbl: "Pro MLBB matches screened (pre-intern)" },
    ],
    overviewBullets: [
      "Worked full-time on-site in Jakarta (23 logged working days across 5 weeks) spanning multimodal training data engineering, LLM benchmarking, computer vision annotation, and anonymized product analytics.",
      "Built the Clip Scraper multi-platform acquisition web app from scratch (5 Python modules, 1,792 lines including unit tests) and customized Eklipse's internal Chrome MV3 frame-capture extension for high-throughput frame sourcing.",
      "Evaluated traditional NLP detectors (fastText, polyglot) alongside 9 LLMs via OpenRouter API on DuckDB-queried Parquet speech transcripts across 6 languages, tracking accuracy, latency, token volume, and inference cost.",
      "Completed an NDA-safe SQL analytics track in Apache Superset (engagement funnel CTEs and automated threshold alerts) plus a 1,609-match Mobile Legends highlight detection study.",
    ],
    tools: [
      {
        title: "Clip Scraper Web App",
        badge: "Self-Built · 1,792 LOC",
        desc: "Multi-tab Python ingestion tool built to automate sourcing gaming clips, creator feeds, and extracted video frames across 6 social platforms without manual link-by-link hunting.",
        items: [
          "Stack: Streamlit, yt-dlp, ThreadPoolExecutor concurrency, OpenCV/FFmpeg frame slicing, and unittest coverage.",
          "4 workflows: channel/profile auto-discovery, manual batch links, local video upload frame extraction, and creator profile scraping (TikTok, YouTube, Twitch, Kick, Instagram, Facebook).",
          "Reliability: canonical URL normalization & deduplication, bounded exponential-backoff retries, and batch ZIP export.",
        ],
      },
      {
        title: "FrameCapturer Chrome Extension",
        badge: "Customized Internal MV3",
        desc: "Extended Eklipse's internal browser frame-capture extension (experimental frame scraper build) on top of Manifest V3 to streamline live playback sampling on YouTube and Twitch.",
        items: [
          "Added interactive popup UI controls (popup.html and popup.js) to start/stop capture and inspect live frame counts.",
          "Upgraded service worker (background.js) with session recording state synchronization and live REC badge counters.",
          "Implemented Windows-safe filename sanitization and canvas frame naming in content.js for error-free batch downloads.",
        ],
      },
    ],
    evalBullets: [
      "Engineered asynchronous Google Colab + DuckDB evaluation pipelines querying Parquet session transcripts filtered across 6 target languages (en, de, fr, pt, es, ru) with checkpoint persistence.",
      "Benchmarked fastText (lid.176.ftz) and polyglot/PyICU baselines against 9 LLMs via OpenRouter API (deepseek-v4-flash-0731, gemini-3.7-flash, gpt-5.6-luna, gpt-oss-120b, hermes-4-70b, llama-3.3-70b-instruct, nemotron-3.5-lightning, ox-alpha, and qwen3.8-27b / qwen3-32b).",
      "Tracked per-model API success rate, prompt/completion token usage, mean latency, and USD cost alongside 150 manually audited transcript segments (25 segments per language).",
    ],
    langChartTitle: "Transcript & Language Detection QA Audit (150 Segments)",
    langChartTotal: "Grand Total: 92.00% (138 / 150)",
    langChartNote:
      "Recurring error modes identified during manual inspection of the 12 mismatched segments: extra boundary words appended, wrong first word, or wrong trailing word in noisy speech.",
    langBars: [
      { code: "EN (en)", pct: 100, detail: "25 / 25" },
      { code: "FR (fr)", pct: 100, detail: "25 / 25" },
      { code: "RU (ru)", pct: 100, detail: "25 / 25" },
      { code: "DE (de)", pct: 92, detail: "23 / 25" },
      { code: "ES (es)", pct: 80, detail: "20 / 25" },
      { code: "PT (pt)", pct: 80, detail: "20 / 25" },
    ],
    diagrams: [
      {
        src: "../../assets/eklipse-gg/diagram-llm-segment-pipeline.png",
        title: "Segment-Level LLM JSON Schema Sketch",
        caption: "Self-drawn pipeline specification decomposing a session into indexed segments to capture per-segment multilingual probability pairs.",
      },
      {
        src: "../../assets/eklipse-gg/diagram-model-consensus-table.png",
        title: "Multi-Model Consensus Triage Design",
        caption: "Sanitized evaluation matrix comparing internal baseline vs 4 external models with agreement ratios (4/4, 3/4, 2/4) and review flags using synthetic placeholders.",
      },
    ],
    datasets: [
      {
        domain: "COD MW4 & Madden 27 (Collection)",
        volume: "3,140 items",
        scope: "Raw visual & clip data gathering across FPS and sports gameplay sessions (Madden 27: 1,904; COD MW4: 1,236).",
      },
      {
        domain: "COD MW4 & Madden 27 (YOLO BBox)",
        volume: "1,591 frames",
        scope: "Labeled bounding boxes using Eklipse's internal annotation tool (3,903 verified boxes stored on disk across kill banners, weapons, scoreboards, and match outcomes).",
      },
      {
        domain: "Highlight Clip Scoring (1-10 Rubric)",
        volume: "1,016+ clips",
        scope: "Scored GTA 5 (637+), Just Chatting (358), and Minecraft (21) clips on a structured 1 (AFK) to 10 (peak viral reaction) rubric.",
      },
      {
        domain: "Memes, Dead-Space & QA Audits",
        volume: "639+ checks",
        scope: "Annotated 379 meme/duplicate samples, 36 dead-space segments, 100+ game-engine consistency checks, and 124 clipper channel audits.",
      },
    ],
    slides: [
      {
        src: "../../assets/eklipse-gg/mlbb-slide-01-cover.png",
        title: "Assessment Study Cover",
        count: "Slide 1/14",
        caption: "Strategic highlight detection research prepared for Eklipse.gg assessment using public Mobile Legends tournament VODs.",
      },
      {
        src: "../../assets/eklipse-gg/mlbb-slide-04-methodology.png",
        title: "Annotation Methodology",
        count: "Slide 4/14",
        caption: "6-stage labeling pipeline: tournament VOD screening, candidate selection, multi-signal annotation, pattern analysis, and AI insight.",
      },
      {
        src: "../../assets/eklipse-gg/mlbb-slide-09-pipeline.png",
        title: "Multimodal Detection Pipeline",
        count: "Slide 9/14",
        caption: "Combines visual scene cues, match game-state context, before/during/after continuity, and audio/action density.",
      },
      {
        src: "../../assets/eklipse-gg/mlbb-slide-12-findings.png",
        title: "Strategic Findings (0.93% Rarity)",
        count: "Slide 12/14",
        caption: "15 rare events (12 Split Push, 3 Backdoor) annotated across 1,609 pro matches using 45 sequential visual frames.",
      },
    ],
    analyticsBullets: [
      "Apache Superset Engagement Funnel (NDA-Anonymized): Authored multi-stage CTE SQL queries distinguishing total sessions vs previewed sessions vs engaged sessions and clip-level interaction conversions across game genres.",
      "Automated Monitoring Alerts & Docs: Configured scheduled SQL Lab anomaly alerts for target gameplay event spikes and documented Superset query logic for internal handover.",
      "Public Assessment Deck Hygiene: Hosted 14 core slides from the pre-internship MLBB research study with Page 15's external spreadsheet link removed.",
    ],
    ndaNote:
      "NDA & Privacy Notice: Internal database credentials, SQL schemas, production table/column names, Superset URLs, production engagement volumes, internal company screenshots, and third-party creator handles/transcripts are strictly withheld. Only self-authored tooling specs, public AI evaluation metrics, synthetic diagrams, and the sanitized public-VOD research study are shown.",
  },

  id: {
    backHome: "Kembali ke Portofolio",
    downloadPdf: "Unduh PDF",
    eyebrow: "EKLIPSE.GG · JAKARTA WFO · AGU - SEP 2026",
    title: "AI & Data Optimization Intern",
    subtitle: "Eklipse.gg (Platform AI Highlight Gaming) · Jakarta, Indonesia (WFO) · 3 Agustus - 3 September 2026",
    secOverview: "Ringkasan",
    secTooling: "Tooling Data",
    secEval: "Evaluasi LLM & NLP",
    secDataset: "Dataset & Anotasi",
    secResearch: "Riset & Analitik SQL",
    openStudyPdf: "Buka PDF Riset MLBB (14 Halaman)",
    stats: [
      { val: "3.140", lbl: "Data frame & klip dikumpulkan" },
      { val: "1.591", lbl: "Frame dianotasi YOLO (3.903 box)" },
      { val: "92,00%", lbl: "Akurasi audit manual 150 segmen" },
      { val: "1.609", lbl: "Laga MLBB dianalisis (pra-magang)" },
    ],
    overviewBullets: [
      "Bekerja WFO di Jakarta selama 5 minggu (23 hari kerja terdokumentasi) meliputi rekayasa dataset pelatihan AI, evaluasi LLM, anotasi computer vision, dan analitik SQL produk yang dianonimkan.",
      "Membangun web app Clip Scraper secara mandiri (5 modul Python, 1.792 baris kode termasuk unit test) serta memodifikasi ekstensi Chrome MV3 internal Eklipse untuk mempercepat pengambilan frame video.",
      "Mengevaluasi library NLP klasik (fastText, polyglot) dan 9 LLM melalui OpenRouter API menggunakan DuckDB pada transkrip Parquet dalam 6 bahasa dengan pelacakan akurasi, latensi, pemakaian token, dan biaya USD.",
      "Menyusun query CTE funnel engagement dan alert otomatis di Apache Superset (disanitasi sesuai NDA), melengkapi studi riset 1.609 pertandingan Mobile Legends pada tahap seleksi magang.",
    ],
    tools: [
      {
        title: "Web App Clip Scraper",
        badge: "Buatan Sendiri · 1.792 Baris",
        desc: "Aplikasi ingest multi-platform buatan sendiri untuk mengotomatisasi pencarian link video, pengunduhan metadata, dan pemotongan frame dari 6 platform sosial tanpa pencarian manual.",
        items: [
          "Stack: Streamlit, yt-dlp, ThreadPoolExecutor paralel, ekstraksi frame OpenCV/FFmpeg, dan pengujian unit dengan unittest.",
          "4 fitur utama: auto-discovery channel, input link batch manual, ekstraksi frame file lokal, dan profiler kreator (TikTok, YouTube, Twitch, Kick, Instagram, Facebook).",
          "Keandalan: normalisasi & deduplikasi URL, mekanisme retry backoff terukur, serta ekspor batch ke arsip ZIP.",
        ],
      },
      {
        title: "Ekstensi Chrome FrameCapturer",
        badge: "Modifikasi Tool Internal MV3",
        desc: "Mengembangkan varian experimental frame scraper dari ekstensi internal Manifest V3 Eklipse untuk mempercepat sampling frame langsung di pemutar YouTube dan Twitch.",
        items: [
          "Menambahkan antarmuka popup interaktif (popup.html & popup.js) untuk kontrol mulai/berhenti rekam serta penghitung frame realtime.",
          "Menyempurnakan service worker (background.js) dengan sinkronisasi status sesi dan badge REC pada ikon ekstensi.",
          "Menambahkan sanitasi nama file aman Windows pada content.js agar unduhan batch tidak gagal akibat karakter ilegal.",
        ],
      },
    ],
    evalBullets: [
      "Membangun pipeline evaluasi asinkron di Google Colab + DuckDB untuk memproses dataset transkrip berformat Parquet lintas 6 bahasa target (en, de, fr, pt, es, ru) dilengkapi sistem checkpoint.",
      "Membandingkan baseline fastText (lid.176.ftz) & polyglot/PyICU dengan 9 LLM di OpenRouter (deepseek-v4-flash-0731, gemini-3.7-flash, gpt-5.6-luna, gpt-oss-120b, hermes-4-70b, llama-3.3-70b-instruct, nemotron-3.5-lightning, ox-alpha, dan qwen3.8-27b / qwen3-32b).",
      "Mencatat tingkat sukses request API, jumlah token prompt/completion, latensi rata-rata, biaya per model, serta melakukan audit manual 150 segmen transkrip (25 segmen per bahasa).",
    ],
    langChartTitle: "Hasil Audit QA Transkrip & Deteksi Bahasa (150 Segmen)",
    langChartTotal: "Total Akurasi: 92,00% (138 / 150)",
    langChartNote:
      "Pola kesalahan yang paling sering muncul pada 12 segmen meleset: penambahan kata ekstra di ujung segmen serta salah pengenalan kata pertama atau kata terakhir pada ucapan cepat.",
    langBars: [
      { code: "EN (en)", pct: 100, detail: "25 / 25" },
      { code: "FR (fr)", pct: 100, detail: "25 / 25" },
      { code: "RU (ru)", pct: 100, detail: "25 / 25" },
      { code: "DE (de)", pct: 92, detail: "23 / 25" },
      { code: "ES (es)", pct: 80, detail: "20 / 25" },
      { code: "PT (pt)", pct: 80, detail: "20 / 25" },
    ],
    diagrams: [
      {
        src: "../../assets/eklipse-gg/diagram-llm-segment-pipeline.png",
        title: "Sketsa Pipeline JSON per Segmen",
        caption: "Rancangan pribadi pemecahan sesi menjadi segmen terindeks agar LLM menghasilkan pasangan bahasa dan persentase probabilitas secara terstruktur.",
      },
      {
        src: "../../assets/eklipse-gg/diagram-model-consensus-table.png",
        title: "Desain Matriks Konsensus Multi-Model",
        caption: "Tabel konseptual perbandingan baseline internal dengan 4 model eksternal (rasio sepakat 4/4, 3/4, 2/4) menggunakan teks placeholder dummy.",
      },
    ],
    datasets: [
      {
        domain: "COD MW4 & Madden 27 (Koleksi Data)",
        volume: "3.140 data",
        scope: "Pengumpulan data visual dan klip dari sesi permainan FPS dan olahraga (Madden 27: 1.904; COD MW4: 1.236).",
      },
      {
        domain: "COD MW4 & Madden 27 (Anotasi YOLO)",
        volume: "1.591 frame",
        scope: "Pelabelan bounding-box memakai tool anotasi internal Eklipse (3.903 kotak objek tersimpan di disk meliputi banner kill, senjata, papan skor, dan akhir ronde).",
      },
      {
        domain: "Skoring Klip Highlight (Skala 1-10)",
        volume: "1.016+ klip",
        scope: "Penilaian manual kualitas momen GTA 5 (637+), Just Chatting (358), dan Minecraft (21) memakai rubrik 1 (AFK) hingga 10 (momen puncak viral).",
      },
      {
        domain: "Meme, Dead-Space & Audit QA",
        volume: "639+ cek",
        scope: "Klasifikasi 379 sampel meme/duplikat, anotasi 36 segmen dead-space, pengecekan manual 100+ sesi game engine, dan identifikasi 124 akun clipper.",
      },
    ],
    slides: [
      {
        src: "../../assets/eklipse-gg/mlbb-slide-01-cover.png",
        title: "Sampul Studi Seleksi Magang",
        count: "Slide 1/14",
        caption: "Riset deteksi highlight strategis yang disusun untuk asesmen Eklipse.gg berbasis VOD turnamen publik Mobile Legends.",
      },
      {
        src: "../../assets/eklipse-gg/mlbb-slide-04-methodology.png",
        title: "Metodologi Anotasi Data",
        count: "Slide 4/14",
        caption: "Alur 6 tahap: penyaringan VOD turnamen, skrining kandidat kejadian, anotasi fitur, kompilasi frame visual, analisis pola, dan insight AI.",
      },
      {
        src: "../../assets/eklipse-gg/mlbb-slide-09-pipeline.png",
        title: "Pipeline Deteksi Multimodal",
        count: "Slide 9/14",
        caption: "Menggabungkan sinyal visual HUD, konteks jalannya pertandingan, kontinuitas before/during/after, serta densitas aksi dan audio.",
      },
      {
        src: "../../assets/eklipse-gg/mlbb-slide-12-findings.png",
        title: "Temuan Kelangkaan (0,93%)",
        count: "Slide 12/14",
        caption: "Hanya 15 kejadian strategis (12 Split Push, 3 Backdoor) ditemukan di 1.609 laga profesional dengan 45 frame berurutan.",
      },
    ],
    analyticsBullets: [
      "Analitik Funnel Engagement di Apache Superset (Sesuai NDA): Menyusun query CTE SQL bertingkat untuk menghitung konversi sesi yang dipreview hingga di-engage serta pemantauan tren per kategori game.",
      "Alert Otomatis & Dokumentasi Superset: Mengatur alert berbasis SQL untuk mendeteksi lonjakan event highlight tertentu serta menyusun dokumentasi alur query internal tim.",
      "Sanitasi Dokumen Studi Publik: Menyertakan 14 slide inti riset pra-magang MLBB dengan menghapus halaman penutup yang memuat tautan spreadsheet eksternal.",
    ],
    ndaNote:
      "Catatan NDA & Privasi: Kredensial database internal, skema & nama tabel/kolom produksi, tautan Superset internal, angka trafik produksi, tangkapan layar dashboard perusahaan, serta handle/transkrip kreator tidak dipublikasikan. Halaman ini hanya menampilkan arsitektur tooling buatan pribadi, angka evaluasi model AI publik, diagram konseptual dummy, dan studi VOD turnamen publik yang telah disanitasi.",
  },
};

let currentLang = localStorage.getItem("af-lang") === "id" ? "id" : "en";

function renderEklipsePage() {
  const t = EKLIPSE_CONTENT[currentLang];
  const { renderI18n, renderStats, renderBullets, openLightbox } = window.SubpageCore;

  renderI18n(t, currentLang);
  renderStats("statStrip", t.stats);
  renderBullets("overviewBullets", t.overviewBullets);

  // Tooling 2-col cards
  const toolingGrid = document.getElementById("toolingGrid");
  toolingGrid.innerHTML = "";
  t.tools.forEach((tool) => {
    const card = document.createElement("article");
    card.className = "arch-card";

    const head = document.createElement("div");
    head.className = "arch-head";
    const h3 = document.createElement("h3");
    h3.className = "arch-title";
    h3.textContent = tool.title;
    const tag = document.createElement("span");
    tag.className = "arch-tag";
    tag.textContent = tool.badge;
    head.append(h3, tag);

    const desc = document.createElement("p");
    desc.className = "arch-desc";
    desc.textContent = tool.desc;

    const ul = document.createElement("ul");
    ul.className = "entry-bullets";
    tool.items.forEach((it) => {
      const li = document.createElement("li");
      li.textContent = it;
      ul.appendChild(li);
    });

    card.append(head, desc, ul);
    toolingGrid.appendChild(card);
  });

  // LLM & NLP Eval bullets
  renderBullets("evalBullets", t.evalBullets);

  // 6-language accuracy visual bars
  const langCard = document.getElementById("langEvalCard");
  langCard.innerHTML = "";

  const lHead = document.createElement("div");
  lHead.className = "lang-eval-head";
  const lTitle = document.createElement("h3");
  lTitle.className = "lang-eval-title";
  lTitle.textContent = t.langChartTitle;
  const lTotal = document.createElement("span");
  lTotal.className = "lang-eval-score";
  lTotal.textContent = t.langChartTotal;
  lHead.append(lTitle, lTotal);

  const lList = document.createElement("div");
  lList.className = "lang-bar-list";
  t.langBars.forEach((b) => {
    const row = document.createElement("div");
    row.className = "lang-bar-row";

    const code = document.createElement("span");
    code.className = "lang-bar-code";
    code.textContent = b.code;

    const track = document.createElement("div");
    track.className = "lang-bar-track";
    const fill = document.createElement("div");
    fill.className = "lang-bar-fill";
    fill.style.width = `${b.pct}%`;
    track.appendChild(fill);

    const pct = document.createElement("span");
    pct.className = "lang-bar-pct";
    pct.textContent = `${b.pct}% (${b.detail})`;

    row.append(code, track, pct);
    lList.appendChild(row);
  });

  const lFoot = document.createElement("p");
  lFoot.className = "lang-eval-foot";
  lFoot.textContent = t.langChartNote;
  langCard.append(lHead, lList, lFoot);

  // Conceptual architecture diagrams
  const diagramGrid = document.getElementById("diagramGrid");
  diagramGrid.innerHTML = "";
  t.diagrams.forEach((dg) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "evidence-card";
    btn.innerHTML = `
      <div class="diagram-thumb">
        <img src="${dg.src}" alt="${dg.title}" loading="lazy" />
      </div>
      <div class="evidence-cap">
        <div class="slide-meta">
          <span class="slide-title">${dg.title}</span>
        </div>
        <span>${dg.caption}</span>
      </div>
    `;
    btn.addEventListener("click", () => openLightbox(dg.src, `${dg.title} - ${dg.caption}`, btn));
    diagramGrid.appendChild(btn);
  });

  // CV & Datasets breakdown rows
  const dsTable = document.getElementById("datasetTable");
  dsTable.innerHTML = "";
  t.datasets.forEach((ds) => {
    const row = document.createElement("div");
    row.className = "deck-row dataset-row";
    row.innerHTML = `
      <span class="deck-topic">${ds.domain}</span>
      <span class="deck-slides">${ds.volume}</span>
      <span class="deck-focus">${ds.scope}</span>
    `;
    dsTable.appendChild(row);
  });

  // MLBB Study slides 2x2 grid
  const studyGrid = document.getElementById("studyGrid");
  studyGrid.innerHTML = "";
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
    studyGrid.appendChild(btn);
  });

  renderBullets("analyticsBullets", t.analyticsBullets);
  document.getElementById("ndaNote").textContent = t.ndaNote;
}

renderEklipsePage();
window.SubpageCore.initControls(
  () => currentLang,
  (next) => { currentLang = next; },
  renderEklipsePage
);
