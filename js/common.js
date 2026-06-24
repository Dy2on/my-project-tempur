$(document).ready(function () {


  //all_wrap
  $(".all_wrap").hide();

  $(".sitemap").click(function () {
    $(".all_wrap").fadeIn();
  });
  $(".all_close").click(function () {
    $(".all_wrap").fadeOut();
  });


  //depth2
  $('.depth2').hide();

  $('.gnb > li').mouseenter(function () {
    $(this).find('.depth2').stop().fadeIn();
    $('.depth2_bg').stop().fadeIn();
  });

  $('.gnb > li').mouseleave(function () {
    $(this).find('.depth2').stop().fadeOut();
    $('.depth2_bg').stop().fadeOut();
  });


  // ham > mgnb    
  $(".ham").click(function () {
    $(".mgnb_wrap").animate({
      left: '0'
    });
  });

  $(".mgnb_close").click(function () {
    $(".mgnb_wrap").animate({
      left: '100%'
    });
  });

  //mgnb, slideDown
  $(".mdepth2").hide();

  $(".mgnb > li").click(function () {
    $(this).children(".mdepth2").slideDown();
    $(this).siblings().children(".mdepth2").slideUp();
  });


  // search
  $(".search_wrap").hide();

  $(".search").click(function () {
    $(".search_wrap").fadeIn();
  });
  $(".search_close").click(function () {
    $(".search_wrap").fadeOut();
  });


  //메인페이지 배너 슬라이드
  const mb = new Swiper('.mb', {

    // 자동 슬라이드 설정, 
    autoplay: {
      delay: 5000,  // 슬라이드 지속 시간, 1000 = 1초
      disableOnInteraction: true,  // true는 스와이프 후 자동 재생이 비활성화
    },

    // 방향 버튼 지정
    navigation: {
      nextEl: '.swiper-button-next',  // 다음 버튼
      prevEl: '.swiper-button-prev',  // 이전 버튼
    },

    // 페이저 버튼 지정
    pagination: {
      el: '.swiper-pagination',  // 버튼 태그 설정
      type: 'fraction',  // 버튼 종류 설정 'bullets' : 알약 모양 | 'fraction' :  | 'progressbar' : 상단 바 모양
      clickable: true,  // 버튼 클릭 여부
    },

    loop: true,  // 슬라이드 반복 여부
    speed: 1000  // 슬라이드 동작 속도


  });

  // 스와이퍼 공통 버튼
  // prev            
  $(".swiper-button-prev.shape1").mouseover(function () {
    $(".swiper-button-prev.shape1").find("path").attr("d", "M 40 10 Q 10 65 40 140");
  });
  $(".swiper-button-prev.shape1").mouseleave(function () {
    $(".swiper-button-prev.shape1").find("path").attr("d", "M 40 10 Q 40 65 40 140");
  });

  //next
  $(".swiper-button-next.shape2").mouseover(function () {
    $(".swiper-button-next.shape2").find("path").attr("d", "M 10 10 Q 40 65 10 140");
  });

  $(".swiper-button-next.shape2").mouseleave(function () {
    $(".swiper-button-next.shape2").find("path").attr("d", "M 10 10 Q 10 65 10 140");
  });





  //탑버튼

  $('.gotop').hide();

  $(window).scroll(function () {

    /* 1000px 이하로 내려가면 top버튼이 보임 안내려가면 안보임  */
    if ($(this).scrollTop() > 600) {
      $('.gotop').fadeIn();
    } else {
      $('.gotop').fadeOut();
    }
  });



  $('.gotop').click(function () {
    $('html,body').animate({
      scrollTop: '0'

    }, 1500); /* 1.5초 */
  });



});

