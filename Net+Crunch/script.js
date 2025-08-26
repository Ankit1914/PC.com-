// Carousel Functionality
const heroSlides = document.querySelectorAll('.hero-slide');
const prevBtn = document.querySelector('.hero-prev');
const nextBtn = document.querySelector('.hero-next');
let currentSlide = 0;
let autoSlideInterval;

// Function to show a specific slide
function showSlide(index) {
    heroSlides.forEach((slide, i) => {
        slide.classList.remove('active');
        const video = slide.querySelector('.hero-video');
        if (video) {
            video.pause();
        }
    });

    heroSlides[index].classList.add('active');
    const activeVideo = heroSlides[index].querySelector('.hero-video');
    if (activeVideo) {
        activeVideo.play();
    }
}

// Function to go to the next slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    showSlide(currentSlide);
}

// Function to go to the previous slide
function prevSlide() {
    currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
    showSlide(currentSlide);
}

// Manual navigation
nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

// Automatic sliding
function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 24000); // Change slide time
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

// Initialize the carousel
showSlide(currentSlide);
startAutoSlide();