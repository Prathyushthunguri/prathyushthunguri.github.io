// Image Carousel Functionality
let currentIndex = 0;

function showSlide(carousel, index) {
    const imagesContainer = carousel.querySelector('.carousel-images');
    const images = imagesContainer.querySelectorAll('img');
    const totalImages = images.length;
    
    if (index < 0) {
        index = totalImages - 1;
    } else if (index >= totalImages) {
        index = 0;
    }
    
    imagesContainer.style.transform = `translateX(${-index * 100}%)`;
    currentIndex = index;
}

function nextSlide(button) {
    const carousel = button.closest('.carousel');
    showSlide(carousel, currentIndex + 1);
}

function prevSlide(button) {
    const carousel = button.closest('.carousel');
    showSlide(carousel, currentIndex - 1);
}

// Auto Slide
setInterval(() => {
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(carousel => {
        showSlide(carousel, currentIndex + 1);
    });
}, 5000);
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('show');
}

/* Certificate lightbox */
(function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    if (!lightbox) return;

    const img = lightbox.querySelector('img');
    const caption = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    function openLightbox(src, text, alt) {
        img.src = src;
        img.alt = alt || text || '';
        caption.textContent = text || '';
        lightbox.hidden = false;
        document.body.classList.add('lightbox-open');
    }

    function closeLightbox() {
        lightbox.hidden = true;
        img.src = '';
        document.body.classList.remove('lightbox-open');
    }

    document.querySelectorAll('[data-lightbox]').forEach((el) => {
        el.addEventListener('click', () => {
            openLightbox(
                el.getAttribute('data-lightbox'),
                el.getAttribute('data-caption') || '',
                el.querySelector('img')?.alt || ''
            );
        });
    });

    closeBtn?.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
    });
})();