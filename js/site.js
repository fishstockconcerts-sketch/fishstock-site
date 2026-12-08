document.querySelectorAll('.anim-logo').forEach(function(el){el.addEventListener('click',function(){el.classList.remove('leap');void el.offsetWidth;el.classList.add('leap');});});


/* Door County Tickets: show the widget once it lists real shows; otherwise show the on-sale panel */
(function(){
  var fb=document.getElementById('dct-fallback');
  if(fb && new Date() >= new Date('2027-02-01T00:00:00-06:00')) fb.classList.add('is-onsale');
  var w=document.getElementById('dct-widget'); if(!w) return;
  function check(){
    var c=w.querySelector('#geotix-widget-container'); var txt=((c&&c.textContent)||'').replace(/\s+/g,' ').trim();
    var hasEvents=txt.length>0 && !/no event/i.test(txt) && !/events\s*\(0\)/i.test(txt);
    w.classList.toggle('loaded',hasEvents);
    return hasEvents;
  }
  if(check()) return;
  var mo=new MutationObserver(check);
  mo.observe(w,{childList:true,subtree:true,characterData:true});
  setTimeout(function(){mo.disconnect();},20000);
})();
