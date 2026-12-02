/**
 * SortSaathi — Booth Locator
 * Real Google Maps live embed + Google Maps index in booth column + multi-pin Leaflet overview.
 */

const BoothLocator = {
  map: null,
  markers: [],
  activeFilters: new Set(),
  selectedBoothId: "booth-1",
  mapMode: "google", // "google" (live Google Maps iframe) | "pins" (all booths Leaflet view)
  initialized: false,

  init() {
    if (this.initialized) return;
    this.initialized = true;
    this.setupModeTabs();
    this.renderBoothList();
    this.setupFilters();
    this.setupSearch();
    this.selectBooth(this.selectedBoothId, {
      updateGoogleFrame: true,
      updateLeaflet: false,
      scrollMap: false,
    });
  },

  /**
   * Switch between Live Google Maps and All Booths Pin Map
   */
  setupModeTabs() {
    const tabs = document.querySelectorAll(".booth-map-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        this.setMapMode(tab.dataset.mapMode);
      });
    });
  },

  setMapMode(mode) {
    this.mapMode = mode;
    const googleWrapper = document.getElementById("google-map-wrapper");
    const leafletMap = document.getElementById("booth-map");

    document.querySelectorAll(".booth-map-tab").forEach((tab) => {
      const isActive = tab.dataset.mapMode === mode;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    if (mode === "google") {
      if (googleWrapper) googleWrapper.style.display = "block";
      if (leafletMap) leafletMap.style.display = "none";
    } else {
      if (googleWrapper) googleWrapper.style.display = "none";
      if (leafletMap) leafletMap.style.display = "block";
      if (!this.map) {
        this.setupMap();
      }
      this.refresh();
    }
  },

  /**
   * Initialize Leaflet multi-pin overview map
   */
  setupMap() {
    const mapContainer = document.getElementById("booth-map");
    if (!mapContainer || this.map) return;

    if (typeof L === "undefined") {
      mapContainer.innerHTML = `
        <div class="map-fallback">
          ${Components.getIcon("mapPin", 48)}
          <p>Map loading... Please wait.</p>
        </div>
      `;
      setTimeout(() => this.setupMap(), 1000);
      return;
    }

    this.map = L.map("booth-map", {
      center: [28.6139, 77.209],
      zoom: 11,
      scrollWheelZoom: true,
      zoomControl: true,
    });

    L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      maxZoom: 19,
      subdomains: "abcd",
    }).addTo(this.map);

    SORTSAATHI.booths.forEach((booth) => {
      const markerIcon = L.divIcon({
        html: `<div class="custom-marker-pin"><span>${booth.mapIndex || "•"}</span></div>`,
        className: "custom-marker-container",
        iconSize: [30, 30],
        iconAnchor: [15, 30],
        popupAnchor: [0, -30],
      });

      const marker = L.marker([booth.lat, booth.lng], { icon: markerIcon }).addTo(this.map);

      const categories = booth.acceptedCategories
        .slice(0, 3)
        .map((catId) => {
          const cat = SORTSAATHI.ewasteCategories.find((c) => c.id === catId);
          return cat ? cat.shortName : catId;
        })
        .join(", ");

      marker.bindPopup(`
        <div class="map-popup">
          <h4>#${booth.mapIndex || ""} ${booth.name}</h4>
          <p>${booth.address}</p>
          <p><strong>${booth.openingHours}</strong> · ${booth.daysOpen}</p>
          <p>Accepts: ${categories}...</p>
          <span class="booth-status booth-status--${booth.status === "Open" ? "open" : "closed"}">${booth.status}</span>
          <a class="map-popup-directions" href="https://www.google.com/maps/dir/?api=1&destination=${booth.lat},${booth.lng}" target="_blank" rel="noopener">📍 ${typeof I18n !== "undefined" ? I18n.t("booths.openInMaps") : "Open in Google Maps"}</a>
        </div>
      `);

      marker.on("click", () => {
        this.selectBooth(booth.id, { updateGoogleFrame: true, updateLeaflet: false });
      });

      marker.boothId = booth.id;
      this.markers.push(marker);
    });

    setTimeout(() => {
      if (this.map) this.map.invalidateSize();
    }, 300);
  },

  /**
   * Filter booths from search and checkboxes
   */
  getFilteredBooths(filter = null) {
    let booths = [...SORTSAATHI.booths];

    if (filter) {
      const query = filter.toLowerCase();
      booths = booths.filter(
        (b) =>
          b.name.toLowerCase().includes(query) ||
          b.address.toLowerCase().includes(query)
      );
    }

    if (this.activeFilters.size > 0) {
      booths = booths.filter((booth) =>
        [...this.activeFilters].every(
          (filterId) =>
            booth.acceptedCategories.includes(filterId) ||
            (filterId === "battery" && booth.hasBatteryCollection) ||
            (filterId === "bulky" && booth.hasBulkyCollection)
        )
      );
    }

    return booths;
  },

  /**
   * Render Google Maps numbered index quick-jump bar in booth column
   */
  renderIndexBar(booths) {
    const indexBar = document.getElementById("booth-index-bar");
    if (!indexBar) return;

    indexBar.innerHTML = booths
      .map(
        (booth) => `
        <button
          type="button"
          class="booth-index-pill ${booth.id === this.selectedBoothId ? "active" : ""}"
          data-booth="${booth.id}"
          title="${booth.name}"
        >
          <span class="booth-index-num">#${booth.mapIndex || ""}</span>
          <span class="booth-index-area">${booth.name.replace("SortSaathi Booth — ", "")}</span>
        </button>
      `
      )
      .join("");

    indexBar.querySelectorAll(".booth-index-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        this.focusBooth(pill.dataset.booth);
        const card = document.querySelector(`.booth-card[data-booth="${pill.dataset.booth}"]`);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });
  },

  /**
   * Render booth cards in sidebar column
   */
  renderBoothList(filter = null) {
    const container = document.getElementById("booth-list");
    if (!container) return;

    const searchVal = filter !== null ? filter : document.getElementById("booth-search")?.value || "";
    const booths = this.getFilteredBooths(searchVal);

    this.renderIndexBar(booths);
    container.innerHTML = "";

    if (booths.length === 0) {
      container.innerHTML = `
        <div class="empty-state empty-state--small">
          ${Components.getIcon("mapPin", 36)}
          <p>No booths match your filters.</p>
        </div>
      `;
      return;
    }

    booths.forEach((booth) => {
      const card = Components.renderBoothCard(booth);
      if (booth.id === this.selectedBoothId) {
        card.classList.add("booth-card--active");
      }
      card.addEventListener("click", () => {
        this.focusBooth(booth.id);
      });
      container.appendChild(card);
    });
  },

  /**
   * Select a booth and update Google Maps iframe, active bar, and booth column highlights
   */
  selectBooth(boothId, options = {}) {
    const {
      updateGoogleFrame = true,
      updateLeaflet = true,
      scrollMap = false,
    } = options;

    const booth = SORTSAATHI.booths.find((b) => b.id === boothId);
    if (!booth) return;

    this.selectedBoothId = booth.id;

    // Update Google Maps embedded iframe to real-life booth location
    if (updateGoogleFrame) {
      const iframe = document.getElementById("google-map-frame");
      if (iframe) {
        const query = encodeURIComponent(booth.googleMapsQuery || `${booth.lat},${booth.lng}`);
        const targetSrc = `https://maps.google.com/maps?q=${query}&z=15&output=embed`;
        if (iframe.src !== targetSrc) {
          iframe.src = targetSrc;
        }
      }
    }

    // Update active booth indicator and "Open in Google Maps" toolbar link
    const activeIndexEl = document.getElementById("active-booth-index");
    const activeNameEl = document.getElementById("active-booth-name");
    const externalLink = document.getElementById("booth-map-external-link");

    if (activeIndexEl) activeIndexEl.textContent = `#${booth.mapIndex || ""}`;
    if (activeNameEl) activeNameEl.textContent = `${booth.name} — ${booth.address}`;
    if (externalLink) {
      const query = encodeURIComponent(booth.googleMapsQuery || `${booth.lat},${booth.lng}`);
      externalLink.href = `https://www.google.com/maps/search/?api=1&query=${query}`;
    }

    // Highlight active booth card and index pill in the booth column
    document.querySelectorAll(".booth-card").forEach((c) => {
      c.classList.toggle("booth-card--active", c.dataset.booth === boothId);
    });
    document.querySelectorAll(".booth-index-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.booth === boothId);
    });

    // Update Leaflet map if initialized
    if (updateLeaflet && this.map) {
      this.map.setView([booth.lat, booth.lng], 14, { animate: true });
      const marker = this.markers.find((m) => m.boothId === boothId);
      if (marker) marker.openPopup();
    }

    if (scrollMap && window.innerWidth < 1024) {
      document.querySelector(".booth-map-container")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  },

  /**
   * Focus map on a specific booth when user selects from the booth column
   */
  focusBooth(boothId) {
    this.selectBooth(boothId, {
      updateGoogleFrame: true,
      updateLeaflet: true,
      scrollMap: true,
    });
  },

  /**
   * Setup booth filters
   */
  setupFilters() {
    const filterContainer = document.getElementById("booth-filters");
    if (!filterContainer) return;

    filterContainer.addEventListener("change", (e) => {
      if (e.target.type !== "checkbox") return;
      const value = e.target.value;

      if (e.target.checked) {
        this.activeFilters.add(value);
      } else {
        this.activeFilters.delete(value);
      }

      this.renderBoothList(document.getElementById("booth-search")?.value);
      this.updateMarkerVisibility();
    });
  },

  /**
   * Update marker visibility based on filters
   */
  updateMarkerVisibility() {
    if (!this.map) return;

    this.markers.forEach((marker) => {
      const booth = SORTSAATHI.booths.find((b) => b.id === marker.boothId);
      if (!booth) return;

      let visible = true;
      if (this.activeFilters.size > 0) {
        visible = [...this.activeFilters].every(
          (filterId) =>
            booth.acceptedCategories.includes(filterId) ||
            (filterId === "battery" && booth.hasBatteryCollection) ||
            (filterId === "bulky" && booth.hasBulkyCollection)
        );
      }

      if (visible) {
        marker.addTo(this.map);
      } else {
        marker.remove();
      }
    });
  },

  /**
   * Setup booth search
   */
  setupSearch() {
    const searchInput = document.getElementById("booth-search");
    if (!searchInput) return;

    let timer;
    searchInput.addEventListener("input", (e) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        this.renderBoothList(e.target.value);
      }, 200);
    });
  },

  /**
   * Invalidate map size (call when booth section becomes visible)
   */
  refresh() {
    if (this.map && this.mapMode === "pins") {
      setTimeout(() => this.map.invalidateSize(), 100);
    }
  },
};
