/* ==========================================================================
   MindLyft AI — White-Themed Landing Page Interactions
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initEcosystemOrbit();
  initScrollReveal();
  initTestimonialCarousel();
  initFaqAccordion();
  initInterestPrefill();
  captureUtmParameters();
  initEnquiryForm();
  setCurrentYear();
});

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const nav = document.getElementById('mobileNav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(isOpen));
    nav.setAttribute('aria-hidden', String(!isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      nav.setAttribute('aria-hidden', 'true');
    });
  });
}

function initEcosystemOrbit() {
  const orbit = document.getElementById('heroEcoOrbit');
  const caption = document.getElementById('ecoHoverCaption');
  if (!orbit || !caption) return;

  const nameEl = caption.querySelector('.eco-caption-name');
  const descEl = caption.querySelector('.eco-caption-desc');
  const defaults = { name: nameEl.textContent, desc: descEl.textContent };
  const nodes = orbit.querySelectorAll('.orbit-node');
  const spokes = orbit.querySelectorAll('.eco-spoke');

  function activate(node) {
    nodes.forEach((n) => n.classList.toggle('active', n === node));
    spokes.forEach((s) => s.classList.toggle('active', node && s.dataset.spoke === node.dataset.spoke));
    orbit.classList.toggle('has-active', Boolean(node));
    nameEl.textContent = node ? node.textContent.trim() : defaults.name;
    descEl.textContent = node ? node.dataset.desc : defaults.desc;
  }

  nodes.forEach((node) => {
    node.addEventListener('mouseenter', () => activate(node));
    node.addEventListener('focus', () => activate(node));
    node.addEventListener('mouseleave', () => activate(null));
    node.addEventListener('blur', () => activate(null));
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
}

function initTestimonialCarousel() {
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  if (!track || !prevBtn || !nextBtn) return;

  const cards = track.querySelectorAll('.t-card');
  let index = 0;

  function visibleCount() {
    return window.innerWidth <= 768 ? 1 : 2;
  }

  function updateCarousel() {
    const maxIndex = Math.max(0, cards.length - visibleCount());
    prevBtn.hidden = nextBtn.hidden = maxIndex === 0;
    index = Math.max(0, Math.min(index, maxIndex));
    const cardWidth = cards[0]?.offsetWidth || 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    track.style.transform = `translateX(-${index * (cardWidth + gap)}px)`;
  }

  prevBtn.addEventListener('click', () => {
    index -= 1;
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    const maxIndex = Math.max(0, cards.length - visibleCount());
    index = index >= maxIndex ? 0 : index + 1;
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
}

function initFaqAccordion() {
  const items = document.querySelectorAll('.faq-item');
  items.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      items.forEach((other) => {
        other.classList.remove('active');
        other.querySelector('.faq-question')?.setAttribute('aria-expanded', 'false');
        const otherAns = other.querySelector('.faq-answer');
        if (otherAns) otherAns.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });
}

function initInterestPrefill() {
  const select = document.getElementById('whatLookingFor');
  if (!select) return;

  document.querySelectorAll('[data-interest]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const value = trigger.getAttribute('data-interest');
      if (value) select.value = value;
    });
  });
}

function captureUtmParameters() {
  const params = new URLSearchParams(window.location.search);
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((key) => {
    const input = document.getElementById(key);
    const val = params.get(key);
    if (input && val) input.value = val;
  });
}

function initEnquiryForm() {
  const form = document.getElementById('enquiryForm');
  const notice = document.getElementById('formNotice');
  if (!form || !notice) return;

  const validators = {
    fullName: (val) => val.trim().length >= 2 || 'Please enter your full name.',
    businessEmail: (val) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) || 'Please enter a valid business email.',
    contactNumber: (val) =>
      /^[+\d\s\-()]{7,20}$/.test(val.trim()) || 'Please enter a valid contact number.',
    whatLookingFor: (val) => val.trim() !== '' || 'Please select what you are looking for.'
  };

  function validateField(id) {
    const field = document.getElementById(id);
    const errorEl = document.getElementById(`${id}Error`);
    const group = field?.closest('.form-group');
    if (!field || !errorEl || !group) return true;

    const result = validators[id](field.value);
    if (result !== true) {
      group.classList.add('has-error');
      errorEl.textContent = result;
      return false;
    }

    group.classList.remove('has-error');
    errorEl.textContent = '';
    return true;
  }

  Object.keys(validators).forEach((id) => {
    const field = document.getElementById(id);
    field?.addEventListener('blur', () => validateField(id));
    field?.addEventListener('input', () => {
      if (field.closest('.form-group')?.classList.contains('has-error')) {
        validateField(id);
      }
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const isValid = Object.keys(validators).every((id) => validateField(id));
    if (!isValid) return;

    const payload = Object.fromEntries(new FormData(form).entries());
    payload.submittedAt = new Date().toISOString();

    if (typeof window.MindLyftLeadHandler === 'function') {
      await window.MindLyftLeadHandler(payload);
    } else {
      console.info('MindLyft AI Lead Payload (connect backend/CRM):', payload);
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        event_category: 'Enquiry',
        event_label: payload.whatLookingFor
      });
    }

    notice.hidden = false;
  });
}

function setCurrentYear() {
  const el = document.getElementById('currentYear');
  if (el) el.textContent = String(new Date().getFullYear());
}
