// Aktuális év a láblécben
const yearSpan = document.getElementById('year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// Hero CTA görgetés az ajánlatkérés szekcióhoz
const ctaBtn = document.getElementById('cta-btn');
const contactSection = document.getElementById('contact');

if (ctaBtn && contactSection) {
    ctaBtn.addEventListener('click', () => {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    });
}

// Egyszerű form “validáció” (front-end jelzés)
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = contactForm.querySelector('#name');
        const email = contactForm.querySelector('#email');

        let hasError = false;

        [name, email].forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('field-error');
                hasError = true;
            } else {
                field.classList.remove('field-error');
            }
        });

        if (hasError) {
            alert('Kérjük, töltse ki a kötelező mezőket.');
            return;
        }

        // Itt majd AJAX / fetch, ha lesz backend
        alert('Köszönjük, az ajánlatkérését rögzítettük (demo).');
    });
}
