/**
 * SortSaathi — Reusable UI Components
 * Renders cards, modals, accordions, and other UI elements from data.
 */

const Components = {
  /**
   * SVG Icons (Lucide-inspired line icons)
   */
  icons: {
    smartphone: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
    laptop: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16"/></svg>`,
    tablet: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><line x1="12" x2="12.01" y1="18" y2="18"/></svg>`,
    monitor: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/></svg>`,
    keyboard: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2" ry="2"/><path d="M6 8h.001M10 8h.001M14 8h.001M18 8h.001M8 12h.001M12 12h.001M16 12h.001M7 16h10"/></svg>`,
    plug: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a6 6 0 0 1-6 6a6 6 0 0 1-6-6V8Z"/></svg>`,
    cable: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1"/><path d="M13 21v-2a1 1 0 0 0 1-1v-1a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v1a1 1 0 0 0 1 1"/><path d="M3 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M7 15V9"/></svg>`,
    cpu: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/></svg>`,
    printer: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"/><rect width="12" height="8" x="6" y="14" rx="1"/></svg>`,
    zap: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>`,
    headphones: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/></svg>`,
    battery: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="10" x="2" y="7" rx="2" ry="2"/><line x1="22" x2="22" y1="11" y2="13"/><line x1="6" x2="6" y1="11" y2="13"/><line x1="10" x2="10" y1="11" y2="13"/></svg>`,
    search: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    x: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
    chevronDown: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    chevronRight: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    mapPin: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    clock: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    checkCircle: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>`,
    alertTriangle: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>`,
    shieldCheck: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>`,
    home: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
    tag: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`,
    trash: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
    navigation: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>`,
    book: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>`,
    menu: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    arrowLeft: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
    calendar: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
    upload: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>`,
    recycle: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 12 3a1.784 1.784 0 0 1 1.571.9l3.733 6.46"/><path d="m17.898 8.898 2.095 3.5"/><path d="m10.434 3.917 4.111.001"/></svg>`,
    truck: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
    info: `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>`,
    externalLink: `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
    "file-text": `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>`,
    package: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,
    wrench: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
    square: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2"/></svg>`,
    droplet: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/></svg>`,
    wine: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8"/><path d="M7 10h10"/><path d="M12 15v7"/><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z"/></svg>`,
    calculator: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>`,
  },

  /**
   * Get icon SVG by name
   */
  getIcon(name, size = 24) {
    const icon = this.icons[name] || this.icons.zap;
    return icon.replace(/width="\d+"/, `width="${size}"`).replace(/height="\d+"/, `height="${size}"`);
  },

  /**
   * Render an e-waste product card
   */
  renderProductCard(rawCat) {
    const category = typeof I18n !== 'undefined' ? I18n.translateCategory(rawCat) : rawCat;
    const card = document.createElement("article");
    card.className = "card product-card";
    card.setAttribute("data-category", category.id);
    card.innerHTML = `
      <div class="card-image-wrapper">
        <img class="card-image" src="${category.image}" alt="${category.name}" loading="lazy" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22><rect fill=%22%23DCF0E4%22 width=%22400%22 height=%22300%22/><text x=%22200%22 y=%22150%22 text-anchor=%22middle%22 fill=%22%231F6E43%22 font-size=%2240%22>${category.shortName || category.name}</text></svg>'">
        ${category.isDemoData ? '<span class="card-badge demo-badge">DEMO DATA</span>' : ""}
        ${!category.acceptedAtCart ? '<span class="card-badge card-badge--booth">Booth Only</span>' : ""}
      </div>
      <div class="card-body">
        <h3 class="card-title">${category.name}</h3>
        <p class="card-description">${category.description}</p>
        <div class="card-price-row">
          <span class="card-price">${SORTSAATHI.meta.currency}${category.priceMin} – ${SORTSAATHI.meta.currency}${category.priceMax}</span>
          <span class="card-unit">${category.unit}</span>
        </div>
        <div class="card-meta">
          ${this.getIcon("clock", 14)}
          <span>Updated: ${this.formatDate(category.lastUpdated)}</span>
        </div>
        <button class="btn btn-primary btn-sm card-detail-btn" data-category="${category.id}" type="button">
          View Details ${this.getIcon("chevronRight", 16)}
        </button>
      </div>
    `;
    card.querySelector(".card-detail-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      this.openCategoryDetail(category.id);
    });
    card.addEventListener("click", () => {
      this.openCategoryDetail(category.id);
    });
    return card;
  },

  /**
   * Render a recyclable material card (smaller, secondary style)
   */
  renderRecyclableCard(rawItem) {
    const item = typeof I18n !== 'undefined' ? I18n.translateCategory(rawItem) : rawItem;
    const card = document.createElement("article");
    card.className = "card recyclable-card";
    card.innerHTML = `
      <div class="card-body">
        <div class="recyclable-icon">${this.getIcon(item.icon, 32)}</div>
        <h3 class="card-title">${item.name}</h3>
        <p class="card-description">${item.description}</p>
        <div class="card-price-row">
          <span class="card-price">${SORTSAATHI.meta.currency}${item.priceMin} – ${SORTSAATHI.meta.currency}${item.priceMax}</span>
          <span class="card-unit">${item.unit}</span>
        </div>
        ${item.isDemoData ? '<span class="demo-badge demo-badge--inline">DEMO DATA</span>' : ""}
      </div>
    `;
    return card;
  },

  /**
   * Open category detail modal
   */
  openCategoryDetail(categoryId) {
    const rawCat = SORTSAATHI.ewasteCategories.find((c) => c.id === categoryId);
    if (!rawCat) return;
    const category = typeof I18n !== 'undefined' ? I18n.translateCategory(rawCat) : rawCat;

    const dialog = document.getElementById("category-modal");
    const content = dialog.querySelector(".modal-body");

    const relatedHtml = category.relatedCategories
      .map((relId) => {
        const rel = SORTSAATHI.ewasteCategories.find((c) => c.id === relId);
        return rel
          ? `<button class="tag tag--clickable" data-category="${rel.id}" type="button">${this.getIcon(rel.icon, 16)} ${rel.name}</button>`
          : "";
      })
      .join("");

    content.innerHTML = `
      <div class="detail-hero">
        <img src="${category.image}" alt="${category.name}" loading="lazy" onerror="this.parentElement.classList.add('detail-hero--fallback')">
      </div>
      <div class="detail-content">
        <div class="detail-header">
          <h2>${category.name}</h2>
          <p class="detail-description">${category.description}</p>
        </div>

        <div class="detail-price-box">
          <div class="detail-price-main">
            <span class="detail-price-label">Indicative Price Range</span>
            <span class="detail-price-value">${SORTSAATHI.meta.currency}${category.priceMin} – ${SORTSAATHI.meta.currency}${category.priceMax}</span>
            <span class="detail-price-unit">${category.unit}</span>
          </div>
          ${category.isDemoData ? '<span class="demo-badge">DEMO DATA</span>' : ""}
          <p class="detail-price-note">Final price confirmed by collector after inspection.</p>
        </div>

        <div class="detail-section">
          <h3>${this.getIcon("info", 20)} What Affects the Price?</h3>
          <ul class="detail-list">
            ${category.priceFactors.map((f) => `<li>${f}</li>`).join("")}
          </ul>
        </div>

        <div class="detail-section">
          <h3>${this.getIcon("tag", 20)} Common Examples</h3>
          <div class="detail-tags">
            ${category.examples.map((e) => `<span class="tag">${e}</span>`).join("")}
          </div>
        </div>

        <div class="detail-section">
          <h3>${this.getIcon("checkCircle", 20)} Accepted at</h3>
          <div class="detail-accepted">
            <div class="accepted-item ${category.acceptedAtCart ? "accepted-yes" : "accepted-no"}">
              ${this.getIcon("truck", 20)}
              <span>SortSaathi Cart</span>
              <span class="accepted-status">${category.acceptedAtCart ? "✓ Yes" : "✗ No"}</span>
            </div>
            <div class="accepted-item ${category.acceptedAtBooth ? "accepted-yes" : "accepted-no"}">
              ${this.getIcon("mapPin", 20)}
              <span>SortSaathi Booth</span>
              <span class="accepted-status">${category.acceptedAtBooth ? "✓ Yes" : "✗ No"}</span>
            </div>
          </div>
        </div>

        <div class="detail-section">
          <h3>${this.getIcon("checkCircle", 20)} How to Prepare</h3>
          <div class="checklist" id="checklist-${category.id}">
            ${category.preparation.map((p, i) => `
              <label class="checklist-item">
                <input type="checkbox" id="prep-${category.id}-${i}">
                <span class="checklist-text">${p}</span>
              </label>
            `).join("")}
          </div>
          <div class="checklist-progress">
            <div class="checklist-progress-bar" id="progress-${category.id}"></div>
          </div>
          <span class="checklist-progress-text" id="progress-text-${category.id}">0 of ${category.preparation.length} completed</span>
        </div>

        <div class="detail-section detail-section--warning">
          <h3>${this.getIcon("shieldCheck", 20)} Safety Precautions</h3>
          <ul class="detail-list detail-list--safety">
            ${category.safetyNotes.map((n) => `<li>${this.getIcon("alertTriangle", 16)} ${n}</li>`).join("")}
          </ul>
        </div>

        <div class="detail-section">
          <h3>${this.getIcon("recycle", 20)} Disposal Instructions</h3>
          <p>${category.disposalInstructions}</p>
        </div>

        ${relatedHtml ? `
        <div class="detail-section">
          <h3>Related Categories</h3>
          <div class="detail-related">${relatedHtml}</div>
        </div>` : ""}
      </div>
    `;

    // Setup checklist interactivity
    const checkboxes = content.querySelectorAll(`#checklist-${category.id} input[type="checkbox"]`);
    const progressBar = content.querySelector(`#progress-${category.id}`);
    const progressText = content.querySelector(`#progress-text-${category.id}`);
    checkboxes.forEach((cb) => {
      cb.addEventListener("change", () => {
        const checked = content.querySelectorAll(`#checklist-${category.id} input:checked`).length;
        const total = checkboxes.length;
        const pct = (checked / total) * 100;
        progressBar.style.width = `${pct}%`;
        progressText.textContent = `${checked} of ${total} completed`;
        cb.closest(".checklist-item").classList.toggle("checked", cb.checked);
      });
    });

    // Related category clicks
    content.querySelectorAll(".tag--clickable").forEach((tag) => {
      tag.addEventListener("click", () => {
        this.openCategoryDetail(tag.dataset.category);
        content.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    dialog.showModal();
    // Focus management
    dialog.querySelector(".modal-close").focus();
  },

  /**
   * Render the category strip for the homepage
   */
  renderCategoryStrip(container) {
    container.innerHTML = "";
    SORTSAATHI.ewasteCategories.forEach((rawCat) => {
      const cat = typeof I18n !== 'undefined' ? I18n.translateCategory(rawCat) : rawCat;
      const chip = document.createElement("button");
      chip.className = "category-chip";
      chip.type = "button";
      chip.setAttribute("data-category", cat.id);
      chip.innerHTML = `
        <span class="category-chip-icon">${this.getIcon(cat.icon, 28)}</span>
        <span class="category-chip-label">${cat.shortName}</span>
      `;
      chip.addEventListener("click", () => {
        window.location.hash = "#prices";
        setTimeout(() => {
          const explorer = document.getElementById("price-search");
          if (explorer) {
            explorer.value = cat.name;
            explorer.dispatchEvent(new Event("input"));
          }
        }, 100);
      });
      container.appendChild(chip);
    });
  },

  /**
   * Render FAQ accordion
   */
  renderFAQ(container) {
    container.innerHTML = `<h2 id="faq-heading">Frequently Asked Questions</h2>`;
    SORTSAATHI.faqItems.forEach((item, index) => {
      const details = document.createElement("details");
      details.name = "faq-group";
      details.innerHTML = `
        <summary>${item.question}</summary>
        <div class="accordion-content"><p>${item.answer}</p></div>
      `;
      container.appendChild(details);
    });
  },

  /**
   * Render safety cards
   */
  renderSafetySection(container) {
    const safetyData = typeof I18n !== 'undefined' && I18n.currentLang !== 'en' ? I18n.getSafetyData() : [
      {
        title: "Before Disposal",
        icon: "checkCircle",
        items: [
          "Remove personal information from devices where possible",
          "Sign out of personal accounts",
          "Keep electronic products intact",
          "Check the item for visible damage",
        ],
      },
      {
        title: "Batteries",
        icon: "battery",
        items: [
          "Do not crush, puncture, open, or dismantle batteries",
          "Do not place damaged or swollen batteries in ordinary collection bins",
          "Keep batteries separate according to the designated collection instructions",
          "Refer damaged or uncertain batteries to trained handlers",
        ],
      },
      {
        title: "Cables & Chargers",
        icon: "cable",
        items: [
          "Keep cables together where practical",
          "Do not cut wires or expose internal components",
          "Avoid mixing loose components with unrelated waste",
        ],
      },
      {
        title: "General Electronics",
        icon: "monitor",
        items: [
          "Do not dismantle devices yourself",
          "Do not burn, break, or throw electronics into ordinary household waste",
          "Follow the booth or collector's instructions",
        ],
      },
    ];

    container.innerHTML = safetyData
      .map(
        (group, idx) => `
      <div class="safety-group">
        <div class="safety-group-header">
          <div class="safety-group-illus">${typeof Illustrations !== "undefined" ? Illustrations.safetyGroup(idx) : `<span class="safety-group-icon">${this.getIcon(group.icon, 28)}</span>`}</div>
          <h3>${group.title}</h3>
        </div>
        <ul class="safety-list">
          ${group.items.map((item) => `<li><span class="safety-bullet">${this.getIcon("checkCircle", 18)}</span><span>${item}</span></li>`).join("")}
        </ul>
      </div>
    `
      )
      .join("");

    // Add alert card
    const alert = document.createElement("div");
    alert.className = "alert-card alert-card--warning";
    alert.innerHTML = `
      <span class="alert-card-icon">${this.getIcon("alertTriangle", 28)}</span>
      <div class="alert-card-content">
        <strong>${typeof I18n !== 'undefined' ? I18n.t('safety.alertTitle') : 'Not sure if your item is safe to handle?'}</strong>
        <p>${typeof I18n !== 'undefined' ? I18n.t('safety.alertText') : "Don't place it in a regular collection compartment. Ask the collector or contact an appropriate authorised handler."}</p>
      </div>
    `;
    container.appendChild(alert);
  },

  /**
   * Render disposal steps
   */
  renderDisposalSteps(container) {
    const steps = typeof I18n !== 'undefined' && I18n.currentLang !== 'en' ? I18n.getDisposalSteps() : [
      {
        number: 1,
        title: "Identify",
        description: "Find out which category your electronic item belongs to. Use our Price Explorer to check.",
        icon: "search",
      },
      {
        number: 2,
        title: "Check & Prepare",
        description: "Read the preparation requirements and safety instructions for your item category.",
        icon: "checkCircle",
      },
      {
        number: 3,
        title: "Choose Collection",
        description: "Hand your item to a visiting SortSaathi cart, visit a nearby SortSaathi booth, or request a pickup for bulky items.",
        icon: "truck",
      },
      {
        number: 4,
        title: "Handover",
        description: "Hand over the item to the collector or follow the booth's collection instructions. The collector inspects and confirms the value.",
        icon: "recycle",
      },
      {
        number: 5,
        title: "Responsible Transfer",
        description: "Items are recorded and channelled through appropriate collection and authorised recycling arrangements.",
        icon: "shieldCheck",
      },
    ];

    container.innerHTML = steps
      .map(
        (step) => `
      <div class="step-card">
        <div class="step-illus-wrapper">
          ${typeof Illustrations !== "undefined" ? Illustrations.disposalStep(step.number) : `<span class="step-number">${step.number}</span>`}
        </div>
        <div class="step-content">
          <div class="step-header-row">
            <span class="step-number-pill">Step ${step.number}</span>
            <h3 class="step-title">${step.title}</h3>
          </div>
          <p class="step-description">${step.description}</p>
        </div>
      </div>
    `
      )
      .join("");
  },

  /**
   * Render education section
   */
  renderEducation(container) {
    const edu = typeof I18n !== 'undefined' ? I18n.getEducation() : SORTSAATHI.education;
    container.innerHTML = `
      ${typeof Illustrations !== "undefined" ? Illustrations.learnInfographic() : ""}
      <div class="learn-block">
        <h3>What is E-Waste?</h3>
        <p>${edu.whatIsEwaste}</p>
      </div>

      <div class="learn-block">
        <h3>Why Not Regular Waste?</h3>
        <p>${edu.whyNotRegularWaste}</p>
      </div>

      <div class="learn-block">
        <h3>Valuable Materials in Electronics</h3>
        <div class="materials-grid">
          ${edu.valuableMaterials.map((m) => `
            <div class="material-card">
              <h4>${m.material}</h4>
              <p class="material-found"><strong>Found in:</strong> ${m.found}</p>
              <p class="material-note">${m.note}</p>
            </div>
          `).join("")}
        </div>
      </div>

      <div class="learn-block">
        <h3>Why is Responsible Collection Important?</h3>
        <p>${edu.whyCollection}</p>
      </div>

      <div class="learn-block">
        <h3>What Happens After Collection?</h3>
        <p>${edu.afterCollection}</p>
      </div>

      <div class="learn-block">
        <h3>How to Reduce E-Waste</h3>
        <ul class="learn-tips">
          ${edu.reduceTips.map((tip) => `<li>${this.getIcon("checkCircle", 18)} <span>${tip}</span></li>`).join("")}
        </ul>
      </div>
    `;
  },

  /**
   * Render booth cards
   */
  renderBoothCard(booth) {
    const card = document.createElement("div");
    card.className = "booth-card";
    card.setAttribute("data-booth", booth.id);

    const categoryNames = booth.acceptedCategories
      .slice(0, 4)
      .map((catId) => {
        const rawCat = SORTSAATHI.ewasteCategories.find((c) => c.id === catId);
        const cat = rawCat && typeof I18n !== "undefined" ? I18n.translateCategory(rawCat) : rawCat;
        return cat ? cat.shortName : catId;
      });
    const moreCount = booth.acceptedCategories.length - 4;
    const mapsSearchQuery = encodeURIComponent(booth.googleMapsQuery || `${booth.lat},${booth.lng}`);
    const mapsPlaceUrl = `https://www.google.com/maps/search/?api=1&query=${mapsSearchQuery}`;
    const mapsDirUrl = `https://www.google.com/maps/dir/?api=1&destination=${booth.lat},${booth.lng}`;
    const statusLabel = booth.status === "Open"
      ? (typeof I18n !== "undefined" ? I18n.t("common.open") : "Open")
      : (typeof I18n !== "undefined" ? I18n.t("common.closed") : booth.status);
    const focusLabel = typeof I18n !== "undefined" ? I18n.t("booths.focusOnMap") : "View on Map";
    const dirLabel = typeof I18n !== "undefined" ? I18n.t("booths.directions") : "Directions";
    const gmapsLabel = typeof I18n !== "undefined" ? I18n.t("booths.viewOnGoogleMaps") : "Google Maps";

    card.innerHTML = `
      <div class="booth-card-header">
        <div class="booth-card-title-wrap">
          <span class="booth-card-index" title="Google Maps Index #${booth.mapIndex || ""}">#${booth.mapIndex || ""}</span>
          <h3 class="booth-card-name">${booth.name}</h3>
        </div>
        <span class="booth-status booth-status--${booth.status === "Open" ? "open" : "closed"}">${statusLabel}</span>
      </div>
      <p class="booth-card-address">${this.getIcon("mapPin", 16)} ${booth.address}</p>
      <p class="booth-card-coords">${booth.lat.toFixed(4)}° N, ${booth.lng.toFixed(4)}° E · Google Maps Pin #${booth.mapIndex || ""}</p>
      <p class="booth-card-hours">${this.getIcon("clock", 14)} ${booth.openingHours} · ${booth.daysOpen}</p>
      <div class="booth-card-categories">
        ${categoryNames.map((n) => `<span class="tag tag--small">${n}</span>`).join("")}
        ${moreCount > 0 ? `<span class="tag tag--small tag--more">+${moreCount} ${typeof I18n !== "undefined" ? I18n.t("common.more") : "more"}</span>` : ""}
      </div>
      <div class="booth-card-actions">
        ${booth.hasBatteryCollection ? `<span class="booth-feature">${this.getIcon("battery", 14)} ${typeof I18n !== "undefined" ? I18n.t("common.batteryCollection") : "Battery Collection"}</span>` : ""}
        ${booth.hasBulkyCollection ? `<span class="booth-feature">${this.getIcon("monitor", 14)} ${typeof I18n !== "undefined" ? I18n.t("common.bulkyItems") : "Bulky Items"}</span>` : ""}
      </div>
      <div class="booth-card-links">
        <button type="button" class="booth-focus-btn">${this.getIcon("mapPin", 14)} ${focusLabel}</button>
        <a class="booth-card-directions" href="${mapsDirUrl}" target="_blank" rel="noopener">${this.getIcon("navigation", 14)} ${dirLabel}</a>
        <a class="booth-card-gmaps-link" href="${mapsPlaceUrl}" target="_blank" rel="noopener">${gmapsLabel} ${this.getIcon("externalLink", 13)}</a>
      </div>
      ${booth.isDemoData ? `<span class="demo-badge demo-badge--inline">${typeof I18n !== "undefined" ? I18n.t("common.demoLocation") : "Demo Location"}</span>` : ""}
    `;

    card.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", (e) => e.stopPropagation());
    });
    return card;
  },

  /**
   * Format date
   */
  formatDate(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  },
};
