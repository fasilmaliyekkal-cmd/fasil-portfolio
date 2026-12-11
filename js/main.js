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
// TYPING ANIMATION

const typingText = document.querySelector(".typing-text");

const words = [
    "CSE Student",
    "Tech Enthusiast",
    "Aspiring Developer",
    "Cybersecurity Enthusiast",
    "Robotics Explorer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentWord.substring(0, charIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        speed = 1200;
    } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }

    setTimeout(typeEffect, speed);
}

if (typingText) {
    typeEffect();
}
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    "section, .skill-card, .project-card, .education-card, .certificate-card"
);

revealElements.forEach((element) => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {
    revealObserver.observe(element);
});
