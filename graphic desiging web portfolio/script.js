// ===============================
// ALI GRAPHICS PORTFOLIO
// ===============================

// Image Popup
const popup = document.getElementById("popup");
const popupImg = document.getElementById("popup-img");
const closeBtn = document.getElementById("close");

const images = document.querySelectorAll(".card img, .profile-img");

images.forEach((image) => {

    image.addEventListener("click", () => {

        popup.style.display = "flex";

        popupImg.src = image.src;

        document.body.style.overflow = "hidden";

    });

});

// Close Button

closeBtn.addEventListener("click", closePopup);

// Click Outside

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        closePopup();

    }

});

// ESC Key

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        closePopup();

    }

});

function closePopup() {

    popup.style.display = "none";

    popupImg.src = "";

    document.body.style.overflow = "auto";

}

// ===============================
// Navbar Shadow
// ===============================

const header = document.querySelector("header");

// ===============================
// Scroll Reveal Animation
// ===============================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";

        }

    });

}, {
    threshold: 0.2
});

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    card.style.transition = "all .6s ease";

    observer.observe(card);

});

// ===============================
// Active Navigation
// ===============================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a, .logo");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===============================
// Smooth Scroll
// ===============================

navLinks.forEach(link => {

    link.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({

            behavior: "smooth"

        });

    });

});

// Copy Phone Number

const phone = document.getElementById("phone");
const message = document.getElementById("copy-message");

phone.addEventListener("click", () => {

    navigator.clipboard.writeText("03095183266");

    message.textContent = "✅ Phone number copied!";

    setTimeout(() => {

        message.textContent = "";

    }, 2000);

});

// ===============================
// Word Typing Animation
// ===============================

const typing = document.getElementById("typing");

const words = [
    "Creative Graphic Designer",
    "Logo Designer",
    "Thumbnail Designer",
    "Social Media Designer",
    "Brand Identity Designer"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function type() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typing.textContent = currentWord.substring(0, letterIndex + 1);
        letterIndex++;

        if (letterIndex === currentWord.length) {

            deleting = true;

            setTimeout(type, 3000); // Wait 3 seconds

            return;
        }

    } else {

        typing.textContent = currentWord.substring(0, letterIndex - 1);
        letterIndex--;

        if (letterIndex === 0) {

            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;

        }

    }

    setTimeout(type, deleting ? 40 : 90);

}

type();


// ===============================
// Mobile Menu
// ===============================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

});

document.querySelectorAll("#nav-menu a").forEach(link=>{

    link.addEventListener("click",()=>{

        navMenu.classList.remove("active");

    });

});

// ===============================
// Auto Hide Navbar
// ===============================

let lastScroll = 0;

window.addEventListener("scroll", () => {

    const currentScroll = window.pageYOffset;

    // Keep navbar visible near the top
    if (currentScroll <= 80) {
        header.classList.remove("hide");
        lastScroll = currentScroll;
        return;
    }

    if (currentScroll > lastScroll) {

        // Scrolling down
        header.classList.add("hide");

    } else {

        // Scrolling up
        header.classList.remove("hide");

    }

    lastScroll = currentScroll;

});

document.getElementById("year").textContent = new Date().getFullYear();

console.log("Ali Graphics Portfolio Loaded Successfully 🚀");