const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const zoomBtns = document.querySelectorAll('.zoom-btn');
const lightboxClose = document.querySelector('.lightbox-close');

if (lightbox && lightboxImg && zoomBtns.length > 0) {
  zoomBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      var img = btn.closest('.inner-card-img-wrapper').querySelector('.inner-card-img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
    });
  });
}

if (lightbox && lightboxClose) {
  lightboxClose.addEventListener('click', function() {
    lightbox.classList.remove('active');
  });

  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      lightbox.classList.remove('active');
    }
  });
}

const menuToggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', function() {
    var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', !expanded);
    nav.classList.toggle('nav-open');
  });

  document.querySelectorAll('.nav-link').forEach(function(link) {
    link.addEventListener('click', function() {
      menuToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('nav-open');
    });
  });
}

const revealEmailBtn = document.getElementById('reveal-email-btn');
const emailRevealBox = document.getElementById('email-reveal-box');

if (revealEmailBtn && emailRevealBox) {
  revealEmailBtn.addEventListener('click', function() {
    var addr = String.fromCharCode(
      99, 111, 110, 116, 97, 99, 116, 111, 64,
      114, 111, 108, 101, 115, 101, 110, 99, 105, 97, 46, 99, 111, 109
    );
    var scheme = String.fromCharCode(109, 97, 105, 108, 116, 111, 58);

    emailRevealBox.innerHTML = '';

    var label = document.createElement('span');
    label.className = 'email-revealed-addr';
    label.textContent = addr;

    var openLink = document.createElement('a');
    openLink.className = 'btn-primary email-action-btn';
    openLink.href = scheme + addr;
    openLink.textContent = 'Abrir correo';

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'btn-outline-dark email-action-btn';
    copyBtn.textContent = 'Copiar dirección';
    copyBtn.addEventListener('click', function() {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(addr).then(function() {
          copyBtn.textContent = '✓ Copiado';
          setTimeout(function() { copyBtn.textContent = 'Copiar dirección'; }, 1600);
        });
      }
    });

    emailRevealBox.appendChild(label);
    emailRevealBox.appendChild(openLink);
    emailRevealBox.appendChild(copyBtn);
    emailRevealBox.classList.remove('hidden');
    revealEmailBtn.classList.add('hidden');
  });
}

const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    formFeedback.textContent = 'Escribinos directamente por Instagram en @rolesencia.';
    formFeedback.classList.remove('hidden');
    contactForm.classList.add('hidden');
  });
}
