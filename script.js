const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

document.body.classList.add("loading");

window.addEventListener("load", () => {
  document.body.classList.remove("loading");
  document.querySelector(".loader")?.classList.add("hidden");
});

document.addEventListener("pointermove", (event) => {
  document.documentElement.style.setProperty("--mx", `${event.clientX}px`);
  document.documentElement.style.setProperty("--my", `${event.clientY}px`);
});

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll(".particle-field").forEach((field) => {
  const total = 18;
  for (let index = 0; index < total; index += 1) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.animationDuration = `${16 + Math.random() * 16}s`;
    particle.style.animationDelay = `${Math.random() * -18}s`;
    particle.style.opacity = `${0.16 + Math.random() * 0.28}`;
    field.appendChild(particle);
  }
});

document.querySelectorAll("[data-slider]").forEach((slider) => {
  const slides = [...slider.querySelectorAll(".slide")];
  const dotsWrap = slider.querySelector(".slider-dots");
  let current = 0;

  const showSlide = (next) => {
    slides[current].classList.remove("active");
    dotsWrap.children[current].classList.remove("active");
    current = next;
    slides[current].classList.add("active");
    dotsWrap.children[current].classList.add("active");
  };

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.className = `slider-dot${index === 0 ? " active" : ""}`;
    dot.type = "button";
    dot.setAttribute("aria-label", `Show banner ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index));
    dotsWrap.appendChild(dot);
  });

  setInterval(() => showSlide((current + 1) % slides.length), 5200);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const counter = entry.target;
    const target = Number(counter.dataset.count);
    const duration = 1500;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      counter.textContent = Math.floor(progress * target).toLocaleString("en-IN");
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
    counterObserver.unobserve(counter);
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-count]").forEach((counter) => counterObserver.observe(counter));

document.querySelectorAll(".faq-item").forEach((item) => {
  item.addEventListener("click", () => {
    item.classList.toggle("open");
  });
});

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");

document.querySelectorAll("[data-lightbox]").forEach((item) => {
  item.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = item.dataset.lightbox;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  });
});

lightbox?.querySelector("button")?.addEventListener("click", () => {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
  }
});

window.addEventListener("scroll", () => {
  const offset = Math.min(window.scrollY * 0.08, 80);
  document.querySelectorAll(".hero-bg, .contact-banner img").forEach((media) => {
    media.style.transform = `translateY(${offset}px) scale(1.04)`;
  });
});

const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = [...contactForm.querySelectorAll("input, select, textarea")];
    const status = contactForm.querySelector(".form-status");
    let valid = true;

    fields.forEach((field) => {
      field.classList.remove("field-error");
      if (!field.checkValidity()) {
        field.classList.add("field-error");
        valid = false;
      }
    });

    if (!valid) {
      status.textContent = "Please complete the highlighted fields with valid details.";
      status.classList.add("show");
      return;
    }

    const name = new FormData(contactForm).get("name");
    status.textContent = `Thank you, ${name}. Solar Bala has received your enquiry and will contact you shortly.`;
    status.classList.add("show");
    contactForm.reset();
  });
}
