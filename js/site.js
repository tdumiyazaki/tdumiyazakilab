// スマートフォン用メニューの開閉
(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('.gnav');
  function set(o){b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');n.classList.toggle('open',o)}
  b.addEventListener('click',function(){set(!n.classList.contains('open'))});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
})();
