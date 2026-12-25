(function(){
  /* ---- Settings you may want to change ---- */
  var AGENT_ID='agent_0201maqh9t6nfxsthaqa2yarmpc5'; // ElevenLabs: "Sera website demo (roofing)"
  var CALL_SECONDS=45;                               // free demo length
  var CALLS_PER_DAY=3;                               // per browser
  var BOOKING_URL='';                                // paste a Google Calendar or Calendly link here to use it for "Book a call"
  /* ----------------------------------------- */

  var $=function(s,r){return (r||document).querySelector(s)};
  var store=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches;

  var menu=$('.menu'),nav=$('nav'),head=$('header');
  if(menu)menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'Close':'Menu'});
  document.querySelectorAll('.has').forEach(function(h){var b=h.firstElementChild,d=h.lastElementChild,o=function(v){if(innerWidth<=940)return;b.setAttribute('aria-expanded',String(v));d.style.cssText=v?'opacity:1;visibility:visible;transform:none':''};h.addEventListener('mouseenter',function(){o(true)});h.addEventListener('mouseleave',function(){o(false)});b.addEventListener('click',function(){o(b.getAttribute('aria-expanded')!=='true')});h.addEventListener('focusout',function(e){if(!h.contains(e.relatedTarget))o(false)});h.addEventListener('keydown',function(e){if(e.key==='Escape'){o(false);b.focus()}})});
  if(menu)nav.addEventListener('click',function(e){if(e.target.closest('a')&&nav.classList.contains('open'))menu.click()});
  var edge=function(){head.classList.toggle('on',scrollY>8)};addEventListener('scroll',edge,{passive:true});edge();
  if(BOOKING_URL)document.querySelectorAll('a[href="demo.html"]').forEach(function(a){a.href=BOOKING_URL});

  /* ---- The roof: shingles that light up with whoever is talking ---- */
  var level=0; // 0 to 1, set by the call
  var cv=$('#roof');
  if(cv){
    var cx=cv.getContext('2d'),W,H,cells=[],tones=['#2C3B44','#31424B','#374A54','#2F3F48','#3D515B','#293740'];
    var lay=function(){
      var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
      cells=[];var rowH=34,seed=7,rnd=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
      for(var y=-4,row=0;y<H;y+=rowH,row++){var x=-rnd()*70;while(x<W){var w=44+rnd()*46;cells.push({x:x,y:y,w:w,h:rowH+5+rnd()*5,c:tones[Math.floor(rnd()*tones.length)],p:rnd()});x+=w}}
    };
    var soft=0,seen=true;
    var paint=function(t){
      soft+=(level-soft)*.18;cx.fillStyle='#202C33';cx.fillRect(0,0,W,H);
      var mx=W/2,my=H/2,far=Math.hypot(mx,my);
      for(var i=cells.length-1;i>=0;i--){var c=cells[i],dx=c.x+c.w/2-mx,dy=(c.y+17-my)*1.5,dist=Math.hypot(dx,dy)/far;
        var wave=.5+.5*Math.sin(dist*15-t/260+c.p*1.4);
        var lit=soft>.01?Math.max(0,Math.min(1,(soft*1.9-dist*.75)*wave*1.5+(c.p>.93?soft*.5:0))):0;
        var idle=c.p>.965?.35+.35*Math.sin(t/900+c.p*400):0;
        cx.fillStyle='rgba(12,18,21,.55)';cx.fillRect(c.x+1,c.y+3,c.w-1,c.h);
        cx.fillStyle=c.c;cx.fillRect(c.x+1.5,c.y,c.w-3,c.h);
        cx.fillStyle='rgba(255,255,255,.045)';cx.fillRect(c.x+1.5,c.y+c.h-2,c.w-3,2);
        var g=Math.max(lit,idle*.55);if(g>.02){cx.globalAlpha=g;cx.fillStyle='#34D48C';cx.fillRect(c.x+1.5,c.y,c.w-3,c.h);cx.globalAlpha=1}
      }
    };
    var loop=function(t){if(seen)paint(t);if(!calm)requestAnimationFrame(loop)};
    lay();paint(0);addEventListener('resize',function(){lay();paint(performance.now())});
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(cv);
    if(!calm)requestAnimationFrame(loop);
  }

  /* ---- Build a receptionist and talk to it ---- */
  var build=$('#build');
  if(build){
    var live=$('#live'),done=$('#done'),err=$('#err'),lines=$('#lines'),clock=$('#clock'),fill=$('#fill'),who=$('#who'),state=$('#state'),btn=$('#start');
    var conv=null,tick=null,ended=true,said=0;
    var qp=new URLSearchParams(location.search),pb=(qp.get('biz')||'').slice(0,60),pt=(qp.get('town')||'').slice(0,40);
    if(pb){build.elements.biz.value=pb;build.elements.town.value=pt;$('h2',build).textContent=pb+', your receptionist is ready'}
    var show=function(x){[build,live,done].forEach(function(e){e.hidden=e!==x})};
    var fail=function(m){err.textContent=m;err.hidden=false;btn.disabled=false;btn.textContent='Call your receptionist'};
    var today=new Date().toDateString();
    var used=function(){var s=(store('sera-calls')||'').split('|');return s[0]===today?+s[1]||0:0};
    var add=function(c,x){var h=$('.hint',lines);if(h&&c==='you')h.remove();var li=document.createElement('li');li.className=c;li.textContent=x;lines.append(li);lines.scrollTop=lines.scrollHeight};
    var voice=function(){return new Promise(function(ok,no){if(window.SeraVoice)return ok();var s=document.createElement('script');s.src='js/voice.js';s.onload=ok;s.onerror=no;document.head.append(s)})};
    var finish=function(why){
      if(ended)return;ended=true;cancelAnimationFrame(tick);level=0;var c=conv;conv=null;if(c)c.endSession().catch(function(){});
      $('#doneTitle').textContent=why==='time'?"That's your "+CALL_SECONDS+" seconds":'Call ended';
      $('#doneText').textContent='Want '+who.textContent+" to answer like that on your real number? Book a call and we'll set it up with you.";
      $('#again').hidden=used()>=CALLS_PER_DAY;show(done);$('#doneTitle').focus();
      btn.disabled=false;btn.textContent='Call your receptionist';
    };
    build.addEventListener('submit',async function(e){
      e.preventDefault();err.hidden=true;
      if(used()>=CALLS_PER_DAY)return fail("You've used today's free calls. Book a call with us and you can test it for as long as you like.");
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return fail("This browser can't use the microphone here. Try Chrome or Safari on joinsera.us.");
      var f=build.elements,clean=function(s,n){return s.replace(/[^\p{L}\p{N} &'.,\-]/gu,'').trim().slice(0,n)};
      var name=clean(f.biz.value,60),town=clean(f.town.value,40);
      if(!name||!town)return fail('Add your company name and town first.');
      store('sera-biz',name);btn.disabled=true;btn.textContent='Connecting...';
      try{(await navigator.mediaDevices.getUserMedia({audio:true})).getTracks().forEach(function(t){t.stop()})}
      catch(x){return fail('Sera needs your microphone to hear you. Allow it in your browser, then try again.')}
      try{
        await voice();
        lines.replaceChildren();add('hint',"Pretend you're a customer. Try: \u201CThere's water coming through my ceiling.\u201D");
        who.textContent=name;state.textContent='Sera is answering';clock.textContent=CALL_SECONDS;fill.style.transform='scaleX(1)';said=0;ended=false;
        conv=await SeraVoice.start({agentId:AGENT_ID,connectionType:'websocket',
          dynamicVariables:{business_name:name,town:town,trade:f.trade.value},
          onMessage:function(m){var t=(m.message||m.text||'').trim();if(/[\p{L}\p{N}]/u.test(t))add((m.role||m.source)==='user'?'you':'them',t)},
          onModeChange:function(m){state.textContent=m.mode==='speaking'?'Sera is talking':'Sera is listening'},
          onError:function(m){console.warn('Sera demo:',m)},
          onDisconnect:function(){finish('end')}});
        store('sera-calls',today+'|'+(used()+1));if(ended)return;show(live);
        var t0=performance.now();
        var run=function(){
          if(ended)return;var left=CALL_SECONDS-(performance.now()-t0)/1000;
          if(left<=0)return finish('time');
          var n=Math.ceil(left);if(n!==said){said=n;clock.textContent=n}
          fill.style.transform='scaleX('+left/CALL_SECONDS+')';
          try{level=Math.min(1,Math.max(conv.getOutputVolume()*2.2,conv.getInputVolume()*1.5))}catch(x){level=.2}
          tick=requestAnimationFrame(run)};
        run();
      }catch(x){console.warn('Sera demo:',x);ended=true;show(build);fail("Sera couldn't pick up just now. Try again in a minute, or book a call with us.")}
    });
    $('#hang').addEventListener('click',function(){finish('end')});
    $('#again').addEventListener('click',function(){show(build);build.elements.biz.focus()});
    addEventListener('pagehide',function(){if(conv)conv.endSession().catch(function(){})});
  }

  var m=$('#m');
  if(m){var w=$('#w'),v=$('#v'),usd=function(n){return '$'+Math.round(n).toLocaleString('en-US')};
    var calc=function(){$('#mo').textContent=m.value;$('#wo').textContent=w.value;$('#vo').textContent=usd(v.value);$('#sum').textContent=usd(m.value*4*(w.value/10)*v.value)};
    [m,w,v].forEach(function(i){i.addEventListener('input',calc)});calc()}

  var ask=$('#ask');
  if(ask){var b=store('sera-biz');if(b)ask.elements.biz.value=b;
    ask.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return ask.elements[n].value};
      location.href='mailto:hello@joinsera.us?subject='+encodeURIComponent('Book a call: '+g('biz'))+'&body='+encodeURIComponent('Name: '+g('name')+'\nCompany: '+g('biz')+'\nPhone: '+g('phone')+'\nBest time: '+g('time'));
      $('#sent').textContent="Your email app should be open with the details filled in. Press send there. If nothing opened, email hello@joinsera.us."})}
})();
