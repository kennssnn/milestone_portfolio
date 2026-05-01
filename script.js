document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Theme Switcher Logic ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;
  
  themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    htmlElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('milestones_theme', nextTheme);
  });

  // Keep preference saved across visits
  const savedTheme = localStorage.getItem('milestones_theme');
  if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
  }


  // --- 2. Lightbox Modal Logic ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.close-btn');
  const cards = document.querySelectorAll('.card');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.gallery-img');
      const title = card.querySelector('.card-title').innerText;
      const desc = card.querySelector('.card-desc').innerText;

      lightboxImg.src = img.src;
      lightboxCaption.innerHTML = `<strong>${title}</strong> — ${desc}`;
      lightbox.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // Stop body scrolling while lightbox is active
    });
  });

  const closeLightbox = () => {
    lightbox.style.display = 'none';
    document.body.style.overflow = 'auto'; // Enable scrolling again
  };

  closeBtn.addEventListener('click', closeLightbox);
  
  // Close when clicking background
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Close with escape key
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.style.display === 'flex') {
      closeLightbox();
    }
  });


  // --- 3. Scroll Reveal Animation Logic ---
  const revealItems = document.querySelectorAll('.scroll-reveal');

  const revealOnScroll = () => {
    revealItems.forEach(item => {
      const itemTop = item.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      
      // Trigger when item is 15% visible from bottom of screen
      if (itemTop < windowHeight - (windowHeight * 0.15)) {
        item.classList.add('visible');
      }
    });
  };

  // Run on load and on scroll
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();
});