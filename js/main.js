/* Main Application Entrypoint */

import { initNavigation } from './navigation.js';
import { 
  initCursorFollower, 
  initScrambleText, 
  initHeroParticles, 
  initParallaxScroll, 
  initScrollReveal 
} from './animations.js';
import { 
  initTheme, 
  initCardTilt, 
  initProjectsModal, 
  initSkillsTabs, 
  initTerminalMode 
} from './interactions.js';
import { initContactForm } from './form.js';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize styles & navigation
  initTheme();
  initNavigation();

  // Initialize interactive animation elements
  initCursorFollower();
  initScrambleText();
  initHeroParticles();
  initParallaxScroll();
  initScrollReveal();

  // Initialize interactive components
  initCardTilt();
  initProjectsModal();
  initSkillsTabs();
  initTerminalMode();

  // Initialize contact form handler
  initContactForm();

  console.log("Static portfolio application initialized successfully.");
});
