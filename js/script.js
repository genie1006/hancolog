// header
        // m_nav
        $(".m_nav").click(function () {
            $(".nav").toggleClass("on");
            $(".m_nav").toggleClass("on");
        })
        // m_nav_resize
        let winW;
        winSize();
        function winSize() {
            winW = $(window).width();
            $(".nav").removeClass("on");
            $(".m_nav").removeClass("on");
        }
        $(window).resize(function () {
            winSize();
        })


// gallery
gsap.registerPlugin(ScrollTrigger);

if ($(window).width() > 768) {
    // PC → GSAP 가로 스크롤
  const galWrap  = document.querySelector(".gal_wrap");
  // .gal_item을 gsap에 맞게 배열값으로 변경해서 변수 horSection에 대입

  gsap.to(galWrap, {
    x: () => -(galWrap.scrollWidth - window.innerWidth),
    ease : "none", //속도를 일정하게 유지
    scrollTrigger: {
      trigger: ".gallery", // scrollTrigger 해야하는 요소
      pin: true, // 에니메이션이 움직이는 동안 고정
      start: "top 100px", // 멈추는 시점
      end: "+=20000", // 가로스크롤 되는 속도
      scrub: 1, // 부드러운 효과
      invalidateOnRefresh:true,
    },
  });
} else {
    new Swiper('.gal_swiper', {
        slidesPerView: 'auto',
        // spaceBetween: 'auto',
        freeMode: true,
    })
}