/**
 * SortSaathi — Price Explorer
 * Search, filter, and calculate e-waste values.
 */

const PriceExplorer = {
  currentFilters: new Set(),
  searchQuery: "",
  debounceTimer: null,

  init() {
    this.setupSearch();
    this.setupFilters();
    this.setupCalculator();
    this.renderGrid();
  },

  /**
   * Setup search with debounce
   */
  setupSearch() {
    const searchInput = document.getElementById("price-search");
    const searchClear = document.getElementById("price-search-clear");

    if (!searchInput) return;

    searchInput.addEventListener("input", (e) => {
      clearTimeout(this.debounceTimer);
      this.debounceTimer = setTimeout(() => {
        this.searchQuery = e.target.value.toLowerCase().trim();
        this.renderGrid();
      }, 200);

      if (searchClear) {
        searchClear.style.display = e.target.value ? "flex" : "none";
      }
    });

    if (searchClear) {
      searchClear.addEventListener("click", () => {
        searchInput.value = "";
        searchClear.style.display = "none";
        this.searchQuery = "";
        this.renderGrid();
        searchInput.focus();
      });
    }
  },

  /**
   * Setup filter pills
   */
  setupFilters() {
    const filterContainer = document.getElementById("price-filters");
    if (!filterContainer) return;

    const filterCategories = [
      { id: "all", label: "All Items" },
      { id: "phones", label: "Phones", match: ["mobile-phones", "tablets"] },
      { id: "computers", label: "Computers", match: ["laptops", "desktop-computers", "keyboards-mice"] },
      { id: "accessories", label: "Accessories", match: ["chargers-adapters", "wires-cables", "speakers-headphones"] },
      { id: "batteries", label: "Batteries", match: ["batteries"] },
      { id: "components", label: "Components", match: ["circuit-boards"] },
      { id: "appliances", label: "Appliances", match: ["small-appliances", "printers"] },
    ];

    filterContainer.innerHTML = filterCategories
      .map(
        (f) =>
          `<button class="filter-pill ${f.id === "all" ? "active" : ""}" data-filter="${f.id}" type="button">${f.label}</button>`
      )
      .join("");

    filterContainer.addEventListener("click", (e) => {
      const pill = e.target.closest(".filter-pill");
      if (!pill) return;

      const filterId = pill.dataset.filter;

      if (filterId === "all") {
        this.currentFilters.clear();
        filterContainer.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
      } else {
        const allPill = filterContainer.querySelector('[data-filter="all"]');
        allPill.classList.remove("active");

        if (this.currentFilters.has(filterId)) {
          this.currentFilters.delete(filterId);
          pill.classList.remove("active");
          if (this.currentFilters.size === 0) {
            allPill.classList.add("active");
          }
        } else {
          this.currentFilters.add(filterId);
          pill.classList.add("active");
        }
      }

      this.renderGrid();
    });

    // Store the filter map
    this.filterMap = {};
    filterCategories.forEach((f) => {
      if (f.match) this.filterMap[f.id] = f.match;
    });
  },

  /**
   * Get filtered categories
   */
  getFilteredCategories() {
    let categories = [...SORTSAATHI.ewasteCategories];

    // Apply search
    if (this.searchQuery) {
      categories = categories.filter(
        (cat) =>
          cat.name.toLowerCase().includes(this.searchQuery) ||
          cat.description.toLowerCase().includes(this.searchQuery) ||
          cat.shortName.toLowerCase().includes(this.searchQuery) ||
          cat.examples.some((ex) => ex.toLowerCase().includes(this.searchQuery))
      );
    }

    // Apply filters
    if (this.currentFilters.size > 0) {
      const allowedIds = new Set();
      this.currentFilters.forEach((filterId) => {
        if (this.filterMap[filterId]) {
          this.filterMap[filterId].forEach((id) => allowedIds.add(id));
        }
      });
      categories = categories.filter((cat) => allowedIds.has(cat.id));
    }

    return categories;
  },

  /**
   * Render the product grid
   */
  renderGrid() {
    const grid = document.getElementById("price-grid");
    if (!grid) return;

    const categories = this.getFilteredCategories();
    grid.innerHTML = "";

    if (categories.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          ${Components.getIcon("search", 48)}
          <h3>No items found</h3>
          <p>Try a different search term or adjust your filters.</p>
        </div>
      `;
      return;
    }

    categories.forEach((cat) => {
      grid.appendChild(Components.renderProductCard(cat));
    });
  },

  /**
   * Setup price calculator
   */
  setupCalculator() {
    const calcCategory = document.getElementById("calc-category");
    const calcQuantity = document.getElementById("calc-quantity");
    const calcUnit = document.getElementById("calc-unit");
    const calcResult = document.getElementById("calc-result");
    const calcBtn = document.getElementById("calc-btn");

    if (!calcCategory) return;

    // Populate category dropdown
    calcCategory.innerHTML = '<option value="">Select a category</option>';
    SORTSAATHI.ewasteCategories.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = `${cat.name} (${cat.unit})`;
      calcCategory.appendChild(option);
    });

    // Update unit label when category changes
    calcCategory.addEventListener("change", () => {
      const cat = SORTSAATHI.ewasteCategories.find((c) => c.id === calcCategory.value);
      if (cat && calcUnit) {
        calcUnit.textContent = cat.unit.replace("per ", "");
      }
      this.calculateEstimate();
    });

    calcQuantity.addEventListener("input", () => this.calculateEstimate());

    if (calcBtn) {
      calcBtn.addEventListener("click", () => this.calculateEstimate());
    }
  },

  /**
   * Calculate and display estimate
   */
  calculateEstimate() {
    const calcCategory = document.getElementById("calc-category");
    const calcQuantity = document.getElementById("calc-quantity");
    const calcResult = document.getElementById("calc-result");
    const calcMinEl = document.getElementById("calc-min");
    const calcMaxEl = document.getElementById("calc-max");

    if (!calcCategory || !calcQuantity || !calcResult) return;

    const cat = SORTSAATHI.ewasteCategories.find((c) => c.id === calcCategory.value);
    const qty = parseFloat(calcQuantity.value);

    if (!cat || !qty || qty <= 0) {
      calcResult.classList.remove("active");
      return;
    }

    const minTotal = cat.priceMin * qty;
    const maxTotal = cat.priceMax * qty;

    if (calcMinEl) calcMinEl.textContent = `${SORTSAATHI.meta.currency}${minTotal.toLocaleString("en-IN")}`;
    if (calcMaxEl) calcMaxEl.textContent = `${SORTSAATHI.meta.currency}${maxTotal.toLocaleString("en-IN")}`;

    calcResult.classList.add("active");
  },
};
