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
if(pauseBtn)pauseBtn.addEventListener("click",function(){var t=document.querySelector(".ticker");var p=t.classList.toggle("paused");pauseBtn.setAttribute("aria-pressed",p);pauseBtn.textContent=p?"تشغيل الشريط":"إيقاف الشريط"});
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
})();
