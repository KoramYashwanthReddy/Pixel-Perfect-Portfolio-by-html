/* Navigation Controls */

export function initNavigation() {
  const header = document.querySelector('.header-nav');
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const navLinks = document.querySelectorAll('.nav-link');
  const drawerLinks = document.querySelectorAll('.mobile-drawer-link');
  const logo = document.querySelector('.logo');

  // 1. Header scroll effect
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial run

  // 2. Mobile drawer toggling
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      menuBtn.classList.toggle('open');
      drawer.classList.toggle('open');
    });

    // Close mobile menu when clicking drawer links
    drawerLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        scrollToSection(targetId);
        menuBtn.classList.remove('open');
        drawer.classList.remove('open');
      });
    });
  }

  // 3. Smooth scroll helper
  const scrollToSection = (id) => {
    const targetElement = document.querySelector(id);
    if (targetElement) {
      // Calculate header offset
      const headerOffset = header.offsetHeight;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Intercept click on desktop nav links
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      scrollToSection(targetId);
    });
  });

  // Intercept click on Logo
  if (logo) {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToSection('#hero');
    });
  }

  // 4. ScrollSpy: Highlight active link based on scroll position
  const sections = document.querySelectorAll('section[id]');
  const scrollSpy = () => {
    const scrollY = window.pageYOffset;
    const headerHeight = header.offsetHeight + 50;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - headerHeight;
      const sectionId = current.getAttribute('id');
      
      // Find corresponding link
      const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
      if (activeLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          activeLink.classList.add('active');
        } else {
          activeLink.classList.remove('active');
        }
      }
    });
  };
  window.addEventListener('scroll', scrollSpy);
  scrollSpy(); // Initial run
}
