// Smooth scrolling pour les liens de navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation des cartes de destination au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les cartes de destination
document.querySelectorAll('.destination-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Fonctionnalité des boutons de réservation
document.querySelectorAll('.book-btn').forEach(button => {
    button.addEventListener('click', function() {
        const card = this.closest('.destination-card');
        const destination = card.querySelector('h3').textContent;
        const price = card.querySelector('.price-amount').textContent;
        
        // Simulation d'une alerte de réservation
        alert(`Réservation pour ${destination}\nPrix: ${price}\n\nContactez-nous pour finaliser votre réservation !`);
    });
});

// Bouton CTA principal
document.querySelector('.cta-button').addEventListener('click', function() {
    document.querySelector('#destinations').scrollIntoView({
        behavior: 'smooth'
    });
});

// Animation du header au scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    } else {
        header.style.backgroundColor = '#000000';
        header.style.backdropFilter = 'none';
    }
});

// Animation des prix avec effet de compteur
function animatePrice(element, targetPrice) {
    const priceText = targetPrice.replace(/[^\d]/g, '');
    const numericPrice = parseInt(priceText);
    const duration = 2000;
    const increment = numericPrice / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= numericPrice) {
            current = numericPrice;
            clearInterval(timer);
        }
        element.textContent = `${Math.floor(current).toLocaleString()} FCFA`;
    }, 16);
}

// Observer pour animer les prix quand ils entrent dans la vue
const priceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const priceElement = entry.target.querySelector('.price-amount');
            if (priceElement && !priceElement.classList.contains('animated')) {
                priceElement.classList.add('animated');
                animatePrice(priceElement, priceElement.textContent);
            }
        }
    });
}, { threshold: 0.5 });

// Observer toutes les cartes de destination pour animer les prix
document.querySelectorAll('.destination-card').forEach(card => {
    priceObserver.observe(card);
});

// Effet de parallaxe léger pour le hero
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Gestion du menu mobile (pour les petits écrans)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-active');
}

// Ajouter un bouton menu mobile si nécessaire
function createMobileMenuButton() {
    if (window.innerWidth <= 768) {
        const nav = document.querySelector('nav');
        const existingButton = document.querySelector('.mobile-menu-btn');
        
        if (!existingButton) {
            const mobileButton = document.createElement('button');
            mobileButton.className = 'mobile-menu-btn';
            mobileButton.innerHTML = '☰';
            mobileButton.style.cssText = `
                background: none;
                border: none;
                color: white;
                font-size: 1.5rem;
                cursor: pointer;
                display: block;
            `;
            mobileButton.addEventListener('click', toggleMobileMenu);
            nav.appendChild(mobileButton);
        }
    }
}

// Vérifier la taille de l'écran au chargement et au redimensionnement
window.addEventListener('load', createMobileMenuButton);
window.addEventListener('resize', createMobileMenuButton);

console.log('Easy-Trans website loaded successfully!');
