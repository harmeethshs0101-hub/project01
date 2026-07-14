// =========================================================
// Swiper slider setup
// =========================================================

window.addEventListener("DOMContentLoaded", () => {
  const slider = document.querySelector(".testimonials-slider");
  if (slider && typeof Swiper !== "undefined") {
    new Swiper(slider, {
      loop: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
      slidesPerView: 1,
      spaceBetween: 24,
      breakpoints: {
        768: {
          slidesPerView: 2
        },
        1024: {
          slidesPerView: 3
        }
      }
    });
  }
});
