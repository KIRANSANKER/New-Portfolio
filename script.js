// ========== HEADER SCROLL ==========
window.addEventListener('scroll', () => {
  const header = document.getElementById('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

/* ========== HAMBURGER MENU ========== */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

document.querySelectorAll('.mob-link').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

/* ========== TYPED TEXT EFFECT ========== */
const words = [
  'FullStack Developer',
  'Java Developer',
  'FrontEnd Developer',
  'Creative Coder'
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.getElementById('typed');

function type() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    typedEl.textContent = currentWord.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(type, 1800);
      return;
    }
  } else {
    typedEl.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(type, isDeleting ? 60 : 100);
}

type();

/* ========== PARTICLE CANVAS ========== */
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5 + 0.5;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.life = 0;
    this.maxLife = Math.random() * 300 + 200;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(180,180,180,${this.alpha * (1 - this.life / this.maxLife)})`;
    ctx.fill();
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.life++;
    if (this.life > this.maxLife ||
      this.x < 0 || this.x > canvas.width ||
      this.y < 0 || this.y > canvas.height) {
      this.reset();
    }
  }
}

// Create particles
for (let i = 0; i < 120; i++) {
  particles.push(new Particle());
}

// Draw connection lines between nearby particles
function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(150,150,150,${0.08 * (1 - dist / 100)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawConnections();
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}

animateParticles();

/* ========== FLIP CARD ========== */
function flipCard(card) {
  const inner = card.querySelector('.photo-inner');
  inner.classList.toggle('flip');
}

/* ========== SCROLL REVEAL ========== */
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger children if inside a grid
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));


/* ========== CONTACT FORM (GOOGLE SHEET) ========== */
document.addEventListener("DOMContentLoaded", () => {
  const scriptURL = "https://script.google.com/macros/s/AKfycbzrVQm-5t4GUy3l-THRJuAIlBENwqsq9znXORxaEzioF5fHyyEBeqkNR_iywb8txttzEw/exec";
  const form = document.forms["submit-to-google-sheet"];
  const msg = document.getElementById("formSuccess");
  const btn = document.getElementById("submitBtn");

  if (!form) {
    console.error("Form not found! Check form name='submit-to-google-sheet'");
    return;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    btn.innerHTML = "Sending...";
    btn.disabled = true;

    fetch(scriptURL, {
      method: "POST",
      mode: "no-cors",
      body: new FormData(form)
    })
    .then(() => {
      msg.style.display = "block";
      msg.innerHTML = "Message Sent Successfully ✅";

      setTimeout(() => {
        msg.style.display = "none";
        msg.innerHTML = "";
      }, 2000);

      form.reset();
      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
    })
    .catch((error) => {
      msg.style.display = "block";
      msg.innerHTML = "Error Sending Message ❌";
      console.log(error);

      btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
      btn.disabled = false;
    });
  });
});

/* ========== SMOOTH ACTIVE NAV HIGHLIGHT ========== */
const sections = document.querySelectorAll('section[id], div[id]');
const navLinks = document.querySelectorAll('.links li a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active-link');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active-link');
    }
  });
});
