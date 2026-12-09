/* ============ دارة — التطبيق ============ */
(function(){
'use strict';
const D = window.DEVICES, T = window.TARIFF, AP = window.APPLIANCES, CMP = window.COMPARE, SRC = window.SOURCES, DIAG = window.DIAG;
const ORDER = ['kettle','ac','vac','led','mot'];
const $ = (s,r)=> (r||document).querySelector(s);
const $$ = (s,r)=> Array.from((r||document).querySelectorAll(s));
const nf = (n,d)=> (isFinite(n)? Number(n).toFixed(d===undefined?1:d) : '—');

/* ---------- tiny persistence (للعجلات بس) ---------- */
const PKEY = 'dara.v1';
let P = (()=>{ try{ const r=localStorage.getItem(PKEY); if(r) return JSON.parse(r); }catch(e){} return {lab:{}}; })();
function saveP(){ try{ localStorage.setItem(PKEY, JSON.stringify(P)); }catch(e){} }
function labP(id){ P.lab[id] = P.lab[id] || {faults:{}, challenge:false}; return P.lab[id]; }

/* ---------- icons ---------- */
const ICONS = {
 kettle:`<svg viewBox="0 0 120 90"><path d="M32 26h56v44a10 10 0 0 1-10 10H42a10 10 0 0 1-10-10z" fill="rgba(255,138,61,.12)" stroke="#ff8a3d" stroke-width="2.5"/><path d="M88 38c10 4 10 26 0 30" fill="none" stroke="#ff8a3d" stroke-width="3"/><rect x="50" y="18" width="20" height="9" rx="4" fill="none" stroke="#ff8a3d" stroke-width="2.5"/><path d="M44 58h32" stroke="#ff8a3d" stroke-width="2.5" stroke-linecap="round"/></svg>`,
 ac:`<svg viewBox="0 0 120 90"><rect x="14" y="26" width="92" height="30" rx="8" fill="rgba(79,157,255,.10)" stroke="#4f9dff" stroke-width="2.5"/><path d="M26 50c8 10 12 14 12 20M48 50c8 10 12 14 12 20M70 50c8 10 12 14 12 20" fill="none" stroke="#4f9dff" stroke-width="2.5" stroke-linecap="round"/></svg>`,
 vac:`<svg viewBox="0 0 120 90"><circle cx="62" cy="46" r="24" fill="rgba(255,194,71,.10)" stroke="#ffc247" stroke-width="2.5"/><path d="M62 30v32M46 46h32" stroke="#ffc247" stroke-width="2.5"/><path d="M40 64c-10 4-16 8-20 14" fill="none" stroke="#ffc247" stroke-width="2.5" stroke-linecap="round"/></svg>`,
 led:`<svg viewBox="0 0 120 90"><path d="M40 48c-6-8-6-20 4-26 8-5 24-5 32 0 10 6 10 18 4 26" fill="rgba(255,224,138,.10)" stroke="#ffe08a" stroke-width="2.5"/><rect x="46" y="48" width="28" height="10" rx="3" fill="none" stroke="#ffe08a" stroke-width="2.5"/><path d="M50 58h20l-2 14H52z" fill="none" stroke="#ffe08a" stroke-width="2.5"/><path d="M60 8v10M32 22l8 6M88 22l-8 6" stroke="#ffe08a" stroke-width="2" stroke-linecap="round"/></svg>`,
 mot:`<svg viewBox="0 0 120 90"><circle cx="60" cy="45" r="30" fill="rgba(53,224,240,.08)" stroke="#35e0f0" stroke-width="2.5"/><circle cx="60" cy="45" r="13" fill="none" stroke="#35e0f0" stroke-width="2.5"/><path d="M60 32v26M47 45h26" stroke="#35e0f0" stroke-width="2.5"/><path d="M90 45h16" stroke="#35e0f0" stroke-width="3" stroke-linecap="round"/></svg>`
};

/* ---------- router ---------- */
function route(){
  const h = location.hash.replace(/^#\/?/,'');
  const parts = h.split('/').filter(Boolean);
  stopSim();
  window.scrollTo(0,0);
  if(parts[0]==='lab' && D[parts[1]]) return renderLab(parts[1], parts[2]);
  if(parts[0]==='bill') return renderBill();
  if(parts[0]==='compare') return renderCompare();
  if(parts[0]==='diag') return renderDiag();
  if(parts[0]==='sources') return renderSources();
  return renderHome();
}
window.addEventListener('hashchange', route);

function navHTML(active){
  const items = [['','المعمل'],['diag','شخّص عطل'],['bill','حاسبة الفاتورة'],['compare','قارن'],['sources','المصادر']];
  return `<div class="top"><div class="wrap row">
   <a class="brand" href="#/"><span class="logo"><svg viewBox="0 0 24 24" fill="none" stroke="#35e0f0" stroke-width="2" stroke-linecap="round"><path d="M4 12h4l3-7 3 14 3-7h3"/></svg></span>
   <span><b>دارة</b><span>الأجهزة من جوّه · معمل تفاعلي</span></span></a>
   <nav class="nav">${items.map(([k,l])=>`<a href="#/${k}" class="${active===k?'on':''}">${l}</a>`).join('')}</nav>
  </div></div>`;
}
function footHTML(){
  return `<footer><div class="wrap">
   <div class="row" style="justify-content:space-between"><span>دارة — معمل تفاعلي لطريقة عمل الأجهزة الكهربائية.</span>
   <a href="#/sources">الأرقام ومصادرها</a></div>
   <p style="margin:.6em 0 0;max-width:78ch">كل رقم على الشاشة محسوب من نموذج فيزيائي مبسّط مكتوبة افتراضاته في صفحة المصادر. تعريفة الكهرباء المطبقة: ${T.asOf}. القدرات المكتوبة على الأجهزة قدرات شائعة وقابلة للتعديل من لوحة التحكم — القيمة النهائية على لافتة جهازك.</p>
  </div></footer>`;
}
function toast(msg){
  let t = $('.toast'); if(!t){ t=document.createElement('div'); t.className='toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._h); t._h = setTimeout(()=>t.classList.remove('show'), 2600);
}

/* =====================================================================
   HOME
   ===================================================================== */
function renderHome(){
  document.body.innerHTML = navHTML('') + `
  <main class="wrap">
   <section class="hero">
    <span class="kicker"><span class="dot"></span> معمل تفاعلي · ${ORDER.length} أجهزة</span>
    <h1>افتح الجهاز اللي في بيتك.<br>من جوّه.</h1>
    <p class="lede">مش صفحة بتشرح. الجهاز نفسه هو الواجهة: شيل الغلاف، شوف كل جزء بيعمل إيه، شغّل الكهربا وشوف التيار ماشي، وبعدين خرّبه وشوف بعينك إيه اللي بيحصل.</p>
    <div class="wire"></div>
    <div class="row" style="margin-top:14px">
      <a class="btn primary" href="#/lab/kettle">افتح أول جهاز ⚡</a>
      <a class="btn" href="#/diag">جرّب تشخّص عطل</a>
      <a class="btn ghost" href="#/bill">احسب فاتورة جهازك</a>
    </div>
    <div class="stats">
      <div><b>5</b>أجهزة بمحاكاة حقيقية</div>
      <div><b>20</b>عطل تقدر تجرّبه</div>
      <div><b>0</b>رسومات ثابتة</div>
    </div>
   </section>

   <section class="sec" style="margin-top:26px">
    <div class="spread" style="margin-bottom:10px"><h2 style="margin:0">اختار جهاز وابدأ</h2><span class="mute" style="font-size:.82rem">كل جهاز ليه أعطاله وتحديه</span></div>
    <div class="dgrid">
      ${ORDER.map(id=>{ const d=D[id], p=labP(id);
        return `<a class="dcard" href="#/lab/${id}">
          <span class="go">افتح ←</span>
          <div class="art">${ICONS[id]}</div>
          <h3>${d.name}</h3>
          <div class="sub">${d.tagline}</div>
          <div class="row" style="margin-top:9px;gap:5px">
            ${p.challenge?'<span class="kicker ok" style="font-size:.62rem">تحدي مكتمل</span>':''}
            ${Object.keys(p.faults).length?`<span class="kicker warn" style="font-size:.62rem">${Object.keys(p.faults).length} عطل جرّبته</span>`:''}
          </div>
        </a>`;}).join('')}
    </div>
   </section>

   <section class="sec" style="margin-top:30px">
    <h2>إزاي بتشتغل</h2>
    <div class="dgrid">
      <div class="card"><div class="kicker">1</div><h3 style="margin-top:8px">افتح الغلاف</h3><p class="mute" style="font-size:.86rem;margin:0">الرسم بيتحول لمقطع: كل جزء جوّه الجهاز بيبقى ظاهر، وتقدر تضغط عليه يشرح نفسه.</p></div>
      <div class="card"><div class="kicker">2</div><h3 style="margin-top:8px">شغّل وشوف</h3><p class="mute" style="font-size:.86rem;margin:0">التيار بيمشي في مساره، والقياسات بتتغير، والمعادلة بتتحسب قدامك بالأرقام الحقيقية.</p></div>
      <div class="card"><div class="kicker">3</div><h3 style="margin-top:8px">خرّبها</h3><p class="mute" style="font-size:.86rem;margin:0">شيل الترموستات، اقفل المروحة، سدّ الفلتر. الجهاز بيتصرف زي الحقيقي، وبيقولك ليه.</p></div>
    </div>
   </section>

   <section class="sec" style="margin-top:30px">
    <h2>أدوات</h2>
    <div class="dgrid">
      <a class="dcard" href="#/bill"><h3>حاسبة الفاتورة</h3><div class="sub">اختار أجهزتك وساعاتها، وشوف كيلوواط/ساعة وجنيه بالشرائح المصرية الحالية.</div></a>
      <a class="dcard" href="#/compare"><h3>قارن</h3><div class="sub">LED ضد العادية، وإنفرتر ضد عادي — بأرقام مش بكلام.</div></a>
      <a class="dcard" href="#/diag"><h3>شخّص عطل</h3><div class="sub">جهاز مش شغال. أربع أسباب، واحد صح. وبعدها تجرّبه بنفسك.</div></a>
    </div>
   </section>
   ${footHTML()}
  </main>`;
}

/* =====================================================================
   LAB
   ===================================================================== */
let sim = null;

const FAULT_IMPL = {
 'kettle.thermo':{ap:s=>s.f.thermo=true, cl:s=>s.f.thermo=false, on:s=>!!s.f.thermo},
 'kettle.scale':{ap:s=>s.f.scale=true, cl:s=>s.f.scale=false, on:s=>!!s.f.scale},
 'kettle.dry':{ap:s=>{s.f.dry=true; s.m=0; s.T=Math.max(s.T,95);}, cl:s=>{s.f.dry=false; s.m=1.5; s.T=25; s.Tel=25;}, on:s=>!!s.f.dry},
 'kettle.lowV':{ap:s=>{s.V=110;}, cl:s=>{s.V=220;}, on:s=>s.V<200},
 'ac.thermoGone':{ap:s=>s.f.thermoGone=true, cl:s=>s.f.thermoGone=false, on:s=>!!s.f.thermoGone},
 'ac.fanOut':{ap:s=>s.f.fanOut=true, cl:s=>s.f.fanOut=false, on:s=>!!s.f.fanOut},
 'ac.filter':{ap:s=>s.f.filter=true, cl:s=>s.f.filter=false, on:s=>!!s.f.filter},
 'ac.gas':{ap:s=>s.f.gas=true, cl:s=>s.f.gas=false, on:s=>!!s.f.gas},
 'vac.fan':{ap:s=>s.f.fan=true, cl:s=>s.f.fan=false, on:s=>!!s.f.fan},
 'vac.hose':{ap:s=>s.f.hose=true, cl:s=>s.f.hose=false, on:s=>!!s.f.hose},
 'vac.head':{ap:s=>s.f.head=true, cl:s=>s.f.head=false, on:s=>!!s.f.head},
 'vac.flt':{ap:s=>{s.flt='clog';}, cl:s=>{s.flt='clean';}, on:s=>s.flt==='clog'},
 'led.noSink':{ap:s=>{s.sinkOn=false;}, cl:s=>{s.sinkOn=true;}, on:s=>!s.sinkOn},
 'led.over':{ap:s=>s.f.over=true, cl:s=>s.f.over=false, on:s=>!!s.f.over},
 'led.cheap':{ap:s=>s.f.cheap=true, cl:s=>s.f.cheap=false, on:s=>!!s.f.cheap},
 'mot.jam':{ap:s=>s.f.jam=true, cl:s=>s.f.jam=false, on:s=>!!s.f.jam},
 'mot.bearing':{ap:s=>s.f.bearing=true, cl:s=>s.f.bearing=false, on:s=>!!s.f.bearing},
 'mot.fanBlock':{ap:s=>s.f.fanBlock=true, cl:s=>s.f.fanBlock=false, on:s=>!!s.f.fanBlock},
 'mot.lowV':{ap:s=>{s.V=100;}, cl:s=>{s.V=220;}, on:s=>s.V<150}
};

function renderLab(id, faultId){
  const dev = D[id], p = labP(id);
  const s = {}; dev.init(s); s.on = true; s.breaker = true;
  const hist = {}; dev.chart.series.forEach(x=>hist[x.key]=[]);
  sim = {dev, s, hist, el:null, raf:null, last:0, acc:0, histAcc:0};

  document.body.innerHTML = navHTML('') + `
  <main class="wrap">
   <div class="row" style="margin:14px 0 2px;font-size:.82rem">
     <a href="#/" class="mute">المعمل</a><span class="mute">/</span><span>${dev.name}</span>
   </div>
   <header class="unithead">
     <div class="unum" style="width:auto;padding:0 13px;font-size:.86rem">${dev.pnom}</div>
     <div style="flex:1;min-width:200px">
       <h1 style="font-size:clamp(1.35rem,1rem+1.3vw,1.95rem);margin-bottom:.1em">${dev.name}</h1>
       <p class="mute" style="margin:0;font-size:.92rem">${dev.tagline}</p>
     </div>
   </header>

   <div class="wb">
    <div class="stage-wrap">
      <div class="stage" id="stage">
        <div class="toolbar">
          <button class="chip" id="btn-open" aria-pressed="false">🔧 افتح الغلاف</button>
          <button class="chip" id="btn-cur" aria-pressed="true">⚡ شوف الكهربا</button>
          <button class="chip" id="btn-reset">⟲ إعادة ضبط</button>
        </div>
        ${dev.art}
        <div class="readout" id="readout"></div>
      </div>
      <div class="card pad-s" id="partcard" style="margin-top:10px;min-height:92px">
        <div class="mute" style="font-size:.86rem">اضغط «افتح الغلاف» بعدين اضغط على أي جزء جوّه الرسم — أو اختار من القائمة تحت.</div>
      </div>
      <div class="row" id="partchips" style="margin-top:8px;gap:5px"></div>
    </div>

    <div class="stack">
      <div class="card">
        <div class="spread" style="margin-bottom:10px">
          <h3 style="margin:0">لوحة التحكم</h3>
          <label class="switch"><input type="checkbox" id="power" checked><span class="track"></span><span class="txt" id="powerTxt">شغال</span></label>
        </div>
        <div id="controls"></div>
      </div>

      <div class="card">
        <h3>القياسات الحية</h3>
        <div class="metrics" id="metrics"></div>
        <div class="formula" style="margin-top:12px" id="formula"></div>
      </div>

      <div class="card">
        <div class="spread" style="margin-bottom:8px"><h3 style="margin:0">${dev.chart.title}</h3><span class="mute" style="font-size:.72rem">من أول التشغيل</span></div>
        <div class="chart" id="chart"><div class="lg">${dev.chart.series.map(x=>`<span><i style="background:${x.color}"></i>${x.label}</span>`).join('')}</div><svg viewBox="0 0 300 100" preserveAspectRatio="none"><g id="grid"></g><g id="lines"></g></svg></div>
      </div>

      <div class="card">
        <div class="spread"><h3 style="margin:0">جرّب تخربها</h3><span class="kicker warn" id="faultCount" style="font-size:.64rem">0/${dev.faults.length}</span></div>
        <p class="mute" style="font-size:.84rem;margin:.3em 0 .8em">شغّل عطل وشوف أثره في القياسات. كل عطل ليه تفسير فيزيائي.</p>
        <div class="fgrid" id="faults"></div>
        <div class="falert" id="falert"></div>
      </div>

      <div class="card" id="challengeCard">
        <div class="spread"><h3 style="margin:0">${dev.challenge.title}</h3><span class="kicker warn" id="chState">مفتوح</span></div>
        <p class="mute" style="font-size:.85rem;margin:.3em 0 .6em">${dev.challenge.desc}</p>
        <div class="bar"><i id="chBar" style="width:0%"></i></div>
      </div>

      <div class="card pad-s">
        <div class="row" style="justify-content:space-between">
          <span class="mute" style="font-size:.82rem">جرّب جهاز تاني؟</span>
          <div class="row" style="gap:5px">${ORDER.filter(x=>x!==id).map(x=>`<a class="chip" href="#/lab/${x}" style="font-size:.74rem">${D[x].name}</a>`).join('')}</div>
        </div>
      </div>
    </div>
   </div>
   ${footHTML()}
  </main>`;

  sim.el = $('#stage');
  buildControls(dev, s);
  buildFaults(dev, s, id);
  bindStage(dev, s, id);
  renderParts(dev, s);
  syncPower(s);
  updateMetrics();
  drawChart();
  if(faultId) applyFaultByName(dev, s, id, faultId);
  startSim();
}

function syncPower(s){
  const el = $('#power'); if(el) el.checked = !!s.on;
  const t = $('#powerTxt'); if(t) t.textContent = s.on? 'شغال' : 'واقف';
}

function buildControls(dev, s){
  const box = $('#controls');
  box.innerHTML = dev.controls.map(c=>{
    if(c.type==='range'){
      return `<div class="ctl" data-c="${c.id}">
        <div class="lbl"><span>${c.label}</span><b><span class="cv">${s[c.id]}</span> ${c.unit||''}</b></div>
        <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${s[c.id]}" data-id="${c.id}">
      </div>`;
    }
    if(c.type==='select'){
      return `<div class="ctl" data-c="${c.id}">
        <div class="lbl"><span>${c.label}</span></div>
        <div class="seg" data-id="${c.id}">${c.opts.map(o=>`<button data-v="${o.v}" class="${String(s[c.id])===String(o.v)?'on':''}">${o.l}</button>`).join('')}</div>
      </div>`;
    }
    if(c.type==='toggle'){
      return `<div class="ctl" data-c="${c.id}"><label class="switch"><input type="checkbox" data-id="${c.id}" ${s[c.id]?'checked':''}><span class="track"></span><span class="txt">${c.label}</span></label></div>`;
    }
    return '';
  }).join('');
  $$('#controls input[type=range]').forEach(inp=>{
    const paint = ()=>{ const pct=(inp.value-inp.min)/(inp.max-inp.min)*100; inp.style.setProperty('--p', pct+'%'); };
    paint();
    inp.addEventListener('input', ()=>{
      s[inp.dataset.id] = +inp.value;
      const lab = inp.closest('.ctl').querySelector('.cv'); if(lab) lab.textContent = inp.value;
      paint();
      if(inp.dataset.id==='m') s.cut = false;
    });
  });
  $$('#controls input[type=checkbox]').forEach(inp=>{
    inp.addEventListener('change', ()=>{ s[inp.dataset.id] = inp.checked; });
  });
  $$('#controls .seg').forEach(seg=>{
    seg.addEventListener('click', e=>{
      const b = e.target.closest('button'); if(!b) return;
      const id = seg.dataset.id, c = dev.controls.find(x=>x.id===id);
      const o = c.opts.find(o=>String(o.v)===b.dataset.v);
      s[id] = o.v;
      $$('button',seg).forEach(x=>x.classList.toggle('on', x===b));
      if(id==='type'){ /* keep power range sane */ }
    });
  });
}
function syncControls(dev, s){
  dev.controls.forEach(c=>{
    const wrap = $(`#controls [data-c="${c.id}"]`); if(!wrap) return;
    if(c.type==='range'){
      const inp = $('input[type=range]', wrap); if(!inp) return;
      inp.value = s[c.id];
      const pct=(inp.value-inp.min)/(inp.max-inp.min)*100; inp.style.setProperty('--p', pct+'%');
      const lab = $('.cv', wrap); if(lab) lab.textContent = Math.round(s[c.id]*10)/10;
    }
    if(c.type==='select') $$('button', wrap).forEach(b=>b.classList.toggle('on', String(b.dataset.v)===String(s[c.id])));
    if(c.type==='toggle'){ const inp=$('input[type=checkbox]',wrap); if(inp) inp.checked = !!s[c.id]; }
  });
}

function buildFaults(dev, s, id){
  const box = $('#faults');
  box.innerHTML = dev.faults.map(f=>`<button class="fbtn" data-f="${f.id}"><span class="ic">${f.icon}</span><span>${f.label}</span></button>`).join('');
  const count = ()=>{
    const n = Object.keys(labP(id).faults).length;
    const el = $('#faultCount'); if(el) el.textContent = n+'/'+dev.faults.length;
  };
  count();
  box.addEventListener('click', e=>{
    const b = e.target.closest('[data-f]'); if(!b) return;
    const f = dev.faults.find(x=>x.id===b.dataset.f);
    toggleFault(dev, s, id, f, b);
  });
}
function toggleFault(dev, s, id, f, btn){
  const impl = FAULT_IMPL[id+'.'+f.id]; if(!impl) return;
  const active = impl.on(s);
  if(active) impl.cl(s); else impl.ap(s);
  const lp = labP(id); lp.faults[f.id] = true; saveP();
  if(btn) btn.classList.toggle('on', !active);
  syncControls(dev, s);
  const alert = $('#falert');
  const anyActive = dev.faults.filter(x=>FAULT_IMPL[id+'.'+x.id] && FAULT_IMPL[id+'.'+x.id].on(s));
  if(anyActive.length){
    alert.classList.add('show');
    alert.innerHTML = anyActive.map(x=>`<b>${x.icon} ${x.label}</b><span class="why">${x.on}<br><br><b style="color:#fff">ليه؟</b> ${x.why}</span>`).join('<hr class="hr">');
  } else alert.classList.remove('show');
  const el = $('#faultCount'); if(el) el.textContent = Object.keys(labP(id).faults).length+'/'+dev.faults.length;
}
function applyFaultByName(dev, s, id, fid){
  const f = dev.faults.find(x=>x.id===fid); if(!f) return;
  const impl = FAULT_IMPL[id+'.'+f.id]; if(!impl) return;
  if(!impl.on(s)) impl.ap(s);
  const lp = labP(id); lp.faults[f.id] = true; saveP();
  const btn = $(`#faults [data-f="${fid}"]`); if(btn) btn.classList.add('on');
  syncControls(dev, s);
  const alert = $('#falert');
  alert.classList.add('show');
  alert.innerHTML = `<b>${f.icon} ${f.label}</b><span class="why">${f.on}<br><br><b style="color:#fff">ليه؟</b> ${f.why}</span>`;
  const el = $('#faultCount'); if(el) el.textContent = Object.keys(labP(id).faults).length+'/'+dev.faults.length;
  toast('العطل شغال دلوقتي — شوف القياسات');
}

function renderParts(dev, s){
  const chips = $('#partchips');
  chips.innerHTML = dev.parts.map((p,i)=>`<button class="chip" data-p="${p.id}" style="font-size:.74rem">${i+1}. ${p.label.split('(')[0].trim()}</button>`).join('');
  chips.onclick = e=>{ const b = e.target.closest('[data-p]'); if(b) selectPart(dev, s, b.dataset.p); };
}
function selectPart(dev, s, pid){
  const p = dev.parts.find(x=>x.id===pid); if(!p) return;
  $('#partcard').innerHTML = `<div class="spread"><h3 style="margin:0;font-size:1rem">${p.label}</h3><span class="kicker" style="font-size:.62rem">جزء</span></div>
   <p style="margin:.45em 0 0;font-size:.87rem">${p.what}</p>
   <div class="callout" style="margin-top:8px;font-size:.83rem"><b>الفيزياء:</b> ${p.physics}</div>`;
  $$('.hot', sim.el).forEach(g=>g.classList.toggle('sel', g.dataset.part===pid));
  $$('#partchips [data-p]').forEach(b=>b.classList.toggle('on', b.dataset.p===pid));
  if(!sim.el.classList.contains('open')){
    sim.el.classList.add('open');
    const b = $('#btn-open'); b.setAttribute('aria-pressed','true'); b.textContent='🔧 اقفل الغلاف';
  }
}

function bindStage(dev, s, id){
  const stage = sim.el;
  $('#btn-open').addEventListener('click', e=>{
    const on = stage.classList.toggle('open');
    e.currentTarget.setAttribute('aria-pressed', on);
    e.currentTarget.textContent = on? '🔧 اقفل الغلاف' : '🔧 افتح الغلاف';
  });
  $('#btn-cur').addEventListener('click', e=>{
    const hide = !stage.classList.contains('hideflow');
    stage.classList.toggle('hideflow', hide);
    e.currentTarget.setAttribute('aria-pressed', !hide);
  });
  $('#btn-reset').addEventListener('click', ()=>{
    const was = s.on;
    dev.init(s); s.on = was; s.breaker = true;
    $$('#faults .fbtn').forEach(b=>b.classList.remove('on'));
    $('#falert').classList.remove('show');
    syncControls(dev, s); syncPower(s);
    Object.keys(sim.hist).forEach(k=>sim.hist[k]=[]);
    sim.histAcc = 0;
    drawChart();
    toast('رجّعنا الجهاز لحالته الأصلية');
  });
  $('#power').addEventListener('change', e=>{ s.on = e.target.checked; syncPower(s); });
  $$('.hot', stage).forEach(g=>{
    g.addEventListener('click', ()=> selectPart(dev, s, g.dataset.part));
  });
}

/* ---------- loop ---------- */
function startSim(){
  const step = (ts)=>{
    if(!sim) return;
    if(!sim.last) sim.last = ts;
    const dt = Math.min(0.25, (ts-sim.last)/1000);
    sim.last = ts;
    const {dev, s} = sim;
    try{ dev.step(s, dt); }catch(e){ console.warn(e); }
    sim.acc += dt;
    if(sim.acc > 0.2){ sim.acc = 0; updateMetrics(); }
    sim.histAcc += dt;
    if(sim.histAcc > 0.5){
      sim.histAcc = 0;
      dev.chart.series.forEach(x=>{
        const v = s[x.key]; if(v===undefined) return;
        sim.hist[x.key].push(v);
        if(sim.hist[x.key].length > 1200) sim.hist[x.key].shift();
      });
      drawChart();
      checkChallenge();
    }
    visual(dev, s);
    updateFlow(s);
    sim.raf = requestAnimationFrame(step);
  };
  sim.raf = requestAnimationFrame(step);
}
function stopSim(){ if(sim && sim.raf) cancelAnimationFrame(sim.raf); sim = null; }

function updateFlow(s){
  const live = s.on && s.breaker;
  const I = Math.abs(s.I || s.Pe || (live? (s.P||0)/220 : 0) || 0);
  const dur = live ? Math.max(0.2, Math.min(2.4, 14/Math.max(1, I))) : 0;
  $$('.flowpath', sim.el).forEach(p=>{ p.style.animationDuration = dur+'s'; });
  sim.el.classList.toggle('live', live);
}

function updateMetrics(){
  const {dev, s} = sim;
  const m = dev.metrics(s);
  $('#metrics').innerHTML = m.map(x=>`<div class="metric ${x.cls||''}"><div class="k">${x.k}</div><div class="v">${x.v}<span class="u">${x.u||''}</span></div></div>`).join('');
  const f = dev.formula(s);
  $('#formula').innerHTML = `<div class="eq">${f.eq}</div><div class="sub">${f.sub}</div><div class="res">${f.res}</div><div class="why">${f.why}</div>`;
  $('#readout').innerHTML = m.slice(0,3).map(x=>`<span class="ro">${x.k} <b>${x.v}</b><span class="u">${x.u||''}</span></span>`).join('');
}

function drawChart(){
  const {dev, hist} = sim, ch = dev.chart;
  const lines = $('#lines'), grid = $('#grid');
  const n = Math.max(0, ...ch.series.map(x=>hist[x.key].length));
  if(!n){ lines.innerHTML=''; grid.innerHTML=''; return; }
  grid.innerHTML = [25,50,75].map(y=>`<line x1="0" y1="${y}" x2="300" y2="${y}" stroke="rgba(150,185,220,.10)" stroke-width="1"/>`).join('');
  lines.innerHTML = ch.series.map(se=>{
    const arr = hist[se.key]; if(!arr.length) return '';
    const pts = arr.map((v,i)=>{
      const x = arr.length>1 ? (i/(arr.length-1))*300 : 0;
      const y = 100 - Math.max(0,Math.min(1,(v-ch.min)/(ch.max-ch.min)))*100;
      return x.toFixed(1)+','+y.toFixed(1);
    }).join(' ');
    return `<polyline points="${pts}" fill="none" stroke="${se.color}" stroke-width="1.8" stroke-linejoin="round"/>`;
  }).join('');
}

function checkChallenge(){
  const {dev, s} = sim, id = dev.id, lp = labP(id);
  let r; try{ r = dev.challenge.check(s); }catch(e){ return; }
  const bar = $('#chBar'); if(bar) bar.style.width = Math.round((r.prog||0)*100)+'%';
  if(r.ok && !lp.challenge){
    lp.challenge = true; saveP();
    const st = $('#chState'); st.textContent = 'تم ✓'; st.className = 'kicker ok';
    toast('تم التحدي ✓');
  }
}

/* ---------- visuals ---------- */
function visual(dev, s){
  const q = sel=> $(sel, sim.el);
  if(dev.id==='kettle'){
    const w = q('#k-water'), wt = q('#k-watertop'), el = q('#k-element'), gl = q('#k-heatglow'), st = q('#k-steam');
    if(w){ const frac = Math.max(0, Math.min(1, s.m/2)); const h = 182*frac; w.setAttribute('y', 344-h); w.setAttribute('height', h); if(wt) wt.setAttribute('cy', 344-h); }
    if(el) el.style.opacity = String(0.25 + Math.min(1, Math.max(0, (s.Tel-25)/200))*0.75);
    if(gl) gl.style.opacity = String(Math.min(1, Math.max(0,(s.Tel-60)/220)));
    if(st) st.style.opacity = s.T>=99? '1' : '.22';
  }
  if(dev.id==='ac'){
    const b = q('#a-blower'), c = q('#a-comp');
    if(b) b.style.animationDuration = (s.comp? '0.6s' : '0s');
    if(c) c.setAttribute('stroke', s.comp? '#ff8a3d' : '#4a6a83');
  }
  if(dev.id==='vac'){
    const im = q('#v-imp');
    if(im) im.style.animationDuration = (s.Pe>10 ? (0.9 - Math.min(.6, s.Pe/4000))+'s' : '0s');
    const on = s.Pe>10 && s.rel>0.05;
    ['v-d1','v-d2','v-d3'].forEach((idd,k)=>{
      const d = q('#'+idd); if(!d) return;
      const t = (performance.now()/1400 + k*0.33) % 1;
      d.setAttribute('cx', (118 + t*76).toFixed(1));
      d.setAttribute('cy', (300 - t*36 - k*6).toFixed(1));
      d.style.opacity = on ? String(1-t*0.55) : '0';
    });
  }
  if(dev.id==='led'){
    const eff = s.type==='led'?110:(s.type==='hal'?17:13.8);
    const on = s.on && s.breaker;
    const g = q('#l-glow'), rays = q('#l-rays'), chip = q('#l-chip');
    if(g) g.style.opacity = on? String(Math.min(1, s.P*eff/900)) : '0';
    if(rays) rays.style.opacity = on? String(Math.min(1, 0.2+s.P*eff/1200)) : '.06';
    if(chip) chip.setAttribute('fill', on? '#fff6cf' : '#5a6470');
  }
  if(dev.id==='mot'){
    const r = q('#m-rotor'), f = q('#m-fan');
    if(r) r.setAttribute('transform', `rotate(${s.theta.toFixed(1)} 300 210)`);
    if(f) f.setAttribute('transform', `rotate(${(s.theta*1.6).toFixed(1)} 530 210)`);
  }
}

/* =====================================================================
   BILL
   ===================================================================== */
const BILL = { items:{}, other:150, ready:false };
function billInit(){
  if(BILL.ready) return;
  AP.forEach(a=>{ BILL.items[a.id] = {on:['ac12','fridge','tv','led9','router'].includes(a.id), w:a.w, h:a.h}; });
  BILL.ready = true;
}
function billTotals(){
  let kwh = 0, rows = [];
  AP.forEach(a=>{
    const it = BILL.items[a.id]; if(!it.on) return;
    const k = it.w*it.h*30/1000;
    kwh += k; rows.push({name:a.name, k, w:it.w, h:it.h});
  });
  rows.sort((x,y)=>y.k-x.k);
  return {kwh, rows};
}
function renderBill(){
  billInit();
  document.body.innerHTML = navHTML('bill') + `
  <main class="wrap">
   <section class="hero" style="padding-bottom:0">
    <span class="kicker"><span class="dot"></span> من الوات للجنيه</span>
    <h1 style="font-size:clamp(1.5rem,1.1rem+1.6vw,2.3rem)">حاسبة الفاتورة</h1>
    <p class="lede" style="font-size:1rem">اختار أجهزتك، عدّل القدرة والساعات، وشوف الاستهلاك بالكيلوواط/ساعة وقيمته بالشرائح المصرية الحالية. الأرقام بتتحدث وأنت بتغيّر.</p>
   </section>

   <div class="wb" style="margin-top:18px">
    <div class="stack">
      <div class="card">
        <div class="spread" style="margin-bottom:8px"><h3 style="margin:0">أجهزتك</h3><span class="mute" style="font-size:.74rem">القدرة بالوات · الساعات يوميًا</span></div>
        <div id="apList"></div>
      </div>
      <div class="card">
        <div class="lbl" style="display:flex;justify-content:space-between;font-size:.86rem"><span>استهلاك باقي البيت (شهريًا)</span><b class="mono" style="color:var(--volt)"><span id="otherV">150</span> kWh</b></div>
        <input type="range" id="other" min="0" max="800" step="10" value="${BILL.other}">
        <p class="mute" style="font-size:.76rem;margin:.6em 0 0">الشريحة اللي بتقع فيها بتحدد سعر الكيلوواط. خلّي الرقم ده قريب من استهلاكك الحقيقي عشان الحساب يبقى واقعي.</p>
      </div>
    </div>
    <div class="stack" id="billOut"></div>
   </div>
   ${footHTML()}
  </main>`;

  const list = $('#apList');
  list.innerHTML = AP.map(a=>{
    const it = BILL.items[a.id];
    return `<div class="aprow" data-a="${a.id}" style="display:grid;grid-template-columns:auto 1fr 72px 62px;gap:8px;align-items:center;padding:7px 0;border-bottom:1px solid var(--line)">
      <input type="checkbox" ${it.on?'checked':''} data-k="on" style="width:17px;height:17px;accent-color:#35e0f0">
      <span style="font-size:.87rem">${a.name}${a.note?`<span class="mute" style="font-size:.7rem"> · ${a.note}</span>`:''}</span>
      <input type="number" value="${it.w}" data-k="w" min="1" max="6000" step="10" style="width:100%;background:#060a0f;border:1px solid var(--line);color:var(--txt);border-radius:8px;padding:5px 7px;font-family:var(--mono);font-size:.8rem">
      <input type="number" value="${it.h}" data-k="h" min="0" max="24" step="0.5" style="width:100%;background:#060a0f;border:1px solid var(--line);color:var(--txt);border-radius:8px;padding:5px 7px;font-family:var(--mono);font-size:.8rem">
    </div>`;
  }).join('');

  list.addEventListener('change', e=>{
    const row = e.target.closest('[data-a]'); if(!row) return;
    const it = BILL.items[row.dataset.a], k = e.target.dataset.k;
    if(k==='on') it.on = e.target.checked;
    else it[k] = Math.max(0, +e.target.value || 0);
    updateBill();
  });
  const oth = $('#other');
  const paint = ()=>{ oth.style.setProperty('--p', (oth.value/800*100)+'%'); };
  paint();
  oth.addEventListener('input', ()=>{ BILL.other = +oth.value; $('#otherV').textContent = oth.value; paint(); updateBill(); });
  updateBill();
}
function updateBill(){
  const {kwh, rows} = billTotals();
  const totalK = kwh + BILL.other;
  const bill = T.compute(totalK);
  const base = T.compute(BILL.other);
  const marginal = bill.total - base.total;
  const max = Math.max(1, ...rows.map(r=>r.k));
  $('#billOut').innerHTML = `
   <div class="card">
    <div class="metrics" style="grid-template-columns:1fr 1fr">
      <div class="metric volt"><div class="k">أجهزتك شهريًا</div><div class="v">${nf(kwh,0)}<span class="u">kWh</span></div></div>
      <div class="metric"><div class="k">إجمالي البيت</div><div class="v">${nf(totalK,0)}<span class="u">kWh</span></div></div>
      <div class="metric warn"><div class="k">قيمة الاستهلاك</div><div class="v">${nf(bill.energy,0)}<span class="u">جنيه</span></div></div>
      <div class="metric good"><div class="k">الإجمالي + خدمة العملاء</div><div class="v">${nf(bill.total,0)}<span class="u">جنيه</span></div></div>
    </div>
    <div class="callout" style="margin-top:11px;font-size:.85rem">أجهزتك لوحدها بتضيف حوالي <b>${nf(marginal,0)} جنيه</b> على الفاتورة (الفرق بين فاتورتك بالكامل وبمن غيرها)، ومقابل خدمة العملاء في شريحتك <b>${nf(bill.fee,0)} جنيه</b>.</div>
   </div>

   <div class="card">
    <h3>تفصيل الشرائح</h3>
    ${bill.top
      ? `<div class="callout bad" style="font-size:.85rem">استهلاكك فوق 1000 kWh، فالشريحة السابعة بتحسب الاستهلاك كله من الصفر بسعر 2.89 جنيه/كيلوواط ساعة.</div>`
      : `<table class="tbl"><thead><tr><th>الشريحة</th><th>كيلوواط/ساعة</th><th>السعر</th><th>القيمة</th></tr></thead><tbody>
        ${bill.parts.map(p=>`<tr><td>${p.from}–${p.to}</td><td class="n">${nf(p.kwh,0)}</td><td class="n">${p.price.toFixed(2)}</td><td class="n">${nf(p.cost,0)}</td></tr>`).join('')}
        <tr><td colspan="3" style="font-weight:700">مقابل خدمة العملاء</td><td class="n">${nf(bill.fee,0)}</td></tr>
        <tr><td colspan="3" style="font-weight:700;color:var(--volt)">الإجمالي</td><td class="n hi">${nf(bill.total,0)}</td></tr>
        </tbody></table>`}
    <p class="mute" style="font-size:.74rem;margin:.7em 0 0">التعريفة المطبقة: فاتورة أغسطس 2026، استهلاك يوليو 2026. الشريحة الأولى 68 قرش، والتانية 87 قرش، والتالتة 1.06 جنيه، والرابعة 1.74، والخامسة 2.18، والسادسة 2.35، والسابعة 2.89 جنيه. <a href="#/sources">المصادر</a></p>
   </div>

   <div class="card">
    <h3>أكبر بند عندك</h3>
    ${rows.length? rows.slice(0,6).map(r=>`
      <div style="margin-bottom:9px">
        <div class="spread" style="font-size:.82rem"><span>${r.name}</span><span class="mono">${nf(r.k,1)} kWh</span></div>
        <div class="bar" style="margin-top:4px"><i style="width:${(r.k/max*100).toFixed(0)}%"></i></div>
      </div>`).join('') : '<p class="mute" style="font-size:.85rem">اختار جهاز من القائمة فوق.</p>'}
   </div>`;
}

/* =====================================================================
   COMPARE
   ===================================================================== */
function renderCompare(){
  document.body.innerHTML = navHTML('compare') + `
  <main class="wrap">
   <section class="hero" style="padding-bottom:0">
    <span class="kicker"><span class="dot"></span> نفس الشغل، استهلاك مختلف</span>
    <h1 style="font-size:clamp(1.5rem,1.1rem+1.6vw,2.3rem)">قارن</h1>
    <p class="lede" style="font-size:1rem">مش كل جهاز أغلى في الشراء أغلى في التشغيل. الحرّك الأرقام وشوف النتيجة على 10 سنين.</p>
   </section>

   <div class="stack" style="margin-top:18px">
    <div class="card">
      <h3>اللمبات: نفس الإضاءة تقريبًا</h3>
      <div class="row" style="gap:14px;margin-bottom:12px">
        <div style="flex:1;min-width:180px">
          <div class="lbl" style="font-size:.82rem;display:flex;justify-content:space-between"><span>ساعات التشغيل يوميًا</span><b class="mono" id="bhV">5</b></div>
          <input type="range" id="bh" min="1" max="12" step="1" value="5">
        </div>
        <div style="flex:1;min-width:180px">
          <div class="lbl" style="font-size:.82rem;display:flex;justify-content:space-between"><span>سعر الكيلوواط/ساعة</span><b class="mono" id="bpV">1.06</b></div>
          <input type="range" id="bp" min="0.68" max="2.89" step="0.01" value="1.06">
        </div>
      </div>
      <div id="bulbOut"></div>
    </div>

    <div class="card">
      <h3>التكييف: إنفرتر ضد عادي</h3>
      <div class="row" style="gap:14px;margin-bottom:12px">
        <div style="flex:1;min-width:180px">
          <div class="lbl" style="font-size:.82rem;display:flex;justify-content:space-between"><span>ساعات التشغيل يوميًا</span><b class="mono" id="ahV">6</b></div>
          <input type="range" id="ah" min="1" max="18" step="1" value="6">
        </div>
        <div style="flex:1;min-width:180px">
          <div class="lbl" style="font-size:.82rem;display:flex;justify-content:space-between"><span>قدرة التبريد المطلوبة</span><b class="mono" id="abV">12000 BTU</b></div>
          <input type="range" id="ab" min="9000" max="24000" step="3000" value="12000">
        </div>
      </div>
      <div id="acOut"></div>
    </div>
   </div>
   ${footHTML()}
  </main>`;

  const bh = $('#bh'), bp = $('#bp'), ah = $('#ah'), ab = $('#ab');
  const paint = (inp)=>{ inp.style.setProperty('--p', ((inp.value-inp.min)/(inp.max-inp.min)*100)+'%'); };
  [bh,bp,ah,ab].forEach(inp=>{ paint(inp); inp.addEventListener('input', ()=>{ paint(inp); updateCompare(); }); });
  updateCompare();
}
function updateCompare(){
  const bh = +$('#bh').value, bp = +$('#bp').value, ah = +$('#ah').value, ab = +$('#ab').value;
  $('#bhV').textContent = bh; $('#bpV').textContent = bp.toFixed(2);
  $('#ahV').textContent = ah; $('#abV').textContent = ab + ' BTU';

  const years = 10, hours = 365*years*bh;
  const rows = CMP.bulbs.map(b=>{
    const kwh = b.w*hours/1000;
    const ecost = kwh*bp;
    const bulbs = Math.ceil(hours/b.life);
    const bcost = bulbs*b.price;
    return {b, kwh, ecost, bulbs, bcost, total:ecost+bcost};
  });
  const minT = Math.min(...rows.map(r=>r.total));
  $('#bulbOut').innerHTML = `<table class="tbl"><thead><tr><th>اللمبة</th><th>وات</th><th>لومن</th><th>lm/W</th><th>عمرها</th><th>كهربا 10 سنين</th><th>لمبات محتاجة</th><th>إجمالي 10 سنين</th></tr></thead><tbody>
   ${rows.map(r=>`<tr style="${r.total===minT?'background:rgba(61,220,151,.07)':''}">
     <td style="font-weight:700;${r.total===minT?'color:var(--ok)':''}">${r.b.name}</td>
     <td class="n">${r.b.w}</td><td class="n">${r.b.lm}</td><td class="n">${nf(r.b.eff,0)}</td>
     <td class="n">${r.b.life>=1000?(r.b.life/1000)+'k':r.b.life}</td>
     <td class="n">${nf(r.kwh,0)} kWh<br><span class="mute">${nf(r.ecost,0)} ج</span></td>
     <td class="n">${r.bulbs}</td>
     <td class="n hi">${nf(r.total,0)} ج</td></tr>`).join('')}
  </tbody></table>
  <p class="mute" style="font-size:.75rem;margin:.7em 0 0">سعر اللمبة تقديري وقابل للتغيير في السوق؛ الكهربا محسوبة على ${bp.toFixed(2)} جنيه/كيلوواط ساعة. الكفاءات الضوئية من جدول الكفاءة الضوئية (تنجستن 230 فولت ≈ 13.8 lm/W، هالوجين ≈ 17، LED ≈ 110).</p>`;

  const qCool = ab*0.2931; // W
  const acRows = [{n:'عادي (كمبروسر ثابت)', cop:2.8},{n:'إنفرتر', cop:3.6}].map(x=>{
    const kwhDay = (qCool*x.cop===0?0: qCool/1000*ah/x.cop);
    const kwhYear = kwhDay*365;
    return {...x, kwhDay, kwhYear, cost:kwhYear*bp};
  });
  const save = (1 - acRows[1].kwhYear/acRows[0].kwhYear)*100;
  $('#acOut').innerHTML = `<table class="tbl"><thead><tr><th>النوع</th><th>COP</th><th>كهربا يوميًا</th><th>كهربا سنويًا</th><th>تكلفة سنوية</th></tr></thead><tbody>
   ${acRows.map((r,i)=>`<tr style="${i===1?'background:rgba(61,220,151,.07)':''}"><td style="font-weight:700">${r.n}</td><td class="n">${r.cop}</td>
     <td class="n">${nf(r.kwhDay,1)} kWh</td><td class="n">${nf(r.kwhYear,0)} kWh</td><td class="n ${i===1?'hi':''}">${nf(r.cost,0)} ج</td></tr>`).join('')}
  </tbody></table>
  <div class="callout" style="margin-top:11px;font-size:.86rem">الفرق هنا <b>${nf(save,0)}%</b> أقل كهربا للإنفرتر عند نفس التبريد. في الاستخدام الحقيقي بيتذكر توفير حوالي 20% في المتوسط، ودراسات ميدانية بتوصل من 11% لـ38% حسب الجو وطريقة الاستخدام.</div>`;
}

/* =====================================================================
   DIAG
   ===================================================================== */
let diagIdx = 0, diagScore = 0, diagDone = {};
function renderDiag(){
  document.body.innerHTML = navHTML('diag') + `
  <main class="wrap">
   <section class="hero" style="padding-bottom:0">
    <span class="kicker"><span class="dot"></span> ${DIAG.length} حالة</span>
    <h1 style="font-size:clamp(1.5rem,1.1rem+1.6vw,2.3rem)">شخّص العطل</h1>
    <p class="lede" style="font-size:1rem">جهاز مش شغال، أو مش شغال صح. عندك أربع أسباب — واحد بس هو الأقرب. وبعد ما تختار، تقدر تفتح الجهاز وتجرّب العطل بنفسك.</p>
   </section>
   <div class="card" id="diagCard" style="margin-top:18px"></div>
   <div class="row" style="margin-top:12px;justify-content:space-between">
     <button class="btn sm" id="dPrev">→ السابق</button>
     <span class="mute" style="font-size:.82rem" id="dCount"></span>
     <button class="btn sm primary" id="dNext">التالي ←</button>
   </div>
   ${footHTML()}
  </main>`;
  $('#dPrev').addEventListener('click', ()=>{ diagIdx = (diagIdx-1+DIAG.length)%DIAG.length; drawDiag(); });
  $('#dNext').addEventListener('click', ()=>{ diagIdx = (diagIdx+1)%DIAG.length; drawDiag(); });
  drawDiag();
}
function drawDiag(){
  const sc = DIAG[diagIdx], dev = D[sc.dev];
  $('#dCount').textContent = (diagIdx+1)+' / '+DIAG.length;
  const card = $('#diagCard');
  card.innerHTML = `
    <div class="row" style="gap:8px;margin-bottom:10px">
      <span class="kicker">${dev.name}</span>
      ${diagDone[diagIdx]!==undefined? `<span class="kicker ${diagDone[diagIdx]?'ok':'warn'}">${diagDone[diagIdx]?'صح':'غلط'}</span>`:''}
    </div>
    <p style="font-size:1rem;font-weight:600;line-height:1.75">${sc.sym}</p>
    <div class="opts" id="dOpts">${sc.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="k">${'أبجد'[i]}</span><span>${o}</span></button>`).join('')}</div>
    <div class="why-box" id="dWhy"><b>ليه؟</b> ${sc.why}</div>
    <div class="row" style="margin-top:12px" id="dGo"></div>`;
  const opts = $('#dOpts');
  const reveal = (pick)=>{
    $$('.opt', opts).forEach((b,i)=>{ b.classList.add('done'); if(i===sc.a) b.classList.add('right'); if(i===pick && pick!==sc.a) b.classList.add('wrong'); });
    $('#dWhy').classList.add('show');
    $('#dGo').innerHTML = `<a class="btn sm primary" href="#/lab/${sc.dev}/${sc.fault}">افتح ${dev.name} وجرّب العطل ده ⚡</a>`;
  };
  if(diagDone[diagIdx]!==undefined) reveal(-1);
  opts.addEventListener('click', e=>{
    const b = e.target.closest('.opt'); if(!b) return;
    if(diagDone[diagIdx]!==undefined) return;
    const pick = +b.dataset.i;
    diagDone[diagIdx] = (pick===sc.a);
    if(pick===sc.a) toast('تشخيص صح');
    reveal(pick);
    $('#dCount').textContent = (diagIdx+1)+' / '+DIAG.length;
    drawDiagBadge();
  });
  drawDiagBadge();
}
function drawDiagBadge(){
  const answered = Object.keys(diagDone).length;
  const right = Object.values(diagDone).filter(Boolean).length;
  const c = $('#dCount'); if(c) c.textContent = (diagIdx+1)+' / '+DIAG.length + (answered? `  ·  صح ${right} من ${answered}` : '');
}

/* =====================================================================
   SOURCES
   ===================================================================== */
function renderSources(){
  document.body.innerHTML = navHTML('sources') + `
  <main class="wrap">
   <section class="hero" style="padding-bottom:0">
    <span class="kicker"><span class="dot"></span> الشفافية</span>
    <h1 style="font-size:clamp(1.5rem,1.1rem+1.6vw,2.3rem)">الأرقام ومصادرها</h1>
    <p class="lede" style="font-size:1rem">كل رقم أو قانون في المنصة له مصدر أو معادلة مكتوبة. والنماذج داخل التجارب نماذج مبسّطة — افتراضاتها تحت.</p>
   </section>

   <div class="stack" style="margin-top:18px">
    <div class="card">
      <h3>افتراضات النماذج</h3>
      <ul class="mute" style="font-size:.87rem;line-height:1.9;padding-inline-start:18px;margin:0">
        <li><b style="color:var(--txt)">الغلاية:</b> حرارة نوعية للماء 4186 جول/كجم·كلفن، حرارة كامنة للتبخر 2.257 ميجاجول/كجم، كفاءة تسخين 90% (54% مع الكلس)، فصل حراري عند 240°C.</li>
        <li><b style="color:var(--txt)">المكيف:</b> سعة حرارية للغرفة 260 كيلوجول/كلفن، معامل انتقال حرارة كلي 180 وات/كلفن، حمل داخلي 200 وات، COP ثابت 2.8 للعادي و3.6 للإنفرتر، تجمّد المبخّر تحت 0.5°C.</li>
        <li><b style="color:var(--txt)">المكنسة:</b> منحنى مروحة ΔP = 22000 − 12.47×10⁶·Q²، مقاومة مسار حسب حالة الفلتر، حرارة الموتور بنموذج حراري من الدرجة الأولى (سعة 700 جول/كلفن).</li>
        <li><b style="color:var(--txt)">اللمبة:</b> كفاءة ضوئية 110 (LED) و17 (هالوجين) و13.8 (تنجستن) لومن/وات، مقاومة حرارية 7 أو 30 كلفن/وات، عمر LED = 25000×2^(−(T−70)/12) ساعة.</li>
        <li><b style="color:var(--txt)">الموتور:</b> مقاومة ملفات 18 أوم، ثابت موتور 1.15، عزم حمل أقصى 2.4 نيوتن·متر، حماية حرارية عند 145°C.</li>
      </ul>
      <div class="callout warn" style="margin-top:12px;font-size:.84rem">الأرقام واقعية في المدي، لكنها مش قياس لجهاز بعينه. النماذج بتوضح الاتجاه والسبب، مش بتحل محل بيانات اللافتة.</div>
    </div>

    <div class="card">
      <h3>المصادر</h3>
      <ol class="srcs" style="padding-inline-start:18px;margin:0">
        ${SRC.map(s=>`<li><a href="${s.u}" target="_blank" rel="noopener">${s.t}</a><br><span class="mute" style="font-size:.76rem">${s.n}</span></li>`).join('')}
      </ol>
    </div>
   </div>
   ${footHTML()}
  </main>`;
}

/* ---------- boot ---------- */
route();
})();
