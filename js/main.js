// FASIL PORTFOLIO
// Main JavaScript

document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to Fasil's Portfolio!");

    // Mobile Navigation

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

        menuToggle.textContent =
            navLinks.classList.contains("active") ? "✕" : "☰";

    });

    // Close menu after clicking a link

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";

        });

    });

});
