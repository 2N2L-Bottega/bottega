/* 2N2L Startseite: Hell/Dunkel, Sprache, Zählwerk, Aufbau, Hover-Videos, Menülinks */
(function(){
var D=document,H=D.documentElement;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}

/* Menüpunkte, die nach außen führen (Text im Jimdo-Menü -> Ziel) */
var EXT={"think ai":"https://2n2l-bottega.github.io/think_ai/","bottega":"https://2n2l-bottega.github.io/bottega/"};

/* Sprache: Deutsch ist Standard; EN, IT, PT per Knopf oder Browsersprache */
var LANGS=["de","en","it","pt"];
var lang=get("n2-lang");
if(LANGS.indexOf(lang)<0){var nl=(navigator.language||"de").toLowerCase().slice(0,2);lang=nl==="de"?"de":(nl==="it"||nl==="pt"?nl:"en")}
var MODE={de:["Hell","Dunkel"],en:["Light","Dark"],it:["Chiaro","Scuro"],pt:["Claro","Escuro"]};

function applyLang(){
  var els=D.querySelectorAll("[data-en]");
  for(var i=0;i<els.length;i++){var el=els[i];
    if(el.dataset.de===undefined)el.dataset.de=el.innerHTML;
    el.innerHTML=lang==="de"?el.dataset.de:(el.dataset[lang]||el.dataset.en)}
  var al=D.querySelectorAll("[data-en-alt]");
  for(i=0;i<al.length;i++){var a=al[i];if(a.dataset.deAlt===undefined)a.dataset.deAlt=a.alt;a.alt=lang==="de"?a.dataset.deAlt:a.dataset.enAlt}
  H.setAttribute("lang",lang);
}

function init(){
  if(D.body.dataset.n2)return;D.body.dataset.n2=1;

  /* Menü: externe Ziele */
  var nav=D.querySelectorAll(".cc-nav-level-0 > li > a, .jmd-nav__link, .cc-nav-level-0 a");
  for(var i=0;i<nav.length;i++){var t=(nav[i].textContent||"").trim().toLowerCase();
    if(EXT[t]){nav[i].href=EXT[t];nav[i].target="_blank";nav[i].rel="noopener"}}

  var isHome=!!D.querySelector(".n2,#n2-home");

  /* Bedienleiste */
  var c=D.createElement("div");c.className="n2-ctl";
  if(isHome){var lg=D.createElement("div");lg.className="n2-lang";
    LANGS.forEach(function(l){var b=D.createElement("button");b.type="button";b.textContent=l.toUpperCase();b.dataset.l=l;
      b.addEventListener("click",function(){lang=l;set("n2-lang",l);applyLang();mark();ml()});lg.appendChild(b)});
    function mark(){[].forEach.call(lg.children,function(b){b.classList.toggle("on",b.dataset.l===lang)})}
    mark();c.appendChild(lg)}
  var mb=D.createElement("button");mb.type="button";mb.className="n2-mode";
  function ml(){var d=H.classList.contains("dark");var t=MODE[isHome?lang:"de"];mb.textContent=d?t[0]:t[1]}
  mb.addEventListener("click",function(){var d=H.classList.toggle("dark");set("n2-mode",d?"dark":"light");ml()});
  c.appendChild(mb);D.body.appendChild(c);

  if(isHome)applyLang();ml();
  setup();
}
function setup(){
  var D=document;

  /* Hover-Videos: Maus drüber spielt, auf Touch beim Sichtbarwerden */
  /* Profil: Langfassung beim Drüberfahren über "Mehr lesen" oder per Klick */
  D.querySelectorAll(".n2-more-btn").forEach(function(b){if(b.dataset.ok)return;b.dataset.ok=1;
    var bio=b.closest(".n2-bio");b.removeAttribute("onclick");
    var t0=0;
    b.addEventListener("mouseenter",function(){if(!bio.classList.contains("open")){bio.classList.add("open");t0=Date.now()}});
    b.addEventListener("click",function(){if(Date.now()-t0<1500)return;bio.classList.toggle("open")})});
  var touch=matchMedia("(hover:none)").matches;
  D.querySelectorAll("[data-hv]").forEach(function(el){var v=el.querySelector("video");if(!v||el.dataset.hvOk)return;el.dataset.hvOk=1;
    function on(){v.muted=true;v.playsInline=true;if(v.readyState===0)v.load();v.play().then(function(){el.classList.add("playing")}).catch(function(){})}
    function off(){v.pause();el.classList.remove("playing")}
    if(touch&&"IntersectionObserver" in window){new IntersectionObserver(function(e){e[0].isIntersecting?on():off()},{threshold:0,rootMargin:"-30% 0px -30% 0px"}).observe(el)}
    else{el.addEventListener("mouseenter",on);el.addEventListener("mouseleave",function(){off();v.currentTime=0})}});

  /* Zählwerk */
  function roll(el){if(el.dataset.done)return;el.dataset.done=1;var c=el.querySelectorAll(".d");
    for(var j=0;j<c.length;j++){c[j].style.transitionDelay=(j*0.18)+"s";c[j].style.transform="translateY(-"+c[j].dataset.t+"em)"}}
  var els=D.querySelectorAll("[data-roll]");
  for(var n=0;n<els.length;n++){var el=els[n];if(el.dataset.built)continue;el.dataset.built=1;var tx=el.textContent.trim();el.setAttribute("aria-label",tx);el.textContent="";el.classList.add("n2-roll");
    for(var k=0;k<tx.length;k++){var ch=tx[k];
      if(/\d/.test(ch)){var d=D.createElement("span");d.className="d";d.setAttribute("aria-hidden","true");var h="";for(var r=0;r<30;r++)h+="<i>"+(r%10)+"</i>";d.innerHTML=h;d.dataset.t=20+(+ch);el.appendChild(d)}
      else{var s=D.createElement("span");s.textContent=ch;s.setAttribute("aria-hidden","true");el.appendChild(s)}}}

  /* Aufbau beim Scrollen */
  var later=D.querySelectorAll(".n2-later,.n2-wipe,.n2-from-l,.n2-logo");
  if(!("IntersectionObserver" in window)){for(n=0;n<els.length;n++)roll(els[n]);for(n=0;n<later.length;n++)later[n].classList.add("in");return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;
    if(t.hasAttribute("data-roll"))roll(t);else if(t.n2w){for(var q=0;q<t.n2w.length;q++)t.n2w[q].classList.add("in")}else t.classList.add("in");io.unobserve(t)})},{threshold:0,rootMargin:"0px 0px -18% 0px"});
  for(n=0;n<els.length;n++)io.observe(els[n]);
  for(n=0;n<later.length;n++){var e2=later[n];if(e2.classList.contains("n2-wipe")||e2.classList.contains("n2-logo")){var pp=e2.parentNode;(pp.n2w=pp.n2w||[]).push(e2);io.observe(pp)}else io.observe(e2)}
}
window.N2={setup:function(){applyLang();setup()}};
if(D.readyState!=="loading")init();else D.addEventListener("DOMContentLoaded",init);
})();
