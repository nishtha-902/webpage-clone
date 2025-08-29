
    // Mobile menu toggle logic
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      mobileMenu.classList.toggle('open');
    });

    // Newsletter form submission simulation
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterMessage = document.getElementById('newsletterMessage');

    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = newsletterForm.email;
      const email = emailInput.value.trim();

      if(email === '' || !email.includes('@')){
        newsletterMessage.textContent = 'Please enter a valid email address.';
        newsletterMessage.className = 'mt-2 text-red-400 text-sm block';
        return;
      }

      // Simulate async subscription success
      newsletterMessage.textContent = 'Thank you for subscribing!';
      newsletterMessage.className = 'mt-2 text-green-400 text-sm block';
      newsletterForm.reset();
    });