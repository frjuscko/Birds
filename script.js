document.addEventListener('DOMContentLoaded', function () {
const slides = document.querySelector('.slides');

const slideElements = document.querySelectorAll('.slide');

const dots = document.querySelectorAll('.dot');

const prev = document.querySelector('.prev');

const next = document.querySelector('.next');

let currentSlide = 0;

let autoPlayInterval;

const slideCount = slideElements.length;

const slideInterval = 5000; // 5 secondes

function goToslide(slideIndex){
    currentSlide = slideIndex;
    slides.style.transform = `translateX(-${currentSlide * 25}%)`;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentSlide].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slideCount;
    goToslide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slideCount) % slideCount;
    goToslide(currentSlide);
}

function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, slideInterval)
}

function resetAutoPlay() {
    clearInterval(autoPlayInterval);
    startAutoPlay();
}

next.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
})

prev.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
})

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        const slideIndex = parseInt(dot.getAttribute('data-slide'));
        goToslide(slideIndex);
        resetAutoPlay();
    })
})

startAutoPlay();

})
