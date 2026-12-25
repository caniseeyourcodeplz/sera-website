(function(){
  var $=function(s,r){return (r||document).querySelector(s)};
  var menu=$('.menu'),nav=$('.nav');
  if(menu)menu.addEventListener('click',function(){var o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(o));menu.textContent=o?'Close':'Menu'});

  // Homepage board. Every name, address and call here is invented example content.
  var board=$('#board');
  if(board){
    var T={
      Roofing:{who:'Denise M., Lynbrook',job:'Roof leak',kind:'Estimate',day:2,time:'9:00',say:"There's water coming through my bedroom ceiling.",ask:"Sorry to hear that. Is it dripping now, and how old is the roof?",ans:"Slow drip. Roof's maybe twenty years old.",
        jobs:[[0,'8:00','Gutters','Baldwin'],[0,'1:00','Estimate','Freeport'],[1,'8:00','Tear-off','Merrick'],[3,'8:00','Reroof','Elmont'],[4,'10:00','Flashing','Oceanside']]},
      HVAC:{who:'Marcus T., Elmont',job:'No heat',kind:'Service call',day:1,time:'8:00',say:"My heat's out. The furnace just keeps clicking.",ask:"Let's get someone to you. Is it gas or oil, and is the whole house cold?",ans:"Gas, and yeah, the whole house.",
        jobs:[[0,'9:00','Tune-up','Bellmore'],[2,'8:00','Install','Malverne'],[2,'2:00','Thermostat','Lynbrook'],[3,'11:00','Estimate','Baldwin'],[4,'8:00','Ductwork','Merrick']]},
      Plumbing:{who:'Rosa V., Freeport',job:'Water heater',kind:'Service call',day:1,time:'8:30',say:"My water heater's leaking all over the basement.",ask:"Got it. Is the water shut off, and is the heater gas or electric?",ans:"I shut it off. It's gas.",
        jobs:[[0,'8:00','Drain','Oceanside'],[0,'2:00','Faucet','Hewlett'],[2,'10:00','Repipe','Elmont'],[3,'9:00','Estimate','Merrick'],[4,'1:00','Toilet','Baldwin']]},
      Remodeling:{who:'Kevin O., Rockville Centre',job:'Bathroom',kind:'Estimate',day:3,time:'5:30',say:"I want to redo a bathroom and need a price.",ask:"Happy to set up an estimate. Full gut, and when do you want to start?",ans:"Full gut. Sometime this spring.",
        jobs:[[0,'8:00','Kitchen','Garden City'],[1,'8:00','Kitchen','Garden City'],[1,'5:00','Estimate','Lynbrook'],[2,'8:00','Tile','Merrick'],[4,'8:00','Punch list','Malverne']]},
      Detailing:{who:'Priya S., Valley Stream',job:'Full detail, SUV',kind:'Job',day:4,time:'10:00',say:"How soon could you do a full detail on my SUV?",ask:"We can do this week. Any pet hair or stains we should know about?",ans:"A lot of dog hair, honestly.",
        jobs:[[0,'11:00','Wash','Elmont'],[1,'9:00','Tint','Lynbrook'],[2,'10:00','Full detail','Hewlett'],[3,'9:00','Ceramic','Merrick'],[3,'2:00','Wash','Baldwin']]}
    };
    var days=['Mon','Tue','Wed','Thu','Fri'],long=['Monday','Tuesday','Wednesday','Thursday','Friday'];
    var tabs=$('#tabs'),talk=$('#talk'),cols=$('#cols'),state=$('#state'),timers=[];
    var still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
    var job=function(time,name,where,isNew){var d=el('div','job'+(isNew?' new off':''));d.append(el('strong','',name),time+', '+where);return d};
    var play=function(k){
      timers.forEach(clearTimeout);timers=[];
      var t=T[k],town=t.who.split(', ')[1];
      $('#who').textContent='Incoming call';state.textContent='On the line';
      talk.replaceChildren.apply(talk,[['s',"Thanks for calling, this is Sera. How can I help?"],['c',t.say],['s',t.ask],['c',t.ans],['s','I can do '+long[t.day]+' at '+t.time+'. Does that work?'],['c','That works.'],['s',"You're booked. See you "+long[t.day]+'.']].map(function(l){return el('li',l[0]+' off',l[1])}));
      cols.replaceChildren();
      var keep=[t.day,(t.day+4)%5,(t.day+3)%5];
      days.forEach(function(d,i){
        var c=el('div','col'+(keep.indexOf(i)<0?' x':''));c.append(el('b','',d));
        var list=t.jobs.filter(function(j){return j[0]===i}).map(function(j){return job(j[1],j[2],j[3])});
        if(i===t.day)list.unshift(job(t.time,t.job,town,true));
        c.append.apply(c,list);cols.append(c)});
      tabs.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-pressed',String(b.textContent===k))});
      var lines=[].slice.call(talk.children),drop=$('.job.new',cols);
      var finish=function(){drop.classList.remove('off');state.textContent=t.kind+' booked';$('#who').textContent=t.who.split(', ')[0]};
      if(still){lines.forEach(function(l){l.classList.remove('off')});finish();return}
      lines.forEach(function(l,i){timers.push(setTimeout(function(){l.classList.remove('off')},250+i*750))});
      timers.push(setTimeout(finish,250+7*750));
    };
    Object.keys(T).forEach(function(k){var b=el('button','',k);b.type='button';b.addEventListener('click',function(){play(k)});tabs.append(b)});
    play('Roofing');
  }

  var m=$('#m');
  if(m){
    var w=$('#w'),v=$('#v'),usd=function(n){return '$'+Math.round(n).toLocaleString('en-US')};
    var calc=function(){$('#mo').textContent=m.value;$('#wo').textContent=w.value;$('#vo').textContent=usd(v.value);$('#sum').textContent=usd(m.value*4*(w.value/10)*v.value)};
    [m,w,v].forEach(function(i){i.addEventListener('input',calc)});calc();
  }

  var f=$('#ask');
  if(f)f.addEventListener('submit',function(e){
    e.preventDefault();
    var g=function(n){return f.elements[n].value};
    location.href='mailto:hello@joinsera.us?subject='+encodeURIComponent('Sera demo: '+g('biz'))+'&body='+encodeURIComponent('Name: '+g('name')+'\nBusiness: '+g('biz')+'\nTrade: '+g('trade')+'\nPhone: '+g('phone')+'\nBest time to call: '+g('time'));
    $('#sent').textContent="Your email app should have opened with the details filled in. Press send there. If it didn't open, email hello@joinsera.us.";
  });
})();
