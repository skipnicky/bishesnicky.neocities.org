document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".slideshow-container").forEach((container) => {
        const slides = container.querySelectorAll(".mySlides");
        const dots = container.querySelectorAll(".dot");
        if (slides.length === 0) return;

        let slideIndex = 0;

        function showSlide(index) {
            slideIndex = (index + slides.length) % slides.length;

            slides.forEach((slide, i) => {
                slide.style.display = i === slideIndex ? "block" : "none";
            });

            dots.forEach((dot, i) => {
                dot.classList.toggle("active", i === slideIndex);
            });
        }

        const previous = container.querySelector(".prev");
        const next = container.querySelector(".next");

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

        dots.forEach((dot, i) => {
            dot.addEventListener("click", (event) => {
                event.preventDefault();
                showSlide(i);
            });
        });

        showSlide(slideIndex);
    });

    const tabTitle = document.title;
    if (tabTitle != "Billy's Portfolio") {
        document.title = tabTitle + " | Billy's Portfolio";
    }
});

