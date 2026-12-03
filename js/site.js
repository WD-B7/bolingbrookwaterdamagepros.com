(function(){
var t=document.querySelector('.navtoggle'),m=document.getElementById('navlinks');
if(t&&m){t.addEventListener('click',function(){var o=m.classList.toggle('open');t.setAttribute('aria-expanded',o?'true':'false');t.innerHTML=o?'&times;':'&#9776;';t.setAttribute('aria-label',o?'Close menu':'Open menu');});}
document.querySelectorAll('.navdrop-btn').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});});
var f=document.querySelector('footer'),c=document.querySelector('.callfab');
if(f&&c&&'IntersectionObserver' in window){new IntersectionObserver(function(e){c.classList.toggle('hide',e[0].isIntersecting);}).observe(f);}
})();