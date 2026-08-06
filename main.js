function createParticles() {
  const container = document.getElementById('particleContainer');
  const particleSymbols =['🌿', '🌶️', '🧄', '🍂', '🍄' ];

  for (let i = 0; i < 15; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      particle.textContent = particleSymbols[Math.floor(Math.random() * particleSymbols.length)];

      const randomLeft = Math.random() * 100;
      const randomDuration = 15 + Math.random() * 15;
      const randomDelay = Math.random() * 5;
      const randomSize = 40 + Math.random() * 60;

      particle.style.left = randomLeft + '%';
      particle.style.fontSize = randomSize + 'px';
      particle.style.animationDuration = randomDuration + 's';
      particle.style.animationDelay = randomDelay + 's';

      container.appendChild(particle);
  }
}

function createRipple(event) {
  const link = event.currentTarget;
  const rect = link.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const ripple = document.createElement('span');
  ripple.classList.add('ripple');
  ripple.style.left = (x - 100) + 'px';
  ripple.style.top = (y - 100) + 'px';
  ripple.style.animation = 'rippleEffect 0.6s ease-out';

  link.appendChild(ripple);

  setTimeout(() => ripple.remove(), 600);
}

function observeElements() {
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              entry.target.style.opacity = '1';
              entry.target.style.transform = 'translateY(0)';
          }
      });
  }, { threshold: 0.1 });

  document.querySelectorAll('.social-link').forEach(link => {
      observer.observe(link);
  });
}

document.querySelectorAll('.social-link').forEach(link => {
  link.addEventListener('click', createRipple);
});

const logoElement = document.getElementById('logoElement');
logoElement.addEventListener('click', function() {
  this.style.transform = 'rotateY(360deg) scale(1.1)';
  setTimeout(() => {
      this.style.transform = 'rotateY(0deg) scale(1)';
  }, 600);
});

createParticles();
observeElements();

window.addEventListener('scroll', function() {
  const particles = document.querySelectorAll('.particle');
  particles.forEach((particle, index) => {
      const speed = 0.5 + (index * 0.1);
      particle.style.transform = `translateY(${window.scrollY * speed}px)`;
  });
});
