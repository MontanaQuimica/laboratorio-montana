// Laboratório Montana v1.0.0 — simulador ilustrativo de acabamentos Montana em mesas de madeira.
// Fonte: https://github.com/MontanaQuimica/laboratorio-montana
const HTML = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Laboratório Montana — Simulador de acabamentos</title>
<meta name="description" content="Simulação ilustrativa de acabamentos Montana em mesas de madeira.">
<link rel="icon" href="https://montana.com.br/wp-content/themes/montana/assets/logo.svg">
<style>
:root{--navy:#042350;--navy2:#04192F;--gray:#A7A9AC;--bg:#f5f3ef;--card:#fff;--ink:#1d2433;--muted:#5b6475;--line:#e3dfd6;--accent:#c8862e;--r:18px}
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.5}
a{color:var(--navy)}
header{background:#fff;border-bottom:1px solid var(--line);position:sticky;top:0;z-index:5}
.bar{max-width:1200px;margin:auto;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 20px}
.bar img{height:40px;width:auto;display:block}
.tag{font-size:.8rem;font-weight:600;color:var(--navy);background:#e8edf5;padding:6px 12px;border-radius:999px}
.hero{background:linear-gradient(135deg,var(--navy2),var(--navy));color:#fff;padding:40px 20px 72px}
.hero div{max-width:1200px;margin:auto}
.hero h1{margin:0 0 8px;font-size:clamp(1.6rem,4vw,2.6rem);letter-spacing:-.02em;line-height:1.15}
.hero p{margin:0;max-width:640px;color:#cfd8e6}
main{max-width:1200px;margin:-46px auto 28px;padding:0 20px;display:grid;grid-template-columns:360px 1fr;gap:20px;align-items:start}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--r);box-shadow:0 10px 30px rgba(4,35,80,.08);padding:20px}
.panel{display:flex;flex-direction:column;gap:22px}
h2{font-size:.78rem;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin:0 0 10px}
.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.seg.two{grid-template-columns:1fr 1fr}
.opt{border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:10px 8px;font:inherit;font-size:.86rem;line-height:1.25;cursor:pointer;color:var(--ink);transition:border-color .2s,background .2s,transform .2s}
.opt:hover{border-color:var(--gray);transform:translateY(-1px)}
.opt[aria-pressed=true]{border-color:var(--navy);background:#eef2f8;font-weight:600}
.opt img{width:48px;height:48px;object-fit:contain;display:block;margin:0 auto 6px}
.sw{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.sw button{border:2px solid transparent;background:none;padding:2px;cursor:pointer;border-radius:14px;font:inherit;font-size:.72rem;color:var(--ink);text-align:center;transition:transform .2s,border-color .2s}
.sw button img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:11px;display:block;background:#eee}
.sw button span{display:block;padding:4px 2px;line-height:1.2}
.sw button:hover{transform:translateY(-2px)}
.sw button[aria-pressed=true]{border-color:var(--navy);font-weight:600}
.stage-wrap{display:flex;flex-direction:column;gap:14px;min-width:0}
.stage{position:relative;border-radius:14px;overflow:hidden;background:radial-gradient(ellipse at 50% 88%,#e6e0d4,#f8f6f2 62%);aspect-ratio:3/2;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:ew-resize}
.layer{position:absolute;inset:0}
.layer svg{width:100%;height:100%;display:block}
.after{clip-path:inset(0 0 0 50%)}
.handle{position:absolute;top:0;bottom:0;left:50%;width:3px;background:#fff;box-shadow:0 0 0 1px rgba(4,35,80,.25);transform:translateX(-50%);pointer-events:none}
.handle::after{content:"⟷";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:42px;height:42px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-size:18px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.lbl{position:absolute;top:12px;padding:4px 10px;border-radius:999px;background:rgba(4,25,47,.78);color:#fff;font-size:.75rem;pointer-events:none}
.lbl.l{left:12px}.lbl.r{right:12px}
.range{display:block;margin-top:12px}
input[type=range]{width:100%;accent-color:var(--navy)}
.info{display:flex;gap:16px;align-items:center;flex-wrap:wrap}
.info img{width:76px;height:76px;object-fit:contain}
.info h3{margin:0;font-size:1.12rem}
.info p{margin:2px 0 0;color:var(--muted);font-size:.9rem}
.links{display:flex;gap:10px;flex-wrap:wrap}
.btn{display:inline-block;padding:9px 16px;border-radius:999px;background:var(--navy);color:#fff;text-decoration:none;font-size:.86rem;font-weight:600;border:1.5px solid var(--navy);transition:background .2s,color .2s}
.btn.ghost{background:#fff;color:var(--navy)}
.btn:hover{background:var(--navy2);color:#fff}
.notice{margin:0;border-left:4px solid var(--accent);background:#fff8ec;padding:12px 14px;border-radius:10px;font-size:.88rem}
footer{max-width:1200px;margin:0 auto 30px;padding:0 20px;color:var(--muted);font-size:.8rem}
.fade{animation:fade .45s ease}
@keyframes fade{from{opacity:0}to{opacity:1}}
.rise{animation:rise .6s ease both}
.rise.d2{animation-delay:.12s}
@keyframes rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (max-width:900px){main{grid-template-columns:1fr}.panel{order:2}.stage-wrap{order:1}}
@media (max-width:420px){.sw{grid-template-columns:repeat(3,1fr)}.bar .tag{display:none}.hero{padding:28px 16px 64px}main{padding:0 12px}}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
<header><div class="bar"><a href="https://montana.com.br/" target="_blank" rel="noopener"><img src="https://montana.com.br/wp-content/themes/montana/assets/logo.svg" alt="Montana" width="123" height="40"></a><span class="tag">Laboratório Montana · simulação</span></div></header>
<section class="hero"><div><h1>Veja sua mesa com acabamento Montana</h1><p>Escolha o modelo de mesa, o produto e a cor. Arraste sobre a imagem ou use a barra para comparar a madeira crua com o acabamento.</p></div></section>
<main>
<section class="card panel rise" aria-label="Opções da simulação">
<div><h2 id="h-m">1. Modelo de mesa</h2><div class="seg" id="models" role="group" aria-labelledby="h-m"></div></div>
<div><h2 id="h-p">2. Produto</h2><div class="seg two" id="products" role="group" aria-labelledby="h-p"></div></div>
<div><h2 id="h-c">3. Cor</h2><div class="sw" id="colors" role="group" aria-labelledby="h-c"></div></div>
</section>
<section class="stage-wrap rise d2">
<div class="card">
<div class="stage" id="stage"><div class="layer" id="before"></div><div class="layer after" id="after"></div><div class="handle" id="handle"></div><span class="lbl l">Madeira crua</span><span class="lbl r" id="lblR">Com acabamento</span></div>
<label class="range"><span class="sr">Comparação antes e depois</span><input type="range" id="cmp" min="0" max="100" value="50" aria-label="Comparação antes e depois"></label>
</div>
<div class="card info" aria-live="polite"><img id="pimg" alt="" width="76" height="76"><div style="flex:1;min-width:200px"><h3 id="pname"></h3><p id="pdesc"></p></div><div class="links"><a class="btn" id="plink" href="https://montana.com.br/" target="_blank" rel="noopener">Ver produto</a><a class="btn ghost" href="https://montana.com.br/onde-comprar/" target="_blank" rel="noopener">Onde comprar</a></div></div>
<p class="notice" role="note"><strong>Aviso:</strong> As cores são uma simulação ilustrativa. O resultado real depende da madeira, da preparação e da aplicação.</p>
</section>
</main>
<footer>Modelos de mesa ilustrativos, desenhados para este projeto (não são produtos Montana). Logo, imagens e nomes de cores: site oficial <a href="https://montana.com.br/" target="_blank" rel="noopener">montana.com.br</a>. Tons da simulação aproximados a partir das miniaturas oficiais. Código: <a href="https://github.com/MontanaQuimica/laboratorio-montana" target="_blank" rel="noopener">GitHub</a>. Versão 1.0.0.</footer>
<script>
var U='https://montana.com.br/wp-content/uploads/2024/05/';
var MODELS=[{id:'jantar',n:'Jantar'},{id:'redonda',n:'Redonda'},{id:'centro',n:'Centro'}];
var PRODUCTS=[
{n:'Osmocolor Base Solvente',d:'Stain para madeira, uso externo e interno.',img:U+'osmocolor-base-solvente.webp',url:'https://montana.com.br/produto/osmocolor-base-solvente/',colors:[
['Black','black','#272521',.9,0,'m'],['Nogueira','nogueira','#50473d',.82,0,'m'],['Ipê','ipe','#443833',.82,0,'m'],['Cedro','cedro','#8f3828',.72,0,'m'],['Mogno','mogno-1','#9a5134',.7,0,'m'],['Imbuia','imbuia-1','#9f683e',.68,0,'m'],['Castanheira','castanheira','#764422',.74,0,'m'],['Canela','canela','#da9841',.6,0,'m'],['Natural UV Gold','natural-uv-gold','#f0cc59',.4,0,'m'],['Transparente','transparente','#f0d282',.3,0,'m'],['Incolor UV Glass','incolor-uv-glass','#efe7c3',.18,0,'m'],['Branco Neve','branco-neve','#f9f6ec',.6,0,'n']]},
{n:'Verniz Premium Copal',d:'Verniz brilhante, uso interno.',img:U+'copal.webp',url:'https://montana.com.br/produto/verniz-premium-copal/',colors:[['Incolor (Brilhante)','seladora-nitro-incolor','#b88426',.22,1,'m']]}];
var S={
jantar:[['ellipse','cx="300" cy="352" rx="235" ry="20"',-1],['rect','x="150" y="185" width="16" height="140" rx="3"',.45],['rect','x="434" y="185" width="16" height="140" rx="3"',.45],['rect','x="95" y="200" width="20" height="160" rx="3"',.3],['rect','x="485" y="200" width="20" height="160" rx="3"',.3],['polygon','points="60,190 540,190 540,210 60,210"',.22],['polygon','points="130,118 470,118 540,190 60,190"',0]],
redonda:[['ellipse','cx="300" cy="352" rx="160" ry="18"',-1],['ellipse','cx="300" cy="340" rx="95" ry="18"',.3],['rect','x="284" y="200" width="32" height="138" rx="4"',.38],['ellipse','cx="300" cy="188" rx="220" ry="70"',.22],['ellipse','cx="300" cy="170" rx="220" ry="70"',0]],
centro:[['ellipse','cx="300" cy="325" rx="255" ry="20"',-1],['rect','x="120" y="220" width="18" height="85" rx="3"',.45],['rect','x="462" y="220" width="18" height="85" rx="3"',.45],['rect','x="80" y="240" width="22" height="80" rx="3"',.3],['rect','x="498" y="240" width="22" height="80" rx="3"',.3],['polygon','points="55,235 545,235 545,258 55,258"',.22],['polygon','points="110,185 490,185 545,235 55,235"',0]]};
var st={m:'jantar',p:0,c:4};
function el(id){return document.getElementById(id)}
function defs(g,h){return '<defs><pattern id="'+g+'" width="160" height="40" patternUnits="userSpaceOnUse"><rect width="160" height="40" fill="#d9b48a"/><path d="M0 8 Q40 2 80 9 T160 8 M0 20 Q50 14 90 22 T160 19 M0 31 Q30 27 70 33 T160 30" stroke="#b78a5c" stroke-width="1.6" fill="none" opacity=".7"/><path d="M0 14 Q60 10 120 16 T160 14 M0 37 Q60 34 160 38" stroke="#c99b6c" stroke-width="1" fill="none" opacity=".8"/></pattern><linearGradient id="'+h+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'}
function svg(m,f,k){var g='g'+k,h='h'+k,o='<svg viewBox="0 0 600 400" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+(f?'Mesa com acabamento '+f[0]:'Mesa em madeira crua')+'">'+defs(g,h);
S[m].forEach(function(p){var b='<'+p[0]+' '+p[1];
if(p[2]<0){o+=b+' fill="#000" opacity=".13"/>';return}
o+=b+' fill="url(#'+g+')"/>';
if(f)o+=b+' fill="'+f[2]+'" opacity="'+f[3]+'" style="mix-blend-mode:'+(f[5]==='n'?'normal':'multiply')+'"/>';
if(p[2]>0)o+=b+' fill="#2a1a0c" opacity="'+p[2]+'"/>';
else if(f)o+=b+' fill="url(#'+h+')" opacity="'+(f[4]?1:.35)+'"/>'});
return o+'</svg>'}
function mk(html,fn,cls){var b=document.createElement('button');b.type='button';if(cls)b.className=cls;b.innerHTML=html;b.onclick=fn;return b}
function press(id,i){Array.prototype.forEach.call(el(id).children,function(b,j){b.setAttribute('aria-pressed',j===i?'true':'false')})}
function buildColors(){var C=el('colors');C.innerHTML='';PRODUCTS[st.p].colors.forEach(function(c,i){C.appendChild(mk('<img src="'+U+c[1]+'-300x300.webp" alt="" loading="lazy" width="80" height="80"><span>'+c[0]+'</span>',function(){st.c=i;update()}))})}
function update(){var p=PRODUCTS[st.p],c=p.colors[st.c];
press('models',MODELS.map(function(x){return x.id}).indexOf(st.m));press('products',st.p);press('colors',st.c);
el('before').innerHTML=svg(st.m,null,'b');
var a=el('after');a.innerHTML=svg(st.m,c,'a');a.classList.remove('fade');void a.offsetWidth;a.classList.add('fade');
el('lblR').textContent=c[0];el('pimg').src=p.img;el('pimg').alt=p.n;el('pname').textContent=p.n+' — '+c[0];el('pdesc').textContent=p.d;el('plink').href=p.url}
MODELS.forEach(function(x){el('models').appendChild(mk(x.n,function(){st.m=x.id;update()},'opt'))});
PRODUCTS.forEach(function(x,i){el('products').appendChild(mk('<img src="'+x.img+'" alt="" width="48" height="48">'+x.n,function(){if(st.p!==i){st.p=i;st.c=0;buildColors()}update()},'opt'))});
buildColors();update();
function setCmp(v){v=Math.max(0,Math.min(100,v));el('cmp').value=v;el('after').style.clipPath='inset(0 0 0 '+v+'%)';el('handle').style.left=v+'%'}
el('cmp').addEventListener('input',function(){setCmp(+this.value)});
var stg=el('stage'),drag=false;
function pos(e){var r=stg.getBoundingClientRect();setCmp((e.clientX-r.left)/r.width*100)}
stg.addEventListener('pointerdown',function(e){drag=true;try{stg.setPointerCapture(e.pointerId)}catch(x){}pos(e)});
stg.addEventListener('pointermove',function(e){if(drag)pos(e)});
stg.addEventListener('pointerup',function(){drag=false});
stg.addEventListener('pointercancel',function(){drag=false});
</script>
</body>
</html>`;

const HEADERS = {
  'content-type': 'text/html; charset=utf-8',
  'cache-control': 'public, max-age=300',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'content-security-policy': "default-src 'none'; img-src 'self' https://montana.com.br data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
};

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/health') {
      return new Response(JSON.stringify({ ok: true, app: 'laboratorio-montana', version: '1.0.0' }), { headers: { 'content-type': 'application/json; charset=utf-8' } });
    }
    if (url.pathname !== '/' && url.pathname !== '/index.html') {
      return new Response('Página não encontrada', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
    }
    return new Response(HTML, { headers: HEADERS });
  }
};
