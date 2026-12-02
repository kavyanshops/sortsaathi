/**
 * SortSaathi — Pickup Request Form
 * Client-side form handling with validation, photo preview, and simulated submission.
 */

const PickupForm = {
  init() {
    this.form = document.getElementById("pickup-form");
    this.confirmationEl = document.getElementById("pickup-confirmation");
    if (!this.form) return;

    this.setupCategoryDropdown();
    this.setupDatePicker();
    this.setupPhotoUpload();
    this.setupFormValidation();
  },

  /**
   * Populate category dropdown from data
   */
  setupCategoryDropdown() {
    const select = document.getElementById("pickup-category");
    if (!select) return;

    select.innerHTML = '<option value="">Select item category</option>';
    SORTSAATHI.ewasteCategories.forEach((cat) => {
      const option = document.createElement("option");
      option.value = cat.id;
      option.textContent = cat.name;
      select.appendChild(option);
    });
  },

  /**
   * Setup date picker with min date = today
   */
  setupDatePicker() {
    const dateInput = document.getElementById("pickup-date");
    if (!dateInput) return;

    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate() + 1).padStart(2, "0"); // Tomorrow at minimum
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  },

  /**
   * Setup photo upload with preview
   */
  setupPhotoUpload() {
    const fileInput = document.getElementById("pickup-photo");
    const preview = document.getElementById("pickup-photo-preview");
    const dropZone = document.getElementById("pickup-photo-zone");

    if (!fileInput || !preview) return;

    fileInput.addEventListener("change", (e) => {
      this.handleFiles(e.target.files, preview);
    });

    // Drag and drop support
    if (dropZone) {
      dropZone.addEventListener("dragover", (e) => {
        e.preventDefault();
        dropZone.classList.add("drag-over");
      });

      dropZone.addEventListener("dragleave", () => {
        dropZone.classList.remove("drag-over");
      });

      dropZone.addEventListener("drop", (e) => {
        e.preventDefault();
        dropZone.classList.remove("drag-over");
        if (e.dataTransfer.files.length) {
          fileInput.files = e.dataTransfer.files;
          this.handleFiles(e.dataTransfer.files, preview);
        }
      });

      dropZone.addEventListener("click", () => fileInput.click());
    }
  },

  /**
   * Handle file selection and show preview
   */
  handleFiles(files, preview) {
    preview.innerHTML = "";
    if (!files || files.length === 0) {
      preview.style.display = "none";
      return;
    }

    const file = files[0];
    if (!file.type.startsWith("image/")) {
      preview.innerHTML = '<p class="form-error">Please upload an image file.</p>';
      preview.style.display = "block";
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      preview.innerHTML = `
        <div class="photo-preview">
          <img src="${e.target.result}" alt="Item photo preview">
          <button type="button" class="photo-remove" aria-label="Remove photo">
            ${Components.getIcon("x", 16)}
          </button>
        </div>
      `;
      preview.style.display = "block";

      preview.querySelector(".photo-remove").addEventListener("click", () => {
        const fileInput = document.getElementById("pickup-photo");
        fileInput.value = "";
        preview.innerHTML = "";
        preview.style.display = "none";
      });
    };
    reader.readAsDataURL(file);
  },

  /**
   * Setup form validation and submission
   */
  setupFormValidation() {
    if (!this.form) return;

    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      this.handleSubmit();
    });

    // Clear errors on input
    this.form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("input-error");
        const errorEl = field.parentElement.querySelector(".form-error");
        if (errorEl) errorEl.remove();
      });
    });
  },

  /**
   * Handle form submission
   */
  handleSubmit() {
    // Validate required fields
    const name = document.getElementById("pickup-name");
    const phone = document.getElementById("pickup-phone");
    const locality = document.getElementById("pickup-locality");
    const category = document.getElementById("pickup-category");
    const quantity = document.getElementById("pickup-quantity");

    let isValid = true;

    const validateField = (field, message) => {
      if (!field.value.trim()) {
        field.classList.add("input-error");
        const existing = field.parentElement.querySelector(".form-error");
        if (!existing) {
          const error = document.createElement("span");
          error.className = "form-error";
          error.textContent = message;
          field.parentElement.appendChild(error);
        }
        isValid = false;
      }
    };

    validateField(name, "Please enter your name");
    validateField(phone, "Please enter your contact number");
    validateField(locality, "Please enter your locality or PIN code");
    validateField(category, "Please select an item category");
    validateField(quantity, "Please enter approximate quantity");

    // Validate phone format
    if (phone.value.trim() && !/^[6-9]\d{9}$/.test(phone.value.trim())) {
      phone.classList.add("input-error");
      const existing = phone.parentElement.querySelector(".form-error");
      if (!existing) {
        const error = document.createElement("span");
        error.className = "form-error";
        error.textContent = "Please enter a valid 10-digit mobile number";
        phone.parentElement.appendChild(error);
      }
      isValid = false;
    }

    if (!isValid) {
      // Focus first invalid field
      const firstError = this.form.querySelector(".input-error");
      if (firstError) firstError.focus();
      return;
    }

    // Simulate submission
    this.showSubmitting();

    setTimeout(() => {
      this.showConfirmation({
        name: name.value,
        phone: phone.value,
        locality: locality.value,
        category: category.options[category.selectedIndex].text,
        quantity: quantity.value,
        date: document.getElementById("pickup-date")?.value || "To be confirmed",
      });
    }, 1500);
  },

  /**
   * Show submitting state
   */
  showSubmitting() {
    const submitBtn = this.form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner"></span> Submitting...`;
    }
  },

  /**
   * Show confirmation screen
   */
  showConfirmation(data) {
    if (!this.confirmationEl) return;

    this.form.style.display = "none";
    this.confirmationEl.style.display = "block";
    this.confirmationEl.innerHTML = `
      <div class="confirmation-content">
        <div class="confirmation-icon">${Components.getIcon("checkCircle", 64)}</div>
        <h2>Pickup Request Submitted!</h2>
        <p class="confirmation-note">This is a prototype demonstration. In a live system, your request would be sent to a SortSaathi coordinator.</p>

        <div class="confirmation-details">
          <h3>Request Summary</h3>
          <dl>
            <dt>Name</dt><dd>${data.name}</dd>
            <dt>Contact</dt><dd>${data.phone}</dd>
            <dt>Locality</dt><dd>${data.locality}</dd>
            <dt>Item Category</dt><dd>${data.category}</dd>
            <dt>Quantity</dt><dd>${data.quantity}</dd>
            <dt>Preferred Date</dt><dd>${data.date}</dd>
          </dl>
        </div>

        <div class="confirmation-actions">
          <button class="btn btn-primary" type="button" id="pickup-new-request">Submit Another Request</button>
          <button class="btn btn-secondary" type="button" onclick="window.location.hash='#home'">Back to Home</button>
        </div>
      </div>
    `;

    document.getElementById("pickup-new-request")?.addEventListener("click", () => {
      this.resetForm();
    });
  },

  /**
   * Reset form
   */
  resetForm() {
    if (!this.form || !this.confirmationEl) return;

    this.form.reset();
    this.form.style.display = "block";
    this.confirmationEl.style.display = "none";

    const submitBtn = this.form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = `${Components.getIcon("truck", 20)} Request Pickup`;
    }

    const preview = document.getElementById("pickup-photo-preview");
    if (preview) {
      preview.innerHTML = "";
      preview.style.display = "none";
    }
  },
};
