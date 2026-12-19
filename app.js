(function () {
  "use strict";

  const app        = document.getElementById("app");
  const navLinks   = document.getElementById("navLinks");
  const menuToggle = document.getElementById("menuToggle");
  const modal      = document.getElementById("modal");
  const modalBox   = document.getElementById("modalBox");

  const POLICY_ORDER = ["sports", "academic", "activities", "rules", "legacy"];
  const SECTION_CODES = {
    sports: "P1 : Possible clean & safe",
    academic: "P2 : Possible Smart & Future",
    activities: "P3 : Possible fun & Passion",
    rules: "P4 : Possible Rules & Respect",
    legacy: "P5 : Possible progress",
  };

  const NAV_ORDER = [
    "home",
    "members",
    "policies",
    "contact",
    "sports",
    "academic",
    "activities",
    "rules",
    "legacy",
    "more",
    "report",
  ];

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

  function getOrderedTabs() {
    const map = new Map(TABS.map((t) => [t.id, t]));
    const ordered = NAV_ORDER.map((id) => map.get(id)).filter(Boolean);
    const rest = TABS.filter((t) => !NAV_ORDER.includes(t.id));
    return [...ordered, ...rest];
  }

  function injectSparkleAndMotionStyles() {
    if (document.getElementById("possibleSparkleStyle")) return;
    const style = document.createElement("style");
    style.id = "possibleSparkleStyle";
    style.textContent = `
      #sparkles {
        position: fixed;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 1;
      }

      .wind-breeze {
        position: fixed;
        left: -28%;
        width: 56vw;
        height: 2px;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.5), rgba(250,204,21,0));
        filter: blur(0.6px);
        opacity: 0;
        pointer-events: none;
        will-change: transform, opacity;
        animation: breezeSweep linear infinite;
      }

      @keyframes breezeSweep {
        0% {
          opacity: 0;
          transform: translate3d(0, 0, 0) skewX(-18deg);
        }
        20% {
          opacity: 0.42;
        }
        80% {
          opacity: 0.32;
        }
        100% {
          opacity: 0;
          transform: translate3d(145vw, -24px, 0) skewX(-18deg);
        }
      }

      .sparkle {
        position: fixed;
        width: 7px;
        height: 7px;
        border-radius: 999px;
        background: radial-gradient(circle, #ffffff 0%, #facc15 65%, rgba(250,204,21,0) 100%);
        box-shadow: 0 0 8px rgba(250,204,21,0.75);
        opacity: 0;
        pointer-events: none;
        will-change: transform, opacity;
        animation: sparklePop linear infinite;
      }

      .sparkle.star {
        width: auto;
        height: auto;
        border-radius: 0;
        background: none;
        box-shadow: none;
        color: #facc15;
        font-size: 16px;
        line-height: 1;
        text-shadow: 0 0 10px rgba(250,204,21,0.8), 0 0 16px rgba(255,255,255,0.7);
      }

      .sparkle.star::before {
        content: "✦";
      }

      @keyframes sparklePop {
        0% {
          opacity: 0;
          transform: translate3d(0, 0, 0) scale(0.25) rotate(0deg);
        }
        35% {
          opacity: 0.95;
          transform: translate3d(12px, -8px, 0) scale(1.15) rotate(45deg);
        }
        70% {
          opacity: 0.7;
          transform: translate3d(22px, -14px, 0) scale(0.95) rotate(90deg);
        }
        100% {
          opacity: 0;
          transform: translate3d(30px, -18px, 0) scale(0.2) rotate(130deg);
        }
      }

      #app, .navbar, #footer {
        position: relative;
        z-index: 2;
      }

      .navbar {
        z-index: 1000;
      }

      #modal {
        z-index: 9999;
      }

      @media (max-width: 1024px) {
        #menuToggle {
          display: inline-flex !important;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          width: 44px;
          height: 44px;
          border-radius: 12px;
          background: #ffffff;
          border: 1.5px solid #cde4e6;
          cursor: pointer;
          flex-shrink: 0;
          z-index: 1002;
        }

        #menuToggle span {
          display: block;
          width: 22px;
          height: 2.5px;
          border-radius: 999px;
          background: #0f5c63;
          transition: transform 0.22s ease, opacity 0.22s ease;
        }

        #menuToggle.open span:nth-child(1) {
          transform: translateY(7.5px) rotate(45deg);
        }
        #menuToggle.open span:nth-child(2) {
          opacity: 0;
        }
        #menuToggle.open span:nth-child(3) {
          transform: translateY(-7.5px) rotate(-45deg);
        }

        #navLinks {
          display: none !important;
          position: fixed;
          top: 68px;
          left: 12px;
          right: 12px;
          max-height: calc(100vh - 88px);
          overflow-y: auto;
          flex-direction: column;
          align-items: stretch;
          gap: 6px;
          padding: 12px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.98);
          border: 1.5px solid #cde4e6;
          box-shadow: 0 18px 40px rgba(15, 92, 99, 0.18);
          z-index: 1001;
        }

        #navLinks.open {
          display: flex !important;
        }

        #navLinks li {
          width: 100%;
        }

        #navLinks a {
          display: flex;
          align-items: center;
          width: 100%;
          padding: 12px 16px;
          border-radius: 12px;
          font-size: 1rem;
          font-weight: 600;
          color: #0f5c63;
          text-decoration: none;
          box-sizing: border-box;
        }

        #navLinks a.active {
          background: #e6f4f5;
          color: #0b464b;
        }
      }

      .section-badge, .policy-code {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 5px 14px;
        border-radius: 999px;
        font-size: 0.8rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        color: #0f5c63;
        background: #e6f4f5;
        border: 1px solid #b9dde0;
        margin-bottom: 10px;
        max-width: 100%;
        text-align: center;
      }

      .scroll-reveal {
        opacity: 0;
        transform: translateY(24px) scale(0.985);
        transition:
          opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1),
          transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        will-change: transform, opacity;
      }

      .scroll-reveal.is-visible {
        opacity: 1;
        transform: translateY(0) scale(1);
      }

      .card {
        transition:
          transform 0.28s cubic-bezier(0.22, 1, 0.36, 1),
          box-shadow 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .card:hover {
        transform: translateY(-5px);
      }

      @media (prefers-reduced-motion: reduce) {
        .sparkle, .wind-breeze { display: none !important; }
        .scroll-reveal { opacity: 1; transform: none; transition: none; }
        .card, .card:hover { transition: none; transform: none; }
      }
    `;
    document.head.appendChild(style);
  }

  let revealObserver = null;

  function setupScrollReveal() {
    if (revealObserver) revealObserver.disconnect();

    const targets = app.querySelectorAll(
      ".card, .vote-banner, .section-title, .page-header, .policy-item"
    );

    targets.forEach((el, idx) => {
      el.classList.add("scroll-reveal");
      el.style.transitionDelay = `${Math.min((idx % 4) * 70, 210)}ms`;
    });

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => revealObserver.observe(el));
  }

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

  function pageHeader(title, subtitle = "", badge = "") {
    return `
      <div class="page-header">
        ${badge ? `<span class="section-badge">${badge}</span>` : ""}
        <h1 class="title-gradient">${title}</h1>
        ${subtitle ? `<p>${subtitle}</p>` : ""}
        <div class="gold-divider"><span>✦</span></div>
      </div>`;
  }

  function renderHome() {
    const p = PARTY;
    const policyKeys = ["sports", "academic", "activities", "rules"].filter((k) => POLICIES[k]);
    const quickCards = policyKeys.map((key) => {
      const d = POLICIES[key];
      const code = SECTION_CODES[key] || "";
      return `
        <a href="#${key}" class="card quick-card">
          ${code ? `<span class="policy-code">${code}</span>` : ""}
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

    return pageHeader("สมาชิกพรรค", "ทีมงานที่พร้อมทำให้ทุกอย่างเป็นไปได้") + `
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
    const keys = [
      ...POLICY_ORDER.filter((k) => POLICIES[k]),
      ...Object.keys(POLICIES).filter((k) => !POLICY_ORDER.includes(k)),
    ];
    const cards = keys.map((key) => {
      const d = POLICIES[key];
      const code = SECTION_CODES[key] || "";
      const list = d.items.slice(0, 3).map((it) => `<li>${it.title}</li>`).join("");
      return `
        <article class="card policy-cat">
          ${code ? `<span class="policy-code">${code}</span>` : ""}
          <h3>${d.title}</h3>
          <ul class="check-list">${list}</ul>
          <a href="#${key}" class="btn btn-teal btn-sm">ดูรายละเอียด</a>
        </article>`;
    }).join("");

    return pageHeader("นโยบายของพรรค", POLICY_INTRO) +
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

    return pageHeader(d.title, d.intro, SECTION_CODES[key] || "") +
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

    return pageHeader("ช่องทางติดต่อ", c.intro) + `
      <div class="grid grid-3">${cards}</div>
      ${qrs}`;
  }

  function renderMore() {
    const m = MORE;
    const sections = m.sections.map((s) =>
      `<article class="card"><h3>${s.title}</h3><p style="white-space: pre-line;">${s.text}</p></article>`).join("");

    return pageHeader("เพิ่มเติม", "ข้อมูลอื่น ๆ ของพรรค") + `
      <div class="grid grid-2">${sections}</div>`;
  }

  function renderReport() {
    const r = REPORT_CONFIG;
    const options = r.categories
      .map((cat) => `<option value="${cat}">${cat}</option>`)
      .join("");
    const levelOptions = (r.levels || ["ไม่ระบุ", "ม.ต้น", "ม.ปลาย"])
      .map((lv) => `<option value="${lv}">${lv}</option>`)
      .join("");

    return pageHeader("แจ้งปัญหาโรงเรียน", r.intro) + `
      <div class="card" style="max-width:680px;margin:0 auto;padding:32px;">
        <form id="reportForm" style="display:flex;flex-direction:column;gap:18px;">
          <div style="display:flex;flex-direction:column;gap:6px;">
            <label for="repCategory" style="font-weight:600;color:#0f5c63;">หมวดหมู่ปัญหา *</label>
            <select id="repCategory" required style="padding:12px 14px;border:1.5px solid #cde4e6;border-radius:12px;font-family:inherit;font-size:1rem;background:#fff;outline:none;">
              <option value="" disabled selected>เลือกหมวดหมู่...</option>
              ${options}
            </select>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label for="repLevel" style="font-weight:600;color:#0f5c63;">ระดับชั้น (ไม่ระบุชื่อ)</label>
            <select id="repLevel" style="padding:12px 14px;border:1.5px solid #cde4e6;border-radius:12px;font-family:inherit;font-size:1rem;background:#fff;outline:none;">
              ${levelOptions}
            </select>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label for="repLocation" style="font-weight:600;color:#0f5c63;">สถานที่ / อาคาร / ห้อง</label>
            <input id="repLocation" type="text" placeholder="เช่น ห้องน้ำชายอาคาร 2, โรงอาหาร" style="padding:12px 14px;border:1.5px solid #cde4e6;border-radius:12px;font-family:inherit;font-size:1rem;outline:none;">
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            <label for="repDetail" style="font-weight:600;color:#0f5c63;">รายละเอียดปัญหา / ข้อเสนอแนะ *</label>
            <textarea id="repDetail" rows="5" required placeholder="พิมพ์อธิบายปัญหาที่พบได้เลย..." style="padding:12px 14px;border:1.5px solid #cde4e6;border-radius:12px;font-family:inherit;font-size:1rem;resize:vertical;outline:none;"></textarea>
          </div>

          <button type="submit" id="repSubmitBtn" class="btn btn-teal" style="width:100%;justify-content:center;padding:14px;font-size:1.05rem;margin-top:6px;">
            ส่งเรื่องแจ้งปัญหา
          </button>

          <p id="repStatus" style="text-align:center;font-weight:600;margin:0;min-height:24px;"></p>
        </form>
      </div>`;
  }

  const ROUTES = {
    home: renderHome,
    members: renderMembers,
    policies: renderPolicies,
    contact: renderContact,
    more: renderMore,
    report: renderReport,
  };

  function render() {
    const id = decodeURIComponent(location.hash.replace("#", "")) || "home";
    let html;

    if (ROUTES[id]) html = ROUTES[id]();
    else if (POLICIES[id]) html = renderPolicyPage(id);
    else { location.hash = "home"; return; }

    app.innerHTML = `<div class="page fade-in">${html}</div>`;
    setupScrollReveal();

    navLinks.querySelectorAll("a").forEach((a) =>
      a.classList.toggle("active", a.dataset.id === id));

    const tab = TABS.find((t) => t.id === id);
    document.title = `${tab ? tab.label + " | " : ""}พรรค ${PARTY.name} เบอร์ ${PARTY.number}`;

    closeMenu();
    window.scrollTo(0, 0);
  }

  function buildNav() {
    navLinks.innerHTML = getOrderedTabs().map((t) =>
      `<li><a href="#${t.id}" data-id="${t.id}">${t.label}</a></li>`).join("");
  }

  function ensureMenuBars() {
    if (menuToggle && menuToggle.children.length === 0) {
      menuToggle.innerHTML = "<span></span><span></span><span></span>";
    }
  }

  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
  }

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("open");
  });

  document.addEventListener("click", (e) => {
    if (!navLinks.classList.contains("open")) return;
    if (!e.target.closest("#navLinks") && !e.target.closest("#menuToggle")) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1024) closeMenu();
  });

  app.addEventListener("submit", async (e) => {
    if (e.target.id !== "reportForm") return;
    e.preventDefault();

    const btn = document.getElementById("repSubmitBtn");
    const status = document.getElementById("repStatus");
    const payload = {
      category: document.getElementById("repCategory").value.trim(),
      level: document.getElementById("repLevel").value.trim(),
      location: document.getElementById("repLocation").value.trim(),
      detail: document.getElementById("repDetail").value.trim(),
    };

    if (!REPORT_CONFIG.sheetUrl || REPORT_CONFIG.sheetUrl.includes("วาง_URL")) {
      status.style.color = "#dc2626";
      status.textContent = "กรุณาใส่ลิงก์ Google Apps Script ใน data.js ก่อนใช้งาน";
      return;
    }

    btn.disabled = true;
    btn.textContent = "กำลังส่งข้อมูล...";
    status.textContent = "";

    try {
      await fetch(REPORT_CONFIG.sheetUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      status.style.color = "#0d9488";
      status.textContent = "ส่งเรื่องเรียบร้อยแล้ว ขอบคุณที่ร่วมพัฒนาโรงเรียนครับ ✨";
      e.target.reset();
    } catch (err) {
      status.style.color = "#dc2626";
      status.textContent = "เกิดข้อผิดพลาดในการส่ง กรุณาลองใหม่อีกครั้ง";
    } finally {
      btn.disabled = false;
      btn.textContent = "ส่งเรื่องแจ้งปัญหา";
    }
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
    let wrap = document.getElementById("sparkles");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "sparkles";
      wrap.setAttribute("aria-hidden", "true");
      document.body.prepend(wrap);
    }
    if (wrap.dataset.ready === "1") return;
    wrap.dataset.ready = "1";

    for (let i = 0; i < 4; i++) {
      const breeze = document.createElement("span");
      const dur = 7 + Math.random() * 4;
      breeze.className = "wind-breeze";
      breeze.style.top = `${18 + i * 20 + Math.random() * 5}vh`;
      breeze.style.animationDuration = `${dur}s`;
      breeze.style.animationDelay = `${-(Math.random() * dur)}s`;
      wrap.appendChild(breeze);
    }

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
    injectSparkleAndMotionStyles();
    ensureMenuBars();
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