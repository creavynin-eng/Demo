(function(){
  var nav=document.getElementById('nav'),burger=document.getElementById('burger'),menu=document.getElementById('menu');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* nav state */
  function onScroll(){nav.classList.toggle('solid',window.scrollY>40)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  /* mobile menu */
  function closeMenu(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false')}
  burger.addEventListener('click',function(){
    var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);
  });
  menu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu)});

  /* hero depth: pointer + scroll parallax */
  var hero=document.getElementById('hero'),layers=[].slice.call(hero.querySelectorAll('.layer'));
  var tx=0,ty=0,cx=0,cy=0,sy=0,ticking=false,heroH=hero.offsetHeight;
  if(!reduce){
    hero.addEventListener('mousemove',function(e){
      var r=hero.getBoundingClientRect();
      tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;start();
    });
    hero.addEventListener('mouseleave',function(){tx=0;ty=0;start()});
    window.addEventListener('scroll',function(){sy=Math.min(window.scrollY,heroH);start()},{passive:true});
    window.addEventListener('resize',function(){heroH=hero.offsetHeight});
  }
  function start(){if(!ticking){ticking=true;requestAnimationFrame(frame)}}
  function frame(){
    cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
    layers.forEach(function(l){
      var d=parseFloat(l.dataset.depth)||0,s=parseFloat(l.dataset.speed)||0;
      var x=-cx*d*1000*.5,y=-cy*d*1000*.35+sy*s;
      l.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
    });
    if(Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001){requestAnimationFrame(frame)}else{ticking=false}
  }

  /* reveal on scroll */
  var items=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}});
    },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    items.forEach(function(i){io.observe(i)});
  }else{items.forEach(function(i){i.classList.add('in')})}

  /* add to bag */
  var count=0,badge=document.getElementById('bagCount');
  document.querySelectorAll('.add').forEach(function(b){
    b.addEventListener('click',function(){
      count++;badge.textContent=count;
      b.classList.add('done');b.textContent='Added to bag ✓';
      setTimeout(function(){b.classList.remove('done');b.textContent='Add to bag'},1800);
    });
  });

  /* newsletter */
  var form=document.getElementById('form'),msg=document.getElementById('msg');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var v=document.getElementById('email').value.trim();
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){msg.textContent='Welcome to the theory. Check your inbox soon.';form.reset()}
    else{msg.textContent='Please enter a valid email address.'}
  });
})();
