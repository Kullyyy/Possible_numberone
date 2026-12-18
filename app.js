/* =====================================================================
   app.js — ระบบแสดงผลและสลับแท็บ (Single Page Application)
   ปกติไม่ต้องแก้ไฟล์นี้ ข้อมูลทั้งหมดอยู่ใน data.js
   ===================================================================== */
(function () {
  "use strict";

  const app        = document.getElementById("app");
  const navLinks   = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const modal      = document.getElementById("modal");
  const modalBox   = document.getElementById("modalBox");

  /* ---------- Helpers ---------- */

  // กรอบรูป: ถ้าไม่มีรูปหรือโหลดไม่ได้ จะแสดงกรอบเปล่าแทนอัตโนมัติ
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

  /* ---------- หน้า 1 (หน้าแรก) ---------- */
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

  /* ---------- สมาชิกพรรค ---------- */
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

  /* ---------- นโยบายของพรรค (ภาพรวม) ---------- */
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

  /* ---------- หน้านโยบายแต่ละด้าน ---------- */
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

  /* ---------- ช่องทางติดต่อ ---------- */
  function renderContact() {
    const c = CONTACT;
    const cards = c.channels.map((ch) => `
      <a class="card contact-card" href="${ch.url}" target="_blank" rel="noopener">
        <span class="contact-icon">${ch.icon}</span>
        <h3>${ch.platform}</h3>
        <p>${ch.label}</p>
      </a>`).join("");

    return pageHeader("ช่องทางติดต่อ", c.intro, "📞") + `
      <div class="grid grid-3">${cards}</div>
      ${c.qrImage ? `<div class="card contact-extra" style="justify-content: center;">
        <div class="qr">${photo(c.qrImage, "QR Code", "square")}</div>
      </div>` : ""}`;
  }

  /* ---------- เพิ่มเติม ---------- */
  function renderMore() {
    const m = MORE;
    const sections = m.sections.map((s) =>
      `<article class="card"><h3>${s.title}</h3><p style="white-space: pre-line;">${s.text}</p></article>`).join("");

    return pageHeader("เพิ่มเติม", "ข้อมูลอื่น ๆ ของพรรค", "💡") + `
      <div class="grid grid-2">${sections}</div>`;
  }

  /* ---------- Router: สลับหน้าโดยไม่รีโหลด ---------- */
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

    // ไฮไลต์แท็บที่เลือก
    navLinks.querySelectorAll("a").forEach((a) =>
      a.classList.toggle("active", a.dataset.id === id));

    const tab = TABS.find((t) => t.id === id);
    document.title = `${tab ? tab.label + " | " : ""}พรรค ${PARTY.name} เบอร์ ${PARTY.number}`;

    closeMenu();
    window.scrollTo(0, 0);
  }

  /* ---------- เมนู / มือถือ ---------- */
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

  /* ---------- Event รวม (คลิกในเนื้อหา) ---------- */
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

  /* ---------- ประกายแสงพื้นหลัง ---------- */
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

  /* ---------- เริ่มต้น ---------- */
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