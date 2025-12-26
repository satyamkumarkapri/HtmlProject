// ---------- FORM NAVIGATION ----------
const pages = document.querySelectorAll(".page");
const progress = document.getElementById("progress");
let current = 0;

function updateForm() {
  pages.forEach((p, i) => p.classList.toggle("active", i === current));
  progress.style.width = ((current + 1) / pages.length) * 100 + "%";
}

document.getElementById("next1").onclick = () => { current = 1; updateForm(); };
document.getElementById("next2").onclick = () => { current = 2; updateForm(); };
document.getElementById("prev2").onclick = () => { current = 0; updateForm(); };
document.getElementById("prev3").onclick = () => { current = 1; updateForm(); };

// ---------- CONFETTI ----------
const confettiCanvas = document.getElementById("confetti");
const ctx = confettiCanvas.getContext("2d");
let confettis = [];

function resize() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function randomColor() {
  const colors = ["#fff", "#ffcc00", "#ff6699", "#66ffcc", "#99ccff", "#ff6666", "#66ff66"];
  return colors[Math.floor(Math.random() * colors.length)];
}

function createConfetti() {
  confettis = [];
  for (let i = 0; i < 200; i++) {
    confettis.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 6 + 4,
      d: Math.random() * 0.5 + 0.5,
      color: randomColor(),
      alpha: 1
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettis.forEach(c => {
    ctx.globalAlpha = c.alpha;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2, false);
    ctx.fillStyle = c.color;
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  updateConfetti();
}

function updateConfetti() {
  confettis.forEach(c => {
    c.y += c.d * 4;
    if (c.y > window.innerHeight) {
      c.y = 0;
      c.x = Math.random() * window.innerWidth;
    }
  });
}

function startConfetti() {
  createConfetti();
  const start = Date.now();
  const duration = 5000;
  function animate() {
    drawConfetti();
    const elapsed = Date.now() - start;
    if (elapsed < duration) {
      requestAnimationFrame(animate);
    } else {
      const fade = setInterval(() => {
        confettis.forEach(c => c.alpha -= 0.05);
        drawConfetti();
        if (confettis.every(c => c.alpha <= 0)) clearInterval(fade);
      }, 50);
    }
  }
  animate();
}

// ---------- SUBMIT ----------
const form = document.getElementById("multiForm");
form.onsubmit = (e) => {
  e.preventDefault();
  document.getElementById("mainWrapper").innerHTML = `
    <div style="text-align:center;padding:4rem;">
      <i class="fa-solid fa-circle-check" style="font-size:5rem;color:#fff;"></i>
      <h2 style="margin-top:1rem;">Thank You!</h2>
      <p>Your registration was successful 🎉</p>
      <button id="reloadBtn" style="
        margin-top:2rem;
        background:linear-gradient(90deg,#ff758c,#ff7eb3,#ffb199);
        color:#fff;border:none;padding:12px 20px;
        border-radius:10px;font-size:1rem;font-weight:600;cursor:pointer;">
        <i class='fa-solid fa-rotate-left'></i> Back to Home
      </button>
    </div>`;
  startConfetti();

  document.getElementById("reloadBtn").addEventListener("click", () => window.location.reload());
};
