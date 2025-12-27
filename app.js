document.addEventListener('DOMContentLoaded', function() {
  const form = document.getElementById('applicationForm');
  const errorEl = document.getElementById('error-message');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!name || !email || !phone) {
      errorEl.textContent = 'Please fill all fields.';
      return;
    }

    const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRe.test(email)) {
      errorEl.textContent = 'Please enter a valid email address.';
      return;
    }

    const phoneRe = /^\d{10}$/;
    if (!phoneRe.test(phone)) {
      errorEl.textContent = 'Please enter a valid 10-digit phone number.';
      return;
    }

    errorEl.textContent = '';
    const apps = JSON.parse(localStorage.getItem('applications') || '[]');
    apps.push({ name: name, email: email, phone: phone, date: new Date().toISOString() });
    localStorage.setItem('applications', JSON.stringify(apps));
    alert('Application completed. Our team will contact you soon.');
    window.location.href = 'scholorshipproject.html';
  });
});