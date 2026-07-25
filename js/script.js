document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Scroll Animations (Intersection Observer)
    const animateElements = document.querySelectorAll('.animate-up');
    
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animateElements.forEach(el => {
        animationObserver.observe(el);
    });

    // 4. FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all items
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                const icon = faq.querySelector('i');
                if (icon) icon.style.transform = 'rotate(0deg)';
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                const icon = item.querySelector('i');
                if (icon) icon.style.transform = 'rotate(45deg)';
            }
        });
    });

    // 5. Pricing Toggle
    const btnMonthly = document.getElementById('btnMonthly');
    const btnYearly = document.getElementById('btnYearly');
    const priceDesign = document.getElementById('priceDesign');
    const priceFull = document.getElementById('priceFull');

    if (btnMonthly && btnYearly) {
        btnMonthly.addEventListener('click', () => {
            btnMonthly.classList.add('active');
            btnYearly.classList.remove('active');
            priceDesign.innerHTML = '$3,995<span>/mo</span>';
            priceFull.innerHTML = '$7,995<span>/mo</span>';
        });

        btnYearly.addEventListener('click', () => {
            btnYearly.classList.add('active');
            btnMonthly.classList.remove('active');
            priceDesign.innerHTML = '$3,195<span>/mo</span>'; // 20% off
            priceFull.innerHTML = '$6,395<span>/mo</span>'; // 20% off
        });
    }
});
