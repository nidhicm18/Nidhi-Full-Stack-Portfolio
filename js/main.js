(function(){
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
$('#yr').textContent=new Date().getFullYear();
var bar=$('#progress');
addEventListener('scroll',function(){var h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true});
var burger=$('.burger'),menu=$('#menu');
function toggle(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')}
burger.onclick=function(){toggle(!menu.classList.contains('open'))};
$$('a',menu).forEach(function(a){a.onclick=function(){toggle(false)}});
addEventListener('keydown',function(e){if(e.key==='Escape')toggle(false)});
var links=$$('#menu a');
var spy=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(l){l.classList.toggle('act',l.getAttribute('href')==='#'+e.target.id)})}})},{rootMargin:'-45% 0px -50% 0px'});
$$('main section').forEach(function(s){spy.observe(s)});
var rev=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rev.unobserve(e.target)}})},{threshold:.12});
$$('.reveal').forEach(function(el){rev.observe(el)});
function filter(box,btns,attr){btns.forEach(function(b){b.onclick=function(){btns.forEach(function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f;$$(box+' .card').forEach(function(c){var v=(c.getAttribute(attr)||'').split(' ');var show=f==='all'||v.indexOf(f)>-1;c.hidden=!show;c.classList.toggle('off',!show)})}})}
filter('#skillGrid',$$('#skills .filters button'),'data-c');
filter('#projGrid',$$('#projects .filters button'),'data-t');
var dlg=$('#modal'),mb=$('#mbody');
function open(card){mb.innerHTML='';var t=$('h3',card).cloneNode(true);t.id='mt';t.style.fontSize='1.6rem';mb.appendChild(t);
mb.appendChild($('.thumb',card).cloneNode(true));
var p=$('.short',card).cloneNode(true);p.style.margin='12px 0';mb.appendChild(p);
var d=$('.detail',card).cloneNode(true);d.hidden=false;mb.appendChild(d);
mb.appendChild($('.tags',card).cloneNode(true));mb.appendChild($('.links',card).cloneNode(true));dlg.showModal()}
$$('.pcard').forEach(function(c){c.onclick=function(e){if(e.target.closest('a'))return;open(c)};c.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(c)}}});
$('.x').onclick=function(){dlg.close()};
dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
var f=$('#cform'),msg=$('#fmsg');
f.addEventListener('submit',function(e){e.preventDefault();var n=f.n.value.trim(),m=f.m.value.trim();
if(!n||!m||!f.e.checkValidity()||!f.e.value){msg.textContent='Enter your name, a valid email, and a message, then try again.';return}
location.href='mailto:nidhicm37@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m+'\n\nReply to: '+f.e.value);
msg.textContent='Your email app should open now. If it does not, write to nidhicm37@gmail.com.'});
})();
