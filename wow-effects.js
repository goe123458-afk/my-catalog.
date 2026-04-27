// ==================== ВАУ-ЭФФЕКТЫ ====================

// Анимирующиеся счетчики при скролле
function setupCounterAnimation() {
  const statNumbers = document.querySelectorAll(".stat-number");
  let hasAnimated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        statNumbers.forEach((el) => {
          const finalValue = el.textContent.match(/\d+/)[0];
          animateCounter(el, finalValue);
        });
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector(".stats-section");
  if (statsSection) observer.observe(statsSection);
}

function animateCounter(element, finalValue) {
  const prefix = element.textContent.match(/^[^0-9]*/)[0];
  const suffix = element.textContent.match(/[^0-9]*$/)[0];
  let currentValue = 0;
  const target = parseInt(finalValue);
  const duration = 2000;
  const startTime = Date.now();

  function update() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    currentValue = Math.floor(target * progress);
    element.textContent = prefix + currentValue + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  update();
}

// Яркие пульсирующие кнопки
function setupButtonPulse() {
  const buttons = document.querySelectorAll(".button-primary");
  buttons.forEach((btn) => {
    btn.addEventListener("mouseenter", function() {
      this.style.boxShadow = "0 0 30px rgba(37, 99, 235, 0.6), 0 10px 40px rgba(37, 99, 235, 0.3)";
      this.style.transform = "scale(1.05)";
    });
    btn.addEventListener("mouseleave", function() {
      this.style.boxShadow = "";
      this.style.transform = "scale(1)";
    });
  });
}

// Параллакс для героя
function setupParallax() {
  const heroSection = document.querySelector(".hero-section");
  if (!heroSection) return;
  
  const slides = document.querySelectorAll(".slide");

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY;
    const heroHeight = heroSection.offsetHeight;

    if (scrollPos < heroHeight) {
      slides.forEach((slide) => {
        const offset = scrollPos * 0.5;
        slide.style.transform = `translateY(${offset}px)`;
      });
    }
  });
}

// Анимация элементов при скролле
function setupScrollAnimation() {
  const elements = document.querySelectorAll(".stat-card, .testimonial-card, .promo-card");
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "slideInUp 0.8s ease forwards";
        entry.target.style.opacity = "1";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  elements.forEach((el) => {
    el.style.opacity = "0";
    observer.observe(el);
  });
}

// Светящиеся иконки
function setupGlowingIcons() {
  const icons = document.querySelectorAll(".promo-icon");
  icons.forEach((icon) => {
    icon.addEventListener("mouseenter", function() {
      this.style.filter = "brightness(1.5) drop-shadow(0 0 12px rgba(37, 99, 235, 0.7))";
      this.style.transform = "scale(1.15)";
    });
    icon.addEventListener("mouseleave", function() {
      this.style.filter = "";
      this.style.transform = "scale(1)";
    });
  });
}

// Плавающие элементы в фоне
function createFloatingElements() {
  const heroSection = document.querySelector(".hero-section");
  if (!heroSection) return;

  const existingFloats = heroSection.querySelectorAll(".floating-element");
  if (existingFloats.length > 0) return;

  for (let i = 0; i < 5; i++) {
    const float = document.createElement("div");
    float.className = "floating-element";
    float.style.width = (20 + Math.random() * 60) + "px";
    float.style.height = float.style.width;
    float.style.left = Math.random() * 100 + "%";
    float.style.top = Math.random() * 100 + "%";
    float.style.position = "absolute";
    float.style.background = "rgba(37, 99, 235, " + (0.03 + Math.random() * 0.05) + ")";
    float.style.borderRadius = "50%";
    float.style.animation = `float ${5 + Math.random() * 10}s infinite ease-in-out`;
    float.style.pointerEvents = "none";
    heroSection.appendChild(float);
  }
}

// Текстовая анимация для заголовков
function setupTextAnimation() {
  const h1s = document.querySelectorAll(".hero-copy h1");
  h1s.forEach((h1) => {
    h1.style.animation = "slideInUp 0.8s ease-out 0.3s backwards";
  });
}

// Инициализация
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    setupCounterAnimation();
    setupButtonPulse();
    setupParallax();
    setupScrollAnimation();
    setupGlowingIcons();
    createFloatingElements();
    setupTextAnimation();
  }, 300);
});
