/* ==========================================================================
   Global Immiway Consultancy — Interactive Scripts
   ========================================================================== */

(function () {
  "use strict";

  // 1. Crisp inline SVG flags so flags render uniformly across Windows/macOS/Mobile
  const FLAG_SVGS = {
    uk: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect width="60" height="60" fill="#012169"/><path d="M0 0 L60 60 M60 0 L0 60" stroke="#fff" stroke-width="10"/><path d="M0 0 L60 60 M60 0 L0 60" stroke="#C8102E" stroke-width="5"/><path d="M30 0 V60 M0 30 H60" stroke="#fff" stroke-width="16"/><path d="M30 0 V60 M0 30 H60" stroke="#C8102E" stroke-width="9"/></svg>`,
    ca: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect width="15" height="60" x="0" fill="#D80621"/><rect width="30" height="60" x="15" fill="#fff"/><rect width="15" height="60" x="45" fill="#D80621"/><path d="M30 14 L33 23 L40 21 L36 28 L42 32 L33 34 L34 40 L30 37 L26 40 L27 34 L18 32 L24 28 L20 21 L27 23 Z" fill="#D80621"/></svg>`,
    us: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect width="60" height="60" fill="#fff"/><g fill="#B22234"><rect y="0" width="60" height="5"/><rect y="10" width="60" height="5"/><rect y="20" width="60" height="5"/><rect y="30" width="60" height="5"/><rect y="40" width="60" height="5"/><rect y="50" width="60" height="5"/></g><rect width="28" height="30" fill="#3C3B6E"/><circle cx="7" cy="7" r="1.6" fill="#fff"/><circle cx="14" cy="7" r="1.6" fill="#fff"/><circle cx="21" cy="7" r="1.6" fill="#fff"/><circle cx="10" cy="14" r="1.6" fill="#fff"/><circle cx="18" cy="14" r="1.6" fill="#fff"/><circle cx="7" cy="21" r="1.6" fill="#fff"/><circle cx="14" cy="21" r="1.6" fill="#fff"/><circle cx="21" cy="21" r="1.6" fill="#fff"/></svg>`,
    au: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect width="60" height="60" fill="#00008B"/><rect width="28" height="28" fill="#012169"/><path d="M0 0 L28 28 M28 0 L0 28" stroke="#fff" stroke-width="4"/><path d="M14 0 V28 M0 14 H28" stroke="#fff" stroke-width="6"/><path d="M14 0 V28 M0 14 H28" stroke="#C8102E" stroke-width="3.5"/><circle cx="14" cy="43" r="4" fill="#fff"/><circle cx="44" cy="18" r="2.5" fill="#fff"/><circle cx="50" cy="30" r="2.5" fill="#fff"/><circle cx="40" cy="36" r="2.5" fill="#fff"/><circle cx="46" cy="48" r="3" fill="#fff"/></svg>`,
    nz: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect width="60" height="60" fill="#00247D"/><rect width="28" height="28" fill="#012169"/><path d="M0 0 L28 28 M28 0 L0 28" stroke="#fff" stroke-width="4"/><path d="M14 0 V28 M0 14 H28" stroke="#fff" stroke-width="6"/><path d="M14 0 V28 M0 14 H28" stroke="#C8102E" stroke-width="3.5"/><circle cx="44" cy="16" r="3" fill="#CC142B" stroke="#fff" stroke-width="1"/><circle cx="51" cy="28" r="2.8" fill="#CC142B" stroke="#fff" stroke-width="1"/><circle cx="38" cy="30" r="2.8" fill="#CC142B" stroke="#fff" stroke-width="1"/><circle cx="44" cy="45" r="3.4" fill="#CC142B" stroke="#fff" stroke-width="1"/></svg>`,
    eu: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect width="60" height="60" fill="#003399"/><g fill="#FFCC00"><circle cx="30" cy="12" r="2.2"/><circle cx="39" cy="15" r="2.2"/><circle cx="45" cy="22" r="2.2"/><circle cx="47" cy="30" r="2.2"/><circle cx="45" cy="38" r="2.2"/><circle cx="39" cy="45" r="2.2"/><circle cx="30" cy="48" r="2.2"/><circle cx="21" cy="45" r="2.2"/><circle cx="15" cy="38" r="2.2"/><circle cx="13" cy="30" r="2.2"/><circle cx="15" cy="22" r="2.2"/><circle cx="21" cy="15" r="2.2"/></g></svg>`,
    de: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect y="0" width="60" height="20" fill="#000"/><rect y="20" width="60" height="20" fill="#DD0000"/><rect y="40" width="60" height="20" fill="#FFCE00"/></svg>`,
    fr: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect x="0" width="20" height="60" fill="#0055A4"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#EF4135"/></svg>`,
    it: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect x="0" width="20" height="60" fill="#009246"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#CE2B37"/></svg>`,
    ie: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect x="0" width="20" height="60" fill="#169B62"/><rect x="20" width="20" height="60" fill="#fff"/><rect x="40" width="20" height="60" fill="#FF883E"/></svg>`,
    gr: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect width="60" height="60" fill="#0D5EAF"/><rect y="7" width="60" height="7" fill="#fff"/><rect y="21" width="60" height="7" fill="#fff"/><rect y="35" width="60" height="7" fill="#fff"/><rect y="49" width="60" height="7" fill="#fff"/><rect width="26" height="28" fill="#0D5EAF"/><rect x="10" width="6" height="28" fill="#fff"/><rect y="11" width="26" height="6" fill="#fff"/></svg>`,
    hr: `<svg viewBox="0 0 60 60" width="100%" height="100%"><rect y="0" width="60" height="20" fill="#FF0000"/><rect y="20" width="60" height="20" fill="#fff"/><rect y="40" width="60" height="20" fill="#171796"/><rect x="23" y="21" width="14" height="16" fill="#FF0000" stroke="#fff" stroke-width="1.5"/></svg>`
  };

  function hydrateFlags(root = document) {
    root.querySelectorAll(".svg-flag[data-flag]").forEach((el) => {
      const code = el.getAttribute("data-flag");
      const isLarge = el.classList.contains("lg");
      const size = isLarge ? "100%" : "22px";
      el.style.display = "inline-block";
      el.style.width = size;
      el.style.height = size;
      el.style.borderRadius = "50%";
      el.style.overflow = "hidden";
      el.style.flexShrink = "0";
      el.innerHTML = FLAG_SVGS[code] || FLAG_SVGS.eu;
    });
  }

  // 2. Partnered Universities Data & Tab Renderer
  const UNIVERSITY_DATA = {
    uk: {
      flag: "uk",
      countryName: "UK",
      items: [
        { name: "University of East London", desc: "Admissions, Scholarship & London Campus Guide" },
        { name: "Birmingham City University", desc: "Business, Engineering & Health Programmes" },
        { name: "De Montfort University", desc: "Undergraduate & Postgraduate Intakes 2027" },
        { name: "Middlesex University London", desc: "London Career-Focused Degrees & Visa Support" },
        { name: "Keele University", desc: "Top UK Research Campus & Merit Scholarships" },
        { name: "University of Worcester", desc: "Affordable Tuition & Regional Bursaries" },
        { name: "Canterbury Christ Church University", desc: "Teaching, Healthcare & Business Courses" },
        { name: "Abertay University", desc: "Computing, Cybersecurity & Game Design" },
        { name: "University for the Creative Arts", desc: "Design, Media & Architecture Programmes" }
      ]
    },
    canada: {
      flag: "ca",
      countryName: "Canada",
      items: [
        { name: "University of Toronto", desc: "Top-Ranked Canadian Degrees & Co-op Pathways" },
        { name: "Seneca Polytechnic", desc: "Toronto Diplomas, PG Certificates & SDS Visa" },
        { name: "Humber College", desc: "Career-Ready Applied Degrees in Ontario" },
        { name: "Conestoga College", desc: "IT, Engineering & Business Co-op Programmes" },
        { name: "University of British Columbia", desc: "Research Excellence & Vancouver Campus" },
        { name: "Yorkville University", desc: "Flexible Business & Project Management Degrees" }
      ]
    },
    australia: {
      flag: "au",
      countryName: "Australia",
      items: [
        { name: "Deakin University", desc: "Melbourne & Geelong Campuses • Post-Study Work" },
        { name: "RMIT University", desc: "Technology, Design & Architecture Leaders" },
        { name: "La Trobe University", desc: "Merit Scholarships up to 30% for Indian Students" },
        { name: "Macquarie University", desc: "Sydney Global Business & Data Science Hub" },
        { name: "Griffith University", desc: "Queensland Hospitality, IT & Health Degrees" },
        { name: "University of Wollongong", desc: "Engineering, Nursing & MBA Pathways" }
      ]
    },
    usa: {
      flag: "us",
      countryName: "USA",
      items: [
        { name: "Arizona State University", desc: "STEM-Designated MS & Undergraduate Degrees" },
        { name: "Northeastern University", desc: "Boston Co-op Master's & OPT Career Support" },
        { name: "University of Texas at Dallas", desc: "Computer Science, Analytics & Management" },
        { name: "Pace University New York", desc: "Manhattan Campus & Finance Internships" },
        { name: "University of Illinois Chicago", desc: "Engineering, Data Science & Public Health" },
        { name: "Webster University", desc: "MBA, Cybersecurity & Global Campuses" }
      ]
    },
    europe: {
      flag: "eu",
      countryName: "Europe / Schengen",
      items: [
        { name: "University of Bologna (Italy)", desc: "Low-Tuition European Degrees & Scholarships" },
        { name: "Athens University of Economics", desc: "Greece Study & Schengen Mobility Options" },
        { name: "University of Zagreb (Croatia)", desc: "Medicine, Engineering & Schengen Permits" },
        { name: "Warsaw University of Technology", desc: "Poland Affordable English-Taught Engineering" },
        { name: "Riga Technical University", desc: "Latvia Engineering, Aviation & IT Degrees" },
        { name: "SKEMA Business School", desc: "France Grand Ecole Management & Finance" }
      ]
    },
    nz: {
      flag: "nz",
      countryName: "New Zealand",
      items: [
        { name: "University of Auckland", desc: "New Zealand's #1 Ranked Global University" },
        { name: "AUT (Auckland Univ. of Technology)", desc: "Industry Placements & Applied Sciences" },
        { name: "Massey University", desc: "Aviation, Business, Agri-Tech & Design" },
        { name: "University of Waikato", desc: "Hamilton Campus & Post-Study Work Rights" },
        { name: "Victoria University of Wellington", desc: "Law, Policy, IT & Creative Industries" },
        { name: "University of Canterbury", desc: "Christchurch Engineering & Commerce Hub" }
      ]
    },
    germany: {
      flag: "de",
      countryName: "Germany",
      items: [
        { name: "Technical University of Munich", desc: "Public University • Engineering & AI" },
        { name: "SRH Berlin University", desc: "English-Taught MBA, Data & Supply Chain" },
        { name: "GISMA University of Applied Sciences", desc: "Potsdam/Berlin Business & Tech Programmes" },
        { name: "IU International University", desc: "Flexible Campus & Career Support in Germany" },
        { name: "RWTH Aachen University", desc: "Premier Mechanical & Automotive Engineering" },
        { name: "Arden University Berlin", desc: "Project Management & Healthcare Master's" }
      ]
    },
    ireland: {
      flag: "ie",
      countryName: "Ireland",
      items: [
        { name: "Trinity College Dublin", desc: "Computer Science, Finance & Bio-Sciences" },
        { name: "University College Dublin", desc: "2-Year Stay Back & Tech Hub Advantage" },
        { name: "Dublin Business School", desc: "Affordable MBA, FinTech & Data Analytics" },
        { name: "National College of Ireland", desc: "Cloud Computing, Cybersecurity & HR" },
        { name: "University of Galway", desc: "Biomedical Engineering & Digital Media" },
        { name: "University of Limerick", desc: "Paid Co-op Placements Across Ireland" }
      ]
    }
  };

  function renderUniversityTab(key) {
    const container = document.getElementById("uniTabsContainer");
    const data = UNIVERSITY_DATA[key];
    if (!container || !data) return;

    const cardsHtml = data.items
      .map(
        (uni) => `
      <div class="countries-block-three">
        <div class="inner-box">
          <div class="content-box">
            <div class="title-box">
              <div class="flag"><span class="svg-flag" data-flag="${data.flag}"></span></div>
              <a href="#" class="open-enquiry-modal" data-prefill-country="${data.countryName}" data-prefill-course="${uni.name}">${uni.name}</a>
            </div>
            <p>${uni.desc}</p>
          </div>
          <div class="uni-campus-thumb"><i class="fas fa-university"></i></div>
        </div>
      </div>`
      )
      .join("");

    container.innerHTML = `<div class="uni-grid-3col">${cardsHtml}</div>`;
    hydrateFlags(container);
  }

  function initUniversityTabs() {
    const tabBtns = document.querySelectorAll("#uniTabButtons .tab-btn");
    if (!tabBtns.length) return;
    renderUniversityTab("uk");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active-btn"));
        btn.classList.add("active-btn");
        renderUniversityTab(btn.getAttribute("data-tab"));
      });
    });
  }

  // 3. Reusable Horizontal Carousel Controller
  function initCarousel(trackId, prevId, nextId) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    if (!track || !prevBtn || !nextBtn) return;

    let index = 0;

    function getStepMetrics() {
      const cards = track.children;
      if (!cards.length) return { step: 0, maxIndex: 0 };
      const cardRect = cards[0].getBoundingClientRect();
      const gap = parseFloat(getComputedStyle(track).gap) || 24;
      const viewportWidth = track.parentElement.getBoundingClientRect().width;
      const visibleCount = Math.max(1, Math.round((viewportWidth + gap) / (cardRect.width + gap)));
      const maxIndex = Math.max(0, cards.length - visibleCount);
      return { step: cardRect.width + gap, maxIndex };
    }

    function updatePosition() {
      const { step, maxIndex } = getStepMetrics();
      if (index > maxIndex) index = maxIndex;
      if (index < 0) index = 0;
      track.style.transform = `translateX(-${index * step}px)`;
    }

    prevBtn.addEventListener("click", () => {
      const { maxIndex } = getStepMetrics();
      index = index > 0 ? index - 1 : maxIndex;
      updatePosition();
    });

    nextBtn.addEventListener("click", () => {
      const { maxIndex } = getStepMetrics();
      index = index < maxIndex ? index + 1 : 0;
      updatePosition();
    });

    // Touch swipe support for mobile phones
    let startX = 0;
    let startY = 0;
    track.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length === 1) {
          startX = e.touches[0].clientX;
          startY = e.touches[0].clientY;
        }
      },
      { passive: true }
    );
    track.addEventListener(
      "touchend",
      (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          const { maxIndex } = getStepMetrics();
          index = dx < 0 ? (index < maxIndex ? index + 1 : 0) : (index > 0 ? index - 1 : maxIndex);
          updatePosition();
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", updatePosition);
  }

  // 4. Mobile Drawer Menu
  function initMobileMenu() {
    const openBtn = document.getElementById("mobileMenuOpenBtn");
    const closeBtn = document.getElementById("mobileMenuCloseBtn");
    const menu = document.getElementById("mobileSideMenu");
    const backdrop = document.getElementById("mobileMenuBackdrop");
    if (!openBtn || !menu || !backdrop) return;

    function open() {
      menu.classList.add("show");
      backdrop.classList.add("show");
    }

    function close() {
      menu.classList.remove("show");
      backdrop.classList.remove("show");
    }

    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", close);

    menu.querySelectorAll(".mobile-nav-link, button").forEach((el) => {
      el.addEventListener("click", close);
    });
  }

  // 5. Modals (Enquiry & Visa Score)
  function initModals() {
    const enquiryModalEl = document.getElementById("enquiryModal");
    const visaScoreModalEl = document.getElementById("visaScoreModal");
    const enquiryModal = enquiryModalEl ? new bootstrap.Modal(enquiryModalEl) : null;
    const visaScoreModal = visaScoreModalEl ? new bootstrap.Modal(visaScoreModalEl) : null;

    document.addEventListener("click", (e) => {
      const enqTrigger = e.target.closest(".open-enquiry-modal");
      if (enqTrigger && enquiryModal) {
        e.preventDefault();
        const country = enqTrigger.getAttribute("data-prefill-country") || "";
        const course = enqTrigger.getAttribute("data-prefill-course") || "";
        const countrySel = document.getElementById("modalCountrySelect");
        const courseInp = document.getElementById("modalCourseInput");
        if (countrySel && country) countrySel.value = country;
        if (courseInp && course) courseInp.value = course;
        enquiryModal.show();
        return;
      }

      const vsTrigger = e.target.closest(".open-visa-score-modal");
      if (vsTrigger && visaScoreModal) {
        e.preventDefault();
        visaScoreModal.show();
      }
    });

    // Visa Score Calculator
    const vsForm = document.getElementById("visaScoreForm");
    const vsOut = document.getElementById("visaScoreOutput");
    if (vsForm && vsOut) {
      vsForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const country = document.getElementById("vsCountry").value;
        const type = document.getElementById("vsType").value;
        const score =
          Number(document.getElementById("vsAcademics").value) +
          Number(document.getElementById("vsEnglish").value) +
          Number(document.getElementById("vsFunds").value) +
          Number(document.getElementById("vsHistory").value);

        const label = score >= 85 ? "Strong Approval Profile" : score >= 70 ? "Good Eligibility — Minor Guidance Recommended" : "Needs Expert Profile Structuring";
        const visaText = type === "study" ? "Study Visa" : type === "tourist" ? "Tourist Visa" : "Visitor Visa";
        const waMsg = encodeURIComponent(
          `Hello Global Immiway Consultancy, I checked my ${visaText} Score for ${country} (${score}/100). I would like a free profile assessment.`
        );

        vsOut.style.display = "block";
        vsOut.innerHTML = `
          <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
            <h5 class="mb-0 fw-bold" style="color:#1a519e;">Estimated Score: ${score} / 100</h5>
            <span class="badge bg-success fs-6">${label}</span>
          </div>
          <p class="mb-3" style="font-size:14px;">
            Your <strong>${country} (${visaText})</strong> readiness looks promising. Book a free 1-on-1 review with Global Immiway Consultancy (+91 9917612005) to verify your exact documents and university/embassy options.
          </p>
          <a href="https://wa.me/919917612005?text=${waMsg}" target="_blank" rel="noopener" class="moec-theme-btn">
            <i class="fab fa-whatsapp"></i> Send Score to Counsellor on WhatsApp
          </a>
        `;
      });
    }
  }

  // 6. Form Submission Handlers (Inline & Modal)
  function bindCounsellingForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const fd = new FormData(form);
      const name = fd.get("fullName") || "Applicant";
      const country = fd.get("destination") || "Abroad";
      const service = fd.get("visaType") || fd.get("courseInterest") || "Visa & Education Counselling";
      const phone = (fd.get("countryCode") || "") + " " + (fd.get("phone") || "");

      const waText = encodeURIComponent(
        `Hello Global Immiway Consultancy,\nName: ${name}\nPhone: ${phone}\nDestination: ${country}\nInterest: ${service}\nPlease schedule my free counselling call.`
      );

      const box = form.querySelector(".form-feedback");
      if (box) {
        box.style.display = "block";
        box.innerHTML = `
          <div class="alert alert-success mb-0" role="alert">
            <strong>Thank you, ${name}!</strong> Your counselling request for <strong>${country}</strong> has been received. Our counsellor will reach out shortly, or you can connect immediately on WhatsApp:
            <div class="mt-2">
              <a href="https://wa.me/919917612005?text=${waText}" target="_blank" rel="noopener" class="btn btn-sm btn-success fw-semibold">
                <i class="fab fa-whatsapp me-1"></i> Instant Connect (+91 9917612005)
              </a>
            </div>
          </div>
        `;
      }
      form.reset();
    });
  }

  // 7. Back-to-top visibility, Scroll Progress Bar, Scroll Reveal & Stat Counters
  function initScrollHelpers() {
    const btn = document.getElementById("backToTopBtn");
    const progressBar = document.getElementById("scrollProgressBar");
    const header = document.querySelector(".moec-sc-header-section");

    const onScroll = () => {
      const y = window.scrollY;
      if (btn) {
        btn.classList.toggle("visible", y > 360);
      }
      if (header) {
        header.classList.toggle("header-scrolled", y > 20);
      }
      if (progressBar) {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(100, Math.max(0, (y / scrollable) * 100)) : 0;
        progressBar.style.width = `${pct}%`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function animateStatCounter(el) {
    const target = Number(el.getAttribute("data-target"));
    const suffix = el.getAttribute("data-suffix") || "";
    if (!target || el.dataset.animated === "1") return;
    el.dataset.animated = "1";

    const useCompactK = target >= 1000 && el.textContent.trim().toUpperCase().includes("K");
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      if (useCompactK) {
        const kVal = current >= 1000 ? `${(current / 1000).toFixed(current % 1000 === 0 ? 0 : 1)}K` : String(current);
        el.textContent = `${kVal}${suffix}`;
      } else {
        el.textContent = `${current}${suffix}`;
      }
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  function initScrollAnimations() {
    const revealGroups = [
      { selector: ".moec-sc-feature-block-one", stagger: true },
      { selector: ".stat-card-mini", stagger: true, effect: "reveal-scale" },
      { selector: ".about-img-wrapper", effect: "reveal-left" },
      { selector: ".moec-sc-about-section .moec-sc-content-box", effect: "reveal-right" },
      { selector: ".moec-sc-education-section .content-box", effect: "reveal-left" },
      { selector: ".education-visual-card", effect: "reveal-right" },
      { selector: ".sec-title", stagger: false },
      { selector: ".enquiry-section .form-card", effect: "reveal-scale" },
      { selector: ".sc-cta-banner-main .row > div", stagger: true },
      { selector: ".why-choose-us .feature-block", stagger: true },
      { selector: ".coaching-block-two", stagger: true },
      { selector: ".social-stat-card", stagger: true },
      { selector: ".moec-faq-wrapper .accordion-item", stagger: true },
      { selector: ".moec-footer-wrapper .row > div", stagger: true }
    ];

    const targets = [];
    revealGroups.forEach(({ selector, stagger, effect }) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.classList.add("reveal-on-scroll");
        if (effect) el.classList.add(effect);
        if (stagger) {
          const delayClass = `reveal-delay-${(idx % 5) + 1}`;
          el.classList.add(delayClass);
        }
        targets.push(el);
      });
    });

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            const statNum = entry.target.querySelector(".stat-num[data-target]");
            if (statNum) animateStatCounter(statNum);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initHeroVideo() {
    const video = document.getElementById("heroBgVideo");
    if (!video) return;
    video.muted = true;
    video.playsInline = true;
    const tryPlay = () => {
      const p = video.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {});
      }
    };
    tryPlay();
    document.addEventListener("touchstart", tryPlay, { once: true, passive: true });
  }

  // Initialize everything once DOM is ready
  document.addEventListener("DOMContentLoaded", () => {
    initHeroVideo();
    hydrateFlags(document);
    initUniversityTabs();
    initCarousel("servicesTrack", "servicesPrev", "servicesNext");
    initCarousel("coursesTrack", "coursesPrev", "coursesNext");
    initCarousel("visaTrack", "visaPrev", "visaNext");
    initCarousel("testimonialsTrack", "testiPrev", "testiNext");
    initMobileMenu();
    initModals();
    bindCounsellingForm("mainCounsellingForm");
    bindCounsellingForm("modalCounsellingForm");
    initScrollHelpers();
    initScrollAnimations();
  });
})();
