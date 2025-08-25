// script.js
// Validate email and show error message

document.addEventListener('DOMContentLoaded', function() {
  const emailInput = document.getElementById('email');
  const emailError = document.getElementById('email-error');
  const generateBtn = document.getElementById('generate');
  const formContainer = document.getElementById('form-container');
  const ticketContainer = document.getElementById('ticket-container');
  const nameInput = document.getElementById('fullname');
  const githubInput = document.getElementById('github');
  const avatarInput = document.getElementById('avatar');
  const nameDisplay = document.getElementById('name-display');
  const nameDisplayCard = document.getElementById('name-display-card');
  const githubDisplay = document.getElementById('github-display');
  const emailDisplay = document.getElementById('email-display');
  const avatarDisplay = document.getElementById('avatar-display');
  // New error elements for accessibility
  const nameError = document.getElementById('fullname-error');
  const githubError = document.getElementById('github-error');
  const avatarError = document.getElementById('avatar-error');

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function resetErrors() {
    [nameError, githubError, avatarError, emailError].forEach(el => {
      if (el) {
        el.textContent = '';
        el.classList.add('hidden');
      }
    });
  }

  generateBtn.addEventListener('click', function(e) {
    resetErrors();
    let valid = true;
    const emailValue = emailInput.value.trim();
    const nameValue = nameInput.value.trim();
    const githubValue = githubInput.value.trim();
    const avatarFile = avatarInput.files[0];

    // Validate full name
    if (!nameValue) {
      if (nameError) {
        nameError.textContent = 'Full name is required.';
        nameError.classList.remove('hidden');
      }
      valid = false;
    }

    // Validate email
    if (!emailValue) {
      emailError.textContent = 'Email is required.';
      emailError.classList.remove('hidden');
      valid = false;
    } else if (!validateEmail(emailValue)) {
      emailError.textContent = 'Please enter a valid email address.';
      emailError.classList.remove('hidden');
      valid = false;
    }

    // Validate GitHub username
    if (!githubValue) {
      if (githubError) {
        githubError.textContent = 'GitHub username is required.';
        githubError.classList.remove('hidden');
      }
      valid = false;
    }

    // Validate avatar
    if (!avatarFile) {
      if (avatarError) {
        avatarError.textContent = 'Avatar image is required.';
        avatarError.classList.remove('hidden');
      }
      valid = false;
    } else {
      const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (!allowedTypes.includes(avatarFile.type)) {
        if (avatarError) {
          avatarError.textContent = 'Only JPG or PNG images are allowed.';
          avatarError.classList.remove('hidden');
        }
        valid = false;
      } else if (avatarFile.size > 2 * 1024 * 1024) {
        if (avatarError) {
          avatarError.textContent = 'Image must be less than 2MB.';
          avatarError.classList.remove('hidden');
        }
        valid = false;
      }
    }

    if (!valid) {
      e.preventDefault();
      return;
    }

    // If valid, show ticket
    formContainer.classList.add('hidden');
    ticketContainer.classList.remove('hidden');
    nameDisplay.textContent = nameValue;
    nameDisplayCard.textContent = nameValue;
    githubDisplay.textContent = '@' + githubValue;
    emailDisplay.textContent = emailValue;

    // Handle avatar image
    if (avatarFile) {
      const reader = new FileReader();
      reader.onload = function(e) {
        avatarDisplay.src = e.target.result;
      };
      reader.readAsDataURL(avatarFile);
    } else {
      avatarDisplay.src = '';
    }
    e.preventDefault();
  });

  // Clear error on input for all fields
  [nameInput, githubInput, avatarInput, emailInput].forEach(input => {
    if (input) {
      input.addEventListener('input', resetErrors);
    }
  });
});
