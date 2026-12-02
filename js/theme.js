/**
 * SortSaathi — Interactive Eco-Theme Color Switcher
 * Allows users to switch between attractive eco-friendly palettes in real time.
 */

const ThemeManager = {
  currentTheme: "emerald",

  themes: {
    emerald: {
      id: "emerald",
      nameEn: "Forest Emerald",
      nameHi: "फ़ॉरेस्ट एमराल्ड",
      swatch: "#1F6E43",
      accentSwatch: "#D96B34",
      vars: {
        "--color-sage": "#1F6E43",
        "--color-sage-hover": "#165232",
        "--color-eco-accent": "#2E9E5B",
        "--color-pale-sage": "#DCF0E4",
        "--color-offwhite": "#F4F7F2",
        "--color-terracotta": "#D96B34",
        "--color-terracotta-hover": "#BD5825",
      },
    },
    teal: {
      id: "teal",
      nameEn: "Botanical Teal",
      nameHi: "बोटैनिकल टील",
      swatch: "#146B6E",
      accentSwatch: "#D97706",
      vars: {
        "--color-sage": "#146B6E",
        "--color-sage-hover": "#0F5053",
        "--color-eco-accent": "#1E9B99",
        "--color-pale-sage": "#D8EFEF",
        "--color-offwhite": "#F1F7F6",
        "--color-terracotta": "#D97706",
        "--color-terracotta-hover": "#B45309",
      },
    },
    olive: {
      id: "olive",
      nameEn: "Olive Grove",
      nameHi: "ऑलिव ग्रोव",
      swatch: "#3E6B24",
      accentSwatch: "#C86D3B",
      vars: {
        "--color-sage": "#3E6B24",
        "--color-sage-hover": "#2D4F1A",
        "--color-eco-accent": "#5A9B34",
        "--color-pale-sage": "#E2EED9",
        "--color-offwhite": "#F5F7F0",
        "--color-terracotta": "#C86D3B",
        "--color-terracotta-hover": "#A9572A",
      },
    },
    terracotta: {
      id: "terracotta",
      nameEn: "Warm Earth",
      nameHi: "वॉर्म अर्थ",
      swatch: "#9A4322",
      accentSwatch: "#1F6E43",
      vars: {
        "--color-sage": "#8D4023",
        "--color-sage-hover": "#6E3019",
        "--color-eco-accent": "#1F6E43",
        "--color-pale-sage": "#F2E2D8",
        "--color-offwhite": "#F8F4EE",
        "--color-terracotta": "#1F6E43",
        "--color-terracotta-hover": "#165232",
      },
    },
  },

  init() {
    const saved = localStorage.getItem("sortsaathi-theme");
    if (saved && this.themes[saved]) {
      this.applyTheme(saved, false);
    } else {
      this.applyTheme("emerald", false);
    }
    this.renderPickers();
  },

  applyTheme(themeId, persist = true) {
    const theme = this.themes[themeId];
    if (!theme) return;
    this.currentTheme = themeId;

    const root = document.documentElement;
    Object.entries(theme.vars).forEach(([prop, value]) => {
      root.style.setProperty(prop, value);
    });

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme.vars["--color-sage"]);
    }

    if (persist) {
      localStorage.setItem("sortsaathi-theme", themeId);
    }

    document.querySelectorAll(".theme-swatch-btn").forEach((btn) => {
      const active = btn.dataset.theme === themeId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  },

  renderPickers() {
    const containers = document.querySelectorAll("[data-theme-picker]");
    const isHi = typeof I18n !== "undefined" && I18n.currentLang === "hi";

    containers.forEach((container) => {
      container.innerHTML = Object.values(this.themes)
        .map((theme) => {
          const label = isHi ? theme.nameHi : theme.nameEn;
          const active = theme.id === this.currentTheme ? "active" : "";
          return `
            <button
              type="button"
              class="theme-swatch-btn ${active}"
              data-theme="${theme.id}"
              aria-pressed="${theme.id === this.currentTheme}"
              title="${label}"
            >
              <span class="theme-swatch-dot" style="background: linear-gradient(135deg, ${theme.swatch} 55%, ${theme.accentSwatch} 55%);"></span>
              <span class="theme-swatch-name">${label}</span>
            </button>
          `;
        })
        .join("");

      container.querySelectorAll(".theme-swatch-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.applyTheme(btn.dataset.theme);
        });
      });
    });
  },
};
