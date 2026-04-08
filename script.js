document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 750,
    once: true,
    offset: 80
  });

  GLightbox({
    selector: ".glightbox",
    touchNavigation: true
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Animated counters when About stats become visible.
  const counters = document.querySelectorAll(".counter");
  if (counters.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.getAttribute("data-target") || 0);
        const duration = 1200;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          el.textContent = Math.floor(progress * target).toString();
          if (progress < 1) requestAnimationFrame(tick);
          else el.textContent = target.toString();
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.35 });

    counters.forEach((counter) => observer.observe(counter));
  }

  // Auto-close mobile menu after clicking a nav link.
  const navLinks = document.querySelectorAll("#navMenu .nav-link");
  const menu = document.getElementById("navMenu");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (!menu || !menu.classList.contains("show")) return;
      const collapse = bootstrap.Collapse.getOrCreateInstance(menu);
      collapse.hide();
    });
  });

  // Formspree AJAX submit with inline feedback.
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      formStatus.className = "form-status";
      formStatus.textContent = "Sending message...";

      const action = contactForm.getAttribute("action") || "";
      if (action.includes("your-form-id")) {
        formStatus.classList.add("error");
        formStatus.textContent = "Please connect your Formspree form ID before submitting.";
        return;
      }

      try {
        const response = await fetch(action, {
          method: "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" }
        });
        if (!response.ok) throw new Error("Submit failed");

        contactForm.reset();
        formStatus.classList.add("success");
        formStatus.textContent = "Message sent successfully. We will contact you shortly.";
      } catch (err) {
        formStatus.classList.add("error");
        formStatus.textContent = "Message could not be sent right now. Please try again or call us.";
      }
    });
  }
});
