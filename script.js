// ========================
// Theme Toggle
// ========================

const THEMES = ["vibrant", "sunset", "ocean", "forest", "purple"];
const THEME_KEY = "preferred-theme";
const themeToggle = document.getElementById("themeToggle");
const themeBtn = document.querySelector(".theme-btn");
const themeIcon = document.querySelector(".theme-icon");

// Theme icons
const themeIcons = {
  vibrant: "🌈",
  sunset: "🌅",
  ocean: "🌊",
  forest: "🌲",
  purple: "💜",
};

// Initialize theme from localStorage or system preference
function initTheme() {
  let savedTheme = localStorage.getItem(THEME_KEY);

  if (!savedTheme) {
    // Check system preference
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;
    savedTheme = prefersDark ? "ocean" : "vibrant";
  }

  setTheme(savedTheme);
}

// Set theme
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  updateThemeIcon(theme);
}

// Update theme icon
function updateThemeIcon(theme) {
  themeIcon.textContent = themeIcons[theme] || "🌈";
}

// Cycle through themes
themeBtn.addEventListener("click", () => {
  const currentTheme =
    document.documentElement.getAttribute("data-theme") || "vibrant";
  const currentIndex = THEMES.indexOf(currentTheme);
  const nextIndex = (currentIndex + 1) % THEMES.length;
  const nextTheme = THEMES[nextIndex];

  setTheme(nextTheme);

  // Add rotation animation
  themeIcon.style.transform = "rotate(180deg)";
  setTimeout(() => {
    themeIcon.style.transform = "rotate(0)";
  }, 300);
});

// Listen for system theme changes
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", (e) => {
    const newTheme = e.matches ? "ocean" : "vibrant";
    if (!localStorage.getItem(THEME_KEY)) {
      setTheme(newTheme);
    }
  });

// Initialize on page load
window.addEventListener("load", initTheme);

// ========================
// Mobile Menu Toggle
// ========================

const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const navMenu = document.getElementById("navMenu");

mobileMenuToggle.addEventListener("click", () => {
  mobileMenuToggle.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-link");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuToggle.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// ========================
// Smooth Scroll Behavior
// ========================

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ========================
// Scroll Animation
// ========================

const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Add animation to elements on page load
window.addEventListener("load", () => {
  const skillCards = document.querySelectorAll(".skill-card");
  const projectCards = document.querySelectorAll(".project-card");
  const statItems = document.querySelectorAll(".stat");

  const animateElements = [...skillCards, ...projectCards, ...statItems];
  animateElements.forEach((element, index) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = `opacity 0.6s ease-out ${
      index * 0.1
    }s, transform 0.6s ease-out ${index * 0.1}s`;
    observer.observe(element);
  });
});

// ========================
// Contact Form Handling
// ========================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form values
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validate form
  if (!name || !email || !message) {
    showAlert("Please fill in all fields", "error");
    return;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showAlert("Please enter a valid email address", "error");
    return;
  }

  // Simulate form submission
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const originalText = submitButton.textContent;
  submitButton.textContent = "Sending...";
  submitButton.disabled = true;

  // Simulate API call
  setTimeout(() => {
    showAlert(
      "Message sent successfully! I'll get back to you soon.",
      "success"
    );
    contactForm.reset();
    submitButton.textContent = originalText;
    submitButton.disabled = false;
  }, 1500);
});

// Alert notification function
function showAlert(message, type) {
  const alertDiv = document.createElement("div");
  alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        font-weight: 500;
        max-width: 400px;
    `;

  if (type === "success") {
    alertDiv.style.backgroundColor = "#10b981";
    alertDiv.style.color = "white";
  } else if (type === "error") {
    alertDiv.style.backgroundColor = "#ef4444";
    alertDiv.style.color = "white";
  }

  alertDiv.textContent = message;
  document.body.appendChild(alertDiv);

  // Remove alert after 4 seconds
  setTimeout(() => {
    alertDiv.style.animation = "slideOutRight 0.3s ease-out";
    setTimeout(() => alertDiv.remove(), 300);
  }, 4000);
}

// ========================
// Add CSS animations dynamically
// ========================

const style = document.createElement("style");
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);

// ========================
// Scroll to Top Button
// ========================

let scrollToTopBtn = document.querySelector(".scroll-to-top");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    if (!scrollToTopBtn) {
      scrollToTopBtn = document.createElement("button");
      scrollToTopBtn.className = "scroll-to-top";
      scrollToTopBtn.innerHTML = "↑";
      scrollToTopBtn.style.cssText = `
                position: fixed;
                bottom: 30px;
                right: 30px;
                width: 50px;
                height: 50px;
                background-color: #2563eb;
                color: white;
                border: none;
                border-radius: 50%;
                cursor: pointer;
                font-size: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 999;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
      document.body.appendChild(scrollToTopBtn);

      scrollToTopBtn.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        });
      });
    }
    scrollToTopBtn.style.opacity = "1";
    scrollToTopBtn.style.pointerEvents = "auto";
  } else if (scrollToTopBtn) {
    scrollToTopBtn.style.opacity = "0";
    scrollToTopBtn.style.pointerEvents = "none";
  }
});

// ========================
// Header Shadow on Scroll
// ========================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 10) {
    header.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.08)";
  } else {
    header.style.boxShadow = "none";
  }
});

// ========================
// Counter Animation for Stats
// ========================

function animateCounter(element, target, duration = 2000) {
  let current = 0;
  const increment = target / (duration / 16);
  const isPercentage = element.textContent.includes("%");

  const counter = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target + (isPercentage ? "%" : "");
      clearInterval(counter);
    } else {
      element.textContent = Math.floor(current) + (isPercentage ? "%" : "");
    }
  }, 16);
}

// Trigger counter animation when stats come into view
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const statNumbers = entry.target.querySelectorAll(".stat h3");
        statNumbers.forEach((stat) => {
          const targetValue = parseInt(stat.textContent);
          animateCounter(stat, targetValue);
        });
        statsObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

const aboutStats = document.querySelector(".about-stats");
if (aboutStats) {
  statsObserver.observe(aboutStats);
}

// ========================
// Lazy Loading Images
// ========================

if ("IntersectionObserver" in window) {
  const images = document.querySelectorAll("img[data-src]");
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute("data-src");
        imageObserver.unobserve(img);
      }
    });
  });

  images.forEach((img) => imageObserver.observe(img));
}
