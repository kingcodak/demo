// ===== Home page: typewriter effect in the terminal card =====
// Only runs if the #typeline element exists (i.e. we're on home.html)
function startTypewriter() {
  var el = document.getElementById('typeline');
  if (!el) return;

  var phrases = ["web design", "WordPress builds", "landing pages", "lead-gen funnels"];
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    el.textContent = phrases[0];
    return;
  }

  var phraseIndex = 0;
  var charIndex = 0;
  var deleting = false;

  function tick() {
    var current = phrases[phraseIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1400); // pause before deleting
        return;
      }
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }
    setTimeout(tick, deleting ? 35 : 55);
  }

  tick();
}

// ===== Contact page: simple client-side form validation =====
// Only runs if the contact form exists (i.e. we're on contact.html)
function setupContactForm() {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var fields = [
      { id: 'name', message: 'Enter your name.' },
      { id: 'email', message: 'Enter a valid email address.' },
      { id: 'message', message: 'Enter a short message.' }
    ];

    var isValid = true;

    fields.forEach(function (fieldInfo) {
      var input = document.getElementById(fieldInfo.id);
      var wrapper = input.closest('.field');
      var value = input.value.trim();
      var fieldIsValid = value.length > 0;

      if (fieldInfo.id === 'email' && fieldIsValid) {
        // Basic email shape check — good enough for client-side, not a full RFC validator
        fieldIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      }

      if (fieldIsValid) {
        wrapper.classList.remove('has-error');
      } else {
        wrapper.classList.add('has-error');
        isValid = false;
      }
    });

    if (!isValid) {
      status.classList.remove('show');
      return;
    }

    // NOTE: This is a static demo site with no backend, so we can't actually
    // send this anywhere yet. In a real project you'd wire this up to a
    // service like Formspree, or your own backend endpoint.
    status.textContent = 'Message ready to send — connect this form to a backend or service like Formspree to go live.';
    status.classList.add('show');
    form.reset();
  });
}

document.addEventListener('DOMContentLoaded', function () {
  startTypewriter();
  setupContactForm();
});
