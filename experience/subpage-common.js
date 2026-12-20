/* Shared subpage helpers for theme, EN/ID language switch, common grids, and modal lightbox */

(function () {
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
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTriggerEl) {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  function renderI18n(dict, lang) {
    document.documentElement.lang = lang;
    const label = document.getElementById("langLabel");
    if (label) label.textContent = lang.toUpperCase();
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });
  }

  function renderStats(containerId, stats) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    wrap.innerHTML = "";
    stats.forEach((s) => {
      const box = document.createElement("div");
      box.className = "stat-box";
      const val = document.createElement("span");
      val.className = "stat-val";
      val.textContent = s.val;
      const lbl = document.createElement("span");
      lbl.className = "stat-lbl";
      lbl.textContent = s.lbl;
      box.append(val, lbl);
      wrap.appendChild(box);
    });
  }

  function renderBullets(containerId, bullets) {
    const list = document.getElementById(containerId);
    if (!list) return;
    list.innerHTML = "";
    bullets.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      list.appendChild(li);
    });
  }

  function renderArchCards(containerId, cards) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = "";
    cards.forEach((c) => {
      const card = document.createElement("article");
      card.className = "arch-card";
      const head = document.createElement("div");
      head.className = "arch-head";
      const h3 = document.createElement("h3");
      h3.className = "arch-title";
      h3.textContent = c.title;
      const tag = document.createElement("span");
      tag.className = "arch-tag";
      tag.textContent = c.badge;
      head.append(h3, tag);

      const desc = document.createElement("p");
      desc.className = "arch-desc";
      desc.textContent = c.desc;

      const ul = document.createElement("ul");
      ul.className = "entry-bullets";
      c.items.forEach((it) => {
        const li = document.createElement("li");
        li.textContent = it;
        ul.appendChild(li);
      });
      card.append(head, desc, ul);
      grid.appendChild(card);
    });
  }

  function renderDatasetRows(containerId, rows) {
    const table = document.getElementById(containerId);
    if (!table) return;
    table.innerHTML = "";
    rows.forEach((r) => {
      const row = document.createElement("div");
      row.className = "deck-row dataset-row";
      row.innerHTML = `
        <span class="deck-topic">${r.domain}</span>
        <span class="deck-slides">${r.volume}</span>
        <span class="deck-focus">${r.scope}</span>
      `;
      table.appendChild(row);
    });
  }

  function initControls(getLang, setLang, onRender) {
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
      const next = getLang() === "en" ? "id" : "en";
      setLang(next);
      localStorage.setItem("af-lang", next);
      onRender();
    });

    document.getElementById("lightboxCloseBtn").addEventListener("click", closeLightbox);
    document.getElementById("lightboxModal").addEventListener("click", (e) => {
      if (e.target.id === "lightboxModal") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  window.SubpageCore = {
    openLightbox,
    closeLightbox,
    renderI18n,
    renderStats,
    renderBullets,
    renderArchCards,
    renderDatasetRows,
    initControls,
  };
})();
