// =============================================
// ESTÉTICA DENNIN - PREMIUM SCRIPTS
// =============================================

document.addEventListener('DOMContentLoaded', () => {

    // 1. Navigation Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(5, 5, 5, 0.95)';
            navbar.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'transparent';
            navbar.style.boxShadow = 'none';
        }
    });

    // 2. Intersection Observer for Animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply fade-in to cards and sections
    const hiddenElements = document.querySelectorAll('.cat-card, .price-card, .info-block');
    hiddenElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // 3. WhatsApp Link Builder (Optional Dynamic Logic)
    // This allows identifying which button was clicked for tracking
    const ctas = document.querySelectorAll('a[href*="wa.me"]');
    ctas.forEach(cta => {
        cta.addEventListener('click', (e) => {
            console.log('WhatsApp Clicked:', cta.href);
            // Here you could add Analytics Event
        });
    });

    // Console Branding
    console.log('%c ESTÉTICA DENNIN ', 'background: #000; color: #e63946; font-size: 20px; font-weight: bold; border: 1px solid #e63946;');
    console.log('Premium Automotive Detailing loaded.');
});
