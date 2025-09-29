// Dropdown and mobile navbar interaction
document.addEventListener("DOMContentLoaded", function () {
  const dropdownToggle = document.getElementById('coursesMenu');
  const dropdownMenu = document.getElementById('coursesDropdown');
  const mobileMenuBtn = document.querySelector('.mobile-menu-toggle');
  const navbarCenter = document.querySelector('.navbar-center');

  dropdownToggle.addEventListener('click', function (e) {
    e.preventDefault();
    dropdownMenu.classList.toggle('show');
  });
  // Close dropdown when clicking outside
  window.addEventListener('click', function (e) {
    if (!dropdownMenu.contains(e.target) && !dropdownToggle.contains(e.target)) {
      dropdownMenu.classList.remove('show');
    }
  });
  // Mobile menu toggle
  mobileMenuBtn.addEventListener('click', function () {
    navbarCenter.classList.toggle('show');
  });
});

// Show the modal on 'Log In' button click
document.querySelector('.navbar-right .login').onclick = function() {
  document.getElementById('loginModalOverlay').classList.add('active');
};
// Hide modal on close button or overlay click
document.getElementById('closeLoginModal').onclick = function() {
  document.getElementById('loginModalOverlay').classList.remove('active');
};
document.getElementById('loginModalOverlay').onclick = function(e) {
  if(e.target === this) { this.classList.remove('active'); }
};

// Show modal when Sign Up is clicked
document.querySelector('.navbar-right .signup').addEventListener('click', function() {
  document.querySelector('.modal-overlay').style.display = 'flex';
});

// Hide modal when Close (×) button is clicked
document.querySelector('.modal-close').addEventListener('click', function() {
  document.querySelector('.modal-overlay').style.display = 'none';
});

// Hide modal when Sign In button is clicked
document.querySelector('.sign-btn').addEventListener('click', function(event) {
  event.preventDefault(); // Prevents form submission if needed
  document.querySelector('.modal-overlay').style.display = 'none';
});

// Optional: Hide modal when clicking outside modal box
document.querySelector('.modal-overlay').addEventListener('click', function(event) {
  if (event.target === this) {
    this.style.display = 'none';
  }
});




// Open login modal
document.querySelector('.nav-btn.login').addEventListener('click', () => {
  document.getElementById('loginModalOverlay').style.display = 'flex';
  document.querySelector('.modal-overlay').style.display = 'none';
});

// Open signup modal
document.querySelector('.nav-btn.signup').addEventListener('click', () => {
  document.querySelector('.modal-overlay').style.display = 'flex';
  document.getElementById('loginModalOverlay').style.display = 'none';
});

// Close login modal
document.getElementById('closeLoginModal').addEventListener('click', () => {
  document.getElementById('loginModalOverlay').style.display = 'none';
});

// Close signup modal
document.querySelector('.modal-close').addEventListener('click', () => {
  document.querySelector('.modal-overlay').style.display = 'none';
});

// Switch from login to signup from login modal link
document.querySelector('#loginModalOverlay .extra-links a').addEventListener('click', e => {
  e.preventDefault();
  document.getElementById('loginModalOverlay').style.display = 'none';
  document.querySelector('.modal-overlay').style.display = 'flex';
});

// Switch from signup to login from signup modal link
document.querySelector('.modal-footer a').addEventListener('click', e => {
  e.preventDefault();
  document.querySelector('.modal-overlay').style.display = 'none';
  document.getElementById('loginModalOverlay').style.display = 'flex';
});


// Hide signup modal immediately on page load
document.addEventListener('DOMContentLoaded', function() {
  document.querySelector('.modal-overlay').style.display = 'none';
});

// Show signup modal on signup button click
document.querySelector('.nav-btn.signup').addEventListener('click', function() {
  document.querySelector('.modal-overlay').style.display = 'flex';
});
