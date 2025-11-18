const hamburger = document.querySelector('.hamburger');
const sideNav = document.querySelector('.side-nav');
const overlay = document.querySelector('.overlay');
const closeBtn = document.querySelector('.side-nav .close-btn');

// Open side nav
hamburger.addEventListener('click', () => {
  sideNav.style.width = '250px';
  overlay.classList.add('active');
});

// Close side nav
closeBtn.addEventListener('click', () => {
  sideNav.style.width = '0';
  overlay.classList.remove('active');
});

// Close side nav when clicking overlay
overlay.addEventListener('click', () => {
  sideNav.style.width = '0';
  overlay.classList.remove('active');
});
