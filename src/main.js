document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const successAlert = document.getElementById('success-alert');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Show the success alert
            successAlert.classList.remove('hidden');

            // Reset the form after a brief delay
            setTimeout(() => {
                successAlert.classList.add('hidden');
                contactForm.reset();
            }, 3000);
        });
    }
});