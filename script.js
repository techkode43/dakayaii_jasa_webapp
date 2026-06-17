// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('show');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('show');
  }
});

// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

// ===== ACTIVE NAV LINK ON SCROLL =====
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 80;
  sections.forEach(section => {
    const sectionId = section.getAttribute('id');
    const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
    if (navLink) {
      if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
        document.querySelectorAll('.nav-links a').forEach(l => l.style.color = '');
        navLink.style.color = '#ff6584';
      }
    }
  });
});

// ===== SERVICE CARDS ANIMATION =====
const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.aosDelay) || 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      cardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.service-card').forEach((card, i) => {
  card.dataset.aosDelay = i * 100;
  cardObserver.observe(card);
});

// ===== PROCESS STEPS ANIMATION =====
const processObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.process-step').forEach((step, i) => {
  step.style.opacity = '0';
  step.style.transform = 'translateY(30px)';
  step.style.transition = `opacity 0.5s ease ${i * 0.15}s, transform 0.5s ease ${i * 0.15}s`;
  processObserver.observe(step);
});

// ===== TESTIMONIAL AUTO SLIDER =====
const testimTrack = document.getElementById('testimonialTrack');
const testimDots = document.querySelectorAll('.dot');
let testimCurrent = 0;
let testimTimer = null;

function testimGoTo(index) {
  testimCurrent = index;
  if (testimTrack) testimTrack.style.transform = `translateX(-${index * 100}%)`;
  testimDots.forEach((d, i) => {
    d.classList.toggle('active', i === index);
  });
}

function testimNext() {
  testimGoTo((testimCurrent + 1) % Math.max(testimDots.length, 1));
}

function testimResetTimer() {
  clearInterval(testimTimer);
  testimTimer = setInterval(testimNext, 4000);
}

if (testimTrack) {
  // Pastikan tiap card full width
  testimTrack.querySelectorAll('.testimonial-card').forEach(card => {
    card.style.minWidth = '100%';
    card.style.flexShrink = '0';
  });

  // Klik dot
  testimDots.forEach(dot => {
    dot.addEventListener('click', () => {
      testimGoTo(parseInt(dot.dataset.index));
      testimResetTimer();
    });
  });

  // Swipe
  let swipeStart = 0;
  testimTrack.addEventListener('touchstart', e => { swipeStart = e.touches[0].clientX; }, { passive: true });
  testimTrack.addEventListener('touchend', e => {
    const diff = swipeStart - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      const total = Math.max(testimDots.length, 1);
      testimGoTo(diff > 0
        ? (testimCurrent + 1) % total
        : (testimCurrent - 1 + total) % total
      );
      testimResetTimer();
    }
  }, { passive: true });

  // Mulai auto-play
  testimResetTimer();
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

function showError(inputId, errorId, message) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.add('error');
  if (error) error.textContent = message;
}
function clearError(inputId, errorId) {
  const input = document.getElementById(inputId);
  const error = document.getElementById(errorId);
  if (input) input.classList.remove('error');
  if (error) error.textContent = '';
}

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;
    const name = document.getElementById('name').value.trim();
    const whatsapp = document.getElementById('whatsapp').value.trim();
    const message = document.getElementById('message').value.trim();

    clearError('name','nameError'); clearError('whatsapp','whatsappError'); clearError('message','messageError');

    if (!name) { showError('name','nameError','Nama tidak boleh kosong.'); valid = false; }
    if (!whatsapp) { showError('whatsapp','whatsappError','Nomor WhatsApp tidak boleh kosong.'); valid = false; }
    else if (!/^[0-9+\s\-]{8,15}$/.test(whatsapp)) { showError('whatsapp','whatsappError','Format tidak valid.'); valid = false; }
    if (!message) { showError('message','messageError','Pesan tidak boleh kosong.'); valid = false; }

    if (valid) {
      const btn = contactForm.querySelector('button[type="submit"] span');
      btn.textContent = 'Mengirim...';
      setTimeout(() => {
        contactForm.reset();
        btn.textContent = 'Kirim Pesan';
        if (formSuccess) { formSuccess.classList.add('show'); setTimeout(() => formSuccess.classList.remove('show'), 5000); }
      }, 1200);
    }
  });

  ['name','whatsapp','message'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', () => {
      el.classList.remove('error');
      const err = document.getElementById(id + 'Error');
      if (err) err.textContent = '';
    });
  });
}

// ===== BACK TO TOP =====
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ===== COUNTER ANIMATION =====
function animateCounter(el, target) {
  let count = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    count += step;
    if (count >= target) { count = target; clearInterval(timer); }
    el.textContent = Math.floor(count) + (el.dataset.suffix || '');
  }, 16);
}
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.stat h3').forEach(stat => {
        const match = stat.textContent.match(/(\d+)(\+?)/);
        if (match) { stat.dataset.suffix = match[2] || ''; animateCounter(stat, parseInt(match[1])); }
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

// ===== BROSUR DRAGGABLE =====
const brosur = document.querySelector('.hero-brosur');
if (brosur) {
  let isDragging = false;
  let startX, startY, curX = 0, curY = 0;

  brosur.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX - curX;
    startY = e.clientY - curY;
    brosur.classList.add('dragging');
    e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    curX = Math.max(-150, Math.min(150, e.clientX - startX));
    curY = Math.max(-150, Math.min(150, e.clientY - startY));
    brosur.style.transform = `translate(${curX}px, ${curY}px)`;
  });
  document.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;
    brosur.classList.remove('dragging');
    brosur.style.transition = 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1)';
    brosur.style.transform = 'translate(0,0)';
    curX = 0; curY = 0;
    setTimeout(() => { brosur.style.transition = 'box-shadow 0.3s ease'; }, 600);
  });

  brosur.addEventListener('touchstart', (e) => {
    isDragging = true;
    startX = e.touches[0].clientX - curX;
    startY = e.touches[0].clientY - curY;
    brosur.classList.add('dragging');
  }, { passive: true });
  document.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    curX = Math.max(-150, Math.min(150, e.touches[0].clientX - startX));
    curY = Math.max(-150, Math.min(150, e.touches[0].clientY - startY));
    brosur.style.transform = `translate(${curX}px, ${curY}px)`;
  }, { passive: true });
  document.addEventListener('touchend', () => {
    if (!isDragging) return;
    isDragging = false;
    brosur.classList.remove('dragging');
    brosur.style.transition = 'transform 0.6s cubic-bezier(0.34,1.56,0.64,1)';
    brosur.style.transform = 'translate(0,0)';
    curX = 0; curY = 0;
    setTimeout(() => { brosur.style.transition = 'box-shadow 0.3s ease'; }, 600);
  });
}

// ===== DEMO TAB SWITCHER =====
function switchDemo(index) {
  // Update tombol tab
  document.querySelectorAll('.demo-tab-btn').forEach((btn, i) => {
    btn.classList.toggle('active', i === index);
  });
  // Update konten tab
  document.querySelectorAll('.demo-tab-content').forEach((tab, i) => {
    tab.style.display = i === index ? 'grid' : 'none';
  });
}
