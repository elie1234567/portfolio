import '../../css/style.css';
document.getElementById("year").textContent = new Date().getFullYear();

// Typewriter effect for elements with .typewriter
const typewriterEls = document.querySelectorAll(".typewriter");

typewriterEls.forEach((el) => {
  const fullText = el.textContent;
  el.textContent = "";
  let index = 0;
  const speed = 30; // milliseconds per character

  const type = () => {
    if (index <= fullText.length) {
      el.textContent = fullText.slice(0, index);
      index++;
      setTimeout(type, speed);
    }
  };

  type();
});
document.addEventListener('touchstart', (e) => {
  console.log('Touch detected on:', e.target);
});
document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // Optionnel : seulement la première apparition
        }
      });
    },
    {
      threshold: 0.1 // Quand 10% de l'élément est visible
    }
  );

  revealElements.forEach(el => observer.observe(el));
});


// Scroll reveal using IntersectionObserver
const revealEls = document.querySelectorAll(".reveal-on-scroll");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealEls.forEach((el) => observer.observe(el));

// Contact form: open mail client with prefilled message
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email || !message) {
    contactStatus.textContent = "Merci de remplir tous les champs.";
    contactStatus.style.color = "#f97373";
    return;
  }

  const subject = encodeURIComponent(`Nouveau message depuis le portfolio – ${name}`);
  const body = encodeURIComponent(
    `Nom : ${name}\nEmail : ${email}\n\nMessage :\n${message}`
  );

  // Met ici l'adresse email de destination (déjà la tienne dans le mailto)
  const mailto = `mailto:elie.randrianantenaina301@gmail.com?subject=${subject}&body=${body}`;
  window.location.href = mailto;

  contactStatus.textContent =
    "Votre application de messagerie va s’ouvrir pour envoyer le message.";
  contactStatus.style.color = "#21c78a";

  contactForm.reset();
});
// JS : bulles animées
const canvas = document.getElementById('bubble-bg');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Bubble {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 12 + 4;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
    this.color = `rgba(33, 199, 138, ${Math.random() * 0.6 + 0.2})`;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.x < -this.radius || this.x > canvas.width + this.radius ||
        this.y < -this.radius || this.y > canvas.height + this.radius) {
      this.reset();
    }
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

const bubbles = [];
for (let i = 0; i < 60; i++) bubbles.push(new Bubble());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bubbles.forEach(b => {
    b.update();
    b.draw();
  });
  requestAnimationFrame(animate);
}

animate();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
// Fonction pour le carrousel automatique
function startRobotSlider() {
    const slider = document.getElementById('robot-slider');
    if (!slider) return;

    const slides = slider.querySelectorAll('.robot-slide');
    let currentSlide = 0;

    function changeSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length; 
        slides[currentSlide].classList.add('active');
    }

    // Démarrer l'intervalle : changement toutes les 3000 ms (3 secondes)
    setInterval(changeSlide, 3000); 
}

// Appeler la fonction au chargement du contenu (si votre main.js le permet)
document.addEventListener('DOMContentLoaded', startRobotSlider);