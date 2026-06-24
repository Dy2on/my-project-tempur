$(document).ready(function () {

    //mattress
    $('.mattress_list li:first-child').addClass('active');

    $('.mattress_list li').click(function () {
        $(this).addClass('active').siblings().removeClass('active'); //.이 들어가지 않음 
    });

    $('.original_txt, .sensation_txt, .original_img, .sensation_img').hide();



    $('.original_tap').click(function () {
        $('.cloud_txt, .sensation_txt, .cloud_img, .sensation_img').hide();
        $('.original_txt, .original_img').fadeIn(); 
    });

    $('.cloud_tap').click(function () {
        $('.original_txt, .sensation_txt, .original_img, .sensation_img').hide();
        $('.cloud_txt, .cloud_img').fadeIn();
    });

    $('.sensation_tap').click(function () {
        $('.original_txt, .cloud_txt, .original_img, .cloud_img').hide();
        $('.sensation_txt, .sensation_img').fadeIn();
    });

});