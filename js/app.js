/**
 * SortSaathi — Main Application
 * Hash-based router, section management, QR entry detection, and navigation.
 */

const App = {
  currentSection: "home",
  initialized: false,

  /**
   * Initialize the application
   */
  init() {
    if (this.initialized) return;
    this.initialized = true;

    // Initialize theme, illustrations, i18n, and text-to-speech
    if (typeof ThemeManager !== 'undefined') ThemeManager.init();
    if (typeof I18n !== 'undefined') I18n.init();
    if (typeof Speech !== 'undefined') Speech.init();

    this.renderHeroIllustration();
    this.populateMetaText();
    this.detectQREntry();
    this.setupRouter();
    this.setupNavigation();
    this.setupQuickDrawer();
    this.setupModal();
    this.setupScrollEffects();
    this.initSections();

    // Navigate to initial section
    this.handleRoute();
  },

  /**
   * Render custom hero eco-illustration
   */
  renderHeroIllustration() {
    const slot = document.getElementById("hero-illustration-slot");
    if (slot && typeof Illustrations !== "undefined") {
      slot.innerHTML = Illustrations.hero();
    }
  },

  /**
   * Populate dynamic metadata text in HTML
   */
  populateMetaText() {
    const disc = document.getElementById("price-disclaimer-text");
    if (disc) disc.textContent = SORTSAATHI.meta.disclaimerText;
    const upd = document.getElementById("price-last-updated");
    if (upd) upd.textContent = Components.formatDate(SORTSAATHI.meta.lastGlobalUpdate);
  },

  /**
   * Show QR Banner programmatically (used on QR entry & simulator)
   */
  showQRBanner(message) {
    const banner = document.getElementById("qr-banner");
    if (!banner) return;
    banner.querySelector(".qr-banner-text").textContent = message;
    banner.classList.add("qr-banner--visible");
    clearTimeout(this.bannerTimer);
    this.bannerTimer = setTimeout(() => {
      banner.classList.remove("qr-banner--visible");
    }, 8000);
  },

  /**
   * Detect QR code entry and show welcome banner
   */
  detectQREntry() {
    const banner = document.getElementById("qr-banner");
    if (banner) {
      banner.querySelector(".qr-banner-dismiss")?.addEventListener("click", () => {
        banner.classList.remove("qr-banner--visible");
      });
    }

    const params = new URLSearchParams(window.location.search);
    const source = params.get("source");
    const locationId = params.get("id");

    if (source) {
      let message = "Welcome to SortSaathi — You scanned a collection point QR code.";
      if (source === "cart") {
        message = "Welcome to SortSaathi — You scanned a SortSaathi cart QR code.";
      } else if (source === "booth") {
        message = "Welcome to SortSaathi — You scanned a SortSaathi booth QR code.";
        if (locationId) {
          const booth = SORTSAATHI.booths.find((b) => b.id === locationId);
          if (booth) message = `Welcome to SortSaathi — ${booth.name}`;
        }
      }
      this.showQRBanner(message);
    }
  },

  /**
   * Setup hash-based router
   */
  setupRouter() {
    window.addEventListener("hashchange", () => this.handleRoute());
    window.addEventListener("popstate", () => this.handleRoute());
  },

  /**
   * Handle route change
   */
  handleRoute() {
    const hash = window.location.hash.replace("#", "") || "home";
    const section = hash.split("/")[0];

    this.navigateTo(section);
  },

  /**
   * Navigate to a section
   */
  navigateTo(sectionId) {
    const sections = document.querySelectorAll(".page-section");
    const target = document.getElementById(`section-${sectionId}`);

    if (!target) {
      // Default to home
      this.navigateTo("home");
      return;
    }

    // Hide all sections
    sections.forEach((s) => {
      s.classList.remove("active");
      s.setAttribute("aria-hidden", "true");
    });

    // Show target
    target.classList.add("active");
    target.removeAttribute("aria-hidden");

    // Update state
    this.currentSection = sectionId;

    // Update navigation
    this.updateNavActive(sectionId);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: "instant" });

    // Section-specific initialization
    this.onSectionEnter(sectionId);

    // Update page title
    this.updatePageTitle(sectionId);
  },

  /**
   * Section-specific initialization
   */
  onSectionEnter(sectionId) {
    switch (sectionId) {
      case "prices":
        if (!PriceExplorer.initialized) {
          PriceExplorer.initialized = true;
          PriceExplorer.init();
        } else {
          PriceExplorer.renderGrid();
        }
        break;
      case "booths":
        if (!BoothLocator.initialized) {
          BoothLocator.init();
        } else {
          BoothLocator.refresh();
        }
        break;
      case "pickup":
        if (!PickupForm.form) {
          PickupForm.init();
        }
        break;
    }
  },

  /**
   * Initialize all sections with their content
   */
  initSections() {
    // Render category strip on home
    const categoryStrip = document.getElementById("home-category-strip");
    if (categoryStrip) {
      Components.renderCategoryStrip(categoryStrip);
    }

    // Render disposal steps
    const disposalSteps = document.getElementById("disposal-steps");
    if (disposalSteps) {
      Components.renderDisposalSteps(disposalSteps);
    }

    // Render safety section
    const safetyContent = document.getElementById("safety-content");
    if (safetyContent) {
      Components.renderSafetySection(safetyContent);
    }

    // Render recyclables
    const recyclablesGrid = document.getElementById("recyclables-grid");
    if (recyclablesGrid) {
      SORTSAATHI.recyclables.forEach((item) => {
        recyclablesGrid.appendChild(Components.renderRecyclableCard(item));
      });
    }

    // Render FAQ
    const faqContainer = document.getElementById("faq-container");
    if (faqContainer) {
      Components.renderFAQ(faqContainer);
    }

    // Render education
    const educationContent = document.getElementById("education-content");
    if (educationContent) {
      Components.renderEducation(educationContent);
    }
  },

  /**
   * Setup navigation
   */
  setupNavigation() {
    // Bottom nav
    document.querySelectorAll(".bottom-nav-item").forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const target = item.dataset.section;
        window.location.hash = `#${target}`;
      });
    });

    // Top nav
    document.querySelectorAll(".top-nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const target = link.dataset.section;
        window.location.hash = `#${target}`;
      });
    });

    // Quick Hub Drawer toggle
    const menuToggle = document.getElementById("mobile-menu-toggle");
    const mobileMenu = document.getElementById("mobile-menu");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close-btn");

    const closeDrawer = () => {
      if (!mobileMenu) return;
      mobileMenu.classList.remove("mobile-menu--open");
      mobileMenu.setAttribute("aria-hidden", "true");
      backdrop?.classList.remove("active");
      menuToggle?.setAttribute("aria-expanded", "false");
    };

    const openDrawer = () => {
      if (!mobileMenu) return;
      mobileMenu.classList.add("mobile-menu--open");
      mobileMenu.setAttribute("aria-hidden", "false");
      backdrop?.classList.add("active");
      menuToggle?.setAttribute("aria-expanded", "true");
    };

    this.closeDrawer = closeDrawer;

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        if (mobileMenu.classList.contains("mobile-menu--open")) {
          closeDrawer();
        } else {
          openDrawer();
        }
      });

      closeBtn?.addEventListener("click", closeDrawer);
      backdrop?.addEventListener("click", closeDrawer);

      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && mobileMenu.classList.contains("mobile-menu--open")) {
          closeDrawer();
        }
      });

      mobileMenu.querySelectorAll("a.mobile-menu-link").forEach((link) => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const target = link.dataset.section;
          if (target) window.location.hash = `#${target}`;
          closeDrawer();
        });
      });
    }

    // CTA buttons
    document.querySelectorAll("[data-navigate]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        window.location.hash = `#${el.dataset.navigate}`;
      });
    });
  },

  /**
   * Wire up interactive tools inside the 3-line Quick Hub drawer
   */
  setupQuickDrawer() {
    const searchInput = document.getElementById("drawer-quick-search");
    const searchGo = document.getElementById("drawer-search-go");

    const runDrawerSearch = () => {
      const q = searchInput?.value.trim() || "";
      this.closeDrawer?.();
      window.location.hash = "#prices";
      setTimeout(() => {
        const priceSearch = document.getElementById("price-search");
        if (priceSearch) {
          priceSearch.value = q;
          priceSearch.dispatchEvent(new Event("input"));
          priceSearch.focus();
        }
      }, 120);
    };

    searchGo?.addEventListener("click", runDrawerSearch);
    searchInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        runDrawerSearch();
      }
    });

    document.getElementById("drawer-calc-btn")?.addEventListener("click", () => {
      this.closeDrawer?.();
      window.location.hash = "#prices";
      setTimeout(() => {
        const calc = document.getElementById("price-calculator");
        calc?.scrollIntoView({ behavior: "smooth", block: "center" });
        document.getElementById("calc-category")?.focus();
      }, 150);
    });

    document.getElementById("drawer-qr-cart-btn")?.addEventListener("click", () => {
      this.closeDrawer?.();
      this.showQRBanner("Welcome to SortSaathi — Cart QR Mode active! Check prices & safety before handover.");
    });

    document.getElementById("drawer-qr-booth-btn")?.addEventListener("click", () => {
      this.closeDrawer?.();
      window.location.hash = "#booths";
      this.showQRBanner("Welcome to SortSaathi — Booth QR (Sector 15, Noida) active!");
    });

    document.getElementById("drawer-speech-btn")?.addEventListener("click", () => {
      this.closeDrawer?.();
      if (typeof Speech !== "undefined") Speech.toggle();
    });
  },

  /**
   * Update active state on navigation
   */
  updateNavActive(sectionId) {
    // Map sections to nav items
    const navMap = {
      home: "home",
      prices: "prices",
      dispose: "dispose",
      safety: "safety",
      booths: "booths",
      pickup: "more",
      learn: "more",
      recyclables: "prices",
    };

    const activeNav = navMap[sectionId] || sectionId;

    // Bottom nav
    document.querySelectorAll(".bottom-nav-item").forEach((item) => {
      item.classList.toggle("active", item.dataset.section === activeNav);
    });

    // Top nav
    document.querySelectorAll(".top-nav-link").forEach((link) => {
      link.classList.toggle("active", link.dataset.section === sectionId);
    });
  },

  /**
   * Setup modal
   */
  setupModal() {
    const modal = document.getElementById("category-modal");
    if (!modal) return;

    // Close button
    modal.querySelector(".modal-close")?.addEventListener("click", () => {
      modal.close();
    });

    // Click outside to close
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.close();
      }
    });

    // Escape key
    modal.addEventListener("cancel", (e) => {
      // Allow default escape behavior
    });
  },

  /**
   * Setup scroll effects
   */
  setupScrollEffects() {
    // Sticky nav shadow on scroll
    const topNav = document.querySelector(".top-nav");
    if (topNav) {
      window.addEventListener("scroll", () => {
        topNav.classList.toggle("scrolled", window.scrollY > 10);
      }, { passive: true });
    }

    // Intersection observer for fade-in animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".animate-on-scroll").forEach((el) => {
      observer.observe(el);
    });
  },

  /**
   * Update page title
   */
  updatePageTitle(sectionId) {
    const titles = {
      home: "SortSaathi — Know the Value. Dispose Responsibly.",
      prices: "E-Waste Prices — SortSaathi",
      dispose: "How to Dispose — SortSaathi",
      safety: "Safety Guidelines — SortSaathi",
      recyclables: "Recyclable Materials — SortSaathi",
      booths: "Find a Booth — SortSaathi",
      pickup: "Request Pickup — SortSaathi",
      learn: "Learn About E-Waste — SortSaathi",
    };
    document.title = titles[sectionId] || "SortSaathi";
  },

  /**
   * Called when language changes — re-renders all dynamic content and labels
   */
  onLanguageChange() {
    // Stop any active speech
    if (typeof Speech !== 'undefined') Speech.stop();

    // Re-render all dynamic sections
    this.initSections();

    // Re-render section-specific content
    if (PriceExplorer.initialized) PriceExplorer.renderGrid();
    if (document.getElementById('booth-list')) BoothLocator.renderBoothList();
    if (typeof ThemeManager !== 'undefined') ThemeManager.renderPickers();

    // Update all static text in DOM
    this.updateStaticTranslations();
    this.updatePageTitle(this.currentSection);
  },

  /**
   * Update all static text via I18n
   */
  updateStaticTranslations() {
    if (typeof I18n === 'undefined') return;

    // --- Navigation labels ---
    const navKeys = { home:'nav.home', prices:'nav.prices', dispose:'nav.disposal', safety:'nav.safety', booths:'nav.booths', pickup:'nav.pickup', learn:'nav.learn' };
    document.querySelectorAll('.top-nav-link').forEach(l => {
      const k = navKeys[l.dataset.section];
      if (k) l.textContent = I18n.t(k);
    });
    document.querySelectorAll('.bottom-nav-item').forEach(item => {
      const s = item.querySelector('span');
      const k = navKeys[item.dataset.section];
      if (s && k) s.textContent = I18n.t(k);
    });
    // Quick Hub drawer navigation & controls
    const mmKeys = { home:'nav.home', prices:'nav.eWastePrices', dispose:'nav.howToDispose', safety:'nav.safetyGuidelines', recyclables:'nav.recyclableMaterials', booths:'nav.findABooth', pickup:'nav.requestPickup', learn:'nav.learnAboutEWaste' };
    document.querySelectorAll('.mobile-menu-link').forEach(l => {
      const section = (l.getAttribute('href') || '').replace('#','');
      const textEl = l.querySelector('.drawer-link-text');
      if (mmKeys[section]) {
        if (textEl) textEl.textContent = I18n.t(mmKeys[section]);
        else l.textContent = I18n.t(mmKeys[section]);
      }
    });
    const drawerIdMap = [
      ['drawer-title', 'drawer.title'],
      ['drawer-subtitle', 'drawer.subtitle'],
      ['drawer-search-label', 'drawer.searchLabel'],
      ['drawer-theme-label', 'drawer.themeLabel'],
      ['drawer-tools-label', 'drawer.toolsLabel'],
      ['drawer-calc-text', 'drawer.calcText'],
      ['drawer-qr-cart-text', 'drawer.qrCartText'],
      ['drawer-qr-booth-text', 'drawer.qrBoothText'],
      ['drawer-speech-text', 'drawer.speechText'],
      ['drawer-nav-label', 'drawer.navLabel'],
      ['hero-theme-label', 'drawer.ecoPalette'],
    ];
    drawerIdMap.forEach(([id, key]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = I18n.t(key);
    });
    const dqs = document.getElementById('drawer-quick-search');
    if (dqs) dqs.placeholder = I18n.t('drawer.searchPlaceholder');

    // --- Hero ---
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) heroTitle.innerHTML = I18n.t('hero.titleHtml');
    const heroSub = document.querySelector('.hero-subtitle');
    if (heroSub) heroSub.textContent = I18n.t('hero.subtitle');
    const heroTrust = document.querySelector('.hero-trust');
    if (heroTrust) {
      const span = heroTrust.querySelector('span');
      if (span) span.textContent = I18n.t('hero.trust');
    }
    // Hero CTA buttons
    const cta1 = document.querySelector('[data-navigate="prices"].btn-primary');
    if (cta1) { const sv = cta1.querySelector('svg'); cta1.innerHTML = (sv ? sv.outerHTML + ' ' : '') + I18n.t('hero.cta1'); }
    const cta2 = document.querySelector('[data-navigate="dispose"].btn-secondary');
    if (cta2) cta2.textContent = I18n.t('hero.cta2');

    // --- Home section titles ---
    const hCats = document.querySelector('.home-categories .section-title');
    if (hCats) hCats.textContent = I18n.t('home.whatToRecycle');
    const hHow = document.querySelector('.home-how-it-works .section-title');
    if (hHow) hHow.textContent = I18n.t('home.howItWorks');
    // Home how-it-works steps
    const howSteps = document.querySelectorAll('.how-step');
    if (howSteps.length >= 3) {
      howSteps[0].querySelector('h3').textContent = I18n.t('home.step1Title');
      howSteps[0].querySelector('p').textContent = I18n.t('home.step1Desc');
      howSteps[1].querySelector('h3').textContent = I18n.t('home.step2Title');
      howSteps[1].querySelector('p').textContent = I18n.t('home.step2Desc');
      howSteps[2].querySelector('h3').textContent = I18n.t('home.step3Title');
      howSteps[2].querySelector('p').textContent = I18n.t('home.step3Desc');
    }
    const learnMoreBtn = document.querySelector('.home-how-it-works .btn-secondary');
    if (learnMoreBtn) learnMoreBtn.textContent = I18n.t('home.learnMore');
    // Info cards
    const infoLabels = document.querySelectorAll('.home-stats .info-card-label');
    if (infoLabels.length >= 3) {
      infoLabels[0].textContent = I18n.t('home.categories');
      infoLabels[1].textContent = I18n.t('home.collectionBooths');
      infoLabels[2].textContent = I18n.t('home.transparentPricing');
    }

    // --- Section headings ---
    const hMap = [
      ['#section-prices .price-explorer-header h1', 'prices.heading'],
      ['#section-prices .price-explorer-header p', 'prices.subtitle'],
      ['#section-dispose .section-header h1', 'dispose.heading'],
      ['#section-dispose .section-header p', 'dispose.subtitle'],
      ['#section-safety .section-header h1', 'safety.heading'],
      ['#section-safety .section-header p', 'safety.subtitle'],
      ['#section-recyclables .section-header h1', 'recyclables.heading'],
      ['#section-recyclables .section-header p', 'recyclables.subtitle'],
      ['#section-booths .section-header h1', 'booths.heading'],
      ['#section-booths .section-header p', 'booths.subtitle'],
      ['#section-pickup .section-header h1', 'pickup.heading'],
      ['#section-pickup .section-header p', 'pickup.subtitle'],
      ['#section-learn .section-header h1', 'learn.heading'],
      ['#section-learn .section-header p', 'learn.subtitle'],
      ['.collection-options h2', 'dispose.chooseMethod'],
    ];
    hMap.forEach(([sel, key]) => {
      const el = document.querySelector(sel);
      if (el) el.textContent = I18n.t(key);
    });

    // --- Search placeholders ---
    const ps = document.getElementById('price-search');
    if (ps) ps.placeholder = I18n.t('prices.searchPlaceholder');
    const bs = document.getElementById('booth-search');
    if (bs) bs.placeholder = I18n.t('booths.searchPlaceholder');

    // --- Collection option cards on dispose page ---
    const optCards = document.querySelectorAll('.option-card');
    if (optCards.length >= 3) {
      optCards[0].querySelector('h3').textContent = I18n.t('dispose.cartTitle');
      optCards[0].querySelector('p').textContent = I18n.t('dispose.cartDesc');
      const tag = optCards[0].querySelector('.option-tag');
      if (tag) tag.textContent = I18n.t('dispose.cartTag');
      optCards[1].querySelector('h3').textContent = I18n.t('dispose.boothTitle');
      optCards[1].querySelector('p').textContent = I18n.t('dispose.boothDesc');
      const fbb = optCards[1].querySelector('.btn');
      if (fbb) fbb.textContent = I18n.t('dispose.findBooth');
      const oc2 = optCards[2].querySelector('h3');
      if (oc2) oc2.textContent = I18n.t('dispose.pickupTitle');
      const op2 = optCards[2].querySelector('p');
      if (op2) op2.textContent = I18n.t('dispose.pickupDesc');
      const rpb = optCards[2].querySelector('.btn-accent');
      if (rpb) rpb.textContent = I18n.t('dispose.requestPickup');
    }

    // --- Footer ---
    const fTag = document.querySelector('.footer-brand p');
    if (fTag) fTag.textContent = I18n.t('footer.tagline');
    const fCopy = document.querySelector('.footer-bottom p');
    if (fCopy) fCopy.textContent = I18n.t('footer.copyright');

    // --- Recyclables back button ---
    const rbtn = document.querySelector('#section-recyclables .btn-primary');
    if (rbtn) rbtn.textContent = I18n.t('recyclables.backToPrices');

    // --- Booth filters ---
    const bfLabels = document.querySelectorAll('#booth-filters label');
    const bfKeys = ['booths.eWasteCollection','booths.batteryCollection','booths.bulkyElectronics'];
    bfLabels.forEach((lbl, i) => {
      if (bfKeys[i]) {
        const cb = lbl.querySelector('input');
        const cbHtml = cb ? cb.outerHTML : '';
        lbl.innerHTML = cbHtml + ' ' + I18n.t(bfKeys[i]);
      }
    });
    const bfTitle = document.querySelector('#booth-filters h3');
    if (bfTitle) bfTitle.textContent = I18n.t('booths.filterBy');
    const bIdxTitle = document.getElementById('booth-index-title');
    if (bIdxTitle) bIdxTitle.textContent = I18n.t('booths.googleMapsIndex');
    const bIdxSub = document.getElementById('booth-index-subtitle');
    if (bIdxSub) bIdxSub.textContent = I18n.t('booths.googleMapsIndexSubtitle');
    const tabGoogle = document.getElementById('map-tab-google');
    if (tabGoogle) tabGoogle.textContent = I18n.t('booths.liveGoogleMaps');
    const tabPins = document.getElementById('map-tab-pins');
    if (tabPins) tabPins.textContent = I18n.t('booths.allPinsMap');
    const extMapBtn = document.getElementById('booth-map-external-link');
    if (extMapBtn) extMapBtn.textContent = I18n.t('booths.openInMapsArrow');

    // --- Calculator labels ---
    const calcTitle = document.querySelector('#price-calculator h2');
    if (calcTitle) {
      const sv = calcTitle.querySelector('svg');
      calcTitle.innerHTML = (sv ? sv.outerHTML + ' ' : '') + I18n.t('prices.calculatorTitle');
    }
    const calcSub = document.querySelector('#price-calculator > p');
    if (calcSub) calcSub.textContent = I18n.t('prices.calculatorSubtitle');
  },
};

// Initialize when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  App.init();
});
