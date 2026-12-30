# Builds every page. Run: python3 tools/build.py
import json,re
import os
H=os.path.dirname(os.path.abspath(__file__));D=os.path.dirname(H)+'/';B='https://joinsera.us/'
NAV=[('product.html','How it works'),('pricing.html','Pricing'),('guides.html','Guides'),('about.html','About')]
MENU='''<div class="has"><button type="button" aria-expanded="false">Product</button><div class="drop"><a href="index.html#hear">Hear a call<small>55 seconds, start to booked</small></a><a href="product.html">How it works<small>From setup to your first call</small></a><a href="index.html#rule">Set the rules<small>Decide what it says</small></a><a href="index.html#worth">What you're losing<small>Run your own numbers</small></a></div></div><a href="pricing.html">Pricing</a><div class="has"><button type="button" aria-expanded="false">Guides</button><div class="drop"><a href="roofing-answering-service.html">Pick an answering service<small>What to ask before you pay</small></a><a href="roofing-call-script.html">Phone script for roofers<small>What to ask, in order</small></a><a href="forward-missed-calls.html">Forward missed calls<small>Codes and settings</small></a></div></div><a href="about.html">About</a>'''
LOGO='<a class="logo" href="index.html"><img src="assets/logo/sera.svg" width="97" height="44" alt="Sera home"></a>'
LOGO2=LOGO.replace('sera.svg','sera-light.svg')
ORG={"@type":"Organization","@id":B+"#org","name":"Sera AI","url":B,"logo":B+"apple-touch-icon.png","email":"hello@joinsera.us","founder":{"@type":"Person","name":"Aayan Imran"},"address":{"@type":"PostalAddress","addressRegion":"NY","addressCountry":"US"}}
urls=[]
EXTRA='\n<script src="js/page.js"></script>'
def page(f,title,desc,body,ld=None,index=True):
    robots='' if index else '<meta name="robots" content="noindex">\n'
    u=B+('' if f=='index.html' else f)
    if index: urls.append(u)
    graph=[ORG]+(ld or [])
    nav=MENU.replace('href="'+f+'"','href="'+f+'" aria-current=page')
    open(D+f,'w').write(f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="description" content="{desc}">
{robots}<link rel="canonical" href="{u}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="{u}">
<meta property="og:image" content="{B}assets/images/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="alternate icon" href="favicon.png" type="image/png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Newsreader:opsz,wght@6..72,400;6..72,500&display=swap">
<link rel="stylesheet" href="css/sera.css">
<script>document.documentElement.className="js"</script>
<script type="application/ld+json">{json.dumps({"@context":"https://schema.org","@graph":graph},ensure_ascii=False)}</script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header><div class="wrap">
{LOGO}
<nav aria-label="Main">{nav}<a class="only" href="demo.html">Book a call</a></nav>
<a class="btn" href="demo.html">Book a call</a>
<button class="menu" type="button" aria-expanded="false">Menu</button>
</div></header>
<main id="main">
{body}
</main>
<footer><div class="wrap">
<div class="cols">
<div>{LOGO2}<p>AI receptionist for roofers. Built in New York.</p></div>
<div><b>Sera</b><a href="index.html#try">Try it free</a><a href="product.html">How it works</a><a href="pricing.html">Pricing</a><a href="demo.html">Book a call</a></div>
<div><b>Guides</b><a href="roofing-answering-service.html">Picking a roofing answering service</a><a href="roofing-call-script.html">Phone script for roofers</a><a href="forward-missed-calls.html">Forwarding missed calls</a></div>
<div><b>Company</b><a href="about.html">About</a><a href="mailto:hello@joinsera.us">hello@joinsera.us</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></div>
</div>
<p class="fine">&copy; 2026 Sera AI</p>
</div></footer>
<script src="js/sera.js"></script>{EXTRA if f in ("index.html","link.html") else ""}
</body>
</html>
''')
def faq(h,qs): return f'<div class="faq"><h2>{h}</h2><div>'+''.join(f'<details><summary>{q}</summary><p>{a}</p></details>' for q,a in qs)+'</div></div>'

IC={'phone':'M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.900a16 16 0 0 0 6 6l1.300-1.300a2 2 0 0 1 2.100-.5l2.800.7a2 2 0 0 1 1.700 2.100z','cal':'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4','users':'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M22 21a7 7 0 0 0-4-6','rules':'M4 7h10M18 7h2M4 17h2M10 17h10M16 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z','search':'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5','drop':'M12 3s7 7.500 7 12a7 7 0 0 1-14 0c0-4.500 7-12 7-12z','alert':'M12 3l10 18H2zM12 10v5M12 18v.1','clock':'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2','tag':'M3 3h9l9 9-9 9-9-9zM8 8v.1','pin':'M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12zM12 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4z','play':'M7 4l13 8-13 8z','x':'M5 5l14 14M19 5L5 19','check':'M4 12l5 5L20 6','vm':'M7 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM7 16h10'}
def ic(n,z=18,fill=False): return f'<svg class="ic" width="{z}" height="{z}" viewBox="0 0 24 24" fill="{"currentColor" if fill else "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="{IC[n]}"/></svg>'
MARK='<svg width="22" height="22" viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#34D48C"/><g fill="#141C1E"><path d="M256.0 146.0L426.9 257.0L394.2 307.3L256.0 217.5L117.8 307.3L85.1 257.0Z"/><g transform="translate(256.0,146.0) scale(1,1) rotate(33)"><rect x="141.9" y="0" width="79.8" height="111.0" rx="18.0"/></g><g transform="translate(256.0,146.0) scale(-1,1) rotate(33)"><rect x="141.9" y="0" width="79.8" height="111.0" rx="18.0"/></g></g></svg>'
def side(on,slim=False):
    it=[('phone','Calls'),('cal','Calendar'),('users','Customers'),('rules','Rules')]
    return f'<div class="side{" slim" if slim else ""}"><div class="org">{MARK}<b>Summit Roofing</b></div>'+''.join(f'<div class="it{" on" if n==on else ""}">{ic(i)}<span>{n}</span></div>' for i,n in it)+'<div class="me"><em>JH</em><span>Joe Hanley<small>Owner</small></span></div></div>'
def app(on,main): return f'<div class="appw">{side(on)}<div class="mn">{main}</div></div>'
def week(new='',small=False):
    # 8 AM to 5 PM grid, positions in percent
    J=[[('a',0,100,'Tear-off','Crew A, Merrick')],[('b',44,30,'Estimate','2 Birch Ln, Baldwin')],[('a',0,78,'Reroof','Crew A, Elmont')],[('b',55,18,'Estimate','81 Lake Ave, Freeport')],[('a',0,40,'Gutters','Crew B, Bellmore')]]
    d=['Mon 11','Tue 12','Wed 13','Thu 14','Fri 15'];h=''.join(f'<span style="top:{i*22.2:.1f}%">{t}</span>' for i,t in enumerate(['8 AM','10','12 PM','2','4']))
    c=''
    for i,x in enumerate(J):
        c+=f'<div><b>{d[i]}</b><div class="slot">'+''.join(f'<i class="{k}" style="top:{t}%;height:{H}%"><strong>{n}</strong>{w}</i>' for k,t,H,n,w in x)+(new if i==1 else '')+'</div></div>'
    return f'<div class="week"><div class="hrs">{h}</div>{c}</div>'
NEW=lambda a='':f'<i class="new{" off" if a else ""}" {a} style="top:11%;height:24%"><strong>9:00 Leak</strong>14 Oak St, Lynbrook</i>'

strip=lambda s:re.sub('<[^>]+>','',s)
faqld=lambda qs:{"@type":"FAQPage","mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":strip(a)}} for q,a in qs]}
END='''<section class="end"><div class="endin"><h2>Put it on your real number</h2><p class="lead">Book a call. We'll learn how your company answers the phone and show you Sera doing it.</p><div class="actions"><a class="btn" href="demo.html">Book a call</a><a class="btn call" href="index.html#try">Try it free</a></div></div><img src="media/story/climb-p.webp" alt="" width="1000" height="1198" loading="lazy"></section>'''
PLANS='''<div class="plans">
<div class="plan"><h3>Free</h3><div class="num">$0</div><p>Hear Sera answer as your company.</p><ul><li>A receptionist with your company name and town</li><li>Call it from your phone or your browser</li><li>Two minutes by phone, 45 seconds in the browser</li><li>No card and no account</li></ul><a class="btn line" href="index.html#try">Try it free</a></div>
<div class="plan dark"><h3>Pro</h3><div class="num">$599 <small>a month</small></div><p>Plus $1,500 one-time setup. Month to month.</p><ul><li>Answers your real phone number, day and night</li><li>Set up around your questions, towns and hours</li><li>Books visits in the times you allow</li><li>A text after every call: who, what and when</li><li>Test calls with you before it goes live</li><li>Changes when your business changes</li></ul><a class="btn" href="demo.html">Book a call</a></div></div>'''

Q=[('Will callers know it\'s AI?','Sera introduces itself as an AI assistant in the demo, and says so whenever someone asks. On your own line you choose the greeting.'),
('What does it do with a question it can\'t answer?','It takes a message for you. It doesn\'t guess, and it doesn\'t quote prices you haven\'t approved.'),
('Do I have to change my phone number?','No. Your phone rings first, and the calls you miss forward to Sera. See <a href="forward-missed-calls.html">how to forward missed calls</a>.'),
('Can it handle a storm day?','Sera can take more than one call at the same time, so a second caller doesn\'t have to wait for the first to finish.'),
('Do you keep recordings from the free demo?','No audio is kept. We keep a written transcript for 90 days so we can see what people ask and make Sera better.'),
('Who else is using it?','We\'re signing our first roofing companies now, starting in New York. You\'d work directly with the founder.')]

CALLS=[('hot','drop','Leak, bedroom ceiling','(516) 555-0142, Lynbrook','2:44 PM','0:55','hot','Urgent'),('','cal','Reroof estimate','(516) 555-0117, Merrick','1:20 PM','1:12','live','Booked'),('','tag','Question on invoice 1042','(516) 555-0190, Baldwin','11:51 AM','0:38','','Call back'),('','users','Shingle delivery moved','(631) 555-0163, supplier','10:05 AM','0:29','','Message'),('','cal','Gutter estimate','(516) 555-0128, Bellmore','8:32 AM','1:04','live','Booked'),('','x','No message','(800) 555-0199','8:11 AM','0:06','','Hung up')]
FWK=week(NEW('data-at="46.8"'))
SC1=app("Calls",'<div class="tt"><b>Live call</b><span class="chip live"><i class="dot"></i>0:24</span></div><div class="mini"><em class="av">'+ic("phone")+'</em><div><b>(516) 555-0142</b><small>First time caller</small></div></div><div class="talk"><p class="c"><small>Caller 0:06</small>There&#39;s water coming through my bedroom ceiling.</p><p class="s"><small>Sera 0:12</small>I&#39;m sorry to hear that. Is it coming in right now?</p><p class="c"><small>Caller 0:17</small>Yeah, it&#39;s dripping.</p><p class="s"><small>Sera 0:22</small>I can have someone out tomorrow at nine. Does that work?</p></div>')
SC2=app("Calendar",'<div class="tt"><b>January 11 to 15</b><span class="chip">Week</span></div>'+week(NEW()))
SC3=app("Calls",'<div class="tt"><b>Calls</b><span class="find">'+ic("search",15)+'Search</span></div><div class="tabs2"><span class="on">All 6</span><span>Urgent 1</span><span>Booked 2</span><span>Needs you 1</span></div><div class="rows">'+"".join('<div><em class="av '+k+'">'+ic(i,15)+'</em><p><b>'+n+'</b><small>'+w+'</small></p><time>'+t+'<small>'+d+'</small></time><span class="chip '+c+'">'+o+'</span></div>' for k,i,n,w,t,d,c,o in CALLS)+'</div>')
page('index.html','AI Receptionist for Roofers | Try Sera Free','Sera is an AI receptionist for roofing companies. It answers the calls you miss and books the visit. Type in your company name and talk to it in your browser, free.',f'''
<section class="open"><picture><source srcset="media/story/hero-s.webp" media="(max-width:700px)"><img class="bg" src="media/story/hero.webp" alt="" width="1600" height="900" fetchpriority="high"></picture><video class="bg" autoplay muted loop playsinline aria-hidden="true"><source src="media/story/hero-s.mp4" media="(max-width:700px)" type="video/mp4"><source src="media/story/hero.mp4" type="video/mp4"></video><div class="wrap">
<h1>Every roof starts with a phone call</h1>
<p class="lead">Sera answers it when you can't. It books the visit and texts you what's wrong.</p>
<div class="actions"><a class="btn call" href="#try">{ic("phone",18,True)}Call it yourself</a><a class="btn glass" href="#hear">Hear it book a job</a></div>
</div></section>

<section id="try"><div class="wrap"><div class="rv"><h2>Go ahead, give it a call</h2><p class="lead">Tell it your company name and it answers like it works for you. Then act like a customer with a leak.</p></div>
<div class="two" id="two">
<div class="dialcard" id="line"><img src="media/story/ring.webp" alt="" width="720" height="1280" loading="lazy"><div class="linein"><span class="chip" id="soon" hidden>Preview. Number not connected yet</span><h3>Call it from your phone</h3><p>A real number, a real call. About two minutes.</p><a class="num" id="dial" href="#try"></a><a class="btn call" id="dialbtn" href="#try">{ic("phone",18,True)}<span>Call now</span></a><p class="small">This is a demo line, so nothing gets booked. We keep a written transcript but no audio. <a href="privacy.html">Privacy</a></p></div></div>
<div class="desk">
<form id="build"><h3>Talk to it right here</h3>
<p>Type in your company and it answers as you.</p>
<label>Company name<input name="biz" maxlength="60" autocomplete="organization" placeholder="Summit Roofing" required></label>
<div class="pair"><label>Town<input name="town" maxlength="40" autocomplete="address-level2" placeholder="Your town" required></label>
<label>Work<select name="trade"><option value="roofing">Roofing</option><option value="roofing and siding">Roofing and siding</option><option value="roofing and gutters">Roofing and gutters</option><option value="general contracting">General contracting</option></select></label></div>
<button class="btn call" id="start" type="submit">{ic("phone",18,True)}<span>Call your receptionist</span></button>
<p class="err small" id="err" role="alert" hidden></p>
<p class="small">45 seconds, using your microphone. We keep a written transcript but no audio. <a href="privacy.html">Privacy</a></p></form>
<div id="live" hidden><div class="onair"><div><h3 id="who"></h3><p id="state" aria-live="polite"></p></div><div class="clock" aria-label="Seconds left"><span id="clock">45</span></div></div>
<div class="bar"><i id="fill"></i></div><ol class="lines" id="lines" aria-live="polite"></ol>
<div class="mic"><span id="mic" aria-hidden="true"></span><span>Your microphone</span></div><button class="btn" id="hang" type="button">{ic("phone",18,True)}Hang up</button></div>
<div id="done" hidden><h3 id="doneTitle" tabindex="-1"></h3><p id="doneText"></p><dl class="note2" id="note2"></dl>
<a class="btn" href="demo.html">Book a call</a><button class="btn line" id="again" type="button" style="margin-top:12px">Call it again</button></div>
</div></div>
</div></section>

<section class="story" id="how"><div class="hold"><div class="reel" aria-hidden="true">
<figure class="shot"><video muted loop playsinline preload="none" poster="media/story/ring.webp" data-src="media/story/ring.mp4"></video></figure>
<figure class="shot"><video muted loop playsinline preload="none" poster="media/story/work.webp" data-src="media/story/work.mp4"></video></figure>
<figure class="shot"><video muted loop playsinline preload="none" poster="media/story/home.webp" data-src="media/story/home.mp4"></video><div class="over talk2"><p class="c">There's water coming through my bedroom ceiling.</p><p class="s">I can have someone out tomorrow morning at nine. Does that work?</p></div></figure>
<figure class="shot"><video muted loop playsinline preload="none" poster="media/story/read.webp" data-src="media/story/read.mp4"></video><div class="over note3"><small><b>Sera</b><span>now</span></small><p><b>URGENT. Booked Tue, Jan 12 at 9:00 AM</b>(516) 555-0142<br>14 Oak Street, Lynbrook<br>Water coming through bedroom ceiling</p></div></figure>
<figure class="shot"><video muted playsinline preload="none" poster="media/story/climb.webp" data-src="media/story/climb.mp4"></video></figure>
</div>
<div class="tell"><h2>From ring to roof</h2><div class="beats">
<div class="beat"><time>Monday, 2:44 PM</time><h3>Your phone rings first</h3><p>Same number, same phone. Pick up and nothing changes.</p></div>
<div class="beat"><time>Four rings later</time><h3>You're a little busy</h3><p>So the call goes to Sera instead of voicemail.</p></div>
<div class="beat"><time>2:45 PM</time><h3>Sera answers as your company</h3><p>It asks what you'd ask, and offers only the times you allow.</p></div>
<div class="beat"><time>4:30 PM</time><h3>You climb down to one text</h3><p>Who called, what's wrong and where you're going.</p></div>
<div class="beat"><time>Tuesday, 9:00 AM</time><h3>You're on the roof</h3><p>The one you would've missed.</p></div>
</div><ol class="ticks" aria-hidden="true"><li></li><li></li><li></li><li></li><li></li></ol></div></div></section>

<section id="hear"><div class="wrap"><div class="rv"><h2>Hear it book a job</h2><p class="lead">A homeowner with a leak calls while the crew is on a roof. Turn your sound on.</p></div>
<div class="film rv" id="film"><div class="screen"><div class="poster"><b>Summit Roofing</b><span>Monday, 2:44 PM. The crew is on a roof and the phone is ringing.</span></div>
<div class="cc"><p class="s off" data-at="0.3"><small>Sera 0:00</small>Thanks for calling Summit Roofing, this is Sera, the AI assistant. What's going on?</p><p class="c off" data-at="5.9"><small>Caller 0:06</small>Hi, uh, yeah, there's water coming through my bedroom ceiling.</p><p class="s off" data-at="11.6"><small>Sera 0:12</small>Oh no, I am sorry to hear that. Is the water coming in right now?</p><p class="c off" data-at="17"><small>Caller 0:17</small>Yeah, it's dripping right now. I've got a bucket under it.</p><p class="s off" data-at="21.6"><small>Sera 0:22</small>I am glad you have a bucket under it to catch the water. I can have someone out tomorrow morning at nine to take a look, does that work for you?</p><p class="c off" data-at="29.9"><small>Caller 0:30</small>Tomorrow works. How much is this gonna cost me, though?</p><p class="s off" data-at="34.2"><small>Sera 0:34</small>Our owner will go over all the pricing with you during the visit tomorrow. What is the address where we will be heading?</p><p class="c off" data-at="41"><small>Caller 0:41</small>Okay, that's fair. It's fourteen Oak Street, in Lynbrook.</p><p class="s off" data-at="46.2"><small>Sera 0:46</small>Perfect, I have you booked for tomorrow morning at nine at fourteen Oak Street in Lynbrook. Our team will see you then to get that leak sorted out.</p></div>
<div class="ui" aria-hidden="true"><div class="mn"><div class="who2"><em class="av">{ic("phone")}</em><div><b>(516) 555-0142</b><small>Mobile, Lynbrook NY</small></div><span class="chip" id="fchip">Ringing</span></div>
<dl class="facts"><dt>{ic("drop",16)}Problem</dt><dd><span class="off" data-at="9">Water through bedroom ceiling</span></dd><dt>{ic("alert",16)}Urgent</dt><dd><span class="off" data-at="19">Yes, dripping now</span></dd><dt>{ic("clock",16)}Visit</dt><dd><span class="off" data-at="30.6">Tue, Jan 12 at 9:00 AM</span></dd><dt>{ic("tag",16)}Price</dt><dd><span class="off" data-at="36">Asked. Owner to cover at visit</span></dd><dt>{ic("pin",16)}Address</dt><dd><span class="off" data-at="44">14 Oak Street, Lynbrook</span></dd></dl><div class="sms off" data-at="47.5"><small><b>Text to the owner</b><span>2:45 PM</span></small><p><b>URGENT. Booked Tue, Jan 12 at 9:00 AM</b>(516) 555-0142<br>14 Oak Street, Lynbrook<br>Water coming through bedroom ceiling</p></div></div></div>
<button class="bigplay" type="button" aria-label="Play the call"><svg width="38" height="38" viewBox="0 0 16 16"><path d="M4.500 2l9 6-9 6z" fill="#141C1E"/></svg></button></div>
<div class="ctl"><button type="button" id="pp" aria-label="Play"></button><div class="wave"><span class="bars" style="display:contents"></span><input type="range" min="0" max="55.5" step="0.1" value="0" aria-label="Position in the call"></div><time>0:00 / 0:55</time></div>
<audio preload="none" src="media/sample-call.mp3"></audio></div>
<p class="cap">A demo call. We made up the roofing company, and an AI voice plays the homeowner.</p></div></section>

<section class="dark wide" style="margin-top:16px"><div class="wrap"><div class="rv"><h2>Same storm, two phones</h2><p class="lead">Both crews are out. Both phones ring six times in twenty minutes.</p></div>
<div class="duel" id="duel"><div class="lane"><h3>Voicemail</h3><ul><li><time>4:02</time><p>Leak, Baldwin<small>Voicemail, 0:04</small></p><b class="no">{ic("x",16)}Hung up</b></li><li><time>4:04</time><p>Shingles down, Merrick<small>Voicemail, 0:03</small></p><b class="no">{ic("x",16)}Hung up</b></li><li><time>4:09</time><p>Tree on garage, Bellmore<small>Voicemail, 0:05</small></p><b class="no">{ic("x",16)}Hung up</b></li><li><time>4:11</time><p>Skylight leak, Freeport<small>Voicemail, 0:11</small></p><b class="">{ic("vm",16)}Message</b></li><li><time>4:16</time><p>Estimate, Oceanside<small>Voicemail, 0:02</small></p><b class="no">{ic("x",16)}Hung up</b></li><li><time>4:21</time><p>Leak, Lynbrook<small>Voicemail, 0:04</small></p><b class="no">{ic("x",16)}Hung up</b></li></ul><p class="tally">1 message to return tonight</p></div>
<div class="lane good"><h3>Sera</h3><ul><li><time>4:02</time><p>Leak, Baldwin<small>Answered, 0:58</small></p><b class="yes">{ic("check",16)}Urgent, booked</b></li><li><time>4:04</time><p>Shingles down, Merrick<small>Answered, 1:09</small></p><b class="yes">{ic("check",16)}Booked</b></li><li><time>4:09</time><p>Tree on garage, Bellmore<small>Answered, 1:21</small></p><b class="yes">{ic("check",16)}Urgent, booked</b></li><li><time>4:11</time><p>Skylight leak, Freeport<small>Answered, 0:52</small></p><b class="yes">{ic("check",16)}Booked</b></li><li><time>4:16</time><p>Estimate, Oceanside<small>Answered, 1:15</small></p><b class="yes">{ic("check",16)}Booked</b></li><li><time>4:21</time><p>Leak, Lynbrook<small>Answered, 0:34</small></p><b class="yes">{ic("tag",16)}Message</b></li></ul><p class="tally">5 visits on the calendar</p></div></div>
<button class="replay" type="button">Play it again</button><p class="cap">An example, to show the difference. Your storm will vary.</p></div></section>

<section id="cards"><div class="wrap"><div class="rv"><h2>Every call has a story. You get the short version.</h2><p class="lead">Tap a card to see what Sera texts you.</p></div><div class="flips"><button class="flip" type="button" aria-pressed="false"><span class="in"><span class="f"><time>7:12 AM</time><q>I can hear dripping in my attic.</q></span><span class="b"><b>Active leak</b><span>Urgent. Booked today, 10:30 AM</span><small>(516) 555-0131, Wantagh</small></span></span></button><button class="flip" type="button" aria-pressed="false"><span class="in"><span class="f"><time>9:40 AM</time><q>Three guys told me three different prices.</q></span><span class="b"><b>Reroof, 24 years old</b><span>Estimate booked, Thursday 1:00 PM</span><small>(516) 555-0174, Merrick</small></span></span></button><button class="flip" type="button" aria-pressed="false"><span class="in"><span class="f"><time>12:18 PM</time><q>My neighbor said you did his roof.</q></span><span class="b"><b>Referral, ridge vent</b><span>Estimate booked, Friday 9:00 AM</span><small>(516) 555-0106, Bellmore</small></span></span></button><button class="flip" type="button" aria-pressed="false"><span class="in"><span class="f"><time>3:55 PM</time><q>The adjuster's coming Tuesday.</q></span><span class="b"><b>Insurance, hail</b><span>Message for you. Wants you there at 2:00</span><small>(516) 555-0189, Freeport</small></span></span></button><button class="flip" type="button" aria-pressed="false"><span class="in"><span class="f"><time>6:47 PM</time><q>There's a shingle in my pool.</q></span><span class="b"><b>Wind damage</b><span>Booked, Monday 8:00 AM</span><small>(516) 555-0152, Seaford</small></span></span></button><button class="flip" type="button" aria-pressed="false"><span class="in"><span class="f"><time>11:26 PM</time><q>Sorry, I know it's late.</q></span><span class="b"><b>Skylight leak</b><span>Urgent. First visit tomorrow, 8:00 AM</span><small>(516) 555-0113, Oceanside</small></span></span></button></div><p class="cap">Example calls</p></div></section>

<section class="fog" id="worth"><div class="wrap"><div class="rv"><h2>What are missed calls costing you?</h2><p class="lead">Move the sliders to match your business.</p></div>
<div class="dials"><div class="field"><label for="km">Calls you miss in a week <output id="om" for="km"></output></label><input type="range" id="km" min="1" max="30" value="3"></div>
<div class="field"><label for="kw">Out of 10, how many would've been jobs <output id="ow" for="kw"></output></label><input type="range" id="kw" min="1" max="10" value="1"></div>
<div class="field"><label for="kv">What you clear on an average job <output id="ov" for="kv"></output></label><input type="range" id="kv" min="100" max="10000" step="100" value="2000"></div>
<div class="field"><label for="kc">Out of 10 of those, how many could Sera save <output id="oc" for="kc"></output></label><input type="range" id="kc" min="1" max="10" value="6"></div></div>
<div class="ledger" id="ledger"><div class="lost"><h3>What you're losing a year</h3><div class="sum" id="lost" aria-live="polite"></div><ul><li><span>Jobs that went to someone else</span><b id="lj"></b></li><li><span>Every month</span><b id="lm"></b></li></ul></div>
<div class="kept"><h3 id="kh"></h3><div class="sum" id="kept" aria-live="polite"></div><ul><li><span>Jobs saved, in dollars</span><b id="ks"></b></li><li><span>Sera, first year with setup</span><b id="kc2"></b></li><li><span>Jobs a year that cover it</span><b id="kb"></b></li></ul></div></div>
<p class="cap">Your numbers, multiplied over 52 weeks. It's an estimate, not a promise.</p>
<div class="fourth"><div><h3>The ad you paid for</h3><p>If an ad made the phone ring, a missed call means you paid for someone else's lead.</p></div><div><h3>The house next door</h3><p>Roofs on a block age together. One job is often how you meet the neighbors.</p></div><div><h3>The small repair</h3><p>Today's leak can be the full roof in two years, for whoever picked up first.</p></div><div><h3>Your evenings</h3><p>Returning calls at 9 PM is still work.</p></div></div></div></section>

<section id="rule"><div class="wrap rules"><div class="rv"><h2>Your phone, your rules</h2><p class="lead">Flip a switch and watch what Sera says.</p>
<form id="rules"><label class="tog">Say inspections are free<input type="checkbox" name="free" checked></label><label class="tog">Book Saturdays<input type="checkbox" name="sat"></label><label class="tog">Ask about insurance claims<input type="checkbox" name="ins"></label></form><p class="cap">With Pro, tell us your rules and we set them for you.</p></div>
<div class="rulebox rv"><div class="win"><div class="hd"><span>Summit Roofing</span><span class="chip">Example</span></div><div class="talk"><p class="c">How much to fix a leak?</p><p class="s" id="r1"></p><p class="c">Okay. When could you come?</p><p class="s" id="r2"></p><p class="c">Friday's good.</p><p class="s" id="r3"></p></div></div></div></div></section>

<section class="fog"><div class="wrap"><h2 class="rv">Free to try. Pro when it's your phone.</h2>{PLANS}</div></section>

<section class="dark wide"><div class="wrap note"><h2 class="rv">You get me, not a ticket number</h2><div class="rv"><p>I detail cars and work construction with my sister, so I know what it's like when the phone rings and your hands are full. If you sign up, I learn how you talk to customers, set Sera up myself, and pick up when something's off.</p><p class="sign">Aayan Imran<small>Founder, Sera</small></p></div></div></section>

<section><div class="wrap">{faq('Questions roofers ask',Q)}</div></section>
{END}<a class="btn call pill" href="#try">{ic("phone",18,True)}Talk to Sera</a>''',[{"@type":"WebSite","name":"Sera","url":B},{"@type":"SoftwareApplication","name":"Sera","applicationCategory":"BusinessApplication","operatingSystem":"Web, phone","description":"AI receptionist for roofing companies","publisher":{"@id":B+"#org"},"offers":[{"@type":"Offer","name":"Free","price":"0","priceCurrency":"USD"},{"@type":"Offer","name":"Pro","price":"599","priceCurrency":"USD"}]},faqld(Q)])

page('product.html','How Sera Works | AI Phone Answering for Roofers','Keep your number, forward the calls you miss, and let Sera book the visit. How setup works for a roofing company.',f'''
<section class="top"><div class="wrap pic"><div><h1>Your phone rings first. Sera takes the rest.</h1><p class="lead">No new number and no app for your crew to learn.</p><div class="actions"><a class="btn call" href="index.html#try">{ic("phone",18,True)}Call it yourself</a></div></div><img src="media/story/work-p.webp" alt="A roofer nailing shingles" width="1000" height="1198"></div></section>
<section style="padding-top:0"><div class="wrap"><ol class="steps">
<li><h3>Tell us how you answer</h3><p>One conversation: the work you do, the towns you cover, your hours, what counts as an emergency, and what you never want said on the phone. We write Sera's instructions from it.</p></li>
<li><h3>Try to trip it up</h3><p>Call it before a customer does. Mumble, interrupt, ask for a price. We fix what you don't like, and it goes live when you say so.</p></li>
<li><h3>Forward the calls you miss</h3><p>You turn on forwarding with your phone company, and we help you do it. Use it for missed calls, nights and weekends, or everything.</p></li>
<li><h3>Get the visit on the books</h3><p>Sera asks your questions, offers a time inside your hours and texts you the details. You read it when you're on the ground.</p></li></ol></div></section>
<section><div class="wrap"><h2>It knows a roofing call</h2><div class="kinds"><div><h3>Active leak</h3><p><q>Is water coming in right now, and which room?</q></p><p>Marked urgent and offered your first open time</p></div><div><h3>Storm damage</h3><p><q>Can you see sky, or is anything hanging loose?</q></p><p>Told to stay off the roof, then booked for a look</p></div><div><h3>New roof</h3><p><q>About how old is it, and is it shingle or flat?</q></p><p>Booked for an estimate</p></div><div><h3>Insurance job</h3><p><q>Have you opened a claim yet?</q></p><p>Details taken, with no promises about coverage</p></div><div><h3>Sales calls and wrong numbers</h3><p><q>What's this regarding?</q></p><p>Message taken, so your day isn't</p></div></div></div></section>
<section class="fog"><div class="wrap after" style="align-items:start"><h2>What it won't do</h2><div class="text"><ul style="font-size:1.15rem"><li>Quote a price you haven't approved</li><li>Promise that insurance will pay</li><li>Tell anyone to climb on a roof</li><li>Pretend to be a person when someone asks</li><li>Stand in for 911</li></ul></div></div></section>
{END}''')

PQ=[('Why is there a setup fee?','It covers building Sera around your company: your questions, your rules, your hours, and test calls until you\'re happy.'),('Is there a contract?','Pro is month to month. The <a href="terms.html">terms</a> explain cancelling and refunds.'),('Aren\'t there cheaper AI receptionists?','Yes. Some cost under $100 a month and you set them up yourself. With Sera we do the setup, test it with you and keep it up to date. If you\'d rather build your own, a cheaper one may suit you.')]
page('pricing.html','Pricing | Sera AI Receptionist for Roofers','Try Sera free in your browser. Pro is $599 a month plus $1,500 setup, month to month.',f'''
<section class="top" style="padding-bottom:0"><div class="wrap"><h1>Try it free. Pay when it answers your phone.</h1>{PLANS}</div></section>
<section style="padding:72px 0 120px"><div class="wrap"><a class="go" href="index.html#worth" style="font-size:1.3rem">See what missed calls cost you, with your own numbers</a></div></section>
<section class="fog"><div class="wrap">{faq('About the price',PQ)}</div></section>
{END}''',[faqld(PQ)])

page('about.html','About Sera','Sera is built in New York by Aayan Imran.',f'''
<section class="top"><div class="wrap pic"><div><h1>Built in New York, one roofer at a time</h1><div class="text" style="font-size:1.2rem;margin-top:30px">
<p>I'm Aayan Imran. I live in New York. I run a mobile detailing business, and I work with my sister in construction.</p>
<p>In both, new work starts with a phone call, and it tends to come when nobody has a free hand. I built Sera to take that call.</p>
<p>We're starting with roofers because one missed call can be a whole roof. If you sign up, I set it up with you, and I'm the one you call when something's off.</p>
<p><a class="go" href="mailto:hello@joinsera.us">hello@joinsera.us</a></p></div></div><img src="media/story/ring-p.webp" alt="A phone ringing in an empty work truck" width="720" height="863"></div></section>{END}''')

page('demo.html','Book a Call | Sera','Talk to us about putting Sera on your roofing company\'s phone.','''
<section class="top dark"><div class="wrap book"><div><h1>Let's talk about your phone</h1><p class="lead">Tell us who answers now and which calls get away. We'll show you Sera handling yours, without the time limit.</p><p style="margin-top:34px">Haven't heard it yet? Call the demo at <a href="tel:+15163633139" style="color:#fff;font-weight:600;white-space:nowrap">(516) 363-3139</a></p></div>
<form class="form" id="ask"><label style="margin-top:0">Your name<input name="name" autocomplete="name" required></label><label>Company<input name="biz" autocomplete="organization" required></label><label>Phone<input name="phone" type="tel" autocomplete="tel" required></label><label>Best time to call<input name="time" placeholder="After 5, weekdays"></label><button class="btn" type="submit">Write the email</button><p id="sent" role="status">This opens an email to us with your details filled in.</p></form></div></section>''')

G=[('roofing-answering-service.html','How to pick a roofing answering service','Voicemail, a live service or AI: what each one does well, and what to ask before you pay.'),
('roofing-call-script.html','A phone script for roofing companies','What to ask on a first call, in order. Use it with whoever answers your phone.'),
('forward-missed-calls.html','How to forward missed calls to another number','Set your phone so the calls you don\'t answer go somewhere useful.')]
page('guides.html','Phone Guides for Roofing Companies | Sera','Practical guides to answering, scripting and forwarding calls for roofing companies.','<section class="top"><div class="wrap"><h1>Better phone habits for roofers</h1><div class="reads">'+''.join(f'<a href="{f}"><h3>{t}</h3><p>{d}</p></a>' for f,t,d in G)+'</div></div></section>'+END)
def guide(i,body):
    f,t,d=G[i]
    page(f,t+' | Sera',d,f'<section class="top"><div class="wrap text"><h1 style="font-size:clamp(2.4rem,5vw,3.9rem)">{t}</h1><p class="lead">{d}</p>{body}</div></section>'+END,[{"@type":"Article","headline":t,"description":d,"author":{"@type":"Person","name":"Aayan Imran"},"publisher":{"@id":B+"#org"},"datePublished":"2026-12-25","mainEntityOfPage":B+f}])
guide(0,'''<h2>Start with which calls you miss</h2><p>Scroll your phone's missed calls for the last two weeks. Mark which came during a job, at night, on a weekend, or while you were on another call. That tells you what you need covered. You may only need a few hours a day.</p>
<h2>Your three options</h2><div class="scroll"><table><tr><th>Option</th><th>Good at</th><th>Weak at</th></tr><tr><td><strong>Voicemail</strong></td><td>Free, already on</td><td>Many people with a leak won't leave one. They call the next roofer.</td></tr><tr><td><strong>Live answering service</strong></td><td>A person who can calm someone down and use judgment</td><td>Often billed by the minute or call, so storm weeks cost more. The person may answer for many kinds of business.</td></tr><tr><td><strong>AI receptionist</strong></td><td>Picks up day or night, can take several calls at once, asks the same questions each time</td><td>Can mishear names and addresses, and some callers want a person.</td></tr></table></div><p>We make an AI receptionist, so weigh this page with that in mind. If most of your callers are upset or elderly, a live service may suit you better.</p>
<h2>Ask these before you pay</h2><ol><li>What happens to my bill in a storm week?</li><li>Can I hear it answer as my company first?</li><li>What does it say when someone asks for a price?</li><li>How does it decide a leak is urgent, and how do I find out?</li><li>Can it book a time, or does it only take a message?</li><li>How do I cancel, and do I keep my number?</li></ol>
<h2>Test it like a customer</h2><p>Call from a different phone. Talk over it. Give a street name that's hard to spell. Ask for a ballpark. Then check whether the message you get back is good enough to call the customer from.</p><p><a class="go" href="index.html#try">Try that on Sera, free</a></p>''')
guide(1,'''<h2>Answer with your company name</h2><p class="note">"Summit Roofing, this is Dana. What's going on with your roof?"</p><p>An open question gets you the problem faster than "How can I help you?"</p>
<h2>Sort urgent from not urgent</h2><p class="note">"Is water coming in right now?"</p><p>If yes, ask which room and whether the ceiling is sagging. If it's sagging, tell them to keep everyone out of that room. If there's water near wiring, or anyone is in danger, tell them to get out and call 911. Tell every caller to stay off the roof.</p>
<h2>Get what you need for the visit</h2><ol><li>Name and best number. Read the number back.</li><li>Address, and whether they own the house.</li><li>About how old the roof is.</li><li>Shingle, flat, or something else.</li><li>When it started, and whether a storm was involved.</li><li>Whether they've opened an insurance claim.</li></ol>
<h2>When they ask for a price</h2><p class="note">"I don't want to give you a wrong number over the phone. We'll look at it and give you one in writing. Would tomorrow morning or Thursday afternoon work?"</p><p>Offering two times is easier to answer than "When are you free?"</p>
<h2>When they ask about insurance</h2><p class="note">"We can document what we find. Your insurance company decides what's covered."</p><p>Don't promise coverage or offer to deal with the deductible. Rules on that vary by state.</p>
<h2>Close by saying it back</h2><p class="note">"You're set for Thursday at 2 at 14 Oak Street, for a leak over the bedroom. You'll hear from us if anything changes."</p>
<p>This is close to the way Sera handles a call. <a class="go" href="index.html#try">Hear it with your company's name</a></p>''')
guide(2,'''<h2>What you're turning on</h2><p>Phone companies usually call this conditional call forwarding, or "no answer" forwarding. Your phone still rings first. Only calls you don't pick up go to the other number.</p><p>Don't confuse it with forwarding every call, which stops your phone from ringing at all.</p>
<h2>Cell phones</h2><p>Dial the code like a phone call and wait for a tone or message. Replace the example with the number you're forwarding to.</p><div class="scroll"><table><tr><th>Carrier</th><th>Turn on</th><th>Turn off</th></tr><tr><td>Verizon</td><td>*71 then the 10-digit number</td><td>*73</td></tr><tr><td>T-Mobile</td><td>**61* then the 10-digit number, then #</td><td>##61#</td></tr><tr><td>AT&amp;T</td><td>Ask AT&amp;T. Published codes disagree.</td><td>Ask AT&amp;T</td></tr></table></div><p>These are commonly listed codes, and they can change or depend on your plan. If one doesn't work, ask your carrier for "no answer call forwarding". Forwarded calls may use minutes or cost extra on some plans.</p>
<h2>Office lines and internet phones</h2><p>Look for call forwarding or call routing in your phone provider's settings. Choose "no answer", and set it to about four rings if it lets you.</p>
<h2>Check that it works</h2><ol><li>Call your number from another phone and don't answer.</li><li>Count the rings. If voicemail picks up first, ask your carrier to lengthen the voicemail delay or shorten the forwarding delay.</li><li>Answer the next one, to be sure your phone still rings.</li><li>Test again at night if you use a schedule.</li></ol>
<p>With Sera, we do this with you during setup. <a class="go" href="demo.html">Book a call</a></p>''')

old=open('/tmp/legal.py').read() if False else None
def legal(f,title,when,secs): page(f,title+' | Sera',title+' for Sera AI.',f'<section class="top"><div class="wrap text"><h1>{title}</h1><p style="margin-top:20px">{when}</p>'+''.join(f'<h2>{h}</h2>{b}' for h,b in secs)+'</div></section>')
exec(open(H+'/legal_body.py').read())
page('404.html','Page not found | Sera','That page is gone.','''<section class="top"><div class="wrap"><h1>Wrong number</h1><p class="lead">There's no page at this address. Sera would've taken a message.</p><div class="actions"><a class="btn" href="/">Go to the homepage</a></div></div></section>''',index=False)
page('link.html','Personal demo links | Sera','Make a demo link for one roofing company.','''<section class="top dark"><div class="wrap book"><div><h1>Make a link for one roofer</h1><p class="lead">They open it and Sera is already set up as their company.</p></div>
<form class="form" id="maker" onsubmit="return false"><label style="margin-top:0">Company<input name="biz" maxlength="60"></label><label>Town<input name="town" maxlength="40"></label><label>Owner's first name<input name="owner" maxlength="30"></label><label>Link<input id="url" readonly></label><button class="btn" type="button" data-copy="#url" style="margin-top:12px">Copy</button><label>Message<input id="msg" readonly></label><button class="btn" type="button" data-copy="#msg" style="margin-top:12px">Copy</button><p>Send it after they say you can. Cold marketing texts can break the law.</p></form></div></section>''',index=False)
def redir(f,to): open(D+f,'w').write(f'<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8"><title>Sera</title><meta name="robots" content="noindex"><link rel="canonical" href="https://joinsera.us{to}"><meta http-equiv="refresh" content="0;url={to}"></head><body><a href="{to}">Continue to Sera</a></body></html>\n')
redir('security.html','/privacy.html');redir('demo/index.html','/demo.html');redir('login.html','/');redir('solutions.html','/')
open(D+'sitemap.xml','w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join(f'<url><loc>{u}</loc><lastmod>2026-12-25</lastmod></url>\n' for u in urls)+'</urlset>\n')
open(D+'robots.txt','w').write('User-agent: *\nAllow: /\nSitemap: https://joinsera.us/sitemap.xml\n')
