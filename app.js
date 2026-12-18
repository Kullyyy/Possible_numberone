(function () {
  "use strict";

  const app        = document.getElementById("app");
  const navLinks   = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const modal      = document.getElementById("modal");
  const modalBox   = document.getElementById("modalBox");

  const CHANNEL_ICONS = {
    instagram: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" style="display:block;margin:0 auto;">
      <defs>
        <radialGradient id="igGrad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stop-color="#fdf497"/>
          <stop offset="5%" stop-color="#fdf497"/>
          <stop offset="45%" stop-color="#fd5949"/>
          <stop offset="60%" stop-color="#d6249f"/>
          <stop offset="90%" stop-color="#285AEB"/>
        </radialGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="11" fill="url(#igGrad)"/>
      <circle cx="24" cy="24" r="9" fill="none" stroke="#ffffff" stroke-width="3.2"/>
      <circle cx="34.2" cy="13.8" r="2.2" fill="#ffffff"/>
    </svg>`,
    tiktok: `<svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" style="display:block;margin:0 auto;">
      <path fill="#25F4EE" d="M34.2 6h-5.6v24.4a6.2 6.2 0 1 1-6.2-6.2c.7 0 1.4.1 2 .3v-5.7a11.8 11.8 0 0 0-2-.2A11.8 11.8 0 1 0 34.2 30.5V17.4a17.3 17.3 0 0 0 9.8 3v-5.6A11.8 11.8 0 0 1 34.2 6z" transform="translate(-2.2 -1.6)"/>
      <path fill="#FE2C55" d="M36.6 8.4H31v24.4a6.2 6.2 0 1 1-6.2-6.2c.7 0 1.4.1 2 .3v-5.7a11.8 11.8 0 0 0-2-.2A11.8 11.8 0 1 0 36.6 32.9V19.8a17.3 17.3 0 0 0 9.8 3v-5.6a11.8 11.8 0 0 1-9.8-8.8z" transform="translate(1.2 1.2)"/>
      <path fill="#111827" d="M35.4 7.2h-5.6v24.4a6.2 6.2 0 1 1-6.2-6.2c.7 0 1.4.1 2 .3v-5.7a11.8 11.8 0 0 0-2-.2A11.8 11.8 0 1 0 35.4 31.7V18.6a17.3 17.3 0 0 0 9.8 3v-5.6a11.8 11.8 0 0 1-9.8-8.8z"/>
    </svg>`,
  };

  function channelIcon(ch) {
    const key = (ch.platform || "").trim().toLowerCase();
    if (CHANNEL_ICONS[key]) return CHANNEL_ICONS[key];
    return ch.icon || "";
  }

  function photo(src, label = "ใส่รูปภาพ", cls = "") {
    const img = src
      ? `<img src="${src}" alt="${label}" loading="lazy"
           onerror="this.parentElement.classList.add('empty');this.remove();">`
      : "";
    return `
      <div class="photo ${cls} ${src ? "" : "empty"}">
        ${img}
        <span class="photo-placeholder">🖼️<br>${label}</span>
      </div>`;
  }

  function pageHeader(title, subtitle = "", icon = "") {
    return `
      <div class="page-header">
        ${icon ? `<span class="page-icon">${icon}</span>` : ""}
        <h1 class="title-gradient">${title}</h1>
        ${subtitle ? `<p>${subtitle}</p>` : ""}
        <div class="gold-divider"><span>✦</span></div>
      </div>`;
  }

  function renderHome() {
    const p = PARTY;
    const policyKeys = ["academic", "rules", "activities", "sports"].filter((k) => POLICIES[k]);
    const quickCards = policyKeys.map((key) => {
      const d = POLICIES[key];
      return `
        <a href="#${key}" class="card quick-card">
          <span class="quick-icon">${d.icon}</span>
          <h3>${d.title}</h3>
          <p>${d.intro}</p>
          <span class="link-more">ดูนโยบาย →</span>
        </a>`;
    }).join("");

    return `
      <section class="hero">
        <div class="hero-text">
          <div class="hero-logo">
            <div class="logo-ring"></div>
            ${photo(p.logo, "โลโก้พรรค", "circle")}
          </div>
          <p class="hero-kicker">${p.kicker}</p>
          <h1 class="hero-title">พรรค <span class="title-gradient">${p.name}</span></h1>
          <div class="hero-number">
            <span class="num-label">เบอร์</span>
            <span class="num">${p.number}</span>
          </div>
          <p class="hero-slogan">“${p.slogan}”</p>
          <button class="btn btn-gold" id="welcomeBtn">${p.welcomeButton}</button>
        </div>
        <div class="hero-image">
          ${photo(p.heroImage, "รูปกลุ่มสมาชิกพรรค", "portrait")}
        </div>
      </section>

      <section class="card welcome hidden" id="welcomeBox">
        <h2 class="title-gradient">${p.welcomeTitle}</h2>
        <p>${p.welcomeMessage}</p>
        <a href="#members" class="btn btn-teal">รู้จักสมาชิกพรรค</a>
      </section>

      <h2 class="section-title">นโยบาย 4 ด้านของเรา</h2>
      <div class="grid grid-4">${quickCards}</div>

      <section class="vote-banner">
        <h2>เลือก <span>${p.name}</span></h2>
        <div class="vote-num">${p.number}</div>
        <p>กาเบอร์ ${p.number} ให้ทุกอย่างเป็นไปได้ ✨</p>
      </section>`;
  }

  function memberCard(m, i, extraStyle = "") {
    return `
      <article class="card member-card ${m.featured ? "featured" : ""}" data-member="${i}" tabindex="0" style="${extraStyle}">
        ${photo(m.photo, "รูปสมาชิก", "portrait")}
        <span class="chip">${m.position}</span>
        <h3>${m.name}</h3>
        <p class="meta">(${m.nickname}) · ${m.classroom}</p>
        <span class="link-more">ดูประวัติ →</span>
      </article>`;
  }

  function renderMembers() {
    const head = MEMBERS[0] ? memberCard(MEMBERS[0], 0, "width: 100%; max-width: 280px;") : "";
    const deputy = MEMBERS[1] ? memberCard(MEMBERS[1], 1, "width: 100%; max-width: 250px;") : "";
    const rest = MEMBERS.slice(2);
    const hasSingleLast = rest.length % 4 === 1;
    const gridMembers = hasSingleLast ? rest.slice(0, -1) : rest;
    const lastMember = hasSingleLast ? rest[rest.length - 1] : null;
    const restCards = gridMembers.map((m, idx) => memberCard(m, idx + 2)).join("");
    const lastCardHtml = lastMember
      ? `<div style="display: flex; justify-content: center; width: 100%; margin-top: 24px;">
          ${memberCard(lastMember, MEMBERS.length - 1, "width: 100%; max-width: 260px;")}
        </div>`
      : "";

    return pageHeader("สมาชิกพรรค", "ทีมงานที่พร้อมทำให้ทุกอย่างเป็นไปได้", "👥") + `
      <div style="display: flex; flex-direction: column; align-items: center; gap: 28px; margin-bottom: 40px;">
        <div style="display: flex; justify-content: center; width: 100%;">
          ${head}
        </div>
        <div style="display: flex; justify-content: center; width: 100%;">
          ${deputy}
        </div>
      </div>
      <div class="grid grid-members">${restCards}</div>
      ${lastCardHtml}`;
  }

  function openMember(i) {
    const m = MEMBERS[i];
    if (!m) return;
    modalBox.innerHTML = `
      <button class="modal-close" aria-label="ปิด">&times;</button>
      ${photo(m.photo, "รูปสมาชิก", "portrait")}
      <div>
        <span class="chip">${m.position}</span>
        <h2 class="title-gradient">${m.name}</h2>
        <p class="meta">ชื่อเล่น: ${m.nickname} · ${m.classroom}</p>
        <h4>ข้อมูลและช่องทางติดต่อ</h4>
        <p style="white-space: pre-line;">${m.bio}</p>
        ${m.quote ? `<blockquote>คติ: “${m.quote}”</blockquote>` : ""}
      </div>`;
    modal.classList.add("open");
  }

  function closeModal() { modal.classList.remove("open"); }

  function renderPolicies() {
    const cards = Object.keys(POLICIES).map((key) => {
      const d = POLICIES[key];
      const list = d.items.slice(0, 3).map((it) => `<li>${it.title}</li>`).join("");
      return `
        <article class="card policy-cat">
          <span class="quick-icon">${d.icon}</span>
          <h3>${d.title}</h3>
          <ul class="check-list">${list}</ul>
          <a href="#${key}" class="btn btn-teal btn-sm">ดูรายละเอียด</a>
        </article>`;
    }).join("");

    return pageHeader("นโยบายของพรรค", POLICY_INTRO, "🌟") +
      `<div class="grid grid-2">${cards}</div>`;
  }

  function renderPolicyPage(key) {
    const d = POLICIES[key];
    const items = d.items.map((it, i) => `
      <article class="card policy-item">
        <div class="policy-num">${i + 1}</div>
        <div class="policy-body">
          <h3>${it.title}</h3>
          <p>${it.detail}</p>
          ${it.image ? photo(it.image, "รูปประกอบนโยบาย") : ""}
        </div>
      </article>`).join("");

    return pageHeader(d.title, d.intro, d.icon) +
      (d.coverImage ? `<div class="policy-cover">${photo(d.coverImage, "รูปประกอบ" + d.title, "wide")}</div>` : "") +
      `<div class="policy-list">${items}</div>`;
  }

  function renderContact() {
    const c = CONTACT;
    const cards = c.channels.map((ch) => `
      <a class="card contact-card" href="${ch.url}" target="_blank" rel="noopener">
        <span class="contact-icon">${channelIcon(ch)}</span>
        <h3>${ch.platform}</h3>
        <p>${ch.label}</p>
      </a>`).join("");

    const qrList = [
      c.qrImage ? { src: c.qrImage, label: "Instagram" } : null,
      c.tiktokQrImage ? { src: c.tiktokQrImage, label: "TikTok" } : null,
    ].filter(Boolean);

    const qrs = qrList.length
      ? `<div class="card contact-extra" style="display:flex;flex-wrap:wrap;justify-content:center;gap:28px;">
          ${qrList.map((q) => `
            <div style="text-align:center;">
              <div class="qr">${photo(q.src, "QR Code " + q.label, "square")}</div>
              <p style="margin-top:8px;font-weight:600;">${q.label}</p>
            </div>`).join("")}
        </div>`
      : "";

    return pageHeader("ช่องทางติดต่อ", c.intro, "📞") + `
      <div class="grid grid-3">${cards}</div>
      ${qrs}`;
  }

  function renderMore() {
    const m = MORE;
    const sections = m.sections.map((s) =>
      `<article class="card"><h3>${s.title}</h3><p style="white-space: pre-line;">${s.text}</p></article>`).join("");

    return pageHeader("เพิ่มเติม", "ข้อมูลอื่น ๆ ของพรรค", "💡") + `
      <div class="grid grid-2">${sections}</div>`;
  }

  const ROUTES = {
    home: renderHome,
    members: renderMembers,
    policies: renderPolicies,
    contact: renderContact,
    more: renderMore,
  };

  function render() {
    const id = decodeURIComponent(location.hash.replace("#", "")) || "home";
    let html;

    if (ROUTES[id]) html = ROUTES[id]();
    else if (POLICIES[id]) html = renderPolicyPage(id);
    else { location.hash = "home"; return; }

    app.innerHTML = `<div class="page fade-in">${html}</div>`;

    navLinks.querySelectorAll("a").forEach((a) =>
      a.classList.toggle("active", a.dataset.id === id));

    const tab = TABS.find((t) => t.id === id);
    document.title = `${tab ? tab.label + " | " : ""}พรรค ${PARTY.name} เบอร์ ${PARTY.number}`;

    closeMenu();
    window.scrollTo(0, 0);
  }

  function buildNav() {
    navLinks.innerHTML = TABS.map((t) =>
      `<li><a href="#${t.id}" data-id="${t.id}">${t.label}</a></li>`).join("");
  }

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
  }

  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open");
  });

  app.addEventListener("click", (e) => {
    if (e.target.closest("#welcomeBtn")) {
      const box = document.getElementById("welcomeBox");
      box.classList.remove("hidden");
      box.classList.add("pop");
      box.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const card = e.target.closest("[data-member]");
    if (card) openMember(+card.dataset.member);
  });

  app.addEventListener("keydown", (e) => {
    const card = e.target.closest("[data-member]");
    if (card && e.key === "Enter") openMember(+card.dataset.member);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".modal-close")) closeModal();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  function createSparkles(count = 28) {
    const wrap = document.getElementById("sparkles");
    for (let i = 0; i < count; i++) {
      const s = document.createElement("span");
      s.className = "sparkle" + (i % 3 === 0 ? " star" : "");
      s.style.left = Math.random() * 100 + "%";
      s.style.top = Math.random() * 100 + "%";
      s.style.animationDelay = (Math.random() * 5).toFixed(2) + "s";
      s.style.animationDuration = (3 + Math.random() * 3).toFixed(2) + "s";
      wrap.appendChild(s);
    }
  }

  function init() {
    document.getElementById("navLogo").src = PARTY.logo;
    document.getElementById("favicon").href = PARTY.logo;
    document.getElementById("navName").textContent = PARTY.name;
    document.getElementById("navNumber").textContent = "พรรคเบอร์ " + PARTY.number;
    document.getElementById("footer").innerHTML =
      `<p class="footer-slogan">✦ ${PARTY.slogan} ✦</p>`;

    buildNav();
    createSparkles();
    render();
    window.addEventListener("hashchange", render);
  }

  init();
})();