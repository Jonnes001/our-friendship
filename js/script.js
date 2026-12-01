// Set this to the date your friendship began (YYYY-MM-DD).
const FRIENDSHIP_START_DATE = "2024-05-30";

const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    mainNav.classList.toggle("is-open", !isOpen);
  });

  mainNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      mainNav.classList.remove("is-open");
    }
  });
}

function getFriendshipDuration(startValue, now = new Date()) {
  const [year, month, day] = startValue.split("-").map(Number);
  const start = new Date(year, month - 1, day);

  if (Number.isNaN(start.getTime()) || start > now) {
    return "Set your start date";
  }

  let years = now.getFullYear() - start.getFullYear();
  let months = now.getMonth() - start.getMonth();
  let days = now.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    const previousMonthDays = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
    days += previousMonthDays;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const parts = [];
  if (years) parts.push(`${years} ${years === 1 ? "year" : "years"}`);
  if (months || !years) parts.push(`${months} ${months === 1 ? "month" : "months"}`);
  if (!years && !months) parts.push(`${days} ${days === 1 ? "day" : "days"}`);
  return parts.join(", ");
}

const friendshipDuration = getFriendshipDuration(FRIENDSHIP_START_DATE);
document.querySelectorAll("#friendship-counter, #friendship-counter-large").forEach((counter) => {
  counter.textContent = friendshipDuration;
});

const slideshow = document.querySelector("[data-slideshow]");
if (slideshow) {
  const slides = [...slideshow.querySelectorAll(".hero-slide")];
  const indexLabel = slideshow.querySelector("[data-slide-index]");
  let currentSlide = 0;
  let slideshowTimer;

  const showSlide = (nextIndex) => {
    currentSlide = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, index) => slide.classList.toggle("is-active", index === currentSlide));
    indexLabel.textContent = String(currentSlide + 1).padStart(2, "0");
  };

  const restartSlideshow = () => {
    window.clearInterval(slideshowTimer);
    slideshowTimer = window.setInterval(() => showSlide(currentSlide + 1), 5500);
  };

  slideshow.querySelectorAll("[data-slide]").forEach((button) => {
    button.addEventListener("click", () => {
      showSlide(currentSlide + (button.dataset.slide === "next" ? 1 : -1));
      restartSlideshow();
    });
  });
  restartSlideshow();
}

const lightbox = document.querySelector(".lightbox");
if (lightbox) {
  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxTitle = lightbox.querySelector(".lightbox-copy strong");
  const lightboxDetail = lightbox.querySelector(".lightbox-copy p");

  document.querySelectorAll(".polaroid[data-photo]").forEach((photo) => {
    photo.addEventListener("click", () => {
      lightboxImage.src = photo.dataset.photo;
      lightboxImage.alt = photo.querySelector("img").alt;
      lightboxTitle.textContent = photo.dataset.caption;
      lightboxDetail.textContent = photo.dataset.detail;
      lightbox.showModal();
    });
  });

  lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("close", () => {
    lightboxImage.removeAttribute("src");
  });
}

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});