const swiper = new swiper('.course-slide' , {
    slidespreview: 3,
    spacebetween: 30,
    loop: true,
    navigation:{
        nextel: '.swiper-button-next',
        prevel: '.swiper-button-prev',
    },
    breakpoints:{
        0:{slidespreview:1},
        768:{slidespreview:2},
        1024:{slidespreview:3},
    }
});


