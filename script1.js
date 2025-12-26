// Word-by-word typing effect
const taglineText = "Aspiring Web Developer | Designer | Learner";
const words = taglineText.split(" ");
const taglineElement = document.querySelector(".typing");

let index = 0;
function typeWords() {
  if (index < words.length) {
    const wordSpan = document.createElement("span");
    wordSpan.textContent = words[index] + " ";
    wordSpan.style.opacity = 0;
    taglineElement.appendChild(wordSpan);

    // Fade-in animation per word
    setTimeout(() => {
      wordSpan.style.transition = "opacity 0.8s ease";
      wordSpan.style.opacity = 1;
    }, 100);

    index++;
    setTimeout(typeWords, 600); // Delay between words
  }
}
window.onload = typeWords;

// Floating particles background
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createParticles() {
  particles = [];
  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      speedX: Math.random() * 0.6 - 0.3,
      speedY: Math.random() * 0.6 - 0.3,
    });
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
    if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.fill();
  });
  requestAnimationFrame(animateParticles);
}

createParticles();
animateParticles();

// Scroll-to-Top Button
const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
