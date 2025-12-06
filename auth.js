document.addEventListener('DOMContentLoaded', function() {
  // Simple animation effect on load for elements
  const container = document.querySelector('.auth-container');
  const inputs = document.querySelectorAll('input');

  // Ensure the container animation plays
  setTimeout(() => {
    container.style.opacity = '1';
    container.style.transform = 'translateY(0)';
  }, 100);

  // Add focus animation for inputs
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('focused');
    });
    input.addEventListener('blur', function() {
      this.parentElement.classList.remove('focused');
    });
  });

  // Validation for register.html
  if (document.querySelector('#confirm-password')) {
    const form = document.querySelector('.auth-form');
    const password = document.querySelector('#password');
    const confirmPassword = document.querySelector('#confirm-password');
    const submitBtn = document.querySelector('.btn');

    form.addEventListener('submit', function(e) {
      let isValid = true;

      // Check if passwords match
      if (password.value !== confirmPassword.value) {
        alert('Password dan konfirmasi password tidak cocok!');
        isValid = false;
      }

      // Check if fields are not empty
      const requiredInputs = document.querySelectorAll('input[required]');
      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          input.style.borderColor = 'red';
          isValid = false;
        } else {
          input.style.borderColor = '#e0e0e0';
        }
      });

      if (!isValid) {
        e.preventDefault();
        return false;
      }
    });

    // Real-time validation for confirm password
    confirmPassword.addEventListener('input', function() {
      if (password.value !== this.value) {
        this.style.borderColor = 'red';
      } else {
        this.style.borderColor = '#e0e0e0';
      }
    });
  }
});
