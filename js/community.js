$(document).ready(function () {

    // faq 아코디언 이용
    $("#faq ul li p").hide();

    $("#faq ul li").click(function () {
        //$(this).addClass("active").siblings().removeClass("active");//
        $(this).children("#faq ul li p").slideDown();
        $(this).siblings().children("#faq ul li p").slideUp();
    });



});