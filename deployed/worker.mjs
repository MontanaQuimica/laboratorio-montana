const HTML = String.raw`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Laboratório Montana — simulador de acabamentos</title>
<meta name="description" content="Simule ilustrativamente como uma mesa de madeira ficaria com os acabamentos Montana.">
<style>
:root{--navy:#042350;--ink:#04192F;--gray:#A7A9AC;--bg:#f4f1ea;--card:#fff;--ease:cubic-bezier(.2,.7,.2,1)}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:var(--bg);color:var(--ink);line-height:1.45}
header{background:#fff;border-bottom:1px solid #e3ded3;padding:14px 20px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
header img{height:40px;width:auto}header h1{font-size:1.1rem;margin:0;color:var(--navy)}
main{max-width:1100px;margin:0 auto;padding:20px;display:grid;gap:20px;grid-template-columns:1.15fr 1fr;animation:in .6s var(--ease) both}
@media(max-width:820px){main{grid-template-columns:1fr;padding:14px}}
@keyframes in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
section{background:var(--card);border-radius:16px;padding:16px;box-shadow:0 2px 14px rgba(4,35,80,.08)}
h2{font-size:.85rem;text-transform:uppercase;letter-spacing:.08em;color:var(--navy);margin:0 0 10px}
.stage{position:relative;aspect-ratio:400/260;border-radius:12px;overflow:hidden;background:linear-gradient(#ece7dc,#d9d2c3);touch-action:pan-y;user-select:none}
.stage svg{position:absolute;inset:0;width:100%;height:100%}
#after{clip-path:inset(0 0 0 50%)}
.tb{transition:fill .5s var(--ease)}
.line{position:absolute;top:0;bottom:0;width:3px;margin-left:-1.5px;background:#fff;box-shadow:0 0 6px rgba(0,0,0,.4);pointer-events:none}
.line:after{content:"\2194";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#fff;color:var(--navy);border-radius:50%;width:34px;height:34px;display:grid;place-items:center;font-size:18px;box-shadow:0 2px 8px rgba(0,0,0,.35)}
#cmp{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize}
.stage:focus-within{outline:3px solid var(--navy);outline-offset:2px}
.lab{position:absolute;top:8px;font-size:.72rem;background:rgba(4,25,47,.72);color:#fff;padding:2px 8px;border-radius:99px;pointer-events:none}
.sheen{opacity:0;transition:opacity .5s}.gloss .sheen{opacity:1}
.row{display:flex;gap:8px;flex-wrap:wrap}
.pill{border:2px solid #d8d2c5;background:#fff;border-radius:99px;padding:8px 14px;font:inherit;cursor:pointer;transition:all .25s var(--ease);min-height:44px}
.pill:hover{transform:translateY(-1px)}.pill[aria-pressed=true]{background:var(--navy);color:#fff;border-color:var(--navy)}
.pill:focus-visible,.sw:focus-visible{outline:3px solid #2b6fd6;outline-offset:2px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:10px}
.sw{border:2px solid transparent;background:#faf8f3;border-radius:12px;padding:6px;cursor:pointer;font:inherit;font-size:.78rem;text-align:center;transition:transform .25s var(--ease),border-color .25s,box-shadow .25s}
.sw img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;display:block;margin-bottom:4px;background:#e8e2d6}
.sw:hover{transform:translateY(-2px)}.sw[aria-pressed=true]{border-color:var(--navy);box-shadow:0 4px 12px rgba(4,35,80,.2)}
h3{margin:14px 0 8px;font-size:.95rem}.info{font-size:.9rem;margin-top:10px;padding:10px 12px;background:#f1eee6;border-radius:10px}
.warn{grid-column:1/-1;background:#fff8e1;border:1px solid #f0d98a;border-radius:12px;padding:12px 16px;font-size:.9rem}
footer{max-width:1100px;margin:0 auto;padding:0 20px 30px;font-size:.8rem;color:#555}a{color:var(--navy)}
.fade{animation:in .4s var(--ease)}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style></head><body>
<header><img src="https://montana.com.br/wp-content/themes/montana/assets/logo.svg" alt="Montana Química" width="123" height="40"><h1>Laboratório Montana · Simulador de acabamentos</h1></header>
<main>
<section aria-label="Simulação"><h2>Antes e depois</h2>
<div class="stage" id="stage"><svg id="before" viewBox="0 0 400 260" role="img" aria-label="Mesa de madeira crua"></svg><svg id="after" viewBox="0 0 400 260" role="img" aria-label="Mesa com o acabamento escolhido"></svg>
<span class="lab" style="left:8px">Madeira crua</span><span class="lab" style="right:8px" id="afterLab">Com acabamento</span><div class="line" id="line" style="left:50%"></div>
<input id="cmp" type="range" min="0" max="100" value="50" aria-label="Comparar madeira crua e com acabamento"></div>
<div class="info fade" id="info" aria-live="polite"></div></section>
<section aria-label="Opções"><h2>1. Modelo de mesa (ilustrativo)</h2><div class="row" id="models"></div>
<h2 style="margin-top:18px">2. Acabamento Montana</h2><div id="palette"></div></section>
<div class="warn" role="note"><strong>As cores são uma simulação ilustrativa.</strong> O resultado real depende da madeira, da preparação e da aplicação.</div>
</main>
<footer>Logo e miniaturas: <a href="https://montana.com.br/">montana.com.br</a>. Os modelos de mesa são desenhos ilustrativos deste projeto, não oficiais. Os tons são médias de cor das miniaturas oficiais, aproximações.</footer>
<script>
var U="https://montana.com.br/wp-content/uploads/2024/05/";
var P=[{n:"Osmocolor Base Solvente",t:"Stain — uso externo e interno",u:"https://montana.com.br/produto/osmocolor-base-solvente/",g:0,c:[["Black","black","#272521"],["Nogueira","nogueira","#53483d"],["Ipê","ipe","#453732"],["Cedro","cedro","#8e392a"],["Mogno","mogno-1","#9a5134"],["Imbuia","imbuia-1","#a1693c"],["Castanheira","castanheira","#794523"],["Canela","canela","#db9a41"],["Natural UV Gold","natural-uv-gold","#f1ce5d"],["Transparente","transparente","#f1d485"],["Incolor UV Glass","incolor-uv-glass","#efe7c4"],["Branco Neve","branco-neve","#f9f6ec"]]},
{n:"Verniz Premium Copal",t:"Verniz brilhante — uso interno",u:"https://montana.com.br/produto/verniz-premium-copal/",g:1,c:[["Incolor (Brilhante)","seladora-nitro-incolor","#b98526"]]}];
var RAW=[220,194,154],M=["Jantar retangular","Redonda","De centro"],st={m:0,p:0,c:0},n=0;
function sh(f,k){if(k==0)return '<rect x="40" y="70" width="320" height="26" rx="6" fill="'+f+'"/><rect x="60" y="96" width="18" height="124" fill="'+f+'"/><rect x="322" y="96" width="18" height="124" fill="'+f+'"/><rect x="78" y="96" width="244" height="14" fill="'+f+'"/>';
if(k==1)return '<ellipse cx="200" cy="100" rx="140" ry="30" fill="'+f+'"/><rect x="176" y="110" width="48" height="104" rx="6" fill="'+f+'"/><ellipse cx="200" cy="218" rx="80" ry="14" fill="'+f+'"/>';
return '<rect x="90" y="120" width="220" height="24" rx="12" fill="'+f+'"/><rect x="110" y="144" width="16" height="76" fill="'+f+'"/><rect x="274" y="144" width="16" height="76" fill="'+f+'"/><rect x="126" y="186" width="148" height="10" fill="'+f+'"/>'}
function draw(el,col,gloss){n++;var id="g"+n;el.innerHTML='<defs><pattern id="'+id+'" width="60" height="8" patternUnits="userSpaceOnUse"><path d="M0 2Q15 0 30 2T60 2M0 6Q15 4 30 6T60 6" stroke="rgba(0,0,0,.13)" fill="none"/></pattern><linearGradient id="s'+id+'" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><ellipse cx="200" cy="228" rx="150" ry="12" fill="rgba(0,0,0,.18)"/><g class="tb">'+sh(col,st.m)+'</g>'+sh("url(#"+id+")",st.m)+(gloss?'<g class="sheen" style="opacity:1">'+sh("url(#s"+id+")",st.m)+'</g>':'')}
function mix(h){var a=.9,r=[1,3,5].map(function(i){return parseInt(h.substr(i,2),16)});return "rgb("+r.map(function(v,i){return Math.round(RAW[i]*(1-a)+v*a)}).join(",")+")"}
function render(){var p=P[st.p],c=p.c[st.c];draw(document.getElementById("before"),"rgb("+RAW.join(",")+")",0);draw(document.getElementById("after"),mix(c[2]),p.g);
document.getElementById("afterLab").textContent=c[0];
document.getElementById("info").innerHTML="<strong>"+p.n+"</strong> · "+c[0]+"<br>"+p.t+" · Mesa: "+M[st.m]+'<br><a href="'+p.u+'" target="_blank" rel="noopener">Ver o produto no site da Montana</a>';
Array.prototype.forEach.call(document.querySelectorAll("[data-m]"),function(b){b.setAttribute("aria-pressed",+b.dataset.m==st.m)});
Array.prototype.forEach.call(document.querySelectorAll(".sw"),function(b){b.setAttribute("aria-pressed",+b.dataset.p==st.p&&+b.dataset.c==st.c)})}
var mo=document.getElementById("models");M.forEach(function(x,i){var b=document.createElement("button");b.className="pill";b.textContent=x;b.dataset.m=i;b.onclick=function(){st.m=i;render()};mo.appendChild(b)});
var pa=document.getElementById("palette");P.forEach(function(p,i){var h=document.createElement("h3");h.textContent=p.n;pa.appendChild(h);var g=document.createElement("div");g.className="grid";p.c.forEach(function(c,j){var b=document.createElement("button");b.className="sw";b.dataset.p=i;b.dataset.c=j;b.innerHTML='<img src="'+U+c[1]+'-300x300.webp" alt="" loading="lazy" width="300" height="300">'+c[0];b.onclick=function(){st.p=i;st.c=j;render()};g.appendChild(b)});pa.appendChild(g)});
var cmp=document.getElementById("cmp");cmp.oninput=function(){document.getElementById("after").style.clipPath="inset(0 0 0 "+cmp.value+"%)";document.getElementById("line").style.left=cmp.value+"%"};
render();
</script></body></html>
`;
export default {
  async fetch() {
    return new Response(HTML, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' } });
  }
};
