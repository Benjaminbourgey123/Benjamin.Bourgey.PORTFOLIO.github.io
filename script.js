/* ============================================================
   PORTFOLIO — script.js
   ============================================================ */

// ============================================================
// CUSTOM CURSOR
// ============================================================
const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Le point suit instantanément
  cursor.style.left = (mouseX - 5) + 'px';
  cursor.style.top  = (mouseY - 5) + 'px';
});

// L'anneau suit avec un léger retard (lerp)
function animateCursorRing() {
  ringX += (mouseX - ringX - 18) * 0.12;
  ringY += (mouseY - ringY - 18) * 0.12;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

// Effet hover sur les éléments interactifs
document.querySelectorAll('a, button, .skill-pill, .project-card, .stat-card').forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.style.transform    = 'scale(2.5)';
    cursorRing.style.transform = 'scale(1.5)';
    cursorRing.style.borderColor = 'rgba(108, 99, 255, 0.8)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.transform    = 'scale(1)';
    cursorRing.style.transform = 'scale(1)';
    cursorRing.style.borderColor = 'rgba(108, 99, 255, 0.5)';
  });
});

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Légère cascade sur les éléments multiples
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach((el) => revealObserver.observe(el));

// ============================================================
// VIEWER EXCEL — ZOOM
// ============================================================
const zoomIn  = document.getElementById('zoomIn');
const zoomOut = document.getElementById('zoomOut');
const zoomVal = document.getElementById('zoomVal');
const viewerPage = document.getElementById('viewerPage');

let currentZoom = 85;

function applyZoom() {
  viewerPage.style.transform = `scale(${currentZoom / 100})`;
  zoomVal.textContent = currentZoom + '%';
  // Ajuster la taille du conteneur pour éviter le scroll excessif
  viewerPage.style.marginBottom = currentZoom < 100
    ? `-${(100 - currentZoom) * 6}px`
    : '0';
}

if (zoomIn) {
  zoomIn.addEventListener('click', () => {
    if (currentZoom < 150) { currentZoom += 10; applyZoom(); }
  });
  zoomOut.addEventListener('click', () => {
    if (currentZoom > 40) { currentZoom -= 10; applyZoom(); }
  });
}


const filterBtns = document.querySelectorAll('.veille-filter');
const veilleCards = document.querySelectorAll('.veille-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    // Activer le bouton cliqué
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    veilleCards.forEach((card) => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.classList.remove('hidden');
        // Relancer l'animation
        card.style.animation = 'none';
        card.offsetHeight; // reflow
        card.style.animation = '';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ============================================================
// FORMULAIRE CONTACT
// ============================================================
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');
const formSubmitBtn = document.getElementById('formSubmit');
const formResetBtn  = document.getElementById('formReset');

const fields = {
  fname:    document.getElementById('fname'),
  lname:    document.getElementById('lname'),
  femail:   document.getElementById('femail'),
  fsujet:   document.getElementById('fsujet'),
  fmessage: document.getElementById('fmessage'),
  fconsent: document.getElementById('fconsent'),
};

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setError(input, hasError) {
  if (!input) return;
  if (hasError) {
    input.classList.add('error');
  } else {
    input.classList.remove('error');
  }
}

function validateForm() {
  let valid = true;

  setError(fields.fname,    !fields.fname.value.trim());
  setError(fields.lname,    !fields.lname.value.trim());
  setError(fields.femail,   !validateEmail(fields.femail.value.trim()));
  setError(fields.fsujet,   !fields.fsujet.value);
  setError(fields.fmessage, !fields.fmessage.value.trim());

  if (!fields.fname.value.trim())                   valid = false;
  if (!fields.lname.value.trim())                   valid = false;
  if (!validateEmail(fields.femail.value.trim()))   valid = false;
  if (!fields.fsujet.value)                         valid = false;
  if (!fields.fmessage.value.trim())                valid = false;
  if (!fields.fconsent.checked)                     valid = false;

  return valid;
}

// Effacer l'erreur dès que l'utilisateur tape
Object.values(fields).forEach(input => {
  if (!input) return;
  input.addEventListener('input', () => setError(input, false));
  input.addEventListener('change', () => setError(input, false));
});

if (formSubmitBtn) {
  formSubmitBtn.addEventListener('click', () => {
    if (!validateForm()) return;

    // Simuler un envoi (pas de backend)
    formSubmitBtn.disabled = true;
    formSubmitBtn.textContent = 'Envoi en cours…';

    setTimeout(() => {
      contactForm.classList.add('hidden');
      formSuccess.classList.add('visible');
    }, 900);
  });
}

if (formResetBtn) {
  formResetBtn.addEventListener('click', () => {
    // Reset champs
    Object.values(fields).forEach(input => {
      if (!input) return;
      if (input.type === 'checkbox') input.checked = false;
      else input.value = '';
      setError(input, false);
    });
    formSubmitBtn.disabled = false;
    formSubmitBtn.innerHTML = 'Envoyer le message <span class="submit-arrow">→</span>';
    formSuccess.classList.remove('visible');
    contactForm.classList.remove('hidden');
  });
}

// ============================================================
// SMOOTH NAV ACTIVE
// ============================================================
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

function updateActiveNav() {
  let currentSection = '';

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 200) {
      currentSection = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute('href');
    if (href === '#' + currentSection) {
      link.style.color = 'var(--text)';
    } else {
      link.style.color = '';
    }
  });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });

// ============================================================
// NAV — FOND AU SCROLL
// ============================================================
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.style.borderBottomColor = 'rgba(255,255,255,0.10)';
  } else {
    nav.style.borderBottomColor = '';
  }
}, { passive: true });
