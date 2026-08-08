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
    carousels.forEach((carousel) => {
        showSlide(carousel, currentIndex + 1);
    });
}, 5000);

function setSidebarOpen(open) {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    sidebar.classList.toggle('show', open);
    document.body.classList.toggle('nav-open', open);

    let backdrop = document.querySelector('.nav-backdrop');
    if (open) {
        if (!backdrop) {
            backdrop = document.createElement('button');
            backdrop.type = 'button';
            backdrop.className = 'nav-backdrop';
            backdrop.setAttribute('aria-label', 'Close menu');
            backdrop.addEventListener('click', () => setSidebarOpen(false));
            document.body.appendChild(backdrop);
        }
    } else if (backdrop) {
        backdrop.remove();
    }
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;
    setSidebarOpen(!sidebar.classList.contains('show'));
}

(function initMobileNav() {
    const sidebar = document.querySelector('.sidebar');
    if (!sidebar) return;

    sidebar.querySelectorAll('.nav-links a').forEach((link) => {
        link.addEventListener('click', () => setSidebarOpen(false));
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.body.classList.contains('nav-open')) {
            setSidebarOpen(false);
        }
    });
})();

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
