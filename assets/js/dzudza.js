(function(){
var s=document.querySelectorAll(".carousel .slide"),i=0;
function go(n){if(!s.length)return;s[i].classList.remove("on");i=(i+n+s.length)%s.length;s[i].classList.add("on");}
document.querySelectorAll(".carousel .ctrl button").forEach(function(b){b.onclick=function(){go(+b.dataset.d)}});
if(s.length)setInterval(function(){go(1)},5000);
var c=document.getElementById("contacto");
if(c){c.addEventListener("submit",function(e){e.preventDefault();
document.getElementById("ok").textContent="Obrigada, "+document.getElementById("nome").value+". Recebemos a tua mensagem e respondemos em breve.";c.reset();});}
var fb=document.querySelectorAll(".filtros button");
fb.forEach(function(b){b.onclick=function(){fb.forEach(function(x){x.classList.remove("on");x.classList.add("alt")});b.classList.add("on");b.classList.remove("alt");
document.querySelectorAll("[data-c]").forEach(function(e){e.style.display=(!b.dataset.f||e.dataset.c==b.dataset.f)?"":"none"});}});
})();