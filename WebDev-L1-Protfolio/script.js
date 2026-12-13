const words = ["Web Developer", "Pyhton Learner", "Student form Kolkata"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById("typing");

function typeEffect() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }
    typingElement.textContent = currentWord.substring(0, charIndex);

    if (!isDeleting && charIndex === currentWord.length) {
        setTimeout(() => { isDeleting = true; }, 1200);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
    }
    const speed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, speed);
}
typeEffect();

const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("show");
});

const themeBtn = document.getElementById("theme-btn");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if (document.body.classList.contains("dark")) {
        themeBtn.textContent = "Light";
    } else {
        themeBtn.textContent = "Dark";
    }
});
function downloadResume() {
    alert("Resume will be added soon! Please conatct me on email for now.");
}

function sendMessage(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    document.getElementById("form-msg").textContent = "Thanks " + name + "! Your message is received. I will reply soon.";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("msg").value = "";
}