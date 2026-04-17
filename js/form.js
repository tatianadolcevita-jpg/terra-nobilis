/* ============================================================
   TERRA NOBILIS — Contact Form
   Using Formspree (no backend needed).
   1. Create a free form at formspree.io
   2. Replace FORMSPREE_ID below with your form's endpoint ID
   ============================================================ */

'use strict';

const FORMSPREE_ID = 'YOUR_FORMSPREE_ID'; // e.g. "xpzvdjkb"

const form    = document.getElementById('contactForm');
const btn     = document.getElementById('formSubmit');
const msgEl   = document.getElementById('formMessage');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form));

    // Basic client-side validation
    if (!data.name?.trim() || !data.email?.trim() || !data.message?.trim()) {
      showMessage('Please fill in all required fields.', 'error');
      return;
    }

    if (!isValidEmail(data.email)) {
      showMessage('Please enter a valid email address.', 'error');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        showMessage('Thank you! We'll be in touch within 24 hours.', 'success');
        form.reset();
      } else {
        const json = await res.json().catch(() => ({}));
        const msg  = json?.errors?.[0]?.message || 'Something went wrong. Please try again.';
        showMessage(msg, 'error');
      }
    } catch {
      showMessage('Network error. Please check your connection and try again.', 'error');
    } finally {
      setLoading(false);
    }
  });
}

function setLoading(loading) {
  if (!btn) return;
  btn.disabled = loading;
  btn.textContent = loading ? 'Sending…' : 'Send Message';
}

function showMessage(text, type) {
  if (!msgEl) return;
  msgEl.textContent = text;
  msgEl.className = `form-message form-message--${type}`;
  msgEl.style.display = 'block';
  setTimeout(() => { msgEl.style.display = 'none'; }, 8000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
