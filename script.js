document.addEventListener("DOMContentLoaded", function () {
  const toggleButton = document.querySelector(".navbar__mobile-menu-toggle");
  const mobileMenu = document.querySelector(".navbar__mobile-menu-items");
  const hideMenu = document.querySelector(".navbar .close");

  toggleButton.addEventListener("click", function () {
    mobileMenu.classList.toggle("active");
  });

  hideMenu.addEventListener("click", function () {
    mobileMenu.classList.remove("active");
  });
});

// Healing Gates Slider

$(document).ready(function () {
  $(".healing-gates__slider ").slick({
    dots: false,
    infinite: true,
    arrows: false,
    speed: 300,
    autoplay: false,
    slidesToShow: 5,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: false,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$('.healing-gates__arrow--prev').on('click', function () {
  $('.healing-gates__slider').slick('slickPrev');
});

$('.healing-gates__arrow--next').on('click', function () {
  $('.healing-gates__slider').slick('slickNext');
});