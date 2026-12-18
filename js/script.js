
// ==========================================
// UNNATI CAR TOURS & TRAVELS
// MAIN JAVASCRIPT
// ==========================================

// WhatsApp Business Number
// Replace with your real number: 91 + 10 digit mobile number
const WHATSAPP_NUMBER = "919325842291";


// ==========================================
// AUTOMATIC FOOTER YEAR
// ==========================================

document.querySelectorAll(".year").forEach(el => {
  el.textContent = new Date().getFullYear();
});


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuToggle && nav) {

  menuToggle.addEventListener("click", () => {

    const isOpen = nav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";

  });

  nav.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      nav.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";

    });

  });

}


// ==========================================
// LIGHT / DARK MODE (LIGHT IS THE DEFAULT)
// ==========================================

const themeButtons = document.querySelectorAll(".theme-toggle");
const savedTheme = localStorage.getItem("unnati-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

const updateThemeButtons = () => {
  const isDark = document.body.classList.contains("dark");
  themeButtons.forEach(button => {
    button.textContent = isDark ? "☀" : "☾";
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    button.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");
  });
};

updateThemeButtons();

themeButtons.forEach(button => {
  button.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("unnati-theme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeButtons();
  });
});


// ==========================================
// HOMEPAGE HERO SLIDER
// ==========================================

const slides = [...document.querySelectorAll(".hero-slide")];

const dots = [...document.querySelectorAll(".dot")];

if (slides.length) {

  let current = 0;
  let timer;

  const showSlide = index => {

    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });

  };

  const start = () => {

    clearInterval(timer);

    timer = setInterval(() => {
      showSlide(current + 1);
    }, 5000);

  };

  document.querySelector(".slider-prev")?.addEventListener("click", () => {
    showSlide(current - 1);
    start();
  });

  document.querySelector(".slider-next")?.addEventListener("click", () => {
    showSlide(current + 1);
    start();
  });

  dots.forEach((dot, i) => {

    dot.addEventListener("click", () => {
      showSlide(i);
      start();
    });

  });

  start();

}


// ==========================================
// WHATSAPP BOOKING ENQUIRY
// ==========================================

const bookingForm = document.querySelector(".booking-form");

if (bookingForm) {

  // Prevent selecting past journey dates
  const dateInput = bookingForm.querySelector('input[name="date"]');

  if (dateInput) {

    const today = new Date();

    const localToday = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0")
    ].join("-");

    dateInput.min = localToday;

  }


  bookingForm.addEventListener("submit", event => {

    event.preventDefault();

    // Validate booking form
    if (!bookingForm.reportValidity()) return;

    const data = new FormData(bookingForm);

    // Customer details
    const name = data.get("name")?.trim() || "";
    const phone = data.get("phone")?.trim() || "";
    const pickup = data.get("pickup")?.trim() || "";
    const destination = data.get("destination")?.trim() || "";
    const date = data.get("date") || "";
    const passengers = data.get("passengers") || "";
    const journey = data.get("journey") || "";
    const additionalMessage =
      data.get("message")?.trim() || "No additional message";


    // Professional WhatsApp message
    const message = [
      "🚘 *NEW BOOKING ENQUIRY*",
      "━━━━━━━━━━━━━━━━━━━━",
      "",
      "Hello Unnati Car Tours & Travels,",
      "",
      "I would like to enquire about a car booking.",
      "",
      "👤 *CUSTOMER DETAILS*",
      `Name: ${name}`,
      `Mobile: ${phone}`,
      "",
      "📍 *JOURNEY DETAILS*",
      `Pickup Location: ${pickup}`,
      `Destination: ${destination}`,
      `Journey Date: ${date}`,
      `Passengers: ${passengers}`,
      `Journey Type: ${journey}`,
      "",
      "📝 *ADDITIONAL MESSAGE*",
      additionalMessage,
      "",
      "━━━━━━━━━━━━━━━━━━━━",
      "Please share the available vehicles,",
      "pricing and booking confirmation.",
      "",
      "Thank you! 🙏"
    ].join("\n");


    // Open WhatsApp with booking details
    const url =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");


    // Booking status
    const status = bookingForm.querySelector(".form-status");

    if (status) {

      status.textContent =
        "WhatsApp opened with your booking details. Please press SEND to submit your enquiry.";

    }

  });

}


// ==========================================
// SCROLL REVEAL ANIMATION
// ==========================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && revealItems.length) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealItems.forEach(item => {
    revealObserver.observe(item);
  });

} else {

  revealItems.forEach(item => {
    item.classList.add("is-visible");
  });

}


// ==========================================
// END OF UNNATI WEBSITE JAVASCRIPT
// ==========================================
