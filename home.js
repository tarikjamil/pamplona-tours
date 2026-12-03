document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".slider1").forEach(function (root) {
    var el = root.querySelector(".swiper-track") || root;
    el.classList.add("swiper");

    new Swiper(el, {
      slidesPerView: 1,
      spaceBetween: 24,
      watchOverflow: true,
      navigation: {
        nextEl: root.querySelector(".swiper-button-next"),
        prevEl: root.querySelector(".swiper-button-prev"),
      },
      breakpoints: {
        992: {
          slidesPerView: 2,
          spaceBetween: 48,
        },
      },
    });
  });
});
