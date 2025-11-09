document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".skill-bar span").forEach((el) => {
    const val = el.getAttribute("data-value") || 0;
    el.style.width = "0%";

    setTimeout(() => (el.style.width = val + "%"), 120);
  });
});

// Initialize EmailJS with your public key
(function () {
  emailjs.init("FUsblCFN33xDcP8o7"); // Add quotes around your public key
})();

// Add contact form functionality
document
  .getElementById("contact-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    const btn = document.querySelector(".send-btn");
    btn.textContent = "Sending...";

    const templateParams = {
      from_name: document.getElementById("name").value,
      from_email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    };

    emailjs
      .send("service_6dn9tlf", "template_8in99pn", templateParams) // Add quotes around IDs
      .then(
        function () {
          btn.textContent = "Message Sent!";
          document.getElementById("contact-form").reset();
          setTimeout(() => (btn.textContent = "Send Message"), 3000);
        },
        function (error) {
          console.log("FAILED...", error);
          btn.textContent = "Failed to send";
          setTimeout(() => (btn.textContent = "Send Message"), 3000);
        }
      );
  });

// Smooth scrolling for navigation links
document.querySelectorAll(".navbar a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

window.addEventListener("scroll", () => {
  let current = "";

  document.querySelectorAll("section").forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".navbar a").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").substring(1) === current) {
      link.classList.add("active");
    }
  });
});

// Theme toggle functionality
document.getElementById("theme-toggle").addEventListener("click", function () {
  const body = document.body;
  const icon = this.querySelector("i");

  if (body.classList.contains("light-mode")) {
    // Switch to dark mode (original background)
    body.classList.remove("light-mode");
    body.style.backgroundImage = 'url("image.png")';
    icon.classList.remove("ri-moon-line");
    icon.classList.add("ri-sun-line");
    localStorage.setItem("theme", "dark");
  } else {
    // Switch to light mode (white background)
    body.classList.add("light-mode");
    body.style.backgroundImage = 'none';
    body.style.backgroundColor = '#ffffff';
    icon.classList.remove("ri-sun-line");
    icon.classList.add("ri-moon-line");
    localStorage.setItem("theme", "light");
  }
});

// Initialize theme on page load
document.addEventListener("DOMContentLoaded", () => {
  // Theme initialization
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    document.body.style.backgroundImage = 'none';
    document.body.style.backgroundColor = '#ffffff';
    document.querySelector(".theme-toggle i")
      .classList.replace("ri-sun-line", "ri-moon-line");
  } else {
    document.body.style.backgroundImage = 'url("image.png")';
  }

  // Menu functionality
  const menuIcon = document.querySelector('#menu-icon');
  const navbar = document.querySelector('.navbar');

  menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
  };

  // Close menu when clicking a nav link
  document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
      menuIcon.classList.remove('bx-x');
      navbar.classList.remove('active');
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && !menuIcon.contains(e.target)) {
      menuIcon.classList.remove('bx-x');
      navbar.classList.remove('active');
    }
  });
});

