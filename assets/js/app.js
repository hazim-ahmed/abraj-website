/**
 * المنطق المشترك للموقع التعريفي — شركة أبراج الرفاهية القابضة
 * الهيدر، الفوتر، تبديل اللغة (AR/EN)، قائمة الجوال، زر الواتساب العائم، وحركات الظهور.
 */
(function () {
  const COMPANY = {
    nameAr: 'أبراج الرفاهية القابضة',
    nameEn: 'Luxury Towers Holding',
    subAr: 'للتطوير العقاري',
    subEn: 'Real Estate Development',
    cr: '7052082968',
    phoneRaw: '+966539871839',
    phoneDisplay: '+966 53 987 1839',
    whatsappUrl: 'https://wa.me/966539871839',
    email: 'abraj.l.h.c@gmail.com',
    addressAr: 'جدة — حي الواحة — الرمز البريدي 23354',
    addressEn: 'Jeddah — Al-Wahah District — 23354',
    mapUrl: 'https://maps.app.goo.gl/9WicjHifZ52smMec8',
    xHandle: '@abraj_alrafahia',
    xUrl: 'https://x.com/abraj_alrafahia',
  };

  window.SITE_COMPANY = COMPANY;

  const I18N_BASE = {
    ar: {
      navHome: 'الرئيسية',
      navAbout: 'من نحن',
      navProjects: 'المشاريع',
      navServices: 'الخدمات',
      navContact: 'تواصل معنا',
      navCta: 'احجز استشارة',
      langSwitch: 'EN',
      langAria: 'Switch to English',
      menuOpen: 'فتح القائمة',
      menuClose: 'إغلاق القائمة',
      footerDesc: 'شركة تطوير عقاري سعودية رائدة في مدينة جدة، نطوّر مشاريع سكنية تجمع بين جودة البناء والتصميم المعماري الحديث.',
      footerQuick: 'روابط سريعة',
      footerProjects: 'أبرز المشاريع',
      footerContact: 'تواصل معنا',
      footerNewsletterTitle: 'اشترك في التحديثات',
      footerEmailPlaceholder: 'البريد الإلكتروني للنشرات البريدية',
      footerSubscribe: 'اشترك',
      footerRights: '© 2026 شركة أبراج الرفاهية القابضة. جميع الحقوق محفوظة.',
      footerCr: 'السجل التجاري: 7052082968 | رخصة فال: [يُستكمل]',
      whatsappLabel: 'تواصل عبر واتساب',
      viewDetails: 'عرض التفاصيل',
      unitsLabel: 'وحدة',
      floorsLabel: 'أدوار وملحق',
      areaLabel: 'المساحة',
      sqm: 'م²',
    },
    en: {
      navHome: 'Home',
      navAbout: 'About Us',
      navProjects: 'Projects',
      navServices: 'Services',
      navContact: 'Contact',
      navCta: 'Book Consultation',
      langSwitch: 'عربي',
      langAria: 'التبديل إلى العربية',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      footerDesc: 'A Saudi real estate development company based in Jeddah, delivering residential projects with certified engineering quality and refined architecture.',
      footerQuick: 'Quick Links',
      footerProjects: 'Featured Projects',
      footerContact: 'Contact Us',
      footerNewsletterTitle: 'Updates',
      footerEmailPlaceholder: 'Email for project updates',
      footerSubscribe: 'Subscribe',
      footerRights: '© 2026 Luxury Towers Holding Company. All rights reserved.',
      footerCr: 'C.R: 7052082968 | FAL License: [To be added]',
      whatsappLabel: 'Chat on WhatsApp',
      viewDetails: 'View Details',
      unitsLabel: 'Units',
      floorsLabel: 'Floors + Annex',
      areaLabel: 'Area',
      sqm: 'm²',
    },
  };

  window.getSiteLang = function () {
    return localStorage.getItem('abraj_lang') === 'en' ? 'en' : 'ar';
  };

  window.t = function (key, pageDict) {
    const lang = window.getSiteLang();
    if (pageDict && pageDict[lang] && pageDict[lang][key] !== undefined) {
      return pageDict[lang][key];
    }
    return (I18N_BASE[lang] && I18N_BASE[lang][key]) || key;
  };

  function getActivePage() {
    const p = location.pathname.split('/').pop() || 'index.html';
    return p === '' ? 'index.html' : p;
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;

    const lang = window.getSiteLang();
    const isHome = getActivePage() === 'index.html';
    const active = getActivePage();

    const links = [
      { href: 'index.html', key: 'navHome' },
      { href: 'about.html', key: 'navAbout' },
      { href: 'projects.html', key: 'navProjects' },
      { href: 'services.html', key: 'navServices' },
      { href: 'contact.html', key: 'navContact' },
    ];

    header.className = `fixed top-0 inset-x-0 z-50 transition-colors duration-surface-enter ease-surface-enter ${
      isHome ? 'bg-transparent text-surface' : 'bg-deep-navy text-surface border-b border-border-navy'
    }`;

    header.innerHTML = `
      <div class="max-w-[1440px] mx-auto px-gutter-lg xl:px-page-margin h-[88px] flex items-center justify-between gap-gutter-lg">
        <a href="index.html" class="inline-flex items-center gap-gutter-sm min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-sand rounded">
          <img src="assets/images/logo.webp" alt="${lang === 'ar' ? COMPANY.nameAr : COMPANY.nameEn}" class="h-11 w-auto object-contain bg-surface/95 p-1 rounded shrink-0" width="44" height="44" />
          <div class="flex flex-col">
            <span class="font-headline text-label-lg leading-none">${lang === 'ar' ? COMPANY.nameAr : COMPANY.nameEn}</span>
            <span class="font-label text-label-sm text-warm-sand leading-tight mt-0.5">${lang === 'ar' ? COMPANY.subAr : COMPANY.subEn}</span>
          </div>
        </a>

        <nav aria-label="${lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'}" class="hidden lg:flex items-center gap-gutter-xl">
          ${links
            .map((l) => {
              const isCur = active === l.href || (active === 'project.html' && l.href === 'projects.html');
              return `<a href="${l.href}" class="inline-flex items-center min-h-[44px] font-label text-label-lg transition-colors duration-state-change ${
                isCur ? 'text-warm-sand border-b-2 border-warm-sand' : 'hover:text-warm-sand'
              }" data-i18n="${l.key}">${window.t(l.key)}</a>`;
            })
            .join('')}
        </nav>

        <div class="flex items-center gap-gutter-md">
          <button id="lang-toggle-btn" type="button" aria-label="${window.t('langAria')}"
            class="touch-target inline-flex items-center justify-center px-3 font-metric text-label-en border border-surface/30 hover:border-warm-sand hover:text-warm-sand rounded transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-sand">
            ${window.t('langSwitch')}
          </button>
          <a href="contact.html"
            class="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 bg-warm-sand text-on-warm-sand font-label text-label-lg rounded hover:bg-warm-sand/90 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-sand"
            data-i18n="navCta">${window.t('navCta')}</a>
          <button id="mobile-menu-btn" type="button" aria-label="${window.t('menuOpen')}" aria-expanded="false"
            class="lg:hidden touch-target inline-flex items-center justify-center p-2 border border-surface/30 rounded hover:border-warm-sand hover:text-warm-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-sand">
            <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- قائمة الجوال -->
      <div id="mobile-drawer" hidden class="lg:hidden bg-deep-navy border-t border-border-navy px-gutter-lg py-gutter-lg">
        <nav class="flex flex-col gap-2">
          ${links
            .map((l) => {
              const isCur = active === l.href;
              return `<a href="${l.href}" class="flex items-center min-h-[44px] px-3 rounded font-label text-label-lg ${
                isCur ? 'bg-navy-elevated text-warm-sand' : 'text-surface hover:bg-navy-elevated'
              }" data-i18n="${l.key}">${window.t(l.key)}</a>`;
            })
            .join('')}
          <a href="contact.html" class="mt-2 flex items-center justify-center min-h-[44px] bg-warm-sand text-on-warm-sand font-label text-label-lg rounded" data-i18n="navCta">
            ${window.t('navCta')}
          </a>
        </nav>
      </div>
    `;

    // Scroll behavior on Home
    if (isHome) {
      const onScroll = () => {
        if (window.scrollY > 40) {
          header.classList.remove('bg-transparent');
          header.classList.add('bg-deep-navy', 'border-b', 'border-border-navy');
        } else {
          header.classList.add('bg-transparent');
          header.classList.remove('bg-deep-navy', 'border-b', 'border-border-navy');
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    const menuBtn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (menuBtn && drawer) {
      menuBtn.addEventListener('click', () => {
        const isHidden = drawer.hasAttribute('hidden');
        if (isHidden) {
          drawer.removeAttribute('hidden');
          menuBtn.setAttribute('aria-expanded', 'true');
        } else {
          drawer.setAttribute('hidden', '');
          menuBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        const next = window.getSiteLang() === 'ar' ? 'en' : 'ar';
        localStorage.setItem('abraj_lang', next);
        window.applySiteLanguage();
      });
    }
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const lang = window.getSiteLang();
    footer.className = 'bg-deep-navy text-on-deep-navy border-t border-border-navy';
    footer.innerHTML = `
      <div class="max-w-[1440px] mx-auto px-gutter-lg xl:px-page-margin py-gutter-3xl">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-gutter-2xl border-b border-border-navy">
          <div>
            <div class="flex items-center gap-gutter-sm mb-gutter-md">
              <img src="assets/images/logo.webp" alt="${lang === 'ar' ? COMPANY.nameAr : COMPANY.nameEn}" class="h-10 w-auto bg-surface/95 p-1 rounded" width="40" height="40" loading="lazy" />
              <div>
                <div class="font-headline text-label-lg">${lang === 'ar' ? COMPANY.nameAr : COMPANY.nameEn}</div>
                <div class="font-label text-label-sm text-warm-sand">${lang === 'ar' ? COMPANY.subAr : COMPANY.subEn}</div>
              </div>
            </div>
            <p class="font-body text-label-sm text-stone-gray leading-relaxed">${window.t('footerDesc')}</p>
            <div class="flex items-center gap-3 mt-gutter-md">
              <a href="${COMPANY.xUrl}" target="_blank" rel="noopener noreferrer" aria-label="X (${COMPANY.xHandle})"
                class="touch-target inline-flex items-center justify-center border border-border-navy rounded hover:border-warm-sand hover:text-warm-sand transition-colors duration-state-change">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4l16 16M20 4L4 20"/></svg>
              </a>
              <a href="${COMPANY.mapUrl}" target="_blank" rel="noopener noreferrer" aria-label="Google Maps"
                class="touch-target inline-flex items-center justify-center border border-border-navy rounded hover:border-warm-sand hover:text-warm-sand transition-colors duration-state-change">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>
              </a>
            </div>
          </div>

          <div>
            <h3 class="font-headline text-label-lg text-warm-sand mb-gutter-md">${window.t('footerQuick')}</h3>
            <ul class="space-y-2 font-body text-label-sm text-stone-gray">
              <li><a href="about.html" class="hover:text-surface transition-colors">${window.t('navAbout')}</a></li>
              <li><a href="projects.html" class="hover:text-surface transition-colors">${window.t('navProjects')}</a></li>
              <li><a href="services.html" class="hover:text-surface transition-colors">${window.t('navServices')}</a></li>
              <li><a href="contact.html" class="hover:text-surface transition-colors">${window.t('navContact')}</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-headline text-label-lg text-warm-sand mb-gutter-md">${window.t('footerProjects')}</h3>
            <ul class="space-y-2 font-body text-label-sm text-stone-gray">
              <li><a href="project.html?id=116" class="hover:text-surface transition-colors">${lang === 'ar' ? 'حي الواحة — مخطط الفهد' : 'Al-Wahah — Al-Fahd Plan'}</a></li>
              <li><a href="project.html?id=117" class="hover:text-surface transition-colors">${lang === 'ar' ? 'حي الياقوت 117 — أبحر الشمالية' : 'Al-Yaqout 117 — North Obhur'}</a></li>
              <li><a href="project.html?id=115" class="hover:text-surface transition-colors">${lang === 'ar' ? 'حي الياقوت 115 — أبحر الشمالية' : 'Al-Yaqout 115 — North Obhur'}</a></li>
              <li><a href="project.html?id=111" class="hover:text-surface transition-colors">${lang === 'ar' ? 'مخطط شمس العروس' : 'Shams Al-Arous Plan'}</a></li>
            </ul>
          </div>

          <div>
            <h3 class="font-headline text-label-lg text-warm-sand mb-gutter-md">${window.t('footerContact')}</h3>
            <ul class="space-y-2 font-body text-label-sm text-stone-gray mb-gutter-md">
              <li><a href="tel:${COMPANY.phoneRaw}" dir="ltr" class="font-metric tabular-nums hover:text-surface transition-colors">${COMPANY.phoneDisplay}</a></li>
              <li><a href="mailto:${COMPANY.email}" class="hover:text-surface transition-colors">${COMPANY.email}</a></li>
              <li>${lang === 'ar' ? COMPANY.addressAr : COMPANY.addressEn}</li>
            </ul>
          </div>
        </div>

        <div class="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-4 font-label text-label-sm text-stone-gray">
          <p>${window.t('footerRights')}</p>
          <p class="tabular-nums">${window.t('footerCr')}</p>
        </div>
      </div>
    `;
  }

  function renderWhatsAppFloat() {
    let btn = document.getElementById('whatsapp-float');
    if (!btn) {
      btn = document.createElement('a');
      btn.id = 'whatsapp-float';
      document.body.appendChild(btn);
    }
    btn.href = COMPANY.whatsappUrl;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.setAttribute('aria-label', window.t('whatsappLabel'));
    btn.className = 'fixed bottom-6 start-6 z-40 w-12 h-12 rounded-full bg-whatsapp text-on-whatsapp flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-sand';
    btn.innerHTML = `<svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.5-5.3A8.5 8.5 0 1 1 21 11.5Z"/><path d="M9.5 8.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c.5.9 1.2 1.6 2.1 2.1l.6-.5c.2-.2.4-.2.6-.1l1.7.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.5-2.6.1-1.5-.5-3.4-2.1-4.3-3.6-.5-1-.3-2.1.1-2.8Z"/></svg>`;
  }

  window.initRevealAnimations = function () {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
  };

  window.applySiteLanguage = function () {
    const lang = window.getSiteLang();
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    renderHeader();
    renderFooter();
    renderWhatsAppFloat();

    if (typeof window.onPageLanguageChange === 'function') {
      window.onPageLanguageChange(lang);
    }

    const pageDict = window.PAGE_I18N || null;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = window.t(key, pageDict);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', window.t(key, pageDict));
    });
    if (pageDict && pageDict[lang] && pageDict[lang].pageTitle) {
      document.title = pageDict[lang].pageTitle;
    }
  };

  let projectsCache = null;
  window.loadProjects = async function () {
    if (projectsCache) return projectsCache;
    const res = await fetch('data/projects.json');
    projectsCache = await res.json();
    return projectsCache;
  };

  window.renderProjectCard = function (p) {
    const lang = window.getSiteLang();
    const isCompleted = p.status === 'completed';
    const badgeClass = isCompleted ? 'bg-deep-navy text-surface' : 'bg-success text-on-success';
    const name = lang === 'ar' ? p.nameAr : p.nameEn;
    const district = lang === 'ar' ? `${p.districtAr}، ${p.cityAr}` : `${p.districtEn}, ${p.cityEn}`;
    const status = lang === 'ar' ? p.statusAr : p.statusEn;
    const availText =
      lang === 'ar'
        ? `${p.availableUnits} متاح من ${p.totalUnits}`
        : `${p.availableUnits} / ${p.totalUnits} Available`;

    return `
      <article class="bg-surface border border-border-subtle rounded overflow-hidden card-hover-shadow flex flex-col group">
        <a href="project.html?id=${encodeURIComponent(p.id)}" class="relative block aspect-[16/10] overflow-hidden bg-off-white">
          <img src="${p.image}" alt="${name}" loading="lazy"
            class="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105" />
          <span class="absolute top-3 start-3 px-3 py-1 rounded text-label-sm font-label ${badgeClass}">${status}</span>
        </a>
        <div class="p-gutter-lg flex-1 flex flex-col justify-between">
          <div>
            <h3 class="font-headline text-headline-md text-on-surface mb-1">${name}</h3>
            <p class="font-body text-label-sm text-on-surface-muted flex items-center gap-1.5 mb-gutter-md">
              <svg class="w-4 h-4 text-warm-sand shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>
              <span>${district}</span>
            </p>
            <div class="font-metric tabular-nums text-label-lg text-on-surface mb-gutter-md">
              ${lang === 'ar' ? `المساحات: ${p.minArea} - ${p.maxArea} م²` : `Areas: ${p.minArea} - ${p.maxArea} m²`}
            </div>
          </div>
          <div class="pt-gutter-md border-t border-border-subtle flex items-center justify-between gap-2">
            <span class="font-label text-label-sm text-on-surface-muted tabular-nums">${availText}</span>
            <a href="project.html?id=${encodeURIComponent(p.id)}"
              class="inline-flex items-center gap-1.5 font-label text-label-lg text-on-surface hover:text-warm-sand transition-colors min-h-[44px]">
              <span>${window.t('viewDetails')}</span>
              <svg class="w-4 h-4 rtl-flip" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
            </a>
          </div>
        </div>
      </article>
    `;
  };

  document.addEventListener('DOMContentLoaded', () => {
    window.applySiteLanguage();
    window.initRevealAnimations();
  });
})();
