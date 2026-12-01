// Wait until the HTML document has completely loaded
document.addEventListener("DOMContentLoaded", () => {
  // 1. AUTOMATIC FOOTER YEAR
  const yearSpan = document.getElementById("current-year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. MOBILE NAVIGATION MENU TOGGLE
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  const links = document.querySelectorAll(".nav-link");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close the mobile menu automatically after clicking a link
    links.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. INTERACTIVE SKILL CATEGORY FILTER
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillCards = document.querySelectorAll(".skill-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Remove "active" highlight from all buttons, then add to clicked button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.dataset.filter;

      // Show or hide each skill card based on the selected category
      skillCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // 4. CONTACT FORM VALIDATION & CONFIRMATION MESSAGE
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (event) => {
      // Prevent the browser from reloading the page on submit
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      // Basic checks for empty fields and valid email format
      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in your name, email, and message.";
        formStatus.className = "form-status error";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
      }

      // Show success feedback (this is a static front-end demo without a backend server)
      formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
      formStatus.className = "form-status success";
      contactForm.reset();
    });
  }
});
