// Resume section toggle
const resumeBtns = document.querySelectorAll('.resume-btn');

resumeBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
        const resumeDetails = document.querySelectorAll('.resume-detail');

        resumeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        resumeDetails.forEach(detail => detail.classList.remove('active'));
        resumeDetails[idx].classList.add('active');
    });
});

// Portfolio carousel
const arrowRight = document.querySelector('.portfolio-box .navigation .arrow-right');
const arrowLeft = document.querySelector('.portfolio-box .navigation .arrow-left'); 

let index = 0;

const activePortfolio = () => {
    const imgSlide = document.querySelector('.portfolio-carousel .img-slide');
    imgSlide.style.transform = `translateX(calc(${index * -100}% - ${index * 2}rem))`;
}

const totalSlides = document.querySelectorAll('.portfolio-carousel .img-item').length;

arrowRight.addEventListener('click', () => {
    if (index < totalSlides - 1) {
        index++;
    }
    activePortfolio();
});

arrowLeft.addEventListener('click', () => {
    if (index > 0) {
        index--;
    }
    activePortfolio();
});
// Navbar toggle (for mobile view)
const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector("header nav");

menuIcon.addEventListener("click", () => {
    menuIcon.classList.toggle("bx-x");   // change icon (menu ↔ X)
    navbar.classList.toggle("active");   // show/hide nav links
});
