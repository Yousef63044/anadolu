(function(){
  var head=document.querySelector('.site-head');
  var burger=document.querySelector('.burger');
  var mnav=document.getElementById('mnav');
  if(burger&&mnav){
    burger.addEventListener('click',function(){
      var open=mnav.classList.toggle('open');
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
    mnav.addEventListener('click',function(e){
      if(e.target.tagName==='A'){mnav.classList.remove('open');burger.setAttribute('aria-expanded','false');}
    });
  }
  if(head){
    var onScroll=function(){ if(window.scrollY>8){head.classList.add('stuck');}else{head.classList.remove('stuck');} };
    onScroll();
    window.addEventListener('scroll',onScroll,{passive:true});
  }
})();
