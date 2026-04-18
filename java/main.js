document.querySelectorAll(".ayman").forEach(function(item){
  item.onclick=function(){
      document.querySelector("#demo").style.color=item.dataset.color;
      document.querySelector("#demo").style.textAlign=item.dataset.align;
  }
}  )  