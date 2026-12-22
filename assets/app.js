(function(){
"use strict";
var reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/* burger */
var burger=document.querySelector(".burger"),nav=document.querySelector("nav");
if(burger&&nav)burger.addEventListener("click",function(){var o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
/* progress bar + header shadow + toTop */
var bar=document.createElement("div");bar.id="progress";document.body.appendChild(bar);
var top=document.createElement("button");top.id="toTop";top.setAttribute("aria-label","العودة للأعلى");top.textContent="↑";document.body.appendChild(top);
top.addEventListener("click",function(){window.scrollTo({top:0,behavior:reduced?"auto":"smooth"})});
var header=document.querySelector("header");
function onScroll(){
  var h=document.documentElement,max=h.scrollHeight-h.clientHeight;
  bar.style.transform="scaleX("+(max>0?(h.scrollTop/max):0)+")";
  if(header)header.classList.toggle("scrolled",h.scrollTop>40);
  top.classList.toggle("show",h.scrollTop>600);
}
window.addEventListener("scroll",onScroll,{passive:true});onScroll();
/* ticker marquee: wrap links in track and duplicate */
var ticker=document.querySelector(".ticker .wrap");
if(ticker&&!ticker.querySelector(".track")){
  var links=[].slice.call(ticker.querySelectorAll("a"));
  if(links.length){
    var view=document.createElement("span");view.className="ticker-view";
    var track=document.createElement("span");track.className="track";
    links.forEach(function(a){track.appendChild(a)});
    links.forEach(function(a){var c=a.cloneNode(true);c.setAttribute("aria-hidden","true");c.setAttribute("tabindex","-1");track.appendChild(c)});
    view.appendChild(track);
    var label=ticker.querySelector("b");
    if(label&&label.nextSibling)ticker.insertBefore(view,label.nextSibling);else ticker.appendChild(view);
  }
}
var pauseBtn=document.querySelector(".ticker-pause");
if(pauseBtn)pauseBtn.addEventListener("click",function(){var t=document.querySelector(".ticker");var p=t.classList.toggle("paused");pauseBtn.setAttribute("aria-pressed",p);pauseBtn.textContent=p?"▶":"❚❚";pauseBtn.setAttribute("aria-label",p?"تشغيل الشريط":"إيقاف الشريط");pauseBtn.title=p?"تشغيل الشريط":"إيقاف الشريط"});
/* reveal on scroll with stagger */
var targets=document.querySelectorAll(".rv,.card,.split>div,.reel,.stat,.article>*");
targets.forEach(function(el){el.classList.add("rv");
  var sibs=el.parentElement?[].slice.call(el.parentElement.children).filter(function(c){return c.classList.contains("rv")}):[];
  el.style.setProperty("--d",(Math.max(sibs.indexOf(el),0)%6)*110+"ms")});
if(reduced||!("IntersectionObserver" in window)){
  targets.forEach(function(el){el.classList.add("in")});
}else{
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}});
  },{threshold:.08,rootMargin:"0px 0px -30px 0px"});
  targets.forEach(function(el){io.observe(el)});
}
/* animated counters */
var counters=document.querySelectorAll("[data-count]");
function runCounter(el){
  var end=parseInt(el.getAttribute("data-count"),10)||0;
  if(reduced){el.textContent=end;return}
  var start=null;
  function step(t){
    if(!start)start=t;
    var p=Math.min((t-start)/1200,1);
    el.textContent=Math.round(end*(1-Math.pow(1-p,3)));
    if(p<1)requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
if("IntersectionObserver" in window){
  var cio=new IntersectionObserver(function(entries){
    entries.forEach(function(e){if(e.isIntersecting){runCounter(e.target);cio.unobserve(e.target)}});
  },{threshold:.5});
  counters.forEach(function(el){cio.observe(el)});
}else counters.forEach(runCounter);

/* خلاصة بتبويبات: أهم / الأحدث / مخصص لك (الأنبار أولاً) / عاجل */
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
    if(mode==="top")list.sort(function(a,b){return a.rank-b.rank});
    else if(mode==="latest")list.sort(function(a,b){return b.d.localeCompare(a.d)||a.rank-b.rank});
    else if(mode==="foryou")list.sort(function(a,b){return ((b.c==="الأنبار")-(a.c==="الأنبار"))||b.d.localeCompare(a.d)});
    else if(mode==="urgent")list=list.filter(function(x){return x.urgent});
    feedList.innerHTML=list.slice(0,6).map(function(x){
      return '<li><a href="'+x.u+'">'+x.t+'</a><div class="fmeta"><span class="cat">'+x.c+'</span><time datetime="'+x.d+'">'+x.dl+'</time>'+(x.urgent?'<span class="live-tag">تغطية ناس+</span>':'')+'</div></li>';
    }).join("");
  }
  var tabs=[].slice.call(document.querySelectorAll(".feed-tabs button"));
  tabs.forEach(function(btn,i){
    btn.addEventListener("click",function(){
      tabs.forEach(function(b){b.setAttribute("aria-selected","false")});
      btn.setAttribute("aria-selected","true");renderFeed(btn.getAttribute("data-feed"));
    });
    btn.addEventListener("keydown",function(e){
      var n=null;
      if(e.key==="ArrowLeft")n=tabs[(i+1)%tabs.length];
      if(e.key==="ArrowRight")n=tabs[(i-1+tabs.length)%tabs.length];
      if(n){n.focus();n.click()}
    });
  });
  renderFeed("top");
}
/* فهرس جانبي لاصق: إبراز القسم الحالي */
var idxLinks=[].slice.call(document.querySelectorAll(".side-index a"));
if(idxLinks.length&&"IntersectionObserver" in window){
  var spy=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        idxLinks.forEach(function(a){a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id)});
      }
    });
  },{rootMargin:"-30% 0px -60% 0px"});
  idxLinks.forEach(function(a){var t=document.querySelector(a.getAttribute("href"));if(t)spy.observe(t)});
}
})();
