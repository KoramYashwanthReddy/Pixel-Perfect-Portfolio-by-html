/* Form submission and Validation */

export function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const nameInput = form.querySelector('input[placeholder="Your name"]');
  const emailInput = form.querySelector('input[type="email"]');
  const messageInput = form.querySelector('textarea');
  const submitBtn = form.querySelector('.btn-submit');
  const originalBtnContent = submitBtn.innerHTML;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // 1. Basic validation (required attributes are checked by browser, but we ensure values)
    if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
      alert("Please fill in all the required fields.");
      return;
    }

    // 2. Set sending state
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'Sending...';

    // 3. Simulate backend latency
    setTimeout(() => {
      // 4. Update state to successful checkmark
      submitBtn.innerHTML = '✓ Message sent!';
      submitBtn.style.backgroundColor = '#22c55e'; // Green feedback
      submitBtn.style.color = '#ffffff';

      // 5. Reset inputs
      form.reset();

      // 6. Restore original state after 3 seconds
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnContent;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.color = '';
      }, 3000);

    }, 1200);
  });
}
