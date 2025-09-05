// Typing effect
const roles = ["AI/ML Engineer", "Full-Stack Developer", "Creative Problem Solver"];
let roleIndex = 0, charIndex = 0;
const typingElement = document.querySelector(".typing");

function type() {
  if (charIndex < roles[roleIndex].length) {
    typingElement.textContent += roles[roleIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, 100);
  } else {
    setTimeout(erase, 1500);
  }
}
function erase() {
  if (charIndex > 0) {
    typingElement.textContent = roles[roleIndex].substring(0, charIndex-1);
    charIndex--;
    setTimeout(erase, 50);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(type, 500);
  }
}
document.addEventListener("DOMContentLoaded", () => { type(); });

// Scroll animations
const fadeElems = document.querySelectorAll(".fade-in");
window.addEventListener("scroll", () => {
  fadeElems.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) el.classList.add("visible");
  });
});
