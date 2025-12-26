// Animate boxes on scroll
const boxes = document.querySelectorAll('.box');

function revealBoxes() {
  const triggerBottom = window.innerHeight * 0.9;
  boxes.forEach(box => {
    const boxTop = box.getBoundingClientRect().top;
    if (boxTop < triggerBottom) {
      box.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealBoxes);
revealBoxes();

// Parallax / floating effect on mouse move
const container = document.querySelector('.about-container');

document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20; // range -10 to +10
  const y = (e.clientY / window.innerHeight - 0.5) * 20; // range -10 to +10
  container.style.transform = `translateX(${x}px) translateY(${y}px)`;
});

// Optional: small scroll parallax
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  container.style.transform = `translateY(${scrollY * 0.05}px)`;
});
