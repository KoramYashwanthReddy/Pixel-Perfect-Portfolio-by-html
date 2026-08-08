/* Interactive Visual Animations */

// 1. Cursor Follower
export function initCursorFollower() {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let dotX = -100, dotY = -100;
  let ringX = -100, ringY = -100;
  let targetX = -100, targetY = -100;
  let visible = false;

  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    
    if (!visible) {
      dot.style.opacity = '1';
      ring.style.opacity = '1';
      visible = true;
    }
  });

  const tick = () => {
    // Easing equations (simulates spring stiffness/damping)
    dotX += (targetX - dotX) * 0.2;
    dotY += (targetY - dotY) * 0.2;
    ringX += (targetX - ringX) * 0.08;
    ringY += (targetY - ringY) * 0.08;

    dot.style.left = `${dotX}px`;
    dot.style.top = `${dotY}px`;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;

    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// 2. Role Text Scrambler
const ROLES = ["Full Stack Engineer", "System Architect", "AI Builder", "Backend Specialist"];
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^";

export function initScrambleText() {
  const el = document.querySelector('.scramble-text');
  if (!el) return;

  let roleIdx = 0;
  let intervalId = null;

  const scramble = (text) => {
    let iteration = 0;
    clearInterval(intervalId);
    
    intervalId = setInterval(() => {
      el.textContent = text
        .split("")
        .map((char, idx) => {
          if (char === " ") return " ";
          if (idx < iteration) return text[idx];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      if (iteration >= text.length) {
        clearInterval(intervalId);
        el.textContent = text;
      }
      iteration += 0.4;
    }, 30);
  };

  // Run initial state
  el.textContent = ROLES[0];

  // Set interval to rotate roles
  setInterval(() => {
    roleIdx = (roleIdx + 1) % ROLES.length;
    scramble(ROLES[roleIdx]);
  }, 3000);
}

// 3. Hero Particles
export function initHeroParticles() {
  const container = document.getElementById('particles-container');
  if (!container) return;

  const particleCount = 18;
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    const size = 2 + (i % 3);
    const x = (i * 37.3 + 10) % 100;
    const y = (i * 23.7 + 5) % 100;
    const delay = (i * 0.3) % 4;

    particle.style.position = 'absolute';
    particle.style.borderRadius = '50%';
    particle.style.backgroundColor = 'hsl(var(--foreground) / 0.2)';
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}%`;
    particle.style.top = `${y}%`;
    particle.style.animation = `float-particle ${4 + size}s ease-in-out infinite`;
    particle.style.animationDelay = `${delay}s`;
    
    container.appendChild(particle);
  }
}

// 4. Parallax Scroll effect on Hero
export function initParallaxScroll() {
  const heroContent = document.querySelector('#hero .hero-content');
  if (!heroContent) return;

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < 600) {
      // opacity moves from 1 to 0 up to 400px scroll
      const opacity = Math.max(0, 1 - scrollY / 400);
      // y translation moves up to 120px at 600px scroll
      const yVal = scrollY * 0.2;
      
      heroContent.style.transform = `translateY(${yVal}px)`;
      heroContent.style.opacity = `${opacity}`;
    }
  });
}

// 5. Scroll Reveal Up Observer
export function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal-up');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // Reveal only once
      }
    });
  }, observerOptions);

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });
}
