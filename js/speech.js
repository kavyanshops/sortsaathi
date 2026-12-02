/**
 * SortSaathi — Text-to-Speech Module
 * Uses Web Speech API to read page content aloud in English or Hindi.
 */

const Speech = {
  speaking: false,
  utterance: null,

  init() {
    const btn = document.getElementById('speech-toggle');
    if (!btn) return;

    // Check support
    if (!('speechSynthesis' in window)) {
      btn.style.display = 'none';
      return;
    }

    btn.addEventListener('click', () => this.toggle());
  },

  /** Toggle reading of current section */
  toggle() {
    if (this.speaking) {
      this.stop();
    } else {
      this.readCurrentSection();
    }
  },

  /** Read the visible section's main content */
  readCurrentSection() {
    const section = document.querySelector('.page-section.active');
    if (!section) return;

    // Gather readable text: headings, paragraphs, list items, card titles
    const selectors = 'h1, h2, h3, p, li, .card-title, .card-description, .step-title, .step-description, .safety-list li, .alert-card-content';
    const elements = section.querySelectorAll(selectors);
    const textParts = [];

    elements.forEach(el => {
      const text = el.textContent.trim();
      if (text && text.length > 2) textParts.push(text);
    });

    let fullText = textParts.join('. ');
    // Limit to ~3000 chars to avoid very long reads
    if (fullText.length > 3000) fullText = fullText.substring(0, 3000) + '. ...';

    if (!fullText) return;

    this.speak(fullText);
  },

  /** Speak text with appropriate language */
  speak(text) {
    if (!('speechSynthesis' in window)) return;

    speechSynthesis.cancel(); // Clear any previous

    const lang = (typeof I18n !== 'undefined' && I18n.currentLang === 'hi') ? 'hi-IN' : 'en-IN';

    this.utterance = new SpeechSynthesisUtterance(text);
    this.utterance.lang = lang;
    this.utterance.rate = 0.9;
    this.utterance.pitch = 1.0;

    // Try to find a matching voice
    const voices = speechSynthesis.getVoices();
    const match = voices.find(v => v.lang.startsWith(lang.split('-')[0]));
    if (match) this.utterance.voice = match;

    this.utterance.onstart = () => {
      this.speaking = true;
      this.updateButton(true);
    };

    this.utterance.onend = () => {
      this.speaking = false;
      this.updateButton(false);
    };

    this.utterance.onerror = () => {
      this.speaking = false;
      this.updateButton(false);
    };

    speechSynthesis.speak(this.utterance);
  },

  /** Stop speaking */
  stop() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    this.speaking = false;
    this.updateButton(false);
  },

  /** Update button visual state */
  updateButton(active) {
    const btn = document.getElementById('speech-toggle');
    if (!btn) return;
    btn.classList.toggle('speech-active', active);
    const label = typeof I18n !== 'undefined'
      ? (active ? I18n.t('speech.stopReading') : I18n.t('speech.readAloud'))
      : (active ? 'Stop reading' : 'Read aloud');
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  }
};

// Pre-load voices (some browsers need this)
if ('speechSynthesis' in window) {
  speechSynthesis.getVoices();
  speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
}
