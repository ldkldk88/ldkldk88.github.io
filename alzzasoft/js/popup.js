// JavaScript Document
$(function(){
   /*팝업 연동*/
  if($.cookie("pop") != "no") $("#pop_wrap").show();
   $("#pop_wrap").css("cursor","move").draggable();

   $("#pop_wrap area:eq(0)").on("click",function(){
      $("#pop_wrap").fadeOut("fast");
      return false;
  });

  
});