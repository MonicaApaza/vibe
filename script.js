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
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    reasonCards.forEach(card => observer.observe(card));
    galleryItems.forEach(item => observer.observe(item));
}

// ========== LIGHTBOX GALLERY ==========
let currentImageIndex = 0;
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
    const counter = document.getElementById('lightboxCounter');
    
    lightbox.classList.add('active');
    lightboxImg.src = galleryImages[currentImageIndex];
    counter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function navigateLightbox(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    } else if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    }
    
    const lightboxImg = document.getElementById('lightboxImg');
    const counter = document.getElementById('lightboxCounter');
    
    lightboxImg.style.opacity = '0';
    
    setTimeout(() => {
        lightboxImg.src = galleryImages[currentImageIndex];
        counter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
        lightboxImg.style.opacity = '1';
    }, 200);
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
                
                // Horizontal gallery parallax effect
                const galleryItems = document.querySelectorAll('.gallery-item');
                galleryItems.forEach((item, index) => {
                    const rect = item.getBoundingClientRect();
                    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                    
                    if (isVisible) {
                        // Odd images move right, even images move left
                        const direction = index % 2 === 0 ? 1 : -1;
                        const centerOffset = (window.innerHeight / 2) - rect.top - (rect.height / 2);
                        const movement = centerOffset * 0.15 * direction;
                        item.style.transform = `translateX(${movement}px)`;
                    }
                });
                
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
    initLightbox();
    initSmoothScroll();
    initParallax();
    initReasonCards();
    initMusicPlayer();
    
    // Add fade transition to lightbox image
    const lightboxImg = document.getElementById('lightboxImg');
    lightboxImg.style.transition = 'opacity 0.2s ease';
    
    console.log('💕 Página de San Valentín cargada con amor 💕');
});

// ========== PREVENT RIGHT CLICK ON IMAGES (OPTIONAL) ==========
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault();
    }
});
