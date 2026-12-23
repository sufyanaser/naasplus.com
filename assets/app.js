(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* mobile menu */
var burger=document.querySelector(".burger"),nav=document.querySelector("nav");
if(burger&&nav){
  burger.addEventListener("click",function(){
    var open=nav.classList.toggle("open");
    burger.setAttribute("aria-expanded",open);
  });
  nav.addEventListener("click",function(e){
    if(e.target.closest("a")){nav.classList.remove("open");burger.setAttribute("aria-expanded","false");}
  });
}

/* ticker: fixed breaking pill + pause, links scroll in their own viewport */
var tickerWrap=document.querySelector(".ticker .wrap");
if(tickerWrap&&!tickerWrap.querySelector(".track")){
  var links=[].slice.call(tickerWrap.querySelectorAll("a"));
  if(links.length){
    var view=document.createElement("span");view.className="ticker-view";
    var track=document.createElement("span");track.className="track";
    links.forEach(function(a){track.appendChild(a);});
    links.forEach(function(a){
      var c=a.cloneNode(true);
      c.setAttribute("aria-hidden","true");c.setAttribute("tabindex","-1");
      track.appendChild(c);
    });
    view.appendChild(track);
    var label=tickerWrap.querySelector("b");
    if(label&&label.nextSibling)tickerWrap.insertBefore(view,label.nextSibling);
    else tickerWrap.appendChild(view);
  }
}
var pauseBtn=document.querySelector(".ticker-pause");
if(pauseBtn)pauseBtn.addEventListener("click",function(){
  var t=document.querySelector(".ticker");
  var paused=t.classList.toggle("paused");
  pauseBtn.setAttribute("aria-pressed",paused);
  pauseBtn.textContent=paused?"▶":"❚❚";
  pauseBtn.setAttribute("aria-label",paused?"تشغيل الشريط":"إيقاف الشريط");
  pauseBtn.title=paused?"تشغيل الشريط":"إيقاف الشريط";
});

/* feed tabs over the centre column; the list lives in the latest column */
var feedList=document.getElementById("feedList");
if(feedList){
  var stories=[{"t": "مطار الأنبار الدولي.. وين وصل، وليش تأخر كل هالسنين؟", "u": "article-airport.html", "c": "الأنبار", "d": "2026-12-22", "dl": "22 كانون الأول", "rank": 1, "urgent": 1}, {"t": "توقيف أربعة متهمين بتهريب النفط في البصرة", "u": "article-basra-oil-smuggling-arrests.html", "c": "العراق", "d": "2026-12-22", "dl": "22 كانون الأول", "rank": 2, "urgent": 1}, {"t": "استهداف ناقلة نفط أجنبية بمقذوف مجهول في ميناء البصرة دون إصابات", "u": "article-basra-tanker-attack.html", "c": "العراق", "d": "2026-12-22", "dl": "22 كانون الأول", "rank": 3, "urgent": 1}, {"t": "الكويت تعلن تصدي دفاعاتها الجوية لهجمات صاروخية ومسيّرات", "u": "article-kuwait-air-defence.html", "c": "حول العالم", "d": "2026-12-22", "dl": "22 كانون الأول", "rank": 4, "urgent": 1}, {"t": "عودة أول دفعة من النازحين إلى العويسات بعد 12 عاماً", "u": "article-owaisat-first-return.html", "c": "الأنبار", "d": "2026-12-21", "dl": "21 كانون الأول", "rank": 5, "urgent": 1}, {"t": "تسليم ملف مغيبي الصقلاوية إلى رئيس الوزراء والمطالبة بتحقيق لكشف مصيرهم", "u": "article-saqlawiyah-file.html", "c": "الأنبار", "d": "2026-12-21", "dl": "21 كانون الأول", "rank": 6, "urgent": 1}, {"t": "دخول أهالي العويسات إلى مناطقهم بعد سنوات من النزوح", "u": "article-owaisat.html", "c": "الأنبار", "d": "2026-12-21", "dl": "21 كانون الأول", "rank": 7, "urgent": 1}, {"t": "انتشار مسلح بالمدخل الشرقي للأنبار على سريع الفلوجة", "u": "article-fallujah.html", "c": "الأنبار", "d": "2026-12-21", "dl": "21 كانون الأول", "rank": 8, "urgent": 1}, {"t": "استهداف مركبة بطائرة مسيرة في ذي قار والحكومة تأمر بتحقيق فوري", "u": "article-dhiqar-vehicle-investigation.html", "c": "العراق", "d": "2026-12-21", "dl": "21 كانون الأول", "rank": 9, "urgent": 1}, {"t": "تجمع لأنصار فصيل مسلح في شارع فلسطين ببغداد وسط انتشار أمني", "u": "article-baghdad-gathering.html", "c": "العراق", "d": "2026-12-21", "dl": "21 كانون الأول", "rank": 10, "urgent": 1}, {"t": "برنت يغلق عند 90.61 دولاراً وسط مخاطر هرمز وجازان", "u": "article-brent-oil-close.html", "c": "حول العالم", "d": "2026-12-21", "dl": "21 كانون الأول", "rank": 11, "urgent": 1}, {"t": "من نفّذ الهجوم على طريق بغداد البصرة؟", "u": "article-baghdad-basra.html", "c": "العراق", "d": "2026-12-21", "dl": "21 كانون الأول", "rank": 12, "urgent": 1}, {"t": "العثور على 30 عبوة ناسفة و47 مسطرة تفجير في حديثة ومعالجتها موقعياً", "u": "article-haditha-explosives.html", "c": "الأنبار", "d": "2026-12-20", "dl": "20 كانون الأول", "rank": 13, "urgent": 0}, {"t": "بغداد وأربيل تتفقان على غرفة عمليات مشتركة لإدارة أمن الحدود بقيادة الجيش", "u": "article-border-ops-room.html", "c": "العراق", "d": "2026-12-20", "dl": "20 كانون الأول", "rank": 14, "urgent": 0}];
  function renderFeed(mode){
    var list=stories.slice();
    if(mode==="top")list.sort(function(a,b){return a.rank-b.rank;});
    else if(mode==="latest")list.sort(function(a,b){return b.d.localeCompare(a.d)||a.rank-b.rank;});
    else if(mode==="foryou")list.sort(function(a,b){return ((b.c==="الأنبار")-(a.c==="الأنبار"))||b.d.localeCompare(a.d);});
    else if(mode==="urgent")list=list.filter(function(x){return x.urgent;});
    feedList.innerHTML=list.slice(0,6).map(function(x){
      return '<li><a href="'+x.u+'">'+x.t+'</a><div class="fmeta"><span class="cat">'+x.c+'</span><time datetime="'+x.d+'">'+x.dl+'</time>'+(x.urgent?'<span class="live-tag">تغطية ناس+</span>':'')+'</div></li>';
    }).join("");
  }
  var tabs=[].slice.call(document.querySelectorAll(".feed-tabs button"));
  tabs.forEach(function(btn,i){
    btn.addEventListener("click",function(){
      tabs.forEach(function(b){b.setAttribute("aria-selected","false");});
      btn.setAttribute("aria-selected","true");
      renderFeed(btn.getAttribute("data-feed"));
    });
    btn.addEventListener("keydown",function(e){
      var next=null;
      if(e.key==="ArrowLeft")next=tabs[(i+1)%tabs.length];
      if(e.key==="ArrowRight")next=tabs[(i-1+tabs.length)%tabs.length];
      if(next){next.focus();next.click();}
    });
  });
  renderFeed("top");
}

/* reels slider arrows; fifth card peeks from the edge */
[].slice.call(document.querySelectorAll("[data-slider]")).forEach(function(btn){
  btn.addEventListener("click",function(){
    var el=document.getElementById(btn.getAttribute("data-slider"));
    if(!el)return;
    var dir=parseInt(btn.getAttribute("data-dir"),10)||1;
    el.scrollBy({left:dir*el.clientWidth*0.8,behavior:reduced?"auto":"smooth"});
  });
});

/* share + save on featured stories */
[].slice.call(document.querySelectorAll("[data-share]")).forEach(function(btn){
  btn.addEventListener("click",function(){
    var url=new URL(btn.getAttribute("data-share"),window.location.href).href;
    if(navigator.share){navigator.share({url:url}).catch(function(){});}
    else if(navigator.clipboard){navigator.clipboard.writeText(url).catch(function(){});}
  });
});
[].slice.call(document.querySelectorAll("[data-save]")).forEach(function(btn){
  var key="nasplus-saved:"+btn.getAttribute("data-save");
  try{btn.setAttribute("aria-pressed",localStorage.getItem(key)==="1");}catch(e){}
  btn.addEventListener("click",function(){
    var on=btn.getAttribute("aria-pressed")!=="true";
    btn.setAttribute("aria-pressed",on);
    try{if(on)localStorage.setItem(key,"1");else localStorage.removeItem(key);}catch(e){}
  });
});
})();

/* Motion identity: scroll reveal once + counters + ident autoplay */
(function(){
  var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var targets=[].slice.call(document.querySelectorAll(".sec-head,.card,.feat,.prog,.reel,.video-feat,.rank li,.latest li,.follow-band,.ident"));
  targets.forEach(function(el){
    var sibs=el.parentElement?[].slice.call(el.parentElement.children).filter(function(x){return targets.indexOf(x)>-1;}):[];
    el.style.setProperty("--i",Math.min(sibs.indexOf(el),5));
    el.classList.add("rv");
  });
  function count(el){
    var end=parseInt(el.getAttribute("data-count"),10);if(isNaN(end))return;
    if(reduced){el.textContent=end;return;}
    var t0=null,dur=700;
    function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/dur,1);var e=1-Math.pow(1-p,4);
      el.textContent=Math.round(end*e);if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  }
  if(reduced||!("IntersectionObserver" in window)){
    targets.forEach(function(el){el.classList.add("in");});
    [].slice.call(document.querySelectorAll("[data-count]")).forEach(count);
    return;
  }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(en){
      if(en.isIntersecting){
        en.target.classList.add("in");
        [].slice.call(en.target.querySelectorAll("[data-count]")).forEach(count);
        if(en.target.hasAttribute("data-count"))count(en.target);
        io.unobserve(en.target);
      }
    });
  },{threshold:.12,rootMargin:"0px 0px -6% 0px"});
  targets.forEach(function(el){io.observe(el);});
  var vid=document.querySelector(".ident video");
  if(vid){
    var vio=new IntersectionObserver(function(es){
      es.forEach(function(en){if(en.isIntersecting){vid.play().catch(function(){});}else{vid.pause();}});
    },{threshold:.35});
    vio.observe(vid);
  }
})();
