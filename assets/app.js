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
  var stories=[
    {t:"مطار الأنبار الدولي.. وين وصل، وليش تأخر كل هالسنين؟",u:"article-airport.html",c:"الأنبار",d:"2026-12-22",dl:"22 كانون الأول",rank:3,urgent:0},
    {t:"دخول أهالي العويسات إلى مناطقهم بعد سنوات من النزوح",u:"article-owaisat.html",c:"الأنبار",d:"2026-12-21",dl:"21 كانون الأول",rank:2,urgent:1},
    {t:"انتشار مسلح بالمدخل الشرقي للأنبار على سريع الفلوجة",u:"article-fallujah.html",c:"الأنبار",d:"2026-12-21",dl:"21 كانون الأول",rank:1,urgent:1},
    {t:"من نفّذ الهجوم على طريق بغداد البصرة؟",u:"article-baghdad-basra.html",c:"العراق",d:"2026-12-21",dl:"21 كانون الأول",rank:4,urgent:1},
    {t:"الجيش على حدود كردستان.. باتفاق، مو بصدام؟",u:"article-border.html",c:"العراق",d:"2026-12-20",dl:"20 كانون الأول",rank:5,urgent:0},
    {t:"كهرباء أرخص للمصانع.. وقرارات تفتح باب الصناعة؟",u:"article-industry.html",c:"اقتصاد",d:"2026-12-20",dl:"20 كانون الأول",rank:6,urgent:0},
    {t:"رجعوا لعكاشات.. راح يرجع الفوسفات؟",u:"article-akashat.html",c:"الأنبار",d:"2026-12-19",dl:"19 كانون الأول",rank:7,urgent:0},
    {t:"مولدات الأنبار.. منو يحدد سعر الأمبير بمنطقتك؟",u:"article-generators.html",c:"الأنبار",d:"2026-12-19",dl:"19 كانون الأول",rank:8,urgent:0}
  ];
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
