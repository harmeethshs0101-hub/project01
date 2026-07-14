// =========================================================
// Core site interactions
// =========================================================

const doc = document.documentElement;
const body = document.body;

window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    preloader.classList.add("hide");
    setTimeout(() => preloader.remove(), 700);
  }
});

window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  const progressBar = document.getElementById("progressBar");
  const scrollTopBtn = document.getElementById("scrollTop");
  const scrollValue = window.scrollY;
  const maxScroll = doc.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? (scrollValue / maxScroll) * 100 : 0;

  if (header) {
    header.classList.toggle("scrolled", scrollValue > 40);
  }

  if (progressBar) {
    progressBar.style.width = `${progress}%`;
  }

  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle("show", scrollValue > 600);
  }
});

const scrollTopBtn = document.getElementById("scrollTop");
if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");

const activeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { threshold: 0.45 }
);

sections.forEach((section) => activeObserver.observe(section));

const navbarCollapse = document.getElementById("navbarNav");
if (navbarCollapse) {
  navbarCollapse.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const collapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
      if (window.innerWidth < 992) {
        collapse.hide();
      }
    });
  });
}

const counters = document.querySelectorAll(".counter");
const counterObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = Number(entry.target.getAttribute("data-target"));
        let count = 0;
        const duration = 1400;
        const stepTime = Math.max(16, Math.floor(duration / target));
        const interval = setInterval(() => {
          count += 1;
          entry.target.textContent = `${count}+`;
          if (count >= target) {
            clearInterval(interval);
            entry.target.textContent = `${target}+`;
            observer.disconnect();
          }
        }, stepTime);
      }
    });
  },
  { threshold: 0.6 }
);

counters.forEach((counter) => counterObserver.observe(counter));

const lazyImages = document.querySelectorAll("img[data-src], img[loading='lazy']");
const imageObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute("data-src");
        }
        observer.unobserve(img);
      }
    });
  },
  { rootMargin: "200px 0px" }
);

lazyImages.forEach((img) => imageObserver.observe(img));

const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const filter = button.getAttribute("data-filter");
    projectItems.forEach((item) => {
      const matches = filter === "all" || item.getAttribute("data-category") === filter;
      item.classList.toggle("is-hidden", !matches);
    });
  });
});

document.querySelectorAll(".btn, .nav-link, .social-links a").forEach((element) => {
  element.addEventListener("click", (event) => {
    const ripple = document.createElement("span");
    ripple.className = "ripple";
    ripple.style.left = `${event.clientX - element.getBoundingClientRect().left}px`;
    ripple.style.top = `${event.clientY - element.getBoundingClientRect().top}px`;
    element.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

const revealElements = document.querySelectorAll(
  ".section-heading, .info-card, .counter-card, .service-card, .project-card, .timeline-item, .feature-spotlight, .testimonial-card, .cta-box, .contact-card, .support-card"
);
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("reveal", "is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

revealElements.forEach((element) => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

const assistantWidget = document.getElementById("assistantWidget");
const assistantToggle = document.getElementById("assistantToggle");

if (assistantWidget && assistantToggle) {
  assistantToggle.addEventListener("click", () => {
    assistantWidget.classList.toggle("is-open");
    const isOpen = assistantWidget.classList.contains("is-open");
    assistantToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (form && formStatus) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = form.querySelector("#name").value.trim();
    const email = form.querySelector("#email").value.trim();
    const phone = form.querySelector("#phone").value.trim();
    const subject = form.querySelector("#subject").value.trim();
    const message = form.querySelector("#message").value.trim();

    if (!name || !email || !phone || !subject || !message) {
      formStatus.textContent = "Please complete all required fields before submitting.";
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      formStatus.textContent = "Please enter a valid email address.";
      return;
    }

    if (phone.length < 7) {
      formStatus.textContent = "Please enter a valid phone number.";
      return;
    }

    formStatus.textContent = "Thanks! Your message has been received and we’ll get back to you shortly.";
    form.reset();
  });
}
