// ========== FLOATING HEARTS ==========
function createFloatingHearts() {
    const container = document.getElementById('heartsContainer');
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💓'];
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 3 + 5) + 's';
        heart.style.fontSize = (Math.random() * 10 + 15) + 'px';
        
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 800);
}

// ========== SCROLL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

function initScrollAnimations() {
    const reasonCards = document.querySelectorAll('.reason-card');
    reasonCards.forEach(card => observer.observe(card));
}

// ========== LIGHTBOX GALLERY ==========
let currentImageIndex = 0;
let isTransitioning = false;
const galleryImages = [
    'images/grad.jpeg',
    'images/morsas.jpeg',
    'images/train.jpeg',
    'images/sunset.JPG',
    'images/compra.jpg',
    'images/umbrela.jpg',
    'images/viaje.jpg'
];

function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxImgAlt = document.getElementById('lightboxImgAlt');
    const counter = document.getElementById('lightboxCounter');
    
    lightbox.classList.remove('closing');
    lightbox.classList.add('active');
    
    // Setup images
    lightboxImg.classList.remove('fade-out', 'fade-in');
    lightboxImgAlt.classList.remove('fade-out', 'fade-in');
    lightboxImg.style.opacity = '1';
    lightboxImgAlt.style.opacity = '0';
    
    // Preload and set main image
    const img = new Image();
    img.onload = () => {
        lightboxImg.src = galleryImages[currentImageIndex];
        lightboxImg.classList.add('fade-in');
    };
    img.src = galleryImages[currentImageIndex];
    
    counter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.add('closing');
    
    setTimeout(() => {
        lightbox.classList.remove('active', 'closing');
        document.body.style.overflow = 'auto';
    }, 300);
}

function navigateLightbox(direction) {
    if (isTransitioning) return;
    
    isTransitioning = true;
    
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    } else if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    }
    
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxImgAlt = document.getElementById('lightboxImgAlt');
    const counter = document.getElementById('lightboxCounter');
    
    // Determine which image is currently visible
    const isMainVisible = lightboxImg.style.opacity === '1' || lightboxImg.style.opacity === '';
    const visibleImg = isMainVisible ? lightboxImg : lightboxImgAlt;
    const hiddenImg = isMainVisible ? lightboxImgAlt : lightboxImg;
    
    // Preload new image
    const newImg = new Image();
    newImg.onload = () => {
        // Set new image to hidden layer
        hiddenImg.src = galleryImages[currentImageIndex];
        
        // Crossfade
        visibleImg.classList.remove('fade-in');
        visibleImg.classList.add('fade-out');
        hiddenImg.classList.remove('fade-out');
        hiddenImg.classList.add('fade-in');
        
        // Update counter
        counter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
        
        // Wait for transition to complete
        setTimeout(() => {
            isTransitioning = false;
        }, 500);
    };
    newImg.src = galleryImages[currentImageIndex];
}

function initLightbox() {
    // Gallery item clicks
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach((item, index) => {
        item.addEventListener('click', () => openLightbox(index));
    });
    
    // Close button
    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    
    // Navigation buttons
    document.getElementById('lightboxPrev').addEventListener('click', () => navigateLightbox(-1));
    document.getElementById('lightboxNext').addEventListener('click', () => navigateLightbox(1));
    
    // Close on background click
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('lightbox');
        if (lightbox.classList.contains('active')) {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowLeft') navigateLightbox(-1);
            if (e.key === 'ArrowRight') navigateLightbox(1);
        }
    });
}

// ========== SMOOTH SCROLL ==========
function initSmoothScroll() {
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
}

// ========== CAROUSEL GALLERY ==========
let carouselCurrentIndex = 0;
let carouselInterval = null;
let isCarouselPlaying = true;
const carouselDelay = 4000; // 4 seconds

const carouselImages = [
    'images/grad.jpeg',
    'images/morsas.jpeg',
    'images/train.jpeg',
    'images/sunset.JPG',
    'images/compra.jpg',
    'images/umbrela.jpg',
    'images/viaje.jpg'
];

function initCarousel() {
    const slides = document.querySelectorAll('.carousel-slide');
    const dotsContainer = document.getElementById('carouselDots');
    const playPauseBtn = document.getElementById('carouselPlayPause');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    
    // Create dots
    slides.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.className = 'carousel-dot';
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });
    
    // Navigation buttons
    prevBtn.addEventListener('click', () => {
        pauseCarousel();
        previousSlide();
    });
    
    nextBtn.addEventListener('click', () => {
        pauseCarousel();
        nextSlide();
    });
    
    // Play/Pause button
    playPauseBtn.addEventListener('click', togglePlayPause);
    
    // Click to open lightbox
    slides.forEach((slide, index) => {
        slide.addEventListener('click', (e) => {
            if (!e.target.closest('.carousel-btn')) {
                pauseCarousel();
                openLightbox(index);
            }
        });
    });
    
    // Pause on hover
    const carouselWrapper = document.querySelector('.carousel-wrapper');
    carouselWrapper.addEventListener('mouseenter', pauseCarousel);
    carouselWrapper.addEventListener('mouseleave', () => {
        if (isCarouselPlaying) startCarousel();
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const lightbox = document.getElementById('lightbox');
        if (!lightbox.classList.contains('active')) {
            if (e.key === 'ArrowLeft') {
                pauseCarousel();
                previousSlide();
            } else if (e.key === 'ArrowRight') {
                pauseCarousel();
                nextSlide();
            }
        }
    });
    
    // Start autoplay
    startCarousel();
}

function startCarousel() {
    if (carouselInterval) clearInterval(carouselInterval);
    carouselInterval = setInterval(nextSlide, carouselDelay);
}

function pauseCarousel() {
    if (carouselInterval) {
        clearInterval(carouselInterval);
        carouselInterval = null;
    }
}

function togglePlayPause() {
    isCarouselPlaying = !isCarouselPlaying;
    const playIcon = document.querySelector('.play-icon');
    
    if (isCarouselPlaying) {
        playIcon.textContent = '⏸';
        startCarousel();
    } else {
        playIcon.textContent = '▶';
        pauseCarousel();
    }
}

function goToSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-dot');
    
    // Remove active class from current
    slides[carouselCurrentIndex].classList.remove('active', 'fade-in');
    slides[carouselCurrentIndex].classList.add('fade-out');
    dots[carouselCurrentIndex].classList.remove('active');
    
    // Update index
    carouselCurrentIndex = index;
    
    // Add active class to new
    setTimeout(() => {
        slides.forEach(slide => slide.classList.remove('fade-out'));
        slides[carouselCurrentIndex].classList.add('active', 'fade-in');
        dots[carouselCurrentIndex].classList.add('active');
    }, 100);
}

function nextSlide() {
    const nextIndex = (carouselCurrentIndex + 1) % carouselImages.length;
    goToSlide(nextIndex);
}

function previousSlide() {
    const prevIndex = (carouselCurrentIndex - 1 + carouselImages.length) % carouselImages.length;
    goToSlide(prevIndex);
}

// ========== PARALLAX EFFECT ==========
function initParallax() {
    let ticking = false;
    
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const hero = document.querySelector('.hero-content');
                
                if (hero) {
                    hero.style.transform = `translateY(${scrolled * 0.3}px)`;
                    hero.style.opacity = 1 - (scrolled / 600);
                }
                
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ========== REASON CARDS INTERACTION ==========
function initReasonCards() {
    const cards = document.querySelectorAll('.reason-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add a subtle pulse effect
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = '';
            }, 10);
        });
    });
}

// ========== MUSIC PLAYER ==========
function initMusicPlayer() {
    const musicToggle = document.getElementById('musicToggle');
    const audioPlayer = document.getElementById('audioPlayer');
    const audioElement = document.getElementById('audioElement');
    const playBtn = document.getElementById('playBtn');
    const progressBar = document.getElementById('progressBar');
    const progress = document.getElementById('progress');
    const volumeSlider = document.getElementById('volumeSlider');
    
    let isOpen = false;
    let isPlaying = false;

    // Set initial volume
    audioElement.volume = 0.7;

    // Try to autoplay (may be blocked by browser)
    const playPromise = audioElement.play();
    
    if (playPromise !== undefined) {
        playPromise.then(() => {
            // Autoplay started successfully
            isPlaying = true;
            playBtn.textContent = '⏸️';
            musicToggle.classList.add('active');
        }).catch(() => {
            // Autoplay was prevented - user needs to interact first
            isPlaying = false;
            playBtn.textContent = '▶️';
        });
    }

    // Toggle player visibility
    musicToggle.addEventListener('click', () => {
        isOpen = !isOpen;
        audioPlayer.classList.toggle('show', isOpen);
        
        // If not playing and user opens player, try to play
        if (isOpen && !isPlaying) {
            audioElement.play().then(() => {
                isPlaying = true;
                playBtn.textContent = '⏸️';
                musicToggle.classList.add('active');
            }).catch(() => {
                // Still blocked, user needs to click play button
            });
        }
    });

    // Play/Pause
    playBtn.addEventListener('click', () => {
        if (isPlaying) {
            audioElement.pause();
            playBtn.textContent = '▶️';
            musicToggle.classList.remove('active');
        } else {
            audioElement.play();
            playBtn.textContent = '⏸️';
            musicToggle.classList.add('active');
        }
        isPlaying = !isPlaying;
    });

    // Update progress bar
    audioElement.addEventListener('timeupdate', () => {
        const percentage = (audioElement.currentTime / audioElement.duration) * 100;
        progress.style.width = percentage + '%';
    });

    // Seek functionality
    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const percentage = clickX / rect.width;
        audioElement.currentTime = percentage * audioElement.duration;
    });

    // Volume control
    volumeSlider.addEventListener('input', (e) => {
        audioElement.volume = e.target.value / 100;
    });

    // Close player when clicking outside
    document.addEventListener('click', (e) => {
        if (!musicToggle.contains(e.target) && !audioPlayer.contains(e.target) && isOpen) {
            isOpen = false;
            audioPlayer.classList.remove('show');
        }
    });

    // Keep active state if playing
    audioElement.addEventListener('play', () => {
        isPlaying = true;
        musicToggle.classList.add('active');
    });
    
    audioElement.addEventListener('pause', () => {
        isPlaying = false;
        musicToggle.classList.remove('active');
    });
}

// ========== INIT ALL ==========
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    initScrollAnimations();
    initCarousel();
    initLightbox();
    initSmoothScroll();
    initParallax();
    initReasonCards();
    initMusicPlayer();
    
    console.log('💕 Página de San Valentín cargada con amor 💕');
});

// ========== PREVENT RIGHT CLICK ON IMAGES (OPTIONAL) ==========
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});
