
// ==========================================
// Scroll to Top Button Functionality
// ==========================================

const scrollTopBtn = document.getElementById('scroll-top-btn');

function attachScrollTracking(slideElement) {
    if (!slideElement || !scrollTopBtn) return;
    
    // Remove any existing scroll listeners from previous slides
    const allSlides = document.querySelectorAll('.slide');
    allSlides.forEach(slide => {
        slide.removeEventListener('scroll', handleSlideScroll);
    });
    
    // Attach to the active slide
    slideElement.addEventListener('scroll', handleSlideScroll);
    
    // Initial check
    handleSlideScroll.call(slideElement);
}

function handleSlideScroll() {
    if (!scrollTopBtn) return;
    
    // 'this' refers to the slide element
    if (this.scrollTop > 300) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

// Scroll to top button click handler
if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        const activeSlide = document.querySelector('.slide.active');
        if (activeSlide) {
            activeSlide.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    });
}

// Initialize scroll tracking on page load
setTimeout(() => {
    const initialSlide = document.querySelector('.slide.active');
    if (initialSlide) {
        attachScrollTracking(initialSlide);
    }
}, 500);
