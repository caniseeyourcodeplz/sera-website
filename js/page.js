/* Homepage features: call film, walkthrough, comparisons, calculator. The live demo is in site.js. */
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var calm=matchMedia('(prefers-reduced-motion:reduce)').matches,IO='IntersectionObserver' in window;
  var usd=function(n){return (n<0?'-$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US')};
  var once=function(el,f,th){if(!IO)return f();var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();f()}},{threshold:th||.3});o.observe(el)};

  $$('.rv').forEach(function(e){once(e,function(){e.classList.add('in')},.12)});
  var pill=$('.pill');
  if(pill&&IO){var near={},po=new IntersectionObserver(function(es){es.forEach(function(e){near[e.target.id||e.target.className]=e.isIntersecting});pill.classList.toggle('on',!Object.keys(near).some(function(k){return near[k]}))});
    ['.open','#try','#how','#hear','.end','footer'].forEach(function(q){var e=$(q);if(e)po.observe(e)})}

  /* ---- Film: a real recorded call with the screen drawn in time with it ---- */
  var film=$('#film');
  if(film){
    var DUR=47.9,A=$('audio',film),wave=$('.bars',film),scrub=$('input',film),tm=$('time',film),btn=$('#pp');
    var P=[[0.45,"s"],[0.74,"s"],[0.76,"s"],[0.61,"s"],[0.38,"s"],[0.88,"s"],[0.8,"s"],[0.2,"s"],[0.3,"s"],[0.6,"s"],[0.12,"s"],[1.0,"c"],[0.67,"c"],[0.45,"c"],[0.52,"c"],[0.6,"c"],[0.35,"c"],[0.55,"c"],[0.31,"c"],[0.48,"c"],[0.47,"c"],[0.1,"c"],[0.63,"s"],[0.74,"s"],[0.78,"s"],[0.64,"s"],[0.4,"s"],[0.35,"s"],[0.47,"s"],[0.02,"s"],[0.07,"c"],[1.0,"c"],[0.52,"c"],[0.37,"c"],[0.26,"c"],[0.31,"c"],[0.63,"c"],[0.53,"c"],[0.54,"c"],[0.23,"c"],[0.58,"c"],[0.04,"c"],[0.46,"s"],[0.62,"s"],[0.6,"s"],[0.58,"s"],[0.51,"s"],[0.5,"s"],[0.65,"s"],[0.43,"s"],[0.17,"s"],[0.61,"s"],[0.74,"s"],[0.84,"s"],[0.42,"s"],[0.46,"s"],[0.5,"s"],[0.39,"s"],[0.7,"s"],[0.25,"s"],[0.04,"s"],[0.54,"s"],[0.54,"s"],[0.03,"s"],[0.09,"c"],[0.64,"c"],[0.85,"c"],[0.53,"c"],[0.03,"c"],[0.59,"s"],[0.43,"s"],[0.07,"s"],[0.72,"s"],[0.62,"s"],[0.45,"s"],[0.08,"s"],[0.06,"c"],[0.16,"c"],[0.75,"c"],[0.55,"c"],[0.32,"c"],[0.03,"c"],[0.45,"c"],[0.09,"c"],[0.67,"s"],[0.4,"s"],[0.61,"s"],[0.61,"s"],[0.73,"s"],[0.42,"s"],[0.54,"s"],[0.58,"s"],[0.65,"s"],[0.66,"s"],[0.27,"s"],[0.48,"s"],[0.4,"s"],[0.44,"s"],[0.18,"s"],[0.51,"s"],[0.77,"s"],[0.62,"s"],[0.35,"s"],[0.34,"s"],[0.11,"s"],[0.0,"s"],[0.0,"s"],[0.0,"s"]];
    P.forEach(function(p){var i=document.createElement('i');i.className=p[1];i.style.height=Math.max(6,p[0]*100)+'%';wave.append(i)});
    var bars=$$('i',wave),timed=$$('[data-at]',film);
    var mmss=function(s){s=Math.floor(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2)};
    var draw=function(t){film.classList.toggle('started',t>.05);
      timed.forEach(function(e){e.classList.toggle('off',t<+e.dataset.at)});
      var n=t/DUR*bars.length;bars.forEach(function(b,i){b.classList.toggle('p',i<n)});
      var c=$('#fchip');c.textContent=t<.3?'Ringing':t<44.2?'On the call '+mmss(t):'Booked';c.className='chip'+(t>=.3?' live':'');
      scrub.value=t;tm.textContent=mmss(t)+' / '+mmss(DUR)};
    window.callFilm=draw;
    var on=function(p){film.classList.toggle('playing',p);btn.setAttribute('aria-label',p?'Pause':'Play');btn.innerHTML=p?'<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z" fill="currentColor"/></svg>':'<svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z" fill="currentColor"/></svg>'};
    var loop=function(){draw(A.currentTime);if(!A.paused)requestAnimationFrame(loop)};
    var toggle=function(){if(A.paused){if(A.currentTime>=DUR-.3)A.currentTime=0;A.play()}else A.pause()};
    A.addEventListener('play',function(){on(true);loop()});A.addEventListener('pause',function(){on(false)});A.addEventListener('ended',function(){on(false)});
    btn.addEventListener('click',toggle);$('.bigplay',film).addEventListener('click',toggle);
    scrub.addEventListener('input',function(){A.currentTime=+scrub.value;draw(+scrub.value)});
    if(IO)new IntersectionObserver(function(e){if(!e[0].isIntersecting&&!A.paused)A.pause()}).observe(film);
    on(false);draw(0);
  }

  /* ---- Scroll turns the model. Frames load only as you get near it. ---- */
  var tn=$('#turn');
  if(tn){var mc=$('#model'),mx=mc.getContext('2d'),small=innerWidth<700,N=small?48:96,dir='media/model/'+(small?'s':'l')+'/',fr=[],cur=-1,ls=$$('.lines3 p',tn);
    mc.width=small?854:1280;mc.height=small?480:720;
    var put=function(i){var k=i;while(k>=0&&!(fr[k]&&fr[k].complete&&fr[k].naturalWidth))k--;if(k<0||k===cur)return;cur=k;mx.drawImage(fr[k],0,0,mc.width,mc.height)};
    var prog=function(){var r=tn.getBoundingClientRect();return Math.max(0,Math.min(1,-r.top/Math.max(1,r.height-innerHeight)))};
    var want=0,now=0,busy=false,ends=[.24,.48,.72,1.01];
    var tickm=function(){now+=(want-now)*.16;if(Math.abs(want-now)<.0006)now=want;put(Math.round(now*(N-1)));var j=0;while(now>=ends[j])j++;ls.forEach(function(l,k){l.classList.toggle('on',k===j);l.classList.toggle('was',k<j)});if(now!==want)requestAnimationFrame(tickm);else busy=false};
    var move=function(){want=calm?1:prog();if(!busy){busy=true;requestAnimationFrame(tickm)}};
    var load=function(){for(var i=0;i<N;i++){(function(i){var im=new Image();im.onload=function(){if(i<=Math.round(now*(N-1)))cur=-1,put(Math.round(now*(N-1)))};im.src=dir+('0'+(i+1)).slice(-2)+'.webp';fr[i]=im})(i)}addEventListener('scroll',move,{passive:true});move()};
    if(IO){var lo=new IntersectionObserver(function(e){if(e[0].isIntersecting){lo.disconnect();load()}},{rootMargin:'1400px'});lo.observe(tn)}else load()}

  /* ---- Flip cards: each turns over once as it scrolls up, then on tap ---- */
  $$('.flip').forEach(function(c,i){var t=false,f=function(v){c.classList.toggle('on',v);c.setAttribute('aria-pressed',String(v))};
    c.addEventListener('click',function(){t=true;f(!c.classList.contains('on'))});
    if(IO&&!calm){var fo=new IntersectionObserver(function(e){if(e[0].isIntersecting){fo.disconnect();setTimeout(function(){if(!t){f(true);setTimeout(function(){if(!t)f(false)},2600)}},700+(i%3)*320)}},{rootMargin:'0px 0px -34% 0px',threshold:.5});fo.observe(c)}});

  /* ---- From ring to roof: scrolling moves through the day ---- */
  var story=$('#how');
  if(story){var shots=$$('.shot',story),beats=$$('.beat',story),ticks=$$('.ticks li',story),at=-1,awake=false;
    var vid=function(i){return shots[i]&&$('video',shots[i])};
    var load2=function(i){var v=vid(i);if(v&&!v.src){v.src=v.dataset.src;v.load()}};
    var go2=function(i){if(i===at)return;at=i;[shots,beats,ticks].forEach(function(l){l.forEach(function(e,k){e.classList.toggle('on',k===i);e.classList.toggle('was',k<i)})});play2()};
    var play2=function(){shots.forEach(function(s,k){var v=vid(k);if(k===at&&awake&&!calm){load2(k);load2(k+1);if(!v.loop)v.currentTime=0;var pr=v.play();if(pr)pr.catch(function(){})}else if(!v.paused)v.pause()})};
    var spot=function(){var r=story.getBoundingClientRect(),k=Math.max(0,Math.min(.999,-r.top/Math.max(1,r.height-innerHeight)));go2(Math.floor(k*shots.length))};
    addEventListener('scroll',spot,{passive:true});addEventListener('resize',spot);spot();
    if(IO)new IntersectionObserver(function(e){awake=e[0].isIntersecting;play2()},{rootMargin:'300px'}).observe(story);else{awake=true;play2()}}

  /* ---- Same storm, two phones ---- */
  var duel=$('#duel');
  if(duel){var rows=[];$$('.lane',duel).forEach(function(l){$$('li',l).forEach(function(li,i){(rows[i]=rows[i]||[]).push(li)})});
    var tl=$$('.tally',duel),ts=[];
    var run=function(){ts.forEach(clearTimeout);ts=[];if(calm)return;rows.forEach(function(r){r.forEach(function(e){e.classList.add('off')})});tl.forEach(function(t){t.style.opacity=0});
      rows.forEach(function(r,i){ts.push(setTimeout(function(){r.forEach(function(e){e.classList.remove('off')})},300+i*650))});
      ts.push(setTimeout(function(){tl.forEach(function(t){t.style.transition='opacity .6s';t.style.opacity=1})},500+rows.length*650))};
    once(duel,run);$('.replay').addEventListener('click',run)}

  /* ---- Slide through a day ---- */
  var day=$('#day');
  if(day){var H=[[0,'Everyone\'s asleep','It rings out. You see it at 6 AM.','Toolbelle answers and books your first opening.'],[5.5,'Loading the truck','You call back later. Maybe.','Toolbelle has the details before you leave the yard.'],[8,'Up on a roof','Your phone\'s in the truck.','Toolbelle answers. You see it at the bottom of the ladder.'],[12,'Lunch, finally','You pick up with your mouth full.','Eat. Toolbelle\'s got it.'],[13,'Up on a roof again','Two missed calls, no messages.','Both answered, one booked.'],[16,'Sitting with a homeowner','You let it ring so you don\'t lose this one.','You keep this one and don\'t lose the other.'],[18,'Dinner','You answer at the table, or you don\'t.','Toolbelle answers. You read it after dessert.'],[21,'Kids\' bedtime','Voicemail.','Toolbelle takes it and marks a leak urgent.'],[22.5,'In bed','It rings out. They call the next roofer.','Toolbelle picks up.']];
    var S=[[0,'#0B1420','#1A2836'],[5,'#1B2A44','#5B5670'],[6.5,'#5E7FA3','#F2B58A'],[9,'#6FB1DE','#CFE8F5'],[15,'#5FA6D6','#CBE4F2'],[18,'#4F6E99','#F0A071'],[20,'#1F2D4A','#6A4F6B'],[22,'#0D1726','#1C2A3A'],[24,'#0B1420','#1A2836']];
    var hx=function(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})},mixc=function(a,b,k){a=hx(a);b=hx(b);return 'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*k)}).join()+')'};
    var r=$('input',day),orb=$('.orb',day),wins=$$('.w,.g',day);
    var paint=function(){var h=+r.value,i=0;while(S[i+1][0]<h)i++;var k=(h-S[i][0])/(S[i+1][0]-S[i][0]);
      $('.sky',day).style.background='linear-gradient('+mixc(S[i][1],S[i+1][1],k)+','+mixc(S[i][2],S[i+1][2],k)+')';
      var sun=h>=6&&h<=19.5,p=sun?(h-6)/13.5:((h+24-19.5)%24)/10.5;orb.style.left=8+p*84+'%';orb.style.top=78-Math.sin(p*Math.PI)*62+'%';orb.style.background=sun?'#FFE3A3':'#E8EEF2';orb.style.boxShadow=sun?'0 0 70px 20px rgba(255,214,130,.55)':'0 0 40px 4px rgba(232,238,242,.25)';
      var lit=h>=17.5&&h<23||h>=5.5&&h<7.5;var dark=h<5?1:h<7?(7-h)/2:h<17.5?0:h<20.5?(h-17.5)/3:1;$('.night',day).style.opacity=dark*.62;$('.stars',day).style.opacity=Math.max(0,dark*1.4-.4);$('.clouds',day).style.opacity=.75*(1-dark)+.06;$('.glow',day).style.opacity=lit?1:0;
      var j=0;while(H[j+1]&&H[j+1][0]<=h)j++;var hh=Math.floor(h),mm=h%1?'30':'00',t=(hh%12||12)+':'+mm+(hh%24<12?' AM':' PM');
      $('#hr').textContent=t;$('#doing').textContent=H[j][1];$('#wo1').textContent=H[j][2];$('#wi1').textContent=H[j][3];r.setAttribute('aria-valuetext',t+', '+H[j][1])};
    r.addEventListener('input',function(){auto=false;paint()});var auto=true;paint();
    if(!calm)once(day,function(){var a=+r.value,t0;var go=function(t){if(!auto)return;t0=t0||t;var k=Math.min(1,(t-t0)/2600);k=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;r.value=a+(21-a)*k;paint();if(k<1)requestAnimationFrame(go)};requestAnimationFrame(go)},.6)}

  /* ---- Rules ---- */
  var rb=$('#rules');
  if(rb){var say=function(id,x){var e=$(id);if(e.textContent!==x){e.textContent=x;e.classList.remove('flash');void e.offsetWidth;e.classList.add('flash')}};
    var up=function(){var c=function(n){return rb.elements[n].checked};
      say('#r1',c('free')?"The inspection is free. The owner will go over repair prices once we've seen it.":"I can't quote that over the phone. The owner will go over prices at the visit.");
      say('#r2',c('sat')?'I can do Friday at 2, or Saturday at 9.':'I can do Friday at 2, or Monday at 9.');
      say('#r3',c('ins')?"You're set. Last thing: have you opened an insurance claim yet?":"You're set. You'll hear from us if anything changes.");
    };rb.addEventListener('change',up);
    $('#r1').textContent="The inspection is free. The owner will go over repair prices once we've seen it.";$('#r2').textContent='I can do Friday at 2, or Monday at 9.';$('#r3').textContent="You're set. You'll hear from us if anything changes."}

  /* ---- Lost and kept ---- */
  var L=$('#ledger');
  if(L){var I={};['m','w','v','c'].forEach(function(k){I[k]=$('#k'+k)});var COST=1500+599*12;
    var calc=function(){var m=+I.m.value,w=+I.w.value,v=+I.v.value,c=+I.c.value,jobs=m*52*w/10,lost=jobs*v,saved=lost*c/10,net=saved-COST;
      $('#om').textContent=m;$('#ow').textContent=w;$('#ov').textContent=usd(v);$('#oc').textContent=c;
      $('#lost').textContent=usd(lost);$('#lj').textContent=Math.round(jobs);$('#lm').textContent=usd(lost/12);
      $('#kept').textContent=usd(net);$('#ks').textContent=usd(saved);$('#kc2').textContent='-'+usd(COST);$('#kb').textContent=Math.ceil(COST/v);
      $('#kh').textContent=net>=0?'What you\'d keep, after paying for Toolbelle':'Toolbelle would cost you more than it saves'};
    Object.keys(I).forEach(function(k){I[k].addEventListener('input',calc)});calc()}

  /* ---- Personal link maker ---- */
  var mk=$('#maker');
  if(mk)mk.addEventListener('input',function(){var f=mk.elements,b=f.biz.value.trim(),t=f.town.value.trim(),o=f.owner.value.trim();
    var u=location.origin+'/?biz='+encodeURIComponent(b)+(t?'&town='+encodeURIComponent(t):'');
    $('#url').value=b?u:'';$('#msg').value=b?'Hey'+(o?' '+o:'')+", it's Aayan. I set up an AI receptionist for "+b+' so you can hear it answer your phone. Takes 45 seconds: '+u:''});
  $$('[data-copy]').forEach(function(x){x.addEventListener('click',function(){var e=$(x.dataset.copy);e.select();(navigator.clipboard?navigator.clipboard.writeText(e.value):Promise.reject()).catch(function(){document.execCommand('copy')});x.textContent='Copied';setTimeout(function(){x.textContent='Copy'},1500)})});
})();
