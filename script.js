/* =================================
   DARK / LIGHT THEME
================================= */

const themeToggle = document.getElementById("themeToggle");

const themeIcon = document.getElementById("themeIcon");


// Load saved theme

const savedTheme = localStorage.getItem("portfolio-theme");


// Apply saved theme

if (savedTheme === "dark") {

    document.documentElement.setAttribute("data-theme", "dark");

    themeIcon.textContent = "Light";

} else {

    document.documentElement.removeAttribute("data-theme");

    themeIcon.textContent = "Dark";

}


// Theme toggle button

themeToggle.addEventListener("click", () => {

    const currentTheme =
        document.documentElement.getAttribute("data-theme");


    if (currentTheme === "dark") {

        document.documentElement.removeAttribute("data-theme");

        themeIcon.textContent = "Dark";

        localStorage.setItem("portfolio-theme", "light");

    } else {

        document.documentElement.setAttribute("data-theme", "dark");

        themeIcon.textContent = "Light";

        localStorage.setItem("portfolio-theme", "dark");

    }

});


/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-links a");


// Open and close navigation

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


// Close menu after clicking a link

navItems.forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


// Close menu when clicking outside

document.addEventListener("click", (event) => {

    const clickedInsideMenu =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

    if (!clickedInsideMenu) {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

});


/* =================================
   SCROLL REVEAL ANIMATION
================================= */

const revealElements = document.querySelectorAll(".reveal");


// Check reduced motion preference

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);


// Disable animation for users who prefer reduced motion

if (prefersReducedMotion.matches) {

    revealElements.forEach((element) => {

        element.classList.add("active");

    });

} else {

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.12

        }

    );


    revealElements.forEach((element) => {

        observer.observe(element);

    });

}


/* =================================
   CURRENT YEAR IN FOOTER
================================= */

const footerText = document.querySelector(".footer p");

if (footerText) {

    footerText.textContent =
        `© ${new Date().getFullYear()} Lenka Vyshnavi. All rights reserved.`;

}