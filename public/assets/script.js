document.addEventListener("DOMContentLoaded", () => {
    const slides = document.getElementsByClassName("mySlides");
    const dots = document.getElementsByClassName("dot");
    if (slides.length === 0) return;

    let slideIndex = 0;

    function showSlide(index) {
        slideIndex = (index + slides.length) % slides.length;

        for (let i = 0; i < slides.length; i++) {
            slides[i].style.display = i === slideIndex ? "block" : "none";
        }

        for (let i = 0; i < dots.length; i++) {
            dots[i].classList.toggle("active", i === slideIndex);
        }
    }

    const previous = document.querySelector(".prev");
    const next = document.querySelector(".next");

    if (previous) {
        previous.addEventListener("click", (event) => {
            event.preventDefault();
            showSlide(slideIndex - 1);
        });
    }

    if (next) {
        next.addEventListener("click", (event) => {
            event.preventDefault();
            showSlide(slideIndex + 1);
        });
    }

    for (let i = 0; i < dots.length; i++) {
        dots[i].addEventListener("click", (event) => {
            event.preventDefault();
            showSlide(i);
        });
    }

    showSlide(slideIndex);
});

