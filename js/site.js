(function(){
  /* ---- Settings you may want to change ---- */
  var MAIL=document.querySelector('footer a[href^="mailto:"]').getAttribute('href');
  var AGENT_ID='agent_0201maqh9t6nfxsthaqa2yarmpc5'; // ElevenLabs: "Toolbelle website demo (roofing)"
  var CALL_SECONDS=45;                               // free demo length
  var CALLS_PER_DAY=3;                               // per browser
  var PHONE_LINE='+15163633139';                                 // demo phone number, like +15165550100. Blank shows only the photo on the live site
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

  /* ---- The demo phone number ---- */
  var line=$('#line');
  if(line){var local=/^(localhost|127\.0\.0\.1|)$/.test(location.hostname),num=PHONE_LINE||(local?'+15165550100':'');
    if(num){var nice='('+num.slice(2,5)+') '+num.slice(5,8)+'-'+num.slice(8);$('#dial').textContent=nice;$('#soon').hidden=!!PHONE_LINE;if(PHONE_LINE)$('#dial').href=$('#dialbtn').href='tel:'+num}
    else $('#two').classList.add('one')}
  var bg=$('.open video');if(bg&&calm){bg.removeAttribute('autoplay');bg.pause()}

  /* ---- The roof: shingles that light up with whoever is talking ---- */
  var level=0; // 0 to 1, set by the call
  var cv=$('#roof');
  if(cv){
    var cx=cv.getContext('2d'),W,H,cells=[];
    var art=document.createElement('canvas'),ax=art.getContext('2d',{willReadFrequently:true});
    var lay=function(){
      var r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=art.width=Math.round(W*d);cv.height=art.height=Math.round(H*d);cx.setTransform(d,0,0,d,0,0);ax.setTransform(d,0,0,d,0,0);
      cells=[];var rowH=38,seed=11,rnd=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
      ax.fillStyle='#0E1F4D';ax.fillRect(0,0,W,H);
      for(var y=-6,row=0;y<H+rowH;y+=rowH,row++){var x=-rnd()*80,up=rnd()>.5;while(x<W){var w=up?34+rnd()*42:22+rnd()*46,v=rnd(),g=(up?50:41)+Math.round(v*17),bl=v>.8?9:3;
        cells.push({x:x,y:y,w:w,h:rowH,up:up,c:'rgb('+(g-6)+','+(g+7)+','+(g+13+bl)+')',p:rnd()});x+=w;up=!up}}
      /* laminated shingles: each course sits over the one below, raised tabs throw a shadow */
      for(var i=cells.length-1;i>=0;i--){var c=cells[i];ax.fillStyle=c.c;ax.fillRect(c.x,c.y,c.w,c.h);
        var s=ax.createLinearGradient(0,c.y,0,c.y+13);s.addColorStop(0,'rgba(6,10,12,'+(c.up?.62:.8)+')');s.addColorStop(1,'rgba(6,10,12,0)');ax.fillStyle=s;ax.fillRect(c.x,c.y,c.w,13);
        if(c.up){ax.fillStyle='rgba(6,10,12,.5)';ax.fillRect(c.x+c.w,c.y+3,3,c.h-3);ax.fillStyle='rgba(220,235,240,.09)';ax.fillRect(c.x,c.y+c.h-2,c.w,1.5)}
        ax.fillStyle='rgba(6,10,12,.55)';ax.fillRect(c.x-.6,c.y,1.2,c.h)}
      var im=ax.getImageData(0,0,art.width,art.height),D=im.data;for(var k=0;k<D.length;k+=4){var n=(Math.random()-.5)*26;if(Math.random()>.985)n+=34;D[k]+=n;D[k+1]+=n;D[k+2]+=n}ax.putImageData(im,0,0);
      var sun=ax.createLinearGradient(0,0,W,H);sun.addColorStop(0,'rgba(210,230,240,.16)');sun.addColorStop(.5,'rgba(0,0,0,0)');sun.addColorStop(1,'rgba(0,0,0,.42)');ax.fillStyle=sun;ax.fillRect(0,0,W,H);
    };
    var soft=0,seen=true;
    var paint=function(t){
      soft+=(level-soft)*.18;cx.globalCompositeOperation='source-over';cx.globalAlpha=1;cx.drawImage(art,0,0,W,H);cx.globalCompositeOperation='overlay';cx.fillStyle='#FFB020';
      var mx=W/2,my=H/2,far=Math.hypot(mx,my);
      for(var i=0;i<cells.length;i++){var c=cells[i],dx=c.x+c.w/2-mx,dy=(c.y+19-my)*1.5,dist=Math.hypot(dx,dy)/far;
        var lit=soft>.01?Math.max(0,Math.min(1,(soft*1.9-dist*.75)*(.5+.5*Math.sin(dist*15-t/260+c.p*1.4))*1.6)):0,idle=c.p>.972?.3+.3*Math.sin(t/1100+c.p*400):0,g=Math.max(lit,idle);
        if(g>.02){cx.globalAlpha=g;cx.fillRect(c.x,c.y+2,c.w,c.h-2);if(g>.35){cx.globalAlpha=(g-.35)*.8;cx.fillRect(c.x,c.y+2,c.w,c.h-2)}}}
      cx.globalCompositeOperation='source-over';cx.globalAlpha=1;
    };
    var loop=function(t){if(seen)paint(t);if(!calm)requestAnimationFrame(loop)};
    lay();paint(0);var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){if(Math.abs(cv.getBoundingClientRect().width-W)>1||Math.abs(cv.getBoundingClientRect().height-H)>1){lay();paint(performance.now())}},120)});new ResizeObserver(function(){dispatchEvent(new Event('resize'))}).observe(cv);
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting}).observe(cv);
    if(!calm)requestAnimationFrame(loop);
  }

  /* ---- Build a receptionist and talk to it ---- */
  var build=$('#build');
  if(build){
    var live=$('#live'),done=$('#done'),err=$('#err'),lines=$('#lines'),clock=$('#clock'),fill=$('#fill'),who=$('#who'),state=$('#state'),btn=$('#start');
    var label=function(x){$('span',btn).textContent=x},mic=$('#mic'),heard=[],began=0;for(var q=0;q<14;q++)mic.append(document.createElement('i'));
    var conv=null,tick=null,ended=true,said=0;var orb=$('#voice'),glow=0;
    var qp=new URLSearchParams(location.search),pb=(qp.get('biz')||'').slice(0,60),pt=(qp.get('town')||'').slice(0,40);
    if(pb){build.elements.biz.value=pb;build.elements.town.value=pt;$('h3',build).textContent=pb+', your receptionist is ready'}
    var show=function(x){[build,live,done].forEach(function(e){e.hidden=e!==x})};
    var fail=function(m){err.textContent=m;err.hidden=false;btn.disabled=false;label('Call your receptionist')};
    var today=new Date().toDateString();
    var used=function(){var s=(store('tb-calls')||'').split('|');return s[0]===today?+s[1]||0:0};
    var add=function(c,x){var h=$('.hint',lines);if(h&&c==='you')h.remove();var li=document.createElement('li');li.className=c;li.textContent=x;lines.append(li);lines.scrollTop=lines.scrollHeight};
    var voice=function(){return new Promise(function(ok,no){if(window.DemoVoice)return ok();var s=document.createElement('script');s.src='js/voice.js';s.onload=ok;s.onerror=no;document.head.append(s)})};
    var finish=function(why){
      if(ended)return;ended=true;cancelAnimationFrame(tick);level=0;var c=conv;conv=null;if(c)c.endSession().catch(function(){});
      $('#doneTitle').textContent=why==='time'?"That's your "+CALL_SECONDS+" seconds":'Call ended';
      $('#doneText').textContent='Want '+who.textContent+" to answer like that on your real number? Book a call and we'll set it up with you.";
      var n2=$('#note2'),sec=Math.max(1,Math.round((performance.now()-began)/1000)),row=function(k,v){var a=document.createElement('dt'),b=document.createElement('dd');a.textContent=k;b.textContent=v;n2.append(a,b)};n2.replaceChildren();
      row('Time',new Date().toLocaleString('en-US',{weekday:'short',hour:'numeric',minute:'2-digit'}));row('Length','0:'+('0'+Math.min(sec,CALL_SECONDS)).slice(-2));if(heard[0])row('Caller said',heard[0].slice(0,110));if(/leak|drip|water|tree|hole|collaps/i.test(heard.join(' ')))row('Urgent','Yes');
      $('#again').hidden=used()>=CALLS_PER_DAY;show(done);$('#doneTitle').focus();
      btn.disabled=false;label('Call your receptionist');
    };
    build.addEventListener('submit',async function(e){
      e.preventDefault();err.hidden=true;
      if(used()>=CALLS_PER_DAY)return fail("You've used today's free calls. Book a call with us and you can test it for as long as you like.");
      if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)return fail("This browser can't use the microphone here. Try this page in Chrome or Safari.");
      var f=build.elements,clean=function(s,n){return s.replace(/[^\p{L}\p{N} &'.,\-]/gu,'').trim().slice(0,n)};
      var name=clean(f.biz.value,60),town=clean(f.town.value,40);
      if(!name||!town)return fail('Add your company name and town first.');
      store('tb-biz',name);btn.disabled=true;label('Connecting...');
      try{(await navigator.mediaDevices.getUserMedia({audio:true})).getTracks().forEach(function(t){t.stop()})}
      catch(x){return fail('Toolbelle needs your microphone to hear you. Allow it in your browser, then try again.')}
      try{
        await voice();
        lines.replaceChildren();add('hint',"Pretend you're a customer. Try: \u201CThere's water coming through my ceiling.\u201D");
        who.textContent=name;state.textContent='Toolbelle is answering';clock.textContent=CALL_SECONDS;fill.style.transform='scaleX(1)';said=0;ended=false;heard=[];
        conv=await DemoVoice.start({agentId:AGENT_ID,connectionType:'websocket',
          dynamicVariables:{business_name:name,town:town,trade:f.trade.value},
          onMessage:function(m){var t=(m.message||m.text||'').trim();if(/[\p{L}\p{N}]/u.test(t)){if((m.role||m.source)==='user')heard.push(t);add((m.role||m.source)==='user'?'you':'them',t)}},
          onModeChange:function(m){state.textContent=m.mode==='speaking'?'Toolbelle is talking':'Toolbelle is listening'},
          onError:function(m){console.warn('Toolbelle demo:',m)},
          onDisconnect:function(){finish('end')}});
        store('tb-calls',today+'|'+(used()+1));if(ended)return;show(live);
        var t0=began=performance.now();
        var run=function(){
          if(ended)return;var left=CALL_SECONDS-(performance.now()-t0)/1000;
          if(left<=0)return finish('time');
          var n=Math.ceil(left);if(n!==said){said=n;clock.textContent=n}
          fill.style.transform='scaleX('+left/CALL_SECONDS+')';
          try{var iv=Math.min(1,conv.getInputVolume()*2.4),mb=mic.children;for(var z=0;z<mb.length;z++){mb[z].style.height=4+16*iv*(.45+.55*Math.abs(Math.sin(performance.now()/90+z*1.7)))+'px';mb[z].style.background=iv>.06?'#1F4FD8':'#A9B5D8'}level=Math.min(1,Math.max(conv.getOutputVolume()*2.2,conv.getInputVolume()*1.5))}catch(x){level=.2}
          glow+=(level-glow)*.22;if(orb)orb.style.setProperty('--lv',glow.toFixed(3));tick=requestAnimationFrame(run)};
        run();
      }catch(x){console.warn('Toolbelle demo:',x);ended=true;show(build);fail("Toolbelle couldn't pick up just now. Try again in a minute, or book a call with us.")}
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
  if(ask){var b=store('tb-biz');if(b)ask.elements.biz.value=b;
    ask.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return ask.elements[n].value};
      location.href=MAIL+'?subject='+encodeURIComponent('Book a call: '+g('biz'))+'&body='+encodeURIComponent('Name: '+g('name')+'\nCompany: '+g('biz')+'\nPhone: '+g('phone')+'\nBest time: '+g('time'));
      $('#sent').textContent="Your email app should be open with the details filled in. Press send there. If nothing opened, email "+MAIL.slice(7)+"."})}
})();
