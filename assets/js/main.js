// KontextLora.Guide - Main JavaScript File

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Change hamburger icon
            if (navMenu.classList.contains('active')) {
                menuToggle.innerHTML = '✕';
            } else {
                menuToggle.innerHTML = '☰';
            }
        });
    }

    // Close mobile menu when clicking on a link
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '☰';
        });
    });

    // Game loading indicator
    const gameIframes = document.querySelectorAll('.game-iframe');
    gameIframes.forEach(iframe => {
        const container = iframe.parentElement;
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'loading-container';
        loadingDiv.innerHTML = `
            <div class="loading"></div>
            <p>Caricamento gioco in corso...</p>
        `;
        
        container.insertBefore(loadingDiv, iframe);
        
        iframe.addEventListener('load', function() {
            loadingDiv.style.display = 'none';
        });
        
        // Hide loading after 10 seconds as fallback
        setTimeout(() => {
            loadingDiv.style.display = 'none';
        }, 10000);
    });

    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Contact form validation and submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            const nome = document.getElementById('nome');
            const email = document.getElementById('email');
            const oggetto = document.getElementById('oggetto');
            const messaggio = document.getElementById('messaggio');
            const privacy = document.querySelector('input[type="checkbox"][required]');
            
            let isValid = true;
            
            // Reset previous error states
            document.querySelectorAll('.form-error').forEach(error => error.remove());
            document.querySelectorAll('.error').forEach(field => field.classList.remove('error'));
            
            // Validate required fields
            if (!nome.value.trim()) {
                showError(nome, 'Il nome è obbligatorio');
                isValid = false;
            }
            
            if (!email.value.trim()) {
                showError(email, 'L\'email è obbligatoria');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Inserisci un indirizzo email valido');
                isValid = false;
            }
            
            if (!oggetto.value) {
                showError(oggetto, 'Seleziona una categoria');
                isValid = false;
            }
            
            if (!messaggio.value.trim()) {
                showError(messaggio, 'Il messaggio è obbligatorio');
                isValid = false;
            } else if (messaggio.value.trim().length < 10) {
                showError(messaggio, 'Il messaggio deve contenere almeno 10 caratteri');
                isValid = false;
            }
            
            if (!privacy.checked) {
                showError(privacy, 'Devi accettare la Privacy Policy');
                isValid = false;
            }
            
            if (isValid) {
                // Show success message
                showSuccessMessage('Messaggio inviato con successo! Ti risponderemo il prima possibile.');
                contactForm.reset();
            }
        });
    }

    // Error display function
    function showError(field, message) {
        field.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'form-error';
        errorDiv.textContent = message;
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.9rem';
        errorDiv.style.marginTop = '0.5rem';
        field.parentNode.appendChild(errorDiv);
    }

    // Success message function
    function showSuccessMessage(message) {
        const successDiv = document.createElement('div');
        successDiv.className = 'form-success';
        successDiv.textContent = message;
        successDiv.style.cssText = `
            background: #2ecc71;
            color: white;
            padding: 1rem;
            border-radius: 8px;
            margin: 1rem 0;
            text-align: center;
            font-weight: 600;
        `;
        
        contactForm.insertBefore(successDiv, contactForm.firstChild);
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            successDiv.remove();
        }, 5000);
    }

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Game card hover effects
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Lazy loading for images
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    // Search functionality (if search exists)
    const searchInput = document.querySelector('#game-search');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const gameCards = document.querySelectorAll('.game-card');
            
            gameCards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // Game rating system (if ratings exist)
    const ratingStars = document.querySelectorAll('.rating-star');
    ratingStars.forEach(star => {
        star.addEventListener('click', function() {
            const rating = this.dataset.rating;
            const gameId = this.closest('.game-card').dataset.gameId;
            
            // Update visual stars
            const allStars = this.closest('.rating').querySelectorAll('.rating-star');
            allStars.forEach((s, index) => {
                if (index < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
            
            // Store rating locally
            localStorage.setItem(`rating-${gameId}`, rating);
        });
    });

    // Load saved ratings
    document.querySelectorAll('.game-card[data-game-id]').forEach(card => {
        const gameId = card.dataset.gameId;
        const savedRating = localStorage.getItem(`rating-${gameId}`);
        
        if (savedRating) {
            const stars = card.querySelectorAll('.rating-star');
            stars.forEach((star, index) => {
                if (index < savedRating) {
                    star.classList.add('active');
                }
            });
        }
    });

    // Cookie consent banner
    if (!localStorage.getItem('cookie-consent')) {
        showCookieBanner();
    }

    function showCookieBanner() {
        const banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.innerHTML = `
            <div class="cookie-content">
                <p>🍪 Questo sito utilizza cookie per migliorare l'esperienza utente. Continuando la navigazione accetti il loro utilizzo.</p>
                <div class="cookie-buttons">
                    <button class="btn accept-cookies">Accetta</button>
                    <a href="/pages/cookie-policy.html" class="cookie-link">Più Info</a>
                </div>
            </div>
        `;
        
        banner.style.cssText = `
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: #2d3436;
            color: white;
            padding: 1rem;
            z-index: 10000;
            box-shadow: 0 -2px 10px rgba(0,0,0,0.1);
        `;
        
        document.body.appendChild(banner);
        
        banner.querySelector('.accept-cookies').addEventListener('click', function() {
            localStorage.setItem('cookie-consent', 'true');
            banner.remove();
        });
    }

    // Back to top button
    const backToTopButton = document.createElement('button');
    backToTopButton.innerHTML = '↑';
    backToTopButton.className = 'back-to-top';
    backToTopButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--secondary-color);
        color: white;
        border: none;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        z-index: 1000;
        font-size: 20px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    document.body.appendChild(backToTopButton);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Performance optimization: defer non-critical CSS
    const deferredCSS = [
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css'
    ];
    
    deferredCSS.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
    });

    // Console easter egg
    console.log(`
    🎮 Benvenuto su KontextLora.Guide! 🎮
    
    Grazie per aver visitato la console del developer!
    Se sei uno sviluppatore e vuoi collaborare con noi,
    contattaci a: partnership@kontextlora.guide
    
    Buon gaming! 🚀
    `);
});

// Global error handler for games
window.addEventListener('error', function(e) {
    if (e.target.tagName === 'IFRAME') {
        console.warn('Errore caricamento gioco:', e.target.src);
        // Optionally show user-friendly error message
    }
});

// Service Worker registration for PWA features (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('SW registered: ', registration);
            })
            .catch(function(registrationError) {
                console.log('SW registration failed: ', registrationError);
            });
    });
}