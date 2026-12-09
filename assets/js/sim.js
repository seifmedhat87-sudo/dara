/* helpers مشتركة لكل نماذج الأجهزة */
const nf = (x,d)=> (isFinite(x)? Number(x).toFixed(d===undefined?1:d) : '—');
const clamp = (x,a,b)=> Math.max(a,Math.min(b,x));
/* ============ دارة — نماذج فيزيائية + رسوم الأجهزة ============ */
(function(){
'use strict';
const C_W = 4186, L_V = 2.257e6, BTU = 0.2931;

function clamp(x,a,b){return Math.max(a,Math.min(b,x));}
function nf(x,d){ if(!isFinite(x)) return '—'; return Number(x).toFixed(d===undefined?1:d); }

/* =====================================================================
   1) الغلاية الكهربائية
   ===================================================================== */
const KETTLE = {
  id:'kettle', name:'الغلاية الكهربائية', short:'سخان مقاومة',
  tagline:'كهربا تدخل مقاومة، تخرج حرارة في المية.',
  pnom:'2000 وات', accent:'--heat',
  concept:'تحويل الطاقة الكهربية إلى حرارة في مقاومة',
  art:`
<svg class="device" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مقطع في غلاية كهربائية">
 <defs>
  <linearGradient id="ksteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#33475a"/><stop offset=".45" stop-color="#1b2836"/><stop offset="1" stop-color="#0d151d"/></linearGradient>
  <linearGradient id="kwater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb6ff" stop-opacity=".65"/><stop offset="1" stop-color="#1d5aa8" stop-opacity=".9"/></linearGradient>
  <linearGradient id="kheat" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".25"/><stop offset=".5" stop-color="#ffb066"/><stop offset="1" stop-color="#ff8a3d" stop-opacity=".25"/></linearGradient>
  <radialGradient id="kglow"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".6"/><stop offset="1" stop-color="#ff8a3d" stop-opacity="0"/></radialGradient>
  <filter id="kblur"><feGaussianBlur stdDeviation="8"/></filter>
  <clipPath id="ktank"><path d="M214 164 L410 164 L416 326 Q417 344 396 344 L232 344 Q211 344 212 326 Z"/></clipPath>
 </defs>
 <g class="cover">
  <path d="M206 156 L418 156 L424 328 Q425 352 400 352 L228 352 Q203 352 204 328 Z" fill="url(#ksteel)" stroke="#5b7f9c" stroke-width="2.5"/>
  <path d="M236 156 q0 -24 26 -24 h100 q26 0 26 24" fill="#1e2c3a" stroke="#5b7f9c" stroke-width="2.5"/>
  <rect x="288" y="118" width="48" height="12" rx="6" fill="#2a3a49" stroke="#5b7f9c" stroke-width="2"/>
  <path d="M418 176 q36 -6 50 -32 l12 14 q-18 36 -58 44 z" fill="url(#ksteel)" stroke="#5b7f9c" stroke-width="2.5"/>
  <path d="M206 184 q-58 12 -58 76 q0 64 58 74" fill="none" stroke="#435f76" stroke-width="16" stroke-linecap="round"/>
  <path d="M206 184 q-58 12 -58 76 q0 64 58 74" fill="none" stroke="#22313f" stroke-width="7" stroke-linecap="round"/>
  <ellipse cx="314" cy="368" rx="126" ry="15" fill="#111c26" stroke="#5b7f9c" stroke-width="2"/>
 </g>
 <g class="inner">
  <path d="M214 164 L410 164 L416 326 Q417 344 396 344 L232 344 Q211 344 212 326 Z" fill="#0a1218" stroke="#31536b" stroke-width="1.5"/>
  <g clip-path="url(#ktank)">
   <rect id="k-water" x="205" y="222" width="220" height="126" fill="url(#kwater)"/>
   <ellipse id="k-watertop" cx="312" cy="222" rx="104" ry="7" fill="#8fc9ff" opacity=".6"/>
   <ellipse id="k-heatglow" cx="312" cy="332" rx="118" ry="26" fill="url(#kglow)" filter="url(#kblur)"/>
  </g>
  <path id="k-element" d="M232 330 q16 -14 32 0 q16 14 32 0 q16 -14 32 0 q16 14 32 0 q16 -14 32 0 q16 14 32 0"
        fill="none" stroke="url(#kheat)" stroke-width="9" stroke-linecap="round"/>
  <g id="k-thermo"><circle cx="384" cy="330" r="12" fill="#101a24" stroke="#7fb2cc" stroke-width="2"/>
   <path d="M384 322 v8" stroke="#7fb2cc" stroke-width="2"/><circle cx="384" cy="330" r="3" fill="#7fb2cc"/></g>
  <path d="M356 164 v-16 q0 -8 8 -8 h-152 q-10 0 -10 10 v18" fill="none" stroke="#6f9ab5" stroke-width="4" stroke-linejoin="round"/>
  <g id="k-steam"><rect x="356" y="140" width="26" height="14" rx="4" fill="#101a24" stroke="#7fb2cc" stroke-width="1.5"/></g>
  <g id="k-switch"><rect x="182" y="176" width="30" height="20" rx="5" fill="#101a24" stroke="#ffc247" stroke-width="2"/><path d="M188 186 h18" stroke="#ffc247" stroke-width="2.5" stroke-linecap="round"/></g>
  <rect x="238" y="352" width="152" height="12" rx="5" fill="#101a24" stroke="#5c829c" stroke-width="1.5"/>
  <circle cx="262" cy="358" r="3.6" fill="#d8e6f2"/><circle cx="314" cy="358" r="3.6" fill="#d8e6f2"/><circle cx="366" cy="358" r="3.6" fill="#d8e6f2"/>
 </g>
 <g class="flow">
  <path class="flowpath" d="M596 92 h-40 q-10 0 -10 10 v186 q0 16 -16 16 h-36" fill="none" stroke="#35e0f0" stroke-width="3" stroke-linecap="round" opacity=".95"/>
  <path class="flowpath" d="M596 132 h-24 q-8 0 -8 8 v176 q0 14 -14 14 h-30" fill="none" stroke="#4f9dff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <path d="M596 92 v40" stroke="#8fe9f5" stroke-width="3" opacity=".5"/>
 </g>
 <g class="cover"><rect x="586" y="76" width="30" height="72" rx="8" fill="#101a24" stroke="#5c829c" stroke-width="2"/>
  <circle cx="601" cy="96" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="601" cy="112" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="601" cy="128" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/></g>
 <g class="hot">
  <g data-part="element"><circle cx="312" cy="330" r="11" fill="#35e0f0" fill-opacity=".2" stroke="#35e0f0" stroke-width="2"/><text x="312" y="334" text-anchor="middle">1</text></g>
  <g data-part="thermo"><circle cx="384" cy="330" r="11" fill="#35e0f0" fill-opacity=".2" stroke="#35e0f0" stroke-width="2"/><text x="384" y="334" text-anchor="middle">2</text></g>
  <g data-part="steam"><circle cx="369" cy="147" r="11" fill="#35e0f0" fill-opacity=".2" stroke="#35e0f0" stroke-width="2"/><text x="369" y="151" text-anchor="middle">3</text></g>
  <g data-part="switch"><circle cx="197" cy="186" r="11" fill="#35e0f0" fill-opacity=".2" stroke="#35e0f0" stroke-width="2"/><text x="197" y="190" text-anchor="middle">4</text></g>
  <g data-part="base"><circle cx="314" cy="358" r="11" fill="#35e0f0" fill-opacity=".2" stroke="#35e0f0" stroke-width="2"/><text x="314" y="362" text-anchor="middle">5</text></g>
  <g data-part="water"><circle cx="250" cy="252" r="11" fill="#35e0f0" fill-opacity=".2" stroke="#35e0f0" stroke-width="2"/><text x="250" y="256" text-anchor="middle">6</text></g>
 </g>
</svg>`,
  parts:[
    {id:'element',label:'عنصر التسخين (المقاومة)',what:'سلك مقاوم عالي المقاومة ملفوف ومغلف في أنبوب معدني معزول.',physics:'مقاومته R ثابتة تقريبًا. القدرة P = V²/R. لو الجهد قل، القدرة تقل بمربع النسبة.'},
    {id:'thermo',label:'الترموستات (ثنائي المعدن)',what:'قرص من معدنين مختلفي التمدد. لما يسخن ينحني ويفصل التيار.',physics:'التمدد الحراري المختلف بين المعدنين يتحول إلى حركة ميكانيكية تقطع الدائرة.'},
    {id:'steam',label:'حساس البخار',what:'أنبوب بيوصّل البخار من فوق المية إلى المفتاح، فلما يغلي الماء يقفل الغلاية أوتوماتيك.',physics:'تصاعد البخار علامة على وصول الماء إلى 100°C عند الضغط الجوي.'},
    {id:'switch',label:'مفتاح التشغيل',what:'يغذي العنصر بالتيار ويفصل عند أمر الترموستات.',physics:'المفتاح بيحوّل الدائرة من مفتوحة (I=0) إلى مغلقة (I=V/R).'},
    {id:'base',label:'قاعدة التوصيل',what:'قاعدة دوّارة فيها أطراف الطور والمحايد والأرضي.',physics:'الأرضي بيوصّل هيكل الجهاز المعدني بالأرض عشان أي تسريب ما يكهرببش المستخدم.'},
    {id:'water',label:'الماء',what:'الوسط اللي بيستقبل الحرارة. كل كيلوجرام محتاج 4186 جول عشان ترتفع درجة واحدة.',physics:'Q = m·c·ΔT. عشان كده 1.5 لتر محتاجين ≈ 471 كيلوجول للوصول من 25 إلى 100°C.'}
  ],
  controls:[
    {id:'P',type:'range',label:'قدرة الغلاية',min:800,max:3000,step:100,unit:'وات',def:2000},
    {id:'m',type:'range',label:'كمية الماء',min:0,max:2,step:0.1,unit:'لتر',def:1.5},
    {id:'V',type:'range',label:'جهد الشبكة',min:110,max:240,step:5,unit:'فولت',def:220}
  ],
  init(s){
    s.P=2000; s.m=1.5; s.V=220; s.T=25; s.Tel=25; s.t=0; s.kwh=0; s.cut=false; s.dead=false; s.thermo=true;
    s.f={}; s.boiled=false; s.alert=null; s.Qin=0;
  },
  step(s,dt){
    const V = s.breaker ? s.V : 0;
    const R = 220*220/s.P;
    const live = s.on && s.breaker && !s.cut && !s.dead;
    const I = live ? V/R : 0;
    const Pe = live ? V*V/R : 0;
    const eff = 0.90 * (s.f.scale ? 0.60 : 1);
    const Q = Pe*eff*dt;
    s.kwh += Pe*dt/3.6e6;
    s.t += dt;
    if(live) s.Qin += Q;
    if(s.m > 0.002){
      if(s.T < 100){
        const need = s.m*C_W*(100-s.T);
        if(Q >= need){ s.T = 100; s.m = Math.max(0.002, s.m - (Q-need)/L_V); }
        else s.T += Q/(s.m*C_W);
      } else { s.m = Math.max(0.002, s.m - Q/L_V); }
      if(s.T >= 99.5) s.boiled = true;
      const h = 130, target = s.T + Pe/h;
      s.Tel += (target - s.Tel)*Math.min(1, dt*2.2);
    } else {
      const h = 9, amb = 30;
      s.Tel += (Pe - h*(s.Tel-amb))*dt/200;
      if(s.Tel > 240 && !s.dead){ s.dead = true; s.alert='fuse'; }
    }
    if(s.T >= 100 && s.thermo && !s.f.thermo && !s.cut) s.cut = true;
    if(s.Tel > 400) s.dead = true;
  },
  metrics(s){
    const R = 220*220/s.P, live = s.on && s.breaker && !s.cut && !s.dead;
    const I = live ? (s.breaker?s.V:0)/R : 0;
    return [
      {k:'حرارة الماء',v:nf(s.T,1),u:'°C',cls:s.T>=99?'hot':''},
      {k:'حرارة العنصر',v:nf(s.Tel,0),u:'°C',cls:s.Tel>200?'bad':(s.Tel>130?'warn':'')},
      {k:'التيار',v:nf(I,2),u:'A',cls:'volt'},
      {k:'القدرة',v:nf(live && s.breaker ? s.V*s.V/R : 0,0),u:'W'},
      {k:'الطاقة',v:nf(s.kwh,3),u:'kWh'},
      {k:'الزمن',v:Math.floor(s.t/60)+':'+String(Math.floor(s.t%60)).padStart(2,'0'),u:'د:ث'}
    ];
  },
  formula(s){
    const R = 220*220/s.P, V = s.breaker?s.V:0;
    const live = s.on && s.breaker && !s.cut && !s.dead;
    const P = live ? V*V/R : 0, I = live ? V/R : 0;
    return {eq:'P = V² / R', sub:'R = '+nf(R,1)+' Ω  ·  V = '+nf(V,0)+' V', res:'P = '+nf(P,0)+' W   |   I = P/V = '+nf(I,2)+' A',
      why:'المقاومة محسوبة من قدرة الغلاية: R = 220²/P. لو الجهد نزل لـ110 فولت، القدرة تبقى الربع تقريبًا.'};
  },
  chart:{title:'درجة الحرارة مع الزمن',series:[{key:'T',label:'الماء',color:'#ff8a3d'},{key:'Tel',label:'العنصر',color:'#ff5470'}],min:20,max:320,unit:'°C'},
  faults:[
    {id:'thermo',label:'الترموستات معلّق',icon:'🔥',on:'اقفل الترموستات على وضع التشغيل الدائم، فالغلاية ما تفصلش عند الغليان.',
     why:'المية هتغلي كلها وتتبخر، وبعدها العنصر هيسخن في الهوا لوحده. ده أشهر سبب لحرق الغلايات. الفيوز الحراري بيفصل عند ~240°C، ولو مش موجود العنصر بيتلف.'},
    {id:'scale',label:'ترسيب كلس على العنصر',icon:'🧱',on:'طبقة الكلس بتعزل العنصر عن الماء، فالحرارة تتأخر في الانتقال.',
     why:'الكفاءة تنزل من 90% لحوالي 54%، والوقت يطول، وحرارة العنصر تعلى أكتر من الماء.'},
    {id:'dry',label:'تشغيل بدون ماء',icon:'⚠️',on:'العنصر شغال والغلاية فاضية.',
     why:'مفيش وسط ياخد الحرارة، فكل القدرة بتتحول لرفع حرارة العنصر نفسه. خلال ثواني بيقرب من درجة انصهاره.'},
    {id:'lowV',label:'جهد منخفض (110 فولت)',icon:'🔌',on:'نفس الغلاية على شبكة 110 فولت.',
     why:'R ثابتة، فالقدرة = V²/R بتنزل للربع. الغلاية هتاخد وقت أطول بكتير لأن الطاقة الداخلة في الثانية بقت أقل.'}
  ],
  challenge:{title:'اغلي 1.5 لتر في أقل من 3:30',desc:'اضبط القدرة بحيث توصل من 25°C لـ100°C في أقل من 3 دقايق و30 ثانية، من غير ما تعطّل أي حماية.',
    check(s){ return {ok: s.boiled && s.t < 210 && !s.dead && !s.f.thermo && !s.f.dry, prog: s.boiled?1:Math.min(1,(s.T-25)/75)}; }},
  quiz:[
    {q:'غلاية 2000 وات على 220 فولت. جبتها معاك لبلد شبكتها 110 فولت. إيه اللي بيحصل؟',
     opts:['بتسخن أسرع لأن الجهد أقل','بتسخن بنفس السرعة','بتسخن أبطأ بكتير لأن القدرة بتنزل للربع','بتحرق الفيوز فورًا'],a:2,
     why:'المقاومة ثابتة، و P = V²/R. نص الجهد = ربع القدرة. عشان كده نفس الغلاية بتحتاج وقت أطول بكتير لو الجهد اتغير.'},
    {q:'سخّنت 1 كجم مية من 20°C لـ100°C. الطاقة اللازمة تقريبًا كام؟',
     opts:['33 كيلوجول','335 كيلوجول','4186 كيلوجول','2.26 ميجاجول'],a:1,
     why:'Q = m·c·ΔT = 1 × 4186 × 80 = 334,880 جول ≈ 335 كيلوجول. بغلاية 2000 وات وكفاءة 90% ده حوالي 3 دقايق.'},
    {q:'ليه الغلاية بتفصل أوتوماتيك عند الغليان مش عند درجة حرارة معينة للمية بس؟',
     opts:['لأن البخار بيدفع مفتاح ميكانيكي، والبخار مش بيظهر غير عند الغليان','لأن الماء بيقفل الدائرة','لأن التيار بيزيد عند الغليان','لأن الترموستات بيقيس لون الماء'],a:0,
     why:'حساس البخار بيستخدم تصاعد البخار كعلامة على الغليان، وده أدق من قياس حرارة المية نفسها اللي بتختلف مع الضغط الجوي.'}
  ]
};

/* =====================================================================
   2) المكيف
   ===================================================================== */
const AC = {
  id:'ac', name:'المكيف', short:'مضخة حرارة',
  tagline:'مش بيولّد برودة. بينقل حرارة من جوّه لبرّه.',
  pnom:'12000 BTU/س', accent:'--cold',
  concept:'نقل الحرارة بدورة انضغاط البخار',
  art:`
<svg class="device" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مقطع في مكيف سبليت">
 <defs>
  <linearGradient id="ametal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3d4f"/><stop offset="1" stop-color="#101a24"/></linearGradient>
  <linearGradient id="acold" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4f9dff"/><stop offset="1" stop-color="#9ad2ff"/></linearGradient>
 </defs>
 <g class="cover">
  <path d="M548 36 v368" stroke="rgba(150,185,220,.16)" stroke-width="2" stroke-dasharray="8 10"/>
  <rect x="46" y="62" width="340" height="88" rx="16" fill="url(#ametal)" stroke="#4a6a83" stroke-width="2.5"/>
  <path d="M66 136 q150 20 300 0" fill="none" stroke="#5b7f9c" stroke-width="3" stroke-linecap="round"/>
  <rect x="46" y="250" width="248" height="130" rx="14" fill="url(#ametal)" stroke="#4a6a83" stroke-width="2.5"/>
  <circle cx="170" cy="316" r="48" fill="#0a121a" stroke="#4a6a83" stroke-width="2.5"/>
  <path d="M394 92 h44 q16 0 16 16 v128 q0 16 -16 16 h-42" fill="none" stroke="#3d5a72" stroke-width="10" stroke-linecap="round"/>
 </g>
 <g class="inner">
  <rect x="58" y="72" width="316" height="64" rx="10" fill="#0a121a" stroke="#31536b" stroke-width="1.2"/>
  <path d="M82 92 q22 -12 44 0 q22 12 44 0 q22 -12 44 0 q22 12 44 0 q22 -12 44 0" fill="none" stroke="url(#acold)" stroke-width="6" stroke-linecap="round"/>
  <path d="M82 112 q22 -12 44 0 q22 12 44 0 q22 -12 44 0 q22 12 44 0 q22 -12 44 0" fill="none" stroke="url(#acold)" stroke-width="6" stroke-linecap="round" opacity=".6"/>
  <g id="a-blower" class="spin"><circle cx="336" cy="98" r="22" fill="#101a24" stroke="#7fb2cc" stroke-width="1.8"/>
   <path d="M336 80 v36 M318 98 h36 M324 86 l24 24 M348 86 l-24 24" stroke="#7fb2cc" stroke-width="1.6"/></g>
  <g class="flowpath" stroke="#7fb2cc" stroke-width="2" fill="none" opacity=".5"><path d="M120 154 q-6 20 -20 30"/><path d="M200 154 q-6 22 -22 34"/><path d="M280 154 q-6 20 -20 30"/></g>
  <rect x="58" y="258" width="224" height="114" rx="10" fill="#0a121a" stroke="#31536b" stroke-width="1.2"/>
  <path d="M74 284 h192 M74 304 h192 M74 324 h192 M74 344 h192" stroke="#ff8a3d" stroke-width="3" opacity=".5" stroke-linecap="round"/>
  <circle id="a-comp" cx="108" cy="302" r="26" fill="#131f2b" stroke="#ff8a3d" stroke-width="2.6"/>
  <path d="M99 294 q9 -9 18 0 q-4 15 -9 15 q-5 0 -9 -15z" fill="#ff8a3d" opacity=".85"/>
  <circle cx="196" cy="334" r="12" fill="#131f2b" stroke="#7fb2cc" stroke-width="2"/><path d="M196 325 v18 M187 334 h18" stroke="#7fb2cc" stroke-width="1.6"/>
  <path d="M446 100 q0 58 -68 60" fill="none" stroke="#4f9dff" stroke-width="5" stroke-linecap="round"/>
  <path d="M462 116 q0 74 -84 76" fill="none" stroke="#ff8a3d" stroke-width="5" stroke-linecap="round" opacity=".85"/>
 </g>
 <g class="flow">
  <path class="flowpath" d="M596 96 h-44 q-12 0 -12 12 v150 q0 14 -14 14 h-60" fill="none" stroke="#35e0f0" stroke-width="3" stroke-linecap="round"/>
  <path class="flowpath" d="M596 136 h-28 q-10 0 -10 10 v134 q0 12 -12 12 h-48" fill="none" stroke="#4f9dff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
 </g>
 <g class="cover"><rect x="588" y="78" width="30" height="72" rx="8" fill="#101a24" stroke="#5c829c" stroke-width="2"/>
  <circle cx="603" cy="98" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="603" cy="114" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="603" cy="130" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/></g>
 <g class="hot">
  <g data-part="evap"><circle cx="150" cy="92" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="150" y="96" text-anchor="middle">1</text></g>
  <g data-part="blower"><circle cx="336" cy="98" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="336" y="102" text-anchor="middle">2</text></g>
  <g data-part="comp"><circle cx="108" cy="302" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="108" y="306" text-anchor="middle">3</text></g>
  <g data-part="cond"><circle cx="230" cy="276" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="230" y="280" text-anchor="middle">4</text></g>
  <g data-part="valve"><circle cx="196" cy="334" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="196" y="338" text-anchor="middle">5</text></g>
  <g data-part="filter"><circle cx="250" cy="78" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="250" y="82" text-anchor="middle">6</text></g>
 </g>
</svg>`,
  parts:[
    {id:'evap',label:'المبخّر (الكويل الداخلي)',what:'مبادل حراري جوّه الوحدة الداخلية، الفريون بيتبخر جوّاه ويمتص الحرارة من هواء الغرفة.',physics:'التبخر بيحتاج حرارة كامنة، فبياخدها من الهوا فيبرد الهوا.'},
    {id:'blower',label:'مروحة الوحدة الداخلية',what:'بتدفع هوا الغرفة على المبخّر وترجّعه بارد.',physics:'الهوا البارد بيتبادل الحرارة بالحمل. لو المروحة وقفت، المبخّر بيسقع ويجلد.'},
    {id:'comp',label:'الكباس (الضاغط)',what:'قلب الدورة. بيضغط بخار الفريون فيرتفع ضغطه وحرارته.',physics:'الضغط بيستهلك شغل W، والحرارة المطرودة = حرارة مسحوبة + شغل الكباس.'},
    {id:'cond',label:'المكثّف (كويل خارجي)',what:'بيطلع حرارة الفريون للهوا برّه، والفريون يتكثف سائل.',physics:'الطاقة متتحفظش: الحرارة اللي طلعت برّه = الحرارة اللي اتسحبت من جوّه + شغل الكباس.'},
    {id:'valve',label:'صمام التمدد',what:'بيخفض ضغط الفريون فجأة قبل المبخّر، فدرجة حرارته تنزل.',physics:'انخفاض الضغط = انخفاض درجة حرارة التبخر، عشان كده الكويل بيبقى أبرد من الغرفة.'},
    {id:'filter',label:'الفلتر',what:'شبكة بتمسك التراب قبل المبخّر.',physics:'انسداد الفلتر بيقلل تدفق الهوا، فالمبخّر بيسقع لتحت الصفر ويتجلد.'}
  ],
  controls:[
    {id:'btu',type:'select',label:'قدرة التبريد',opts:[{v:9000,l:'9000 BTU'},{v:12000,l:'12000 BTU'},{v:18000,l:'18000 BTU'},{v:24000,l:'24000 BTU'}],def:12000},
    {id:'sp',type:'range',label:'حرارة الترموستات',min:16,max:30,step:1,unit:'°C',def:24},
    {id:'out',type:'range',label:'حرارة الجو برّه',min:28,max:46,step:1,unit:'°C',def:38},
    {id:'inv',type:'toggle',label:'كمبروسر إنفرتر',def:false}
  ],
  init(s){ s.btu=12000; s.sp=24; s.out=38; s.inv=false; s.Tr=34; s.comp=false; s.ice=0; s.kwh=0; s.t=0; s.Q=0; s.P=0; s.trip=0; s.f={}; s.alert=null; },
  step(s,dt){
    const Qnom = s.btu*BTU;
    const UA = 180, Cin = 200, C = 2.6e5;
    const load = UA*(s.out - s.Tr) + Cin;
    const coph = s.inv ? 3.6 : 2.8;
    let Qc = 0, P = 0;
    if(s.on && s.breaker){
      if(s.f.thermoGone) s.comp = true;
      else if(s.Tr > s.sp + 0.5) s.comp = true;
      else if(s.Tr < s.sp - 0.4) s.comp = false;
    } else s.comp = false;
    let capF = 1;
    if(s.f.filter) capF *= 0.45;
    if(s.f.gas) capF *= 0.55;
    if(s.f.fanOut){ s.trip = (s.trip + dt) % 90; if(s.trip > 25) s.comp = false; capF *= 0.35; }
    if(s.ice > 0.02) capF *= (1 - s.ice*0.85);
    if(s.comp){
      Qc = (s.inv ? clamp(load, 0.35*Qnom, Qnom) : Qnom) * capF;
      const cop = s.inv ? coph : (s.f.gas?2.0:coph);
      P = Qc/cop;
      s.kwh += P*dt/3.6e6;
    }
    const evapT = s.Tr - 12*(Qc/Math.max(Qnom,1)) - (s.f.filter?9:0);
    if(s.comp && evapT < 0.5) s.ice = clamp(s.ice + dt*0.004, 0, 0.9);
    else s.ice = clamp(s.ice - dt*0.002, 0, 0.9);
    s.Tr += (load - Qc)*dt/C;
    s.Tr = clamp(s.Tr, 5, 55);
    s.Q = Qc; s.P = P; s.t += dt;
  },
  metrics(s){
    return [
      {k:'حرارة الغرفة',v:nf(s.Tr,1),u:'°C',cls:s.Tr<s.sp-2?'bad':(s.Tr>s.sp+1?'hot':'good')},
      {k:'الكباس',v:s.comp?'شغال':'واقف',u:'',cls:s.comp?'good':''},
      {k:'سحب حراري',v:nf(s.Q/1000,2),u:'kW'},
      {k:'قدرة كهربية',v:nf(s.P/1000,2),u:'kW',cls:'volt'},
      {k:'COP',v:nf(s.Q/Math.max(s.P,1),2),u:'',cls:'cold'},
      {k:'استهلاك',v:nf(s.kwh,2),u:'kWh'}
    ];
  },
  formula(s){
    const Qnom = s.btu*BTU;
    return {eq:'COP = Q ÷ W', sub:'Q = '+nf(s.Q/1000,2)+' kW   ·   W = '+nf(s.P/1000,2)+' kW', res:'COP = '+nf(s.Q/Math.max(s.P,1),2),
      why:'المكيف مش بيولّد برودة، هو بينقل حرارة. عشان كده COP ممكن يبقى 3 أو 4 — أكتر من 100%، وده مش مخالف لحفظ الطاقة لأن الشغل بيضخ حرارة مش بيخلقها. قدرة '+s.btu+' BTU/س = '+nf(Qnom,0)+' وات تبريد.'};
  },
  chart:{title:'حرارة الغرفة',series:[{key:'Tr',label:'جوّه',color:'#4f9dff'},{key:'out',label:'برّه',color:'#ff8a3d'}],min:10,max:50,unit:'°C'},
  faults:[
    {id:'thermoGone',label:'الترموستات بايظ (واصل على الدوام)',icon:'❄️',on:'الكباس مش بيفصل خالص.',
     why:'الغرفة هتسقع أكتر من المطلوب، والمبخّر هيتجمد، والاستهلاك هيزيد. الترموستات هو اللي بيحوّل المكيف من "أقصى تبريد" لـ"حفاظ على درجة".'},
    {id:'fanOut',label:'مروحة الوحدة الخارجية واقفة',icon:'🌀',on:'الحرارة مش بتطلع برّه.',
     why:'ضغط الفريون بيعلى، الكباس بيسخن، والحماية الحرارية بتفصله كل شوية. النتيجة: تبريد ضعيف جدًا واستهلاك عالي.'},
    {id:'filter',label:'فلتر مسدود',icon:'🧹',on:'الهوا مش بيعدّي على المبخّر.',
     why:'قلة الهوا معناها حرارة أقل بتتسحب، فالمبخّر ينزل تحت الصفر ويتجلد، والتبريد ينهار تدريجيًا.'},
    {id:'gas',label:'نقص فريون (تسريب)',icon:'💧',on:'كمية الفريون أقل من اللازم.',
     why:'السحب الحراري بيقل، والكباس بيفضل شغال من غير ما يبرّد كفاية. الفريون مش بيستهلك، فلو نقص يبقى فيه تسريب.'}
  ],
  challenge:{title:'برّد الغرفة لـ24° بأقل استهلاك',desc:'من 34° لـ24° في أقل من 20 دقيقة، وبأقل كيلوواط/ساعة ممكنة.',
    check(s){ return {ok: s.Tr <= s.sp+0.3 && s.t < 1200 && !s.f.thermoGone, prog: clamp((34-s.Tr)/10,0,1)}; }},
  quiz:[
    {q:'مكيف سحب 1 كيلوواط كهربا وسحب حرارة 3 كيلوواط من الغرفة. الـ COP كام، وهل ده يخالف حفظ الطاقة؟',
     opts:['3، ومش بيخالف لأن الشغل بيضخ حرارة مش بيولّدها','0.33، وده طبيعي','3، وده بيخالف حفظ الطاقة','1، لأن الطاقة متتحفظش في المكيفات'],a:0,
     why:'COP = 3/1 = 3. الحرارة اللي طلعت برّه = 3+1 = 4 كيلوواط. الطاقة متحفظة: الكهربا اتحولت شغل، والشغل نقل حرارة.'},
    {q:'ليه الفريون بيتحول من سائل لبخار ومن بخار لسائل في الدورة؟',
     opts:['عشان لونه يتغير','لأن تغيّر الطور بياخد أو يدي كمية كبيرة من الحرارة من غير ما تتغير درجة الحرارة','عشان الضغط يفضل ثابت','عشان يقلل حجم الجهاز'],a:1,
     why:'الحرارة الكامنة للتبخّر والتكثيف هي اللي بتنقل الطاقة بكفاءة عالية، وده جوهر فكرة "مضخة الحرارة".'},
    {q:'المكيف الإنفرتر بيوفر كهربا أكتر. ليه؟',
     opts:['لأنه بيشتغل بجهد أقل','لأنه بيعدّل سرعة الكباس بدل ما يفصل ويشغّل على أقصى قدرة','لأنه مش بيستخدم فريون','لأنه بيسحب هوا أقل'],a:1,
     why:'الكباس العادي شغال/واقف: يا أقصى قدرة يا صفر. الإنفرتر بيواصل السرعة بحيث القدرة تساوي الحمل بالظبط، فتقل دورات التشغيل والفقد.'}
  ]
};

window.DEVICES = window.DEVICES || {};
window.DEVICES.kettle = KETTLE;
window.DEVICES.ac = AC;
window.DEVICES.__h = {clamp, nf, C_W, L_V, BTU};
})();

/* =====================================================================
   3) المكنسة الكهربائية
   ===================================================================== */
(function(){
const VAC = {
  id:'vac', name:'المكنسة الكهربائية', short:'موتور + هوا',
  tagline:'مش بتمتص. بتخلق فرق ضغط، والهوا بيعمل الباقي.',
  pnom:'1400 وات', accent:'--warn',
  concept:'تحويل الكهربا إلى حركة هوا (شغل ميكانيكي)',
  art:`
<svg class="device" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مقطع في مكنسة كهربائية">
 <defs>
  <linearGradient id="vbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3b4b"/><stop offset="1" stop-color="#0d1620"/></linearGradient>
  <linearGradient id="vair" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#35e0f0" stop-opacity=".1"/><stop offset="1" stop-color="#35e0f0" stop-opacity=".7"/></linearGradient>
 </defs>
 <g class="cover">
  <path d="M300 130 q60 0 60 44 v110 q0 44 -60 44 h-40 q-40 0 -40 -40 v-118 q0 -40 40 -40z" fill="url(#vbody)" stroke="#4a6a83" stroke-width="2"/>
  <path d="M240 168 q-56 26 -70 74 q-8 28 12 34 q18 6 26 -16 q10 -30 40 -46" fill="none" stroke="#4a6a83" stroke-width="13" stroke-linecap="round"/>
  <path d="M196 272 q-26 10 -24 34 q2 20 26 20 h46 q18 0 18 -18 q0 -18 -18 -18 h-24" fill="url(#vbody)" stroke="#4a6a83" stroke-width="2"/>
 </g>
 <g class="inner">
  <path d="M306 142 q48 0 48 34 v104 q0 34 -48 34 h-34 q-32 0 -32 -32 v-108 q0 -32 32 -32z" fill="#0a121a" stroke="#31536b" stroke-width="1.2"/>
  <g id="v-imp" class="spin"><circle cx="288" cy="200" r="26" fill="#101a24" stroke="#7fb2cc" stroke-width="1.6"/>
   <path d="M288 178 q10 10 0 22 q-10 12 0 22 M266 200 q10 -10 22 0 q12 10 22 0" fill="none" stroke="#7fb2cc" stroke-width="2"/></g>
  <rect x="240" y="244" width="106" height="34" rx="6" fill="#0d1a24" stroke="#7fb2cc" stroke-width="1.4" stroke-dasharray="5 4"/>
  <text x="293" y="266" text-anchor="middle" font-size="9" fill="#7fb2cc" font-family="sans-serif">FILTER</text>
  <rect x="240" y="296" width="106" height="30" rx="6" fill="#0d1a24" stroke="#ff8a3d" stroke-width="1.6"/>
  <text x="293" y="316" text-anchor="middle" font-size="9" fill="#ff8a3d" font-family="sans-serif">MOTOR</text>
  <path d="M366 190 h44 v92 h-44" fill="none" stroke="#31536b" stroke-width="1.4"/>
  <path d="M204 240 q-10 -24 -24 -34" fill="none" stroke="url(#vair)" stroke-width="10" stroke-linecap="round" opacity=".8"/>
  <g class="flowpath" stroke="#8fe9f5" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".9">
   <path d="M120 300 q40 -6 66 -34"/><path d="M132 316 q46 -4 74 -36"/><path d="M148 330 q40 -2 64 -30"/>
  </g>
  <g class="particle"><circle id="v-d1" cx="120" cy="302" r="3" fill="#ffc247"/><circle id="v-d2" cx="140" cy="318" r="2.4" fill="#ffc247"/><circle id="v-d3" cx="152" cy="332" r="2" fill="#ffc247"/></g>
 </g>
 <g class="flow">
  <path class="flowpath" d="M596 92 h-40 q-10 0 -10 10 v186 q0 16 -16 16 h-46" fill="none" stroke="#35e0f0" stroke-width="3" stroke-linecap="round"/>
  <path class="flowpath" d="M596 132 h-24 q-8 0 -8 8 v176 q0 14 -14 14 h-40" fill="none" stroke="#4f9dff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <path d="M596 92 v40" stroke="#8fe9f5" stroke-width="3" opacity=".5"/>
 </g>
 <g class="cover"><rect x="586" y="76" width="30" height="72" rx="8" fill="#101a24" stroke="#5c829c" stroke-width="2"/>
  <circle cx="601" cy="96" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="601" cy="112" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="601" cy="128" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/></g>
 <g class="hot">
  <g data-part="imp"><circle cx="288" cy="200" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="288" y="204" text-anchor="middle">1</text></g>
  <g data-part="motor"><circle cx="293" cy="311" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="293" y="315" text-anchor="middle">2</text></g>
  <g data-part="filter"><circle cx="330" cy="261" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="330" y="265" text-anchor="middle">3</text></g>
  <g data-part="hose"><circle cx="206" cy="228" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="206" y="232" text-anchor="middle">4</text></g>
  <g data-part="head"><circle cx="196" cy="316" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="196" y="320" text-anchor="middle">5</text></g>
  <g data-part="exhaust"><circle cx="400" cy="236" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="400" y="240" text-anchor="middle">6</text></g>
 </g>
</svg>`,
  parts:[
    {id:'motor',label:'الموتور العام (Universal)',what:'موتور يشتغل على المتردد والمستمر، سرعته عالية جدًا.',physics:'القوة المغناطيسية على الملفات بتولّد عزم دوران. السرعة العالية معناها معدل هواء عالي.'},
    {id:'imp',label:'مروحة الطرد المركزي',what:'عجلة ريش بتلف بسرعة، بتزق الهوا للخارج فبيقل الضغط جوّه المكنسة.',physics:'فرق الضغط ΔP بين جوّه وبرّه هو اللي بيسحب الهوا. القدرة الهوائية = ΔP × Q.'},
    {id:'filter',label:'الفلتر والكيس',what:'بيمسك التراب قبل ما الهوا يعدّي على الموتور.',physics:'انسداد الفلتر بيرفع مقاومة المسار، فمعدل الهوا Q يقل ونقطة التشغيل تتغير.'},
    {id:'hose',label:'الخرطوم',what:'مسار الهوا من الفرشة للكيس.',physics:'الخرطوم أطول = مقاومة أكبر = سحب أقل. ده نفس مبدأ المقاومة في الدائرة.'},
    {id:'head',label:'فرشاة الأرضية',what:'فتحة السحب. كل ما تضيق، سرعة الهوا تزيد عند نفس معدل التدفق.',physics:'Q = A × v. مساحة أصغر بنفس Q = سرعة هوا أعلى = قدرة رفع تراب أكبر.'},
    {id:'exhaust',label:'مخرج الهوا',what:'بيرجّع الهوا بعد تنقيته، وبيبرّد الموتور.',physics:'الهوا هو اللي بيبرّد الموتور. لو التدفق قل، حرارة الموتور تعلى.'}
  ],
  controls:[
    {id:'P',type:'range',label:'قدرة الموتور',min:600,max:2000,step:100,unit:'وات',def:1400},
    {id:'flt',type:'select',label:'حالة الفلتر',opts:[{v:'clean',l:'نظيف'},{v:'mid',l:'متوسط'},{v:'clog',l:'مسدود'}],def:'clean'}
  ],
  init(s){ s.P=1400; s.flt='clean'; s.Q=0.032; s.dP=9200; s.Tm=30; s.kwh=0; s.t=0; s.trip=false; s.f={}; s.rel=1; s.Pe=0; },
  step(s,dt){
    const a = 22000, b = 12.47e6;
    const R = s.flt==='clean' ? 9.0e6 : (s.flt==='mid' ? 25e6 : 90e6);
    const Rf = R + (s.f.hose ? 60e6 : 0) + (s.f.head ? 40e6 : 0);
    let Q = Math.sqrt(a/(b+Rf));
    const dP = Rf*Q*Q;
    const Qc = Math.sqrt(a/(b+9.0e6));
    const rel = Q/Qc;
    let Pe = 0;
    if(s.on && s.breaker && !s.trip){
      Pe = s.P*(0.42 + 0.58*Math.pow(rel,1.4));
      const lf = s.f.fan ? 0.72 : (0.42 + 0.28*(1-rel));
      const loss = Pe*lf;
      const h = 24*Math.pow(rel,1.6);
      s.Tm += (loss - h*(s.Tm-30))*dt/700;
      s.kwh += Pe*dt/3.6e6;
      if(s.f.fan) Q = 0;
    } else {
      s.Tm += (0 - 3*(s.Tm-30))*dt/700;
    }
    if(s.Tm > 118) s.trip = true;
    if(s.trip && s.Tm < 70) s.trip = false;
    s.Q = Q; s.dP = dP; s.Pe = Pe; s.t += dt; s.rel = rel;
  },
  metrics(s){
    return [
      {k:'معدل الهوا',v:nf(s.Q*1000,1),u:'L/s',cls:'volt'},
      {k:'فرق الضغط',v:nf(s.dP/1000,1),u:'kPa'},
      {k:'قوة الشفط',v:nf(s.rel*100,0),u:'%',cls:s.rel<0.6?'bad':(s.rel<0.85?'warn':'good')},
      {k:'حرارة الموتور',v:nf(s.Tm,0),u:'°C',cls:s.Tm>95?'bad':(s.Tm>75?'warn':'')},
      {k:'قدرة كهربية',v:nf(s.Pe||0,0),u:'W',cls:'volt'},
      {k:'استهلاك',v:nf(s.kwh,3),u:'kWh'}
    ];
  },
  formula(s){
    return {eq:'P_air = ΔP × Q', sub:'ΔP = '+nf(s.dP,0)+' Pa   ·   Q = '+nf(s.Q,4)+' m³/s', res:'P_air = '+nf(s.dP*s.Q,0)+' W   (قدرة الهوا)',
      why:'الموتور بيحوّل الكهربا لفرق ضغط ومعدل هوا. الفلتر المسدود بيرفع المقاومة فتنزل الـ Q وترتفع حرارة الموتور.'};
  },
  chart:{title:'حرارة الموتور',series:[{key:'Tm',label:'الموتور',color:'#ff5470'}],min:20,max:140,unit:'°C'},
  faults:[
    {id:'fan',label:'مروحة مكسورة (الموتور بيلف لوحده)',icon:'🌀',on:'الموتور شغال بس مفيش هوا خالص.',
     why:'مفيش هوا يبرّد الموتور، فكل الفقد بيتحول حرارة جوّاه. الحماية الحرارية هتفصله بعد دقايق — وده السبب الحقيقي لحرق مواتير المكنسة.'},
    {id:'hose',label:'خرطوم مسدود',icon:'🧦',on:'مقاومة المسار زادت جدًا.',
     why:'معدل الهوا بيقل، فقوة الشفط تنزل. لاحظ إن الموتور بيسخن أكتر مع إنه بيسحب كهربا أقل — لأن التبريد بالهوا قل.'},
    {id:'head',label:'فرشاة ملزوقة في السجادة',icon:'🧹',on:'فتحة السحب اتقفلت.',
     why:'قفل الفتحة بيرفع المقاومة لدرجة كبيرة جدًا، والشفط يقرب من الصفر.'},
    {id:'flt',label:'الفلتر مسدود (من الإعداد)',icon:'🕸️',on:'الفلتر ممتلئ تراب.',
     why:'نفس فكرة الخرطوم: مقاومة أعلى = تدفق أقل = تبريد أقل للموتور. عشان كده بتنضّف الفلتر مش بس عشان الشفط.'}
  ],
  challenge:{title:'شفط قوي بدون سخونة',desc:'خلي قوة الشفط فوق 85% وحرارة الموتور تحت 85° لمدة 25 ثانية.',
    check(s){ return {ok: s.rel>0.85 && s.Tm<85 && s.t>25, prog: clamp(s.rel,0,1)}; }},
  quiz:[
    {q:'ليه المكنسة بتسخن أكتر لما الفلتر يتسد؟',
     opts:['لأن الموتور بيسحب كهربا أكتر','لأن الهوا اللي بيبرّد الموتور قل','لأن الفلتر بيعكس الحرارة','لأن الضغط بيقل فالحرارة تقل'],a:1,
     why:'الموتور في المكنسة بيتبريد بالهوا نفسه. انسداد الفلتر بيقلل التدفق، فالتبريد يقل، وحرارة الملفات تعلى حتى لو القدرة الكهربية نزلت.'},
    {q:'مكنسة بتسحب 32 لتر/ث بفرق ضغط 9 كيلو باسكال. القدرة الهوائية تقريبًا كام؟',
     opts:['45 وات','290 وات','1400 وات','9000 وات'],a:1,
     why:'Q = 0.032 m³/s، P = ΔP×Q = 9000×0.032 ≈ 288 وات. الباقي فقد في الموتور والاحتكاك — وده اللي بيخلي الكفاءة أقل من 100%.'},
    {q:'لو ضيّقت فتحة الفرشاة بنفس قدرة الموتور، إيه اللي بيحصل؟',
     opts:['معدل الهوا يزيد','سرعة الهوا تزيد ومعدل التدفق يقل','الحرارة تقل','مفيش تغيير'],a:1,
     why:'Q = A×v. تصغير المساحة بيرفع السرعة عند الفتحة (شفط أقوى للتراب) لكن بيقلل التدفق الكلي ويرفع مقاومة المسار.'}
  ]
};
window.DEVICES = window.DEVICES || {};
window.DEVICES.vac = VAC;
})();

/* =====================================================================
   4) اللمبة
   ===================================================================== */
(function(){
function lifeOf(s){
  if(s.type==='led') return Math.max(400, 25000*Math.pow(2, -(s.Tj-70)/12));
  const base = s.type==='hal' ? 2000 : 1000;
  return base;
}
const LED = {
  id:'led', name:'اللمبة', short:'ضوء من الكهربا',
  tagline:'الضوء جزء صغير من الطاقة. الباقي حرارة لازم تتصرّف.',
  pnom:'9 وات', accent:'--warn',
  concept:'الكفاءة الضوئية وتحويل الطاقة',
  art:`
<svg class="device" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مقطع في لمبة LED">
 <defs>
  <radialGradient id="lglow"><stop offset="0" stop-color="#ffe08a" stop-opacity=".5"/><stop offset="1" stop-color="#ffc247" stop-opacity="0"/></radialGradient>
  <linearGradient id="lglass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9f2" stop-opacity=".2"/><stop offset="1" stop-color="#9fb6c9" stop-opacity=".08"/></linearGradient>
  <linearGradient id="lbase" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8b9aa6"/><stop offset=".5" stop-color="#c9d6e0"/><stop offset="1" stop-color="#7d8c98"/></linearGradient>
 </defs>
 <g class="cover">
  <path d="M250 250 q-30 -40 -30 -80 q0 -70 70 -90 h60 q70 20 70 90 q0 40 -30 80z" fill="url(#lglass)" stroke="#9fb6c9" stroke-width="2"/>
  <path d="M250 250 h140 l-8 26 h-124z" fill="#1a2632" stroke="#7d8c98" stroke-width="1.6"/>
  <path d="M266 276 h108 l-6 22 h-96z" fill="url(#lbase)" stroke="#7d8c98" stroke-width="1.2"/>
  <path d="M272 298 h96 l-4 22 h-88z" fill="url(#lbase)" stroke="#7d8c98" stroke-width="1.2"/>
  <path d="M276 320 h88 l-4 20 h-80z" fill="url(#lbase)" stroke="#7d8c98" stroke-width="1.2"/>
  <path d="M280 340 h80 l-6 24 h-68z" fill="#5f6f7c" stroke="#7d8c98" stroke-width="1.2"/>
 </g>
 <g class="inner">
  <ellipse id="l-glow" cx="320" cy="140" rx="130" ry="110" fill="url(#lglow)"/>
  <path d="M282 246 q-20 -34 -20 -72 q0 -58 58 -74 q58 16 58 74 q0 38 -20 72z" fill="#0b141c" stroke="#31536b" stroke-width="1.2"/>
  <rect x="296" y="196" width="48" height="44" rx="4" fill="#131f2b" stroke="#35e0f0" stroke-width="1.6"/>
  <circle id="l-chip" cx="320" cy="212" r="9" fill="#ffe08a"/>
  <path d="M320 218 v22" stroke="#ff8a3d" stroke-width="6" stroke-linecap="round"/>
  <rect x="304" y="182" width="32" height="10" rx="3" fill="#1b2836" stroke="#7fb2cc" stroke-width="1.2"/>
  <g id="l-driver"><rect x="300" y="164" width="40" height="14" rx="3" fill="#0d1a24" stroke="#7fb2cc" stroke-width="1.2"/>
   <circle cx="308" cy="171" r="3" fill="#7fb2cc"/><circle cx="320" cy="171" r="3" fill="#7fb2cc"/><circle cx="332" cy="171" r="3" fill="#7fb2cc"/></g>
  <g id="l-sink"><path d="M296 240 h48 M292 250 h56 M296 260 h48 M300 270 h40" stroke="#ff8a3d" stroke-width="3" stroke-linecap="round" opacity=".8"/></g>
  <g id="l-rays" opacity=".9" stroke="#ffe08a" stroke-width="2" stroke-linecap="round">
   <path d="M320 100 v-26"/><path d="M258 130 l-22 -14"/><path d="M382 130 l22 -14"/><path d="M244 190 l-26 2"/><path d="M396 190 l26 2"/>
  </g>
 </g>
 <g class="flow">
  <path class="flowpath" d="M596 100 h-40 q-10 0 -10 10 v186 q0 16 -16 16 h-6" fill="none" stroke="#35e0f0" stroke-width="3" stroke-linecap="round"/>
  <path class="flowpath" d="M596 140 h-24 q-8 0 -8 8 v172 q0 14 -14 14 h-4" fill="none" stroke="#4f9dff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <path d="M596 100 v40" stroke="#8fe9f5" stroke-width="3" opacity=".5"/>
 </g>
 <g class="cover"><rect x="586" y="84" width="30" height="72" rx="8" fill="#101a24" stroke="#5c829c" stroke-width="2"/>
  <circle cx="601" cy="104" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="601" cy="120" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="601" cy="136" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/></g>
 <g class="hot">
  <g data-part="chip"><circle cx="320" cy="212" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="320" y="216" text-anchor="middle">1</text></g>
  <g data-part="sink"><circle cx="352" cy="252" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="352" y="256" text-anchor="middle">2</text></g>
  <g data-part="driver"><circle cx="350" cy="171" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="350" y="175" text-anchor="middle">3</text></g>
  <g data-part="base"><circle cx="320" cy="330" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="320" y="334" text-anchor="middle">4</text></g>
  <g data-part="dome"><circle cx="270" cy="120" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="270" y="124" text-anchor="middle">5</text></g>
 </g>
</svg>`,
  parts:[
    {id:'chip',label:'شريحة الليد',what:'وصلة أشباه موصلات بتنبع ضوء لما التيار يعدّي فيها في الاتجاه الصح.',physics:'فجوة الطاقة في شبه الموصل بتحدد لون الضوء. الكفاءة الضوئية ممكن توصل 100+ لومن/وات.'},
    {id:'sink',label:'المشتت الحراري',what:'قطعة معدن بتسحب الحرارة من الشريحة وتطلعها للهوا.',physics:'المقاومة الحرارية Rθ بوحدة كلفن/وات. T = T_ambient + P_heat × Rθ.'},
    {id:'driver',label:'المشغّل (Driver)',what:'بيحوّل 220 فولت متردد لتيار مستمر صغير وثابت للشريحة.',physics:'الليد بيحتاج تيار ثابت. المشغّل بيمنع التيار من الزيادة اللي بتحرق الشريحة.'},
    {id:'base',label:'القاعدة E27',what:'طرف التوصيل بالدواية.',physics:'نفس فكرة القاعدة في الغلاية: طرف طور ومحايد، والجسم معزول.'},
    {id:'dome',label:'الغطاء المنتشر',what:'عدسة بلاستيك بتوزّع الضوء في كل الاتجاهات.',physics:'الانتشار بيقلل الشدة لكن بيوسّع مساحة الإضاءة.'}
  ],
  controls:[
    {id:'type',type:'select',label:'نوع اللمبة',opts:[{v:'led',l:'LED'},{v:'hal',l:'هالوجين'},{v:'inc',l:'عادية (تنجستن)'}],def:'led'},
    {id:'P',type:'range',label:'القدرة',min:5,max:100,step:1,unit:'وات',def:9},
    {id:'hrs',type:'range',label:'ساعات التشغيل يوميًا',min:1,max:12,step:1,unit:'ساعة',def:5},
    {id:'sinkOn',type:'toggle',label:'المشتت الحراري مركّب',def:true}
  ],
  init(s){ s.type='led'; s.P=9; s.hrs=5; s.sinkOn=true; s.Tj=30; s.t=0; s.f={}; },
  step(s,dt){
    const eff = s.type==='led' ? 110 : (s.type==='hal' ? 17 : 13.8);
    const lightFrac = Math.max(.03, Math.min(.6, eff/300));
    const heat = (s.on && s.breaker) ? s.P*(1-lightFrac) : 0;
    const Rth = s.type==='led' ? (s.sinkOn?7:30) : (s.sinkOn?4:12);
    const target = 30 + heat*Rth + (s.f.over ? 30 : 0) + (s.f.cheap ? 18 : 0);
    s.Tj += (target - s.Tj)*Math.min(1, dt*0.35);
    s.t += dt;
  },
  metrics(s){
    const eff = s.type==='led' ? 110 : (s.type==='hal' ? 17 : 13.8);
    const lm = s.P*eff*(s.f.over?1.3:1);
    const life = lifeOf(s);
    const kwh = s.P*s.hrs*365/1000;
    return [
      {k:'الضوء',v:nf(lm,0),u:'لومن',cls:'warn'},
      {k:'الكفاءة',v:nf(lm/s.P,0),u:'lm/W',cls:'volt'},
      {k:'حرارة الوصلة',v:nf(s.Tj,0),u:'°C',cls:s.Tj>110?'bad':(s.Tj>85?'warn':'good')},
      {k:'العمر المتوقع',v:life>=1000?nf(life/1000,0)+'k':nf(life,0),u:'ساعة',cls:life<8000?'bad':(life<20000?'warn':'good')},
      {k:'استهلاك سنوي',v:nf(kwh,1),u:'kWh'},
      {k:'تكلفة سنوية',v:nf(kwh*1.06,0),u:'جنيه'}
    ];
  },
  formula(s){
    const eff = s.type==='led' ? 110 : (s.type==='hal' ? 17 : 13.8);
    const heat = s.P*(1-Math.max(.03,Math.min(.6,eff/300)));
    const Rth = s.type==='led' ? (s.sinkOn?7:30) : (s.sinkOn?4:12);
    return {eq:'Φ = η × P      T = T₀ + P_heat × Rθ', sub:'η = '+nf(eff,1)+' lm/W  ·  P = '+s.P+' W  ·  Rθ = '+Rth+' K/W',
      res:'Φ = '+nf(s.P*eff,0)+' lm   |   T ≈ '+nf(30+heat*Rth,0)+' °C',
      why:'الكفاءة هنا نسبة الضوء للكهربا. الباقي حرارة لازم تتصرّف بمشتت حراري، وإلا حرارة الوصلة تعلى وعمر الليد يقصر بسرعة.'};
  },
  chart:{title:'حرارة الوصلة',series:[{key:'Tj',label:'الوصلة',color:'#ff5470'}],min:20,max:260,unit:'°C'},
  faults:[
    {id:'noSink',label:'شيلت المشتت الحراري',icon:'🔥',on:'الحرارة مش بتخرج من الشريحة.',
     why:'المقاومة الحرارية بتزيد من 7 لـ30 كلفن/وات، فحرارة الوصلة تقفز. الليد مش بيموت فجأة — إضاءته بتقل وعمره بينهار.'},
    {id:'over',label:'تشغيل على تيار أعلى (Overdrive)',icon:'⚡',on:'المشغّل بيزود التيار 30%.',
     why:'الضوء بيزيد شوية لكن الحرارة تزيد بسرعة، والعمر يقل. الليد بيتبني على تيار معين، والزيادة بتقصر العمر.'},
    {id:'cheap',label:'مشغّل رخيص (تيار غير ثابت)',icon:'💥',on:'المشغّل مش مثبّت التيار.',
     why:'أي زيادة في الجهد بتزود التيار بسرعة كبيرة في الليد، وده اللي بيخلي اللمبات الرخيصة تموت بسرعة.'}
  ],
  challenge:{title:'800 لومن وعمر 40 ألف ساعة',desc:'وصل لإضاءة 800 لومن على الأقل وعمر متوقع فوق 40,000 ساعة.',
    check(s){ return {ok: s.P*110 >= 800 && lifeOf(s) >= 40000 && s.type==='led', prog: Math.min(1, s.P*110/800)}; }},
  quiz:[
    {q:'لمبة 9 وات LED بكفاءة 110 لومن/وات مقابل لمبة تنجستن 60 وات (13.8 لومن/وات). مين أعلى إضاءة؟',
     opts:['التنجستن أعلى بكتير','LED حوالي 990 لومن مقابل 828 لومن للتنجستن','الرقمين متساويين بالظبط','مش ممكن نقارن'],a:1,
     why:'9×110 = 990 لومن، و60×13.8 = 828 لومن. نفس الإضاءة تقريبًا أو أعلى بجزء بسيط من الكهربا، لأن التنجستن بيحوّل معظم الطاقة لحرارة.'},
    {q:'لمبة تنجستن عمرها 1000 ساعة على 220 فولت. لو الجهد زاد 10%، العمر بيقصر بشدة. ليه؟',
     opts:['لأن الزجاج بيتكسر','لأن عمر الفتيلة بيتناسب عكسيًا مع الجهد مرفوعًا لأس كبير، فتبخّر التنجستن يسرع','لأن التيار يقل','لأن اللون يتغير بس'],a:1,
     why:'عمر الفتيلة تقريبًا ∝ V^-16. زيادة 10% في الجهد بتقصر العمر لأقل من الربع. ده مثال قوي على حساسية الجهاز لظروف التشغيل.'},
    {q:'ليه الليد محتاج مشتت حراري أكبر نسبيًا من قدرته؟',
     opts:['لأنه بيسخن أكتر من التنجستن','لأن أشباه الموصلات بتتلف عند حرارة الوصلة العالية، فلازم تفضل تحت حد معين','لأنه بيشتغل بجهد عالي','عشان الوزن'],a:1,
     why:'الليد أكفأ في الضوء، لكنه حساس: حرارة الوصلة العالية بتقلل الإضاءة وتقصر العمر بسرعة، فالمشتت جزء أساسي من التصميم.'}
  ]
};
window.DEVICES = window.DEVICES || {};
window.DEVICES.led = LED;
})();

/* =====================================================================
   5) الموتور
   ===================================================================== */
(function(){
const MOT = {
  id:'mot', name:'الموتور الكهربائي', short:'كهربا ← حركة',
  tagline:'المجال المغناطيسي بيزق الملف، والملف بيلف.',
  pnom:'350 وات', accent:'--volt',
  concept:'تحويل الطاقة الكهربية إلى طاقة حركة',
  art:`
<svg class="device" viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="مقطع في موتور كهربائي">
 <defs>
  <linearGradient id="mbody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26374a"/><stop offset="1" stop-color="#0c141d"/></linearGradient>
  <radialGradient id="mglow"><stop offset="0" stop-color="#35e0f0" stop-opacity=".3"/><stop offset="1" stop-color="#35e0f0" stop-opacity="0"/></radialGradient>
 </defs>
 <g class="cover">
  <circle cx="300" cy="210" r="132" fill="url(#mbody)" stroke="#4a6a83" stroke-width="2"/>
  <circle cx="300" cy="210" r="112" fill="none" stroke="#31536b" stroke-width="1.4"/>
  <rect x="418" y="196" width="70" height="28" rx="8" fill="#1b2836" stroke="#4a6a83" stroke-width="2"/>
  <rect x="486" y="186" width="14" height="48" rx="4" fill="#0d1a24" stroke="#4a6a83" stroke-width="1.6"/>
  <rect x="176" y="196" width="14" height="28" rx="6" fill="#1b2836" stroke="#4a6a83" stroke-width="2"/>
 </g>
 <g class="inner">
  <circle cx="300" cy="210" r="118" fill="url(#mglow)"/>
  <g id="m-coils" stroke="#ff8a3d" stroke-width="7" stroke-linecap="round" fill="none">
   <path d="M300 100 q30 0 30 30 q0 30 -30 30"/><path d="M300 320 q-30 0 -30 -30 q0 -30 30 -30"/>
   <path d="M410 210 q0 30 -30 30 q-30 0 -30 -30"/><path d="M190 210 q0 -30 30 -30 q30 0 30 30"/>
  </g>
  <circle cx="300" cy="210" r="86" fill="#0a121a" stroke="#31536b" stroke-width="1.2"/>
  <g id="m-rotor">
   <circle cx="300" cy="210" r="70" fill="#131f2b" stroke="#7fb2cc" stroke-width="2"/>
   <path d="M300 145 v130 M235 210 h130 M254 164 l92 92 M346 164 l-92 92" stroke="#7fb2cc" stroke-width="3" opacity=".55"/>
   <circle cx="300" cy="210" r="22" fill="#0d1a24" stroke="#35e0f0" stroke-width="2"/>
   <circle cx="300" cy="162" r="7" fill="#35e0f0"/><circle cx="348" cy="210" r="7" fill="#35e0f0"/>
   <circle cx="300" cy="258" r="7" fill="#35e0f0"/><circle cx="252" cy="210" r="7" fill="#35e0f0"/>
  </g>
  <g id="m-com"><circle cx="300" cy="210" r="10" fill="none" stroke="#ffc247" stroke-width="4" stroke-dasharray="4 4"/></g>
  <g id="m-fan"><circle cx="530" cy="210" r="34" fill="#0a121a" stroke="#7fb2cc" stroke-width="1.6"/>
   <path d="M530 182 q18 14 0 28 q-18 14 0 28 M502 210 q14 -18 28 0 q14 18 28 0" fill="none" stroke="#7fb2cc" stroke-width="2.4"/></g>
 </g>
 <g class="flow">
  <path class="flowpath" d="M596 92 h-40 q-10 0 -10 10 v186 q0 16 -16 16 h-20" fill="none" stroke="#35e0f0" stroke-width="3" stroke-linecap="round"/>
  <path class="flowpath" d="M596 132 h-24 q-8 0 -8 8 v176 q0 14 -14 14 h-16" fill="none" stroke="#4f9dff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  <path d="M596 92 v40" stroke="#8fe9f5" stroke-width="3" opacity=".5"/>
 </g>
 <g class="cover"><rect x="586" y="76" width="30" height="72" rx="8" fill="#101a24" stroke="#5c829c" stroke-width="2"/>
  <circle cx="601" cy="96" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="601" cy="112" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/>
  <circle cx="601" cy="128" r="3.4" fill="#0a1017" stroke="#7fb2cc" stroke-width="1.4"/></g>
 <g class="hot">
  <g data-part="coils"><circle cx="300" cy="112" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="300" y="116" text-anchor="middle">1</text></g>
  <g data-part="rotor"><circle cx="330" cy="170" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="330" y="174" text-anchor="middle">2</text></g>
  <g data-part="com"><circle cx="300" cy="210" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="300" y="214" text-anchor="middle">3</text></g>
  <g data-part="fan"><circle cx="530" cy="210" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="530" y="214" text-anchor="middle">4</text></g>
  <g data-part="shaft"><circle cx="430" cy="210" r="11" fill="#35e0f0" fill-opacity=".18" stroke="#35e0f0" stroke-width="2"/><text x="430" y="214" text-anchor="middle">5</text></g>
 </g>
</svg>`,
  parts:[
    {id:'coils',label:'ملفات المجال (العضو الثابت)',what:'ملفات نحاس حوالين القلب الحديدي، بتولّد مجال مغناطيسي.',physics:'التيار في الملف بيولّد مجال مغناطيسي. قطبية المجال بتتغير مع التيار المتردد.'},
    {id:'rotor',label:'العضو الدوّار (Rotor)',what:'ملف بيلف جوّه المجال.',physics:'قوة لابلاس على السلك الحامل للتيار في مجال مغناطيسي (F = B·I·L) هي مصدر العزم.'},
    {id:'com',label:'المُبدّل والفرش',what:'بيقلب اتجاه التيار في الملف كل نص لفة عشان الدوران يستمر.',physics:'بدون قلب الاتجاه، الملف هيقف بعد ربع لفة لأن القوة تبقى مضادة للحركة.'},
    {id:'shaft',label:'العمود',what:'بينقل الحركة للحمولة (مروحة، مضخة، سير).',physics:'العزم × السرعة الزاوية = القدرة الميكانيكية P = τ·ω.'},
    {id:'fan',label:'مروحة التبريد',what:'بتبرّد جسم الموتور.',physics:'الفقد النحاسي I²R بيتحول حرارة، والتبريد بيحدد الحرارة المستقرة.'}
  ],
  controls:[
    {id:'V',type:'range',label:'جهد التشغيل',min:0,max:240,step:5,unit:'فولت',def:220},
    {id:'load',type:'range',label:'الحمل على العمود',min:0,max:120,step:5,unit:'%',def:60}
  ],
  init(s){ s.V=220; s.load=60; s.w=0; s.I=0; s.tau=0; s.T=30; s.t=0; s.kwh=0; s.trip=false; s.f={}; s.theta=0; },
  step(s,dt){
    const R=18, k=1.15, J=0.03, b=0.002;
    const tl = s.load/100*2.4 + (s.f.bearing?1.1:0);
    const live = s.on && s.breaker && !s.trip;
    if(live && !s.f.jam){
      const I = (s.V - k*s.w)/R;
      const tau = k*I;
      s.w += (tau - tl - b*s.w)/J*dt;
      if(s.w < 0) s.w = 0;
    } else if(s.f.jam && live){
      s.w = 0;
    } else if(!live){
      s.w = s.w*Math.max(0, 1-dt*2.5);
    }
    s.I = live ? Math.max(0,(s.V - k*s.w)/R) : 0;
    s.tau = k*s.I;
    const Pcu = s.I*s.I*R;
    const hcool = (s.f.fanBlock? 3.5 : 7) * (0.55 + 0.45*Math.min(1, Math.abs(s.w)/120));
    s.T += (Pcu - hcool*(s.T-30))*dt/900;
    if(s.T > 145) s.trip = true;
    if(s.trip && s.T < 75) s.trip = false;
    s.kwh += (s.on && s.breaker ? s.V*s.I : 0)*dt/3.6e6;
    s.theta = (s.theta + s.w*dt*57.3) % 360;
    s.t += dt;
  },
  metrics(s){
    const Pout = s.tau*s.w, Pin = s.V*s.I;
    return [
      {k:'السرعة',v:nf(s.w*9.55,0),u:'rpm',cls:'volt'},
      {k:'التيار',v:nf(s.I,2),u:'A',cls:s.I>8?'bad':(s.I>5?'warn':'')},
      {k:'العزم',v:nf(s.tau,2),u:'N·m'},
      {k:'حرارة الملف',v:nf(s.T,0),u:'°C',cls:s.T>120?'bad':(s.T>95?'warn':'')},
      {k:'قدرة داخلة',v:nf(Pin,0),u:'W'},
      {k:'كفاءة',v:nf(Pin>1? Pout/Pin*100:0,0),u:'%',cls:'good'}
    ];
  },
  formula(s){
    const Pin = s.V*s.I, Pout = s.tau*s.w;
    return {eq:'I = (V − k·ω) ÷ R      P = τ·ω', sub:'V = '+nf(s.V,0)+' V  ·  ω = '+nf(s.w,1)+' rad/s  ·  R = 18 Ω',
      res:'I = '+nf(s.I,2)+' A   |   P_out = '+nf(Pout,0)+' W   |   η = '+nf(Pin>1?Pout/Pin*100:0,0)+'%',
      why:'القوة الدافعة العكسية k·ω بتقاوم الجهد، فكل ما الموتور يسرع التيار يقل. لو العمود وقف، مفيش قوة عكسية والتيار يبقى V/R — وده اللي بيحرق الملفات.'};
  },
  chart:{title:'التيار وحرارة الملف',series:[{key:'I',label:'التيار (A)',color:'#35e0f0'},{key:'T',label:'الحرارة (°C)',color:'#ff5470'}],min:0,max:160,unit:''},
  faults:[
    {id:'jam',label:'العمود ملزوق (Stall)',icon:'🔒',on:'الحمل زاد لدرجة إن العمود وقف.',
     why:'مفيش قوة دافعة عكسية، فالتيار يبقى V/R (أكبر تيار ممكن). القدرة كلها تتحول حرارة في الملف: P = I²R. ده أشهر سبب لحرق المواتير.'},
    {id:'bearing',label:'بلي مهترئ',icon:'⚙️',on:'احتكاك زيادة في العمود.',
     why:'احتكاك أعلى = عزم مطلوب أعلى = تيار أعلى = حرارة أعلى. الموتور بيسحب كهربا أكتر عشان يعمل نفس الشغل.'},
    {id:'fanBlock',label:'مروحة التبريد مسدودة',icon:'🌡️',on:'الهوا مش بيعدّي على جسم الموتور.',
     why:'التبريد أقل، فالحرارة المستقرة تعلى. نفس الفقد الحراري بدرجة تبريد أقل = حرارة أعلى.'},
    {id:'lowV',label:'جهد منخفض',icon:'🔋',on:'الجهد أقل من المطلوب.',
     why:'الموتور بيلف أبطأ أو مش بيقدر يبدأ تحت الحمل، والتيار يفضل عالي لأن القوة العكسية ضعيفة.'}
  ],
  challenge:{title:'شغّل الحمل الكامل بدون سخونة',desc:'وصل الحمل لـ100% وخلي حرارة الملف تحت 100° لمدة 20 ثانية.',
    check(s){ return {ok: s.load>=100 && s.T<100 && s.t>20 && s.w>50, prog: Math.min(1, s.w/190)}; }},
  quiz:[
    {q:'ليه الموتور بيسحب تيار كبير جدًا في لحظة الإقلاع؟',
     opts:['لأن المقاومة بتزيد','لأن السرعة صفر، فمفيش قوة دافعة عكسية تعارض الجهد','لأن الجهد بيزيد','لأن العزم بيقل'],a:1,
     why:'التيار = (V − kω)/R. عند ω = 0 التيار = V/R، وهو أكبر تيار ممكن. عشان كده المواتير الكبيرة بتحتاج أجهزة إقلاع.'},
    {q:'موتور بياخد 460 وات كهربا وبيطلع 380 وات حركة. الكفاءة كام؟',
     opts:['380%','82.6%','120%','17.4%'],a:1,
     why:'η = P_out/P_in = 380/460 = 0.826. الباقي (80 وات) فقد في المقاومة والاحتكاك والمغناطيسية، وبيظهر حرارة.'},
    {q:'إيه اللي بيخلي الملف يفضل يلف في نفس الاتجاه بدل ما يوقف بعد نص لفة؟',
     opts:['الوزن','المُبدّل اللي بيقلب اتجاه التيار في الملف','المغناطيس الدائم','الفرش الكربونية بس'],a:1,
     why:'المُبدّل بيقلب اتجاه التيار كل نص لفة، فالقوة المغناطيسية تفضل في اتجاه الدوران. من غيره الملف بيقف.'}
  ]
};
window.DEVICES = window.DEVICES || {};
window.DEVICES.mot = MOT;
})();
