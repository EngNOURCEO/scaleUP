// Burger menu
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Dark Mode - Set dark mode as default
const darkBtn = document.getElementById('dark-btn');
document.body.classList.add('dark-mode');

darkBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// Language Toggle - Set English as default
const langBtn = document.getElementById('lang-btn');
let isArabic = false;

// Set English as default on page load
window.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('[data-ar]');
  elements.forEach(el => {
    el.textContent = el.dataset.en;
  });
  
  document.querySelectorAll('input, textarea').forEach(input => {
    if(input.dataset.enPlaceholder) {
      input.placeholder = input.dataset.enPlaceholder;
    }
  });
  
  langBtn.textContent = 'عربي';
});

langBtn.addEventListener('click', () => {
  const elements = document.querySelectorAll('[data-ar]');
  elements.forEach(el => {
    el.textContent = isArabic ? el.dataset.en : el.dataset.ar;
    if(el.placeholder) {
      el.placeholder = isArabic ? el.dataset.enPlaceholder : el.dataset.arPlaceholder;
    }
  });

  // Toggle placeholders in inputs & textarea
  document.querySelectorAll('input, textarea').forEach(input => {
    if(isArabic) {
      input.placeholder = input.dataset.enPlaceholder || input.placeholder;
    } else {
      input.placeholder = input.dataset.arPlaceholder || input.placeholder;
    }
  });


  isArabic = !isArabic;
  langBtn.textContent = isArabic ? 'English' : 'عربي';
});
