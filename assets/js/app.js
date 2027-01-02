// ระบบส่วนกลาง: Institutional Topbar, Floating Glass Navbar, Footer, สลับภาษา TH/EN, Modal คณาจารย์, Modal อัลบั้มภาพกิจกรรม และ Scroll Reveal
(function () {
  const DATA = window.IE_KSU_DATA;
  const STORAGE_KEY = 'ie_ksu_lang';

  const CAT_LABELS = {
    awards: { th: 'รางวัล ใบ กว. & ความภาคภูมิใจ', en: 'Awards, Licenses & Pride', cls: 'cat-awards' },
    coop: { th: 'สหกิจศึกษา & ดูงานโรงงาน', en: 'Co-op & Industrial Visits', cls: 'cat-coop' },
    academic: { th: 'วิชาการ & มาตรฐานฝีมือแรงงาน', en: 'Academic & Skill Standards', cls: '' },
    service: { th: 'บริการวิชาการ & ชุมชน', en: 'Academic & Community Service', cls: '' },
    student: { th: 'กิจกรรมนักศึกษา & บัณฑิต', en: 'Student Life & Commencement', cls: '' }
  };

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) || 'th';
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
    applyTranslations(lang);
    renderHeader(lang);
    renderFooter(lang);
    if (typeof window.onPageLangChange === 'function') {
      window.onPageLangChange(lang);
    }
    initScrollReveal();
  }

  function applyTranslations(lang) {
    document.querySelectorAll('[data-th]').forEach((el) => {
      const val = lang === 'en' && el.getAttribute('data-en')
        ? el.getAttribute('data-en')
        : el.getAttribute('data-th');
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else {
        el.innerHTML = val;
      }
    });
  }

  function currentPage() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    if (path === '' || path === '/') return 'index.html';
    return path.endsWith('.html') ? path : path + '.html';
  }

  const NAV_ITEMS = [
    { href: 'index.html', th: 'หน้าหลัก', en: 'Home' },
    { href: 'about.html', th: 'เกี่ยวกับสาขา', en: 'About' },
    { href: 'curriculum.html', th: 'หลักสูตร', en: 'Programs' },
    { href: 'faculty.html', th: 'คณาจารย์', en: 'Faculty' },
    { href: 'facilities.html', th: 'ห้องปฏิบัติการ', en: 'Labs' },
    { href: 'student-life.html', th: 'ข่าว & กิจกรรม', en: 'News' },
    { href: 'alumni-coop.html', th: 'ศิษย์เก่า & สหกิจ', en: 'Alumni & Co-op' },
    { href: 'coe-exam.html', th: 'ติวสอบ กว.', en: 'COE Exam' },
    { href: 'downloads.html', th: 'บริการ นศ.', en: 'Student Hub' },
    { href: 'contact.html', th: 'ติดต่อเรา', en: 'Contact' }
  ];

  function renderHeader(lang) {
    const mount = document.getElementById('site-header-mount');
    if (!mount) return;
    const active = currentPage();

    mount.innerHTML = `
      <a class="skip-link" href="#main-content">${lang === 'en' ? 'Skip to content' : 'ข้ามไปยังเนื้อหาหลัก'}</a>
      <div class="topbar">
        <div class="container topbar-inner">
          <div class="topbar-left">
            <span class="topbar-badge">
              <span class="pulse-dot" aria-hidden="true"></span>
              ${lang === 'en' ? 'Accredited by Council of Engineers Thailand (กว.)' : 'หลักสูตรรับรองโดยสภาวิศวกร (สอบใบอนุญาต กว. ได้)'}
            </span>
            <span class="topbar-divider topbar-hide-sm">|</span>
            <span class="topbar-hide-sm">${lang === 'en' ? 'Tuition 10,200 THB/Semester • Kalasin University' : 'ค่าเทอมเหมาจ่าย 10,200 บาท/เทอม • มหาวิทยาลัยกาฬสินธุ์'}</span>
          </div>
          <div class="topbar-right">
            <a class="topbar-link topbar-hide-sm" href="tel:0817995035">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              081-799-5035
            </a>
            <a class="topbar-link topbar-hide-sm" href="${DATA.org.uniUrl}" target="_blank" rel="noopener">KSU.AC.TH ↗</a>
            <button type="button" id="topbar-member-btn" class="topbar-link" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.18);border-radius:999px;padding:3px 11px;cursor:pointer;font-family:var(--font-heading);font-size:0.76rem;color:#fff;">
              👤 ${lang === 'en' ? 'Sign In' : 'สมาชิก'}
            </button>
            <div class="lang-toggle" role="group" aria-label="Language Switcher">
              <button type="button" class="lang-btn ${lang === 'th' ? 'active' : ''}" data-set-lang="th">TH</button>
              <button type="button" class="lang-btn ${lang === 'en' ? 'active' : ''}" data-set-lang="en">EN</button>
            </div>
          </div>
        </div>
      </div>

      <header class="site-header">
        <div class="container navbar">
          <div class="navbar-left">
            <button type="button" class="menu-toggle" id="mobile-menu-btn" aria-label="Toggle Menu" aria-expanded="false">
              <svg class="icon-open" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
              <svg class="icon-close" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" style="display:none;"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
            <a href="index.html" class="brand">
              <div class="brand-crest">
                <img src="assets/images/brand/ie-icon.png" alt="ตราสาขาวิชาวิศวกรรมอุตสาหการ มหาวิทยาลัยกาฬสินธุ์" />
              </div>
              <div class="brand-text">
                <span class="brand-kicker">IE • KSU ENGINEERING</span>
                <span class="brand-title">${lang === 'en' ? 'Industrial Engineering' : 'สาขาวิชาวิศวกรรมอุตสาหการ'}</span>
                <span class="brand-subtitle">${lang === 'en' ? 'Kalasin University' : 'คณะวิศวกรรมศาสตร์ ม.กาฬสินธุ์'}</span>
              </div>
            </a>
          </div>

          <nav class="navbar-center" aria-label="Main Navigation">
            <ul class="nav-menu" id="main-nav-menu">
              ${NAV_ITEMS.map((item) => `
                <li>
                  <a href="${item.href}" class="nav-link ${active === item.href ? 'active' : ''}">
                    ${lang === 'en' ? item.en : item.th}
                  </a>
                </li>
              `).join('')}
            </ul>
          </nav>

          <div class="nav-actions">
            <a href="${DATA.org.admissionUrl}" target="_blank" rel="noopener" class="btn btn-crimson btn-sm nav-apply-btn">
              <span>${lang === 'en' ? 'Apply' : 'สมัครเรียน'}</span>
              <svg class="nav-apply-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </a>
          </div>
        </div>
      </header>
    `;

    mount.querySelectorAll('[data-set-lang]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-set-lang')));
    });

    const memBtn = document.getElementById('topbar-member-btn');
    if (memBtn) {
      const syncMemBtn = () => {
        if (!window.IE_AUTH) return;
        const u = window.IE_AUTH.getUser();
        const p = window.IE_AUTH.getProfile();
        const adm = window.IE_AUTH.isAdmin();
        if (u) {
          const shortName = ((p && p.full_name) || u.email || 'สมาชิก').split(' ')[0].slice(0, 14);
          memBtn.innerHTML = `${adm ? '⚙️' : '👤'} ${shortName}`;
          memBtn.style.background = 'rgba(16, 185, 129, 0.22)';
          memBtn.style.borderColor = 'rgba(52, 211, 153, 0.5)';
        } else {
          memBtn.innerHTML = `👤 ${lang === 'en' ? 'Sign In' : 'สมาชิก'}`;
          memBtn.style.background = 'rgba(255,255,255,0.1)';
          memBtn.style.borderColor = 'rgba(255,255,255,0.18)';
        }
      };
      syncMemBtn();
      memBtn.addEventListener('click', () => {
        if (window.openAuthModal) window.openAuthModal();
      });
      if (window.IE_AUTH && !window.__ieTopbarSubbed) {
        window.__ieTopbarSubbed = true;
        window.IE_AUTH.onChange(() => renderHeader(getLang()));
      }
    }

    const menuBtn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('main-nav-menu');
    if (menuBtn && menu) {
      menuBtn.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        const icOpen = menuBtn.querySelector('.icon-open');
        const icClose = menuBtn.querySelector('.icon-close');
        if (icOpen && icClose) {
          icOpen.style.display = isOpen ? 'none' : 'block';
          icClose.style.display = isOpen ? 'block' : 'none';
        }
      });
    }
  }

  function renderFooter(lang) {
    const mount = document.getElementById('site-footer-mount');
    if (!mount) return;

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="footer-brand-row">
                <img src="assets/images/brand/ie-icon.png" alt="IE KSU Logo" />
                <div>
                  <strong style="color:#fff;font-family:var(--font-heading);font-size:1.05rem;display:block;">
                    ${lang === 'en' ? 'Department of Industrial Engineering' : 'สาขาวิชาวิศวกรรมอุตสาหการ'}
                  </strong>
                  <span style="font-size:0.83rem;color:var(--amber-400);">
                    ${lang === 'en' ? 'Faculty of Engineering, Kalasin University' : 'คณะวิศวกรรมศาสตร์ มหาวิทยาลัยกาฬสินธุ์'}
                  </span>
                </div>
              </div>
              <p style="font-size:0.91rem;line-height:1.72;margin:0 0 18px;">
                ${lang === 'en'
                  ? 'Producing practice-ready Industrial Engineers equipped with modern automation, data analytics, and engineering ethics — accredited by the Council of Engineers Thailand.'
                  : 'มุ่งผลิตวิศวกรอุตสาหการนักปฏิบัติที่ทันสมัย ก้าวทันเทคโนโลยีระบบอัตโนมัติและอุตสาหกรรม 4.0 พร้อมสอบใบอนุญาตประกอบวิชาชีพวิศวกรรมควบคุม (กว.)'}
              </p>
              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <a href="${DATA.org.facebookUrl}" target="_blank" rel="noopener" class="btn btn-outline-light btn-sm">
                  Facebook: IE.KSU ↗
                </a>
                <a href="${DATA.org.uniUrl}" target="_blank" rel="noopener" class="btn btn-outline-light btn-sm">
                  ${lang === 'en' ? 'Kalasin University' : 'ม.กาฬสินธุ์'} ↗
                </a>
              </div>
            </div>

            <div>
              <div class="footer-heading">${lang === 'en' ? 'Academic Programs' : 'หลักสูตรที่เปิดสอน'}</div>
              <ul class="footer-links">
                <li><a href="curriculum.html?track=beng-regular">${lang === 'en' ? 'B.Eng. Regular (3.5 Years)' : 'วศ.บ. วิศวกรรมอุตสาหการ (3.5 ปี - ม.6)'}</a></li>
                <li><a href="curriculum.html?track=beng-transfer">${lang === 'en' ? 'B.Eng. Transfer (2.5 Years)' : 'วศ.บ. วิศวกรรมอุตสาหการ (เทียบโอน ปวส. 2.5 ปี)'}</a></li>
                <li><a href="curriculum.html?track=diploma">${lang === 'en' ? 'High Vocational Diploma (2 Years)' : 'ปวส. เทคนิคอุตสาหกรรม (ช่างกลโรงงาน)'}</a></li>
                <li><a href="${DATA.org.admissionUrl}" target="_blank" rel="noopener">${lang === 'en' ? 'KSU Admission Portal ↗' : 'ระบบรับสมัครนักศึกษา มกส. ↗'}</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-heading">${lang === 'en' ? 'Department Information' : 'ข้อมูลสาขาวิชา'}</div>
              <ul class="footer-links">
                <li><a href="about.html">${lang === 'en' ? 'Vision, Mission & Accreditation' : 'วิสัยทัศน์ พันธกิจ และการรับรอง กว.'}</a></li>
                <li><a href="faculty.html">${lang === 'en' ? 'Faculty & Researchers (11)' : 'ทำเนียบคณาจารย์และงานวิจัย (11 ท่าน)'}</a></li>
                <li><a href="facilities.html">${lang === 'en' ? 'Industrial Laboratories (6)' : 'ห้องปฏิบัติการวิศวกรรม (6 ห้อง)'}</a></li>
                <li><a href="student-life.html">${lang === 'en' ? 'News, Achievements & Activities' : 'ข่าวสาร ผลงาน และกิจกรรมสาขา'}</a></li>
                <li><a href="alumni-coop.html">${lang === 'en' ? 'Alumni Network & Co-op Archive' : 'ทำเนียบศิษย์เก่า & คลังสหกิจศึกษา'}</a></li>
                <li><a href="coe-exam.html">${lang === 'en' ? 'COE License Mock Exam Simulator' : 'ระบบฝึกทำข้อสอบจำลองใบ กว.'}</a></li>
                <li><a href="downloads.html">${lang === 'en' ? 'Student Online Portals & Document Center' : 'ระบบบริการออนไลน์ & ดาวน์โหลดเอกสารนักศึกษา'}</a></li>
              </ul>
            </div>

            <div>
              <div class="footer-heading">${lang === 'en' ? 'Contact Department' : 'ติดต่อสาขาวิชา'}</div>
              <ul class="footer-links" style="gap:12px;">
                <li>
                  <strong style="color:#fff;display:block;font-size:0.83rem;">${lang === 'en' ? 'Building & Labs (City Campus):' : 'อาคารเรียนและปฏิบัติการ (พื้นที่ในเมือง):'}</strong>
                  <span>${lang === 'en' ? DATA.org.contact.buildingAddressEn : DATA.org.contact.buildingAddressTh}</span>
                </li>
                <li>
                  <strong style="color:#fff;">${lang === 'en' ? 'Phone:' : 'โทรศัพท์:'}</strong>
                  <a href="tel:0817995035">081-799-5035</a>, <a href="tel:0885742199">088-574-2199</a>
                </li>
                <li>
                  <strong style="color:#fff;">${lang === 'en' ? 'Email:' : 'อีเมล:'}</strong>
                  <a href="mailto:thaithat.su@ksu.ac.th">thaithat.su@ksu.ac.th</a>, <a href="mailto:engksu@ksu.ac.th">engksu@ksu.ac.th</a>
                </li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ${lang === 'en'
              ? 'Department of Industrial Engineering, Faculty of Engineering, Kalasin University.'
              : 'สาขาวิชาวิศวกรรมอุตสาหการ คณะวิศวกรรมศาสตร์ มหาวิทยาลัยกาฬสินธุ์ สงวนลิขสิทธิ์'}</span>
            <span>${lang === 'en'
              ? 'Official Academic Portal • Council of Engineers Accredited'
              : 'เว็บไซต์ทางการสาขาวิชาวิศวกรรมอุตสาหการ มกส.'}</span>
          </div>
        </div>
      </footer>
    `;
  }

  function ensureModal() {
    let modal = document.getElementById('global-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'global-modal';
      modal.className = 'modal-backdrop';
      document.body.appendChild(modal);
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('open');
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') modal.classList.remove('open');
      });
    }
    return modal;
  }

  // Helper สร้างการ์ดข่าว/กิจกรรม
  window.renderActivityCardHtml = function (act, lang) {
    const catInfo = CAT_LABELS[act.category] || { th: 'กิจกรรมสาขา', en: 'Department News', cls: '' };
    const cover = (act.images && act.images[0]) || 'assets/images/brand/hero.jpg';
    const count = act.images ? act.images.length : 1;
    const dateDisplay = lang === 'en'
      ? (act.date.match(/\((.*?)\)/) ? act.date.match(/\((.*?)\)/)[1] : act.date)
      : act.date.split(' (')[0];

    return `
      <article class="activity-card" onclick="window.openActivityModal('${act.id}')">
        <div class="activity-thumb">
          <img src="${cover}" alt="${act.titleTh}" loading="lazy" />
          <span class="activity-cat-pill ${catInfo.cls}">${lang === 'en' ? catInfo.en : catInfo.th}</span>
          ${count > 1 ? `<span class="activity-photo-count">📷 ${count} ${lang === 'en' ? 'Photos' : 'ภาพ'}</span>` : ''}
        </div>
        <div class="activity-body">
          <div class="activity-date">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            ${dateDisplay}
          </div>
          <h3 class="activity-title">${lang === 'en' ? act.titleEn : act.titleTh}</h3>
          <p class="activity-excerpt">${lang === 'en' ? act.summaryEn : act.summaryTh}</p>
          <span class="activity-more">
            ${lang === 'en' ? 'Read Full Story & Photos →' : 'อ่านรายละเอียดและดูรูปภาพ →'}
          </span>
        </div>
      </article>
    `;
  };

  // Modal สำหรับเปิดอ่านข่าวกิจกรรม + อัลบั้มภาพหลายรูป
  window.openActivityModal = function (id) {
    const list = window.IE_KSU_ACTIVITIES || [];
    const act = list.find((a) => a.id === id);
    if (!act) return;
    const lang = getLang();
    const modal = ensureModal();
    const catInfo = CAT_LABELS[act.category] || { th: 'กิจกรรมสาขา', en: 'Department News' };
    const imgs = act.images && act.images.length ? act.images : ['assets/images/brand/hero.jpg'];
    const dateDisplay = lang === 'en'
      ? (act.date.match(/\((.*?)\)/) ? act.date.match(/\((.*?)\)/)[1] : act.date)
      : act.date.split(' (')[0];

    modal.innerHTML = `
      <div class="modal-dialog modal-lg" role="dialog" aria-modal="true" aria-labelledby="modal-act-title">
        <div class="modal-header">
          <div>
            <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
              <span class="tag tag-gold">${lang === 'en' ? catInfo.en : catInfo.th}</span>
              <span style="font-size:0.84rem;font-weight:600;color:var(--crimson-700);">${dateDisplay}</span>
            </div>
            <h3 id="modal-act-title" style="margin:0;font-size:1.25rem;color:var(--ink-950);line-height:1.38;">
              ${lang === 'en' ? act.titleEn : act.titleTh}
            </h3>
          </div>
          <button type="button" class="modal-close" aria-label="Close" onclick="document.getElementById('global-modal').classList.remove('open')">✕</button>
        </div>
        <div class="modal-body">
          <div class="gallery-stage">
            <img id="modal-gallery-main" src="${imgs[0]}" alt="${act.titleTh}" />
          </div>
          ${imgs.length > 1 ? `
            <div class="gallery-thumbs">
              ${imgs.map((src, i) => `
                <button type="button" class="gallery-thumb-btn ${i === 0 ? 'active' : ''}" data-gsrc="${src}">
                  <img src="${src}" alt="ภาพที่ ${i + 1}" />
                </button>
              `).join('')}
            </div>
          ` : ''}
          <p style="font-size:1rem;line-height:1.82;color:var(--ink-800);margin:0 0 22px;">
            ${lang === 'en' ? act.summaryEn : act.summaryTh}
          </p>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;padding-top:16px;border-top:1px solid var(--border-light);">
            <span style="font-size:0.83rem;color:var(--ink-500);">
              ${lang === 'en' ? 'Source: Official IE KSU Facebook Page' : 'ที่มา: เพจทางการ สาขาวิชาวิศวกรรมอุตสาหการ มหาวิทยาลัยกาฬสินธุ์'}
            </span>
            <a href="${act.postUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">
              ${lang === 'en' ? 'View Original Facebook Post ↗' : 'ดูโพสต์ต้นฉบับบน Facebook ↗'}
            </a>
          </div>
        </div>
      </div>
    `;

    modal.querySelectorAll('.gallery-thumb-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        modal.querySelectorAll('.gallery-thumb-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const stageImg = document.getElementById('modal-gallery-main');
        if (stageImg) stageImg.src = btn.getAttribute('data-gsrc');
      });
    });

    modal.classList.add('open');
  };

  window.openFacultyModal = function (id) {
    const person = DATA.faculty.find((f) => f.id === id);
    if (!person) return;
    const lang = getLang();
    const modal = ensureModal();
    const expertise = lang === 'en' ? person.expertiseEn : person.expertiseTh;

    modal.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-prof-title">
        <div class="modal-header">
          <div style="display:flex;gap:18px;align-items:center;">
            <img src="${person.photo}" alt="${person.nameTh}" style="width:84px;height:98px;object-fit:cover;object-position:top;border-radius:14px;border:2px solid var(--border-light);background:#fff;box-shadow:var(--shadow-xs);" />
            <div>
              <span class="tag tag-gold" style="margin-bottom:6px;display:inline-block;">${lang === 'en' ? person.roleEn : person.roleTh}</span>
              <h3 id="modal-prof-title" style="margin:0 0 2px;font-size:1.25rem;color:var(--ink-950);">${person.nameTh}</h3>
              <div style="font-family:var(--font-en);font-size:0.88rem;color:var(--crimson-700);font-weight:600;">${person.nameEn}</div>
            </div>
          </div>
          <button type="button" class="modal-close" aria-label="Close" onclick="document.getElementById('global-modal').classList.remove('open')">✕</button>
        </div>
        <div class="modal-body">
          <h4 style="font-size:0.96rem;color:var(--ink-950);margin-bottom:10px;">
            ${lang === 'en' ? 'Academic Qualifications' : 'คุณวุฒิการศึกษา'}
          </h4>
          <ul class="check-list" style="margin-bottom:22px;">
            ${person.education.map((ed) => `<li><span>${ed}</span></li>`).join('')}
          </ul>

          <h4 style="font-size:0.96rem;color:var(--ink-950);margin-bottom:10px;">
            ${lang === 'en' ? 'Research & Teaching Expertise' : 'ความเชี่ยวชาญและงานวิจัย'}
          </h4>
          <div class="tag-list" style="margin-top:0;margin-bottom:24px;">
            ${expertise.map((ex) => `<span class="tag">${ex}</span>`).join('')}
            ${person.publications ? `<span class="tag tag-emerald">${lang === 'en' ? `${person.publications}+ Published Works` : `ผลงานตีพิมพ์วิชาการ ${person.publications}+ เรื่อง`}</span>` : ''}
          </div>

          <div style="background:var(--bg-canvas);border:1px solid var(--border-light);border-radius:16px;padding:18px 20px;font-size:0.92rem;">
            <strong style="display:block;color:var(--ink-950);margin-bottom:8px;">
              ${lang === 'en' ? 'Contact & Academic Profiles' : 'ข้อมูลการติดต่อและฐานข้อมูลงานวิจัย'}
            </strong>
            ${person.office ? `<div style="margin-bottom:4px;"><strong>${lang === 'en' ? 'Office:' : 'ห้องทำงาน:'}</strong> ${person.office}</div>` : ''}
            ${person.email ? `<div style="margin-bottom:4px;"><strong>Email:</strong> <a href="mailto:${person.email}" style="color:var(--crimson-700);text-decoration:underline;">${person.email}</a></div>` : ''}
            ${person.phone ? `<div style="margin-bottom:4px;"><strong>${lang === 'en' ? 'Tel:' : 'โทรศัพท์:'}</strong> <a href="tel:${person.phone.replace(/-/g, '')}" style="color:var(--ink-950);font-weight:600;">${person.phone}</a></div>` : ''}
            <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;">
              ${person.scholarUrl ? `<a href="${person.scholarUrl}" target="_blank" rel="noopener" class="btn btn-crimson btn-sm">Google Scholar ↗</a>` : ''}
              ${person.researchGateUrl ? `<a href="${person.researchGateUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm">ResearchGate ↗</a>` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
    modal.classList.add('open');
  };

  function initScrollReveal() {
    const targets = document.querySelectorAll('.card, .program-card, .faculty-card, .lab-card, .activity-card, .bento-feature-main, .message-box, .cta-panel, .roadmap-card');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -20px 0px' });

    targets.forEach((el) => {
      if (!el.classList.contains('is-visible')) {
        el.classList.add('reveal');
        observer.observe(el);
      }
    });
  }

  window.IE_APP = { getLang, setLang, applyTranslations, initScrollReveal };

  // Auto-load central Supabase Auth client & sync cloud news across pages
  async function syncCloudPortalNews() {
    if (!window.IE_KSU_ACTIVITIES || !window.IE_AUTH) return;
    await window.IE_AUTH.ready();
    const sb = window.IE_AUTH.getClient();
    if (!sb) return;
    const { data } = await sb
      .from('portal_news')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false });
    if (Array.isArray(data) && data.length > 0) {
      const staticOnly = window.IE_KSU_ACTIVITIES.filter((a) => !String(a.id).startsWith('news-'));
      const cloudMapped = data.map((row) => ({
        id: 'news-' + row.id,
        isCloudNews: true,
        date: row.date_label,
        category: row.category,
        titleTh: row.title_th,
        titleEn: row.title_en || row.title_th,
        summaryTh: row.summary_th,
        summaryEn: row.summary_en || row.summary_th,
        postUrl: row.post_url || 'https://www.facebook.com/ie.ksu',
        images: Array.isArray(row.images) && row.images.length ? row.images : ['assets/images/brand/hero.jpg']
      }));
      window.IE_KSU_ACTIVITIES = cloudMapped.concat(staticOnly);
      if (typeof window.onPageLangChange === 'function') {
        window.onPageLangChange(getLang());
      }
    }
  }

  const PAGE_TITLE_MAP = {
    '/': 'หน้าหลัก (Home)',
    '/about': 'เกี่ยวกับสาขาวิชา',
    '/curriculum': 'หลักสูตร วศ.บ. & ปวส.',
    '/faculty': 'ทำเนียบคณาจารย์และงานวิจัย',
    '/facilities': 'ห้องปฏิบัติการวิศวกรรม',
    '/student-life': 'ข่าวสาร & กิจกรรมสาขา',
    '/alumni-coop': 'เครือข่ายศิษย์เก่า & สหกิจศึกษา',
    '/coe-exam': 'ระบบฝึกทำข้อสอบจำลองใบ กว.',
    '/downloads': 'ระบบบริการ & ดาวน์โหลดเอกสาร นศ.',
    '/contact': 'ติดต่อสาขาวิชา'
  };

  function getNormalizedPagePath() {
    let raw = (window.location.pathname || '/').toLowerCase();
    raw = raw.replace(/\.html$/, '');
    if (raw === '' || raw === '/index') return '/';
    if (raw.length > 1 && raw.endsWith('/')) raw = raw.slice(0, -1);
    return raw;
  }

  function getOrMakeId(storage, key, prefix) {
    try {
      let v = storage.getItem(key);
      if (!v || v.length < 10) {
        v = prefix + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10);
        storage.setItem(key, v);
      }
      return v;
    } catch (e) {
      return prefix + '_anon_' + Math.random().toString(36).slice(2, 12);
    }
  }

  function detectReferrerSource() {
    try {
      const cached = sessionStorage.getItem('ie_ksu_entry_ref');
      const ref = document.referrer || '';
      if (ref) {
        const host = (new URL(ref).hostname || '').toLowerCase();
        if (!host.includes('ieksu.org') && !host.includes('ie-ksu-portal.vercel.app') && !host.includes('localhost')) {
          let label = 'ลิงก์ภายนอก (' + host.replace(/^www\./, '').slice(0, 40) + ')';
          if (host.includes('facebook.com') || host.includes('fb.com') || host.includes('m.facebook')) label = 'Facebook';
          else if (host.includes('google.')) label = 'Google Search';
          else if (host.includes('ksu.ac.th')) label = 'เว็บไซต์ ม.กาฬสินธุ์ (ksu.ac.th)';
          else if (host.includes('line.me')) label = 'LINE';
          else if (host.includes('tiktok.com') || host.includes('youtube.com') || host.includes('youtu.be')) label = 'YouTube / TikTok';
          else if (host.includes('bing.com') || host.includes('yahoo.com')) label = 'Search Engine';
          sessionStorage.setItem('ie_ksu_entry_ref', label);
          return label;
        }
      }
      if (cached) return cached;
    } catch (e) {}
    return 'เข้าเว็บโดยตรง (Direct)';
  }

  function detectDeviceType() {
    const ua = (navigator.userAgent || '').toLowerCase();
    if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/.test(ua)) return 'tablet';
    if (/mobi|android|iphone|ipod|line\//.test(ua)) return 'mobile';
    return window.innerWidth <= 768 ? 'mobile' : 'desktop';
  }

  async function trackPageView() {
    try {
      const normPath = getNormalizedPagePath();
      if (normPath === '/admin') return;
      const ua = navigator.userAgent || '';
      if (/bot|crawl|spider|slurp|facebookexternalhit|whatsapp|headlesschrome/i.test(ua)) return;

      if (!window.IE_AUTH) return;
      await window.IE_AUTH.ready();
      if (window.IE_AUTH.isAdmin()) return;

      const sb = window.IE_AUTH.getClient();
      if (!sb) return;

      const u = window.IE_AUTH.getUser();
      const uid = u ? u.id : null;
      const dedupKey = 'ie_pv_' + normPath + '_' + (uid || 'anon');
      const now = Date.now();
      try {
        const prevTs = Number(sessionStorage.getItem(dedupKey) || 0);
        if (prevTs && now - prevTs < 180000) return;
        sessionStorage.setItem(dedupKey, String(now));
      } catch (e) {}

      const visitorHash = getOrMakeId(localStorage, 'ie_ksu_vid', 'vid');
      const sessionId = getOrMakeId(sessionStorage, 'ie_ksu_sid', 'sid');

      await sb.from('page_views').insert({
        visitor_hash: visitorHash,
        session_id: sessionId,
        user_id: uid,
        page_path: normPath,
        page_title: PAGE_TITLE_MAP[normPath] || (document.title || normPath).slice(0, 120),
        referrer_source: detectReferrerSource(),
        device_type: detectDeviceType()
      });
    } catch (e) {}
  }

  // Auto-load central Supabase Auth client, sync cloud news & record visitor analytics across pages
  async function bootCloudFeatures() {
    await syncCloudPortalNews();
    trackPageView();
  }

  if (!window.IE_AUTH && !document.getElementById('ie-supabase-client-js')) {
    const sc = document.createElement('script');
    sc.id = 'ie-supabase-client-js';
    sc.src = 'assets/js/supabase-client.js?v=15';
    sc.async = true;
    sc.onload = () => bootCloudFeatures();
    document.head.appendChild(sc);
  } else {
    setTimeout(bootCloudFeatures, 50);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const lang = getLang();
    document.documentElement.lang = lang;
    renderHeader(lang);
    renderFooter(lang);
    applyTranslations(lang);
    if (typeof window.onPageLangChange === 'function') {
      window.onPageLangChange(lang);
    }
    requestAnimationFrame(initScrollReveal);
  });
})();
