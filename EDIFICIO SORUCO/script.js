// Inicialización de Swiper.js para el Hero Slider
document.addEventListener('DOMContentLoaded', function() {
    const heroSwiper = new Swiper('.heroSwiper', {
        // Configuración básica
        slidesPerView: 1,
        spaceBetween: 0,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        speed: 1000,
        
        // Paginación
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        
        // Navegación
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        
        // Efectos
        effect: 'slide',
        
        // Configuración responsive
        breakpoints: {
            320: {
                slidesPerView: 1,
                spaceBetween: 0,
            },
            768: {
                slidesPerView: 1,
                spaceBetween: 0,
            },
            1024: {
                slidesPerView: 1,
                spaceBetween: 0,
            }
        },
        
        // Mejoras de accesibilidad
        a11y: {
            enabled: true,
            prevSlideMessage: 'Slide anterior',
            nextSlideMessage: 'Slide siguiente',
            firstSlideMessage: 'Este es el primer slide',
            lastSlideMessage: 'Este es el último slide',
            paginationBulletMessage: 'Ir al slide {{index}}',
        },
        
        // Pausar autoplay al hacer hover
        on: {
            init: function() {
                const swiperEl = document.querySelector('.heroSwiper');
                if (swiperEl) {
                    swiperEl.addEventListener('mouseenter', () => {
                        heroSwiper.autoplay.stop();
                    });
                    swiperEl.addEventListener('mouseleave', () => {
                        heroSwiper.autoplay.start();
                    });
                }
            }
        }
    });
    
    // Smooth scroll para los enlaces de ancla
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
    
    // Lazy loading mejorado para imágenes (si no se usa loading="lazy" nativo)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
});
