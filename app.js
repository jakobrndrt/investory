(function(){
'use strict';
var MODS = window.MODULES || [], GLOSS = window.GLOSSARY || [], TOPICS = window.TOPICS || [], SEGS = window.SEGMENTS || [], RULES = window.RULES || [], FEATS = window.FEATURES || [], REGS = window.REGIONS || [], SRC = window.SRC || {}, JARGON = window.JARGON || [];
var app = document.getElementById('app');
var STASH = {}, VIEW = '';
function $(s, r){ return (r||document).querySelector(s); }
function $$(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }

/* ---------- storage (per-device convenience only) ---------- */
var store = {
  get: function(k, d){ try{ var v = window.localStorage.getItem('invcourse_'+k); return v ? JSON.parse(v) : d; }catch(e){ return d; } },
  set: function(k, v){ try{ window.localStorage.setItem('invcourse_'+k, JSON.stringify(v)); }catch(e){} }
};
var state = { checks: store.get("checks", {}) };
state.saved = store.get('saved', []);
function ico(n, sz, c){
  var g = (window.ICONS||{})[n]; if(!g) return '';
  var d = ''; var k = 0; for(var y=0;y<12;y++) for(var x=0;x<12;x++) if(g[y].charAt(x)==='1') d += '<circle style="--i:'+(x+y)+'" cx="'+(2*x+1)+'" cy="'+(2*y+1)+'" r=".95"/>';
  return '<svg class="ico" width="'+(sz||24)+'" height="'+(sz||24)+'" viewBox="0 0 24 24" fill="'+(c||'currentColor')+'" aria-hidden="true">'+d+'</svg>';
}
function isSaved(id){ return state.saved.indexOf(id)>-1; }
function saveBtn(){ return ''; }
function saveBtnOld(id){ return '<button class="ibtn'+(isSaved(id)?' on':'')+'" data-save="'+id+'" aria-label="'+(isSaved(id)?'Remove from saved':'Save')+'" aria-pressed="'+(isSaved(id)?'true':'false')+'">'+ico('bookmark',24)+'</button>'; }
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-save]'); if(!b) return;
  var id = b.dataset.save, i = state.saved.indexOf(id);
  if(i>-1) state.saved.splice(i,1); else state.saved.push(id);
  store.set('saved', state.saved); render(true);
});

/* ---------- formatting ---------- */
var eurF = new Intl.NumberFormat('en-IE', {style:'currency', currency:'EUR', maximumFractionDigits:0});
function eur(n){ return isFinite(n) ? eurF.format(n) : '–'; }
function f(n, d){ return isFinite(n) ? n.toFixed(d==null?2:d) : '–'; }
function compact(n){ var a = Math.abs(n); if(a>=1e6) return (n/1e6).toFixed(a>=1e7?0:1).replace(/\.0$/,'')+'M'; if(a>=1e3) return Math.round(n/1e3)+'k'; return String(Math.round(n)); }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }

/* ---------- SVG line chart ---------- */
function niceStep(x){ var p = Math.pow(10, Math.floor(Math.log(x)/Math.LN10)), q = x/p; return (q<=1?1:q<=2?2:q<=5?5:10)*p; }
function chart(o){
  var series = o.series||[], bands = o.bands||[], xs = o.xs, xfmt = o.xfmt||function(x){return x;}, yfmt = o.yfmt||compact;
  var W=600,H=290,L=50,R=12,T=10,B=28, n = xs.length, lo=Infinity, hi=-Infinity;
  series.forEach(function(s){ s.data.forEach(function(v){ if(isFinite(v)){ lo=Math.min(lo,v); hi=Math.max(hi,v);} }); });
  bands.forEach(function(b){ b.hi.forEach(function(v){ hi=Math.max(hi,v); }); b.lo.forEach(function(v){ lo=Math.min(lo,v); }); });
  lo = (o.ymin!=null) ? o.ymin : Math.min(0, lo);
  if(!isFinite(hi) || hi<=lo) hi = lo+1;
  var step = niceStep((hi-lo)/4), top = Math.ceil(hi/step)*step, bot = Math.floor(lo/step)*step;
  function X(i){ return L + (n===1?0:i*(W-L-R)/(n-1)); }
  function Y(v){ return T + (H-T-B)*(1-(v-bot)/(top-bot)); }
  var g = '', v;
  for(v=bot; v<=top+step*1e-6; v+=step){
    g += '<line class="grid" x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(v)+'" y2="'+Y(v)+'"/><text x="'+(L-6)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+yfmt(v)+'</text>';
  }
  for(var k=0;k<5;k++){ var i = Math.round(k*(n-1)/4); g += '<text x="'+X(i)+'" y="'+(H-8)+'" text-anchor="'+(k===0?'start':k===4?'end':'middle')+'">'+xfmt(xs[i])+'</text>'; }
  bands.forEach(function(b){
    var p = '';
    b.hi.forEach(function(v,i){ p += (i?'L':'M')+X(i).toFixed(1)+','+Y(v).toFixed(1); });
    for(var j=b.lo.length-1;j>=0;j--){ p += 'L'+X(j).toFixed(1)+','+Y(b.lo[j]).toFixed(1); }
    g += '<path d="'+p+'Z" style="fill:'+b.color+';opacity:'+b.opacity+'"/>';
  });
  series.forEach(function(s){
    var p = ''; s.data.forEach(function(v,i){ p += (i?'L':'M')+X(i).toFixed(1)+','+Y(v).toFixed(1); });
    g += '<path class="ln" d="'+p+'" style="stroke:'+s.color+(s.dash?';stroke-dasharray:'+s.dash:'')+'"/>';
  });
  var leg = series.concat(bands.filter(function(b){return b.name;})).map(function(s){ return '<span><i style="background:'+s.color+'"></i>'+esc(s.name)+'</span>'; }).join('');
  return '<svg class="chart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.label||'Chart')+'">'+g+'</svg><div class="legend">'+leg+'</div>';
}

/* ---------- finance helpers ---------- */
function fvSeries(start, monthly, annualNet, years){
  var rm = Math.pow(1+annualNet, 1/12)-1, v = start, out = [v];
  for(var m=1;m<=years*12;m++){ v = v*(1+rm)+monthly; if(m%12===0) out.push(v); }
  return out;
}
function bondCalc(c, y, n, F){
  var cr = c/100*F, r = y/100, p = 0, mac = 0;
  for(var t=1;t<=n;t++){ var cf = cr + (t===n?F:0), pv = cf/Math.pow(1+r,t); p += pv; mac += t*pv; }
  return {price:p, mac:mac/p, mod:mac/p/(1+r)};
}
function mulberry(a){ return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a>>>15, 1|a); t = t + Math.imul(t ^ t>>>7, 61|t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; }; }

function outs(items, cls){
  return '<div class="outs '+(cls||'')+'">'+items.map(function(it){ return '<div class="out'+(it[2]?' hi':'')+'"><b>'+it[1]+'</b><span>'+it[0]+'</span></div>'; }).join('')+'</div>';
}

/* ---------- interactive tools ---------- */
var TOOLS = {
 compound:{
  title:'Compound growth and real return', icon:'Growth over time',
  desc:'See what regular saving can become, in today’s money, after costs and inflation.',
  fields:[
   {k:'start',l:'Starting amount',v:5000,s:'€',step:100},
   {k:'monthly',l:'Monthly saving',v:300,s:'€',step:50},
   {k:'ret',l:'Return before costs (per year)',v:7,s:'%',step:0.5},
   {k:'fee',l:'Annual costs (fund + platform)',v:0.2,s:'%',step:0.1},
   {k:'inf',l:'Inflation (per year)',v:2.5,s:'%',step:0.1},
   {k:'years',l:'Years',v:25,s:'yrs',step:1,min:1,max:60}
  ],
  run:function(v){
   var net = (v.ret - v.fee)/100, ser = fvSeries(v.start, v.monthly, net, v.years), xs = ser.map(function(_,i){return i;});
   var contrib = xs.map(function(i){ return v.start + v.monthly*12*i; });
   var real = ser.map(function(x,i){ return x/Math.pow(1+v.inf/100,i); });
   var last = ser[ser.length-1], rl = real[real.length-1], c = contrib[contrib.length-1];
   return outs([['Final value (nominal)', eur(last), true],['Same, in today’s money', eur(rl), true],['You put in', eur(c)],['Growth share of the final value', f(100*(last-c)/last,0)+'%']])
    + chart({xs:xs, xfmt:function(x){return x+'y';}, yfmt:function(x){return '€'+compact(x);}, label:'Balance over time',
      series:[{name:'Nominal balance', color:'var(--accent)', data:ser},{name:'In today’s money', color:'var(--info)', data:real},{name:'Contributions', color:'var(--warm)', data:contrib, dash:'5 4'}]})
    + '<p class="note">Assumes monthly contributions and a constant return. Real markets are lumpy. Use the simulator in the portfolio module to see ranges.</p>';
  }},
 fees:{
  title:'What costs do to your wealth', icon:'Fee drag',
  desc:'Compare two funds that earn the same before costs but charge different yearly fees.',
  fields:[
   {k:'start',l:'Starting amount',v:5000,s:'€',step:100},
   {k:'monthly',l:'Monthly saving',v:300,s:'€',step:50},
   {k:'ret',l:'Return before costs',v:7,s:'%',step:0.5},
   {k:'years',l:'Years',v:30,s:'yrs',step:1,min:1,max:60},
   {k:'a',l:'Cost of fund A (per year)',v:0.2,s:'%',step:0.1},
   {k:'b',l:'Cost of fund B (per year)',v:1.5,s:'%',step:0.1}
  ],
  run:function(v){
   var A = fvSeries(v.start, v.monthly, (v.ret-v.a)/100, v.years), Bs = fvSeries(v.start, v.monthly, (v.ret-v.b)/100, v.years);
   var xs = A.map(function(_,i){return i;}), a = A[A.length-1], b = Bs[Bs.length-1];
   return outs([['Fund A after '+v.years+' years', eur(a), true],['Fund B after '+v.years+' years', eur(b)],['Lost to the higher fee', eur(a-b)],['Share of fund A’s result', f(100*(a-b)/a,0)+'%']])
    + chart({xs:xs, xfmt:function(x){return x+'y';}, yfmt:function(x){return '€'+compact(x);}, label:'Fee comparison',
      series:[{name:'Fund A', color:'var(--accent)', data:A},{name:'Fund B', color:'var(--warm)', data:Bs}]})
    + '<p class="note">Fees are taken every year from your balance, so you lose the fee and everything it would have earned afterwards.</p>';
  }},
 bond:{
  title:'Bond price and yield', icon:'Bond calculator',
  desc:'Change the market yield and see how a bond’s price reacts. Longer bonds react more.',
  fields:[
   {k:'c',l:'Coupon (per year)',v:3.5,s:'%',step:0.25},
   {k:'y',l:'Market yield',v:3.5,s:'%',step:0.25},
   {k:'n',l:'Years to maturity',v:10,s:'yrs',step:1,min:1,max:40},
   {k:'F',l:'Face value',v:100,s:'€',step:100}
  ],
  run:function(v){
   var n = Math.round(v.n), r = bondCalc(v.c, v.y, n, v.F), up = bondCalc(v.c, v.y+1, n, v.F).price, dn = bondCalc(v.c, Math.max(v.y-1,-0.9), n, v.F).price;
   var rows = '', d; for(d=-2; d<=2; d++){ var yy = Math.max(v.y+d,0), p = bondCalc(v.c, yy, n, v.F).price; rows += '<tr><td>'+f(yy,2)+'%</td><td>'+f(p,2)+'</td><td>'+(d===0?'–':f(100*(p/r.price-1),1)+'%')+'</td></tr>'; }
   var xs = [], ys = [], y0 = Math.max(0, v.y-4), i; for(i=0;i<=32;i++){ var yv = y0 + i*(8/32); xs.push(yv); ys.push(bondCalc(v.c, yv, n, v.F).price); }
   return outs([['Price', f(r.price,2), true],['Modified duration', f(r.mod,1)+' yrs', true],['Price if yield +1 pt', f(up,2)+' ('+f(100*(up/r.price-1),1)+'%)'],['Price if yield −1 pt', f(dn,2)+' (+'+f(100*(dn/r.price-1),1)+'%)']])
    + '<div class="tablewrap"><table><tr><th>Yield</th><th>Price</th><th>vs now</th></tr>'+rows+'</table></div>'
    + chart({xs:xs, xfmt:function(x){return f(x,1)+'%';}, yfmt:function(x){return String(Math.round(x));}, ymin:Math.min.apply(null, ys)*0.9, label:'Bond price versus yield',
      series:[{name:'Price at each yield', color:'var(--accent)', data:ys}]})
    + '<p class="note">Annual coupons, whole years. The curve bends: prices rise more when yields fall than they drop when yields rise (convexity).</p>';
  }},
 eeacc:{
  title:'Estonian investment account: tax deferral', icon:'Tax deferral',
  desc:'Compare an ordinary taxable account with the investeerimiskonto, where tax is only due when you withdraw more than you deposited.',
  fields:[
   {k:'init',l:'Starting deposit',v:10000,s:'€',step:500},
   {k:'add',l:'Added each year',v:3000,s:'€',step:500},
   {k:'r',l:'Return per year',v:6,s:'%',step:0.5},
   {k:'years',l:'Years',v:20,s:'yrs',step:1,min:1,max:50},
   {k:'tax',l:'Income tax rate',v:22,s:'%',step:1},
   {k:'s',l:'Gains you realise each year',v:50,s:'%',step:10,min:0,max:100}
  ],
  run:function(v){
   var t = v.tax/100, s = Math.min(Math.max(v.s,0),100)/100, r = v.r/100;
   var A = v.init, BA = v.init, Bv = v.init, C = v.init, taxPaid = 0, sa = [A - 0], sb = [Bv], xs = [0], y;
   for(y=1;y<=v.years;y++){
     A *= (1+r); Bv *= (1+r);
     var U = A-BA; if(U>0){ var real = s*U, tx = t*real; A -= tx; BA += real; taxPaid += tx; }
     A += v.add; BA += v.add; Bv += v.add; C += v.add;
     sa.push(A - t*Math.max(A-BA,0)); sb.push(Bv - t*Math.max(Bv-C,0)); xs.push(y);
   }
   var fa = sa[sa.length-1], fb = sb[sb.length-1];
   return outs([['Ordinary account, after tax', eur(fa)],['Investment account, after tax', eur(fb), true],['Extra in the investment account', eur(fb-fa), true],['Tax paid along the way (ordinary)', eur(taxPaid)]])
    + chart({xs:xs, xfmt:function(x){return x+'y';}, yfmt:function(x){return '€'+compact(x);}, label:'After-tax value of both accounts',
      series:[{name:'Investment account', color:'var(--accent)', data:sb},{name:'Ordinary account', color:'var(--warm)', data:sa}]})
    + '<p class="note">Simplified model: each year a share of your accumulated gain is sold and reinvested (switching funds, rebalancing, paid-out dividends), taxed straight away in the ordinary case. In the investment account nothing is taxed until a withdrawal exceeds your deposits. Both lines show what you’d have after tax if you cashed out at that point. If you never trade (0%), the gap is small, because you pay tax once either way. Not tax advice; check EMTA.</p>';
  }},
 drawdown:{
  title:'Losses are lopsided', icon:'Drawdown maths',
  desc:'How big a gain you need to recover from a fall, and how long it could take.',
  fields:[
   {k:'loss',l:'Portfolio falls by',v:35,s:'%',step:5,min:1,max:95},
   {k:'ret',l:'Future yearly return',v:7,s:'%',step:0.5}
  ],
  run:function(v){
   var L = Math.min(Math.max(v.loss,1),95)/100, need = 1/(1-L)-1, yrs = v.ret>0 ? Math.log(1/(1-L))/Math.log(1+v.ret/100) : Infinity;
   var rows = '', ls = [10,20,30,40,50,60,70,80,90], xs = [], ys = [];
   ls.forEach(function(l){ var nd = 1/(1-l/100)-1, y = v.ret>0 ? Math.log(1/(1-l/100))/Math.log(1+v.ret/100) : Infinity; rows += '<tr><td>−'+l+'%</td><td>+'+f(100*nd,0)+'%</td><td>'+f(y,1)+' yrs</td></tr>'; });
   for(var l=1;l<=90;l+=1){ xs.push(l); ys.push(100*(1/(1-l/100)-1)); }
   return outs([['Gain needed to break even','+'+f(100*need,0)+'%',true],['Years to recover at '+f(v.ret,1)+'% a year', f(yrs,1), true]])
    + '<div class="tablewrap"><table><tr><th>Fall</th><th>Gain needed</th><th>Years at '+f(v.ret,1)+'%</th></tr>'+rows+'</table></div>'
    + chart({xs:xs, xfmt:function(x){return '−'+x+'%';}, yfmt:function(x){return '+'+Math.round(x)+'%';}, ymin:0, label:'Gain required versus loss', series:[{name:'Gain needed', color:'var(--warm)', data:ys}]})
    + '<p class="note">Assumes a steady return after the fall. Real recoveries are bumpy and don’t follow a schedule.</p>';
  }},
 mc:{
  title:'Range of outcomes simulator', icon:'Monte Carlo',
  desc:'Thousands of random futures for a shares/bonds mix. Illustrative assumptions you can change, not a forecast.',
  seeded:true,
  fields:[
   {k:'start',l:'Starting amount',v:10000,s:'€',step:500},
   {k:'monthly',l:'Monthly saving',v:400,s:'€',step:50},
   {k:'years',l:'Years',v:25,s:'yrs',step:1,min:1,max:50},
   {k:'w',l:'Share of shares in the mix',v:80,s:'%',step:10,min:0,max:100},
   {k:'sm',l:'Shares: average return',v:7,s:'%',step:0.5},
   {k:'sv',l:'Shares: volatility',v:16,s:'%',step:1,min:1,max:60},
   {k:'bm',l:'Bonds: average return',v:3,s:'%',step:0.5},
   {k:'bv',l:'Bonds: volatility',v:6,s:'%',step:1,min:0.5,max:30},
   {k:'corr',l:'Correlation shares/bonds',v:0.2,s:'',step:0.1,min:-0.9,max:0.9},
   {k:'fee',l:'Annual costs',v:0.2,s:'%',step:0.1},
   {k:'inf',l:'Inflation',v:2.5,s:'%',step:0.1}
  ],
  run:function(v, seed){
   var N = 1500, Y = Math.round(v.years), rng = mulberry(seed||1);
   function rn(){ var a = 0, b = 0; while(!a) a = rng(); while(!b) b = rng(); return Math.sqrt(-2*Math.log(a))*Math.cos(2*Math.PI*b); }
   function ln(m,s){ var q = Math.log(1+Math.pow(s/(1+m),2)); return {mu:Math.log(1+m)-q/2, sg:Math.sqrt(q)}; }
   var ps = ln(v.sm/100, v.sv/100), pb = ln(v.bm/100, v.bv/100), w = v.w/100, rho = v.corr, ann = v.monthly*12, fee = v.fee/100, inf = v.inf/100;
   var cols = [], y, i; for(y=0;y<=Y;y++) cols.push(new Array(N));
   for(i=0;i<N;i++){
     var V = v.start; cols[0][i] = V;
     for(y=1;y<=Y;y++){
       var z1 = rn(), z2 = rho*z1 + Math.sqrt(1-rho*rho)*rn();
       var Rs = Math.exp(ps.mu+ps.sg*z1)-1, Rb = Math.exp(pb.mu+pb.sg*z2)-1;
       V = V*(1 + w*Rs + (1-w)*Rb - fee) + ann; if(V<0) V = 0;
       cols[y][i] = V/Math.pow(1+inf, y);
     }
   }
   var P = {10:[],25:[],50:[],75:[],90:[]}, xs = [];
   for(y=0;y<=Y;y++){ var c = cols[y].slice().sort(function(a,b){return a-b;}); xs.push(y); [10,25,50,75,90].forEach(function(p){ P[p].push(c[Math.min(N-1, Math.floor(p/100*N))]); }); }
   var realContrib = v.start; for(y=1;y<=Y;y++) realContrib += ann/Math.pow(1+inf,y);
   var fin = cols[Y], below = 0; for(i=0;i<N;i++) if(fin[i] < realContrib) below++;
   return outs([['Median result (today’s money)', eur(P[50][Y]), true],['Bad case (10th percentile)', eur(P[10][Y])],['Good case (90th percentile)', eur(P[90][Y])],['Chance of ending below what you put in (real)', f(100*below/N,0)+'%']])
    + chart({xs:xs, xfmt:function(x){return x+'y';}, yfmt:function(x){return '€'+compact(x);}, label:'Fan chart of simulated outcomes',
       bands:[{lo:P[10], hi:P[90], color:'var(--accent)', opacity:0.15, name:'10th–90th percentile'},{lo:P[25], hi:P[75], color:'var(--accent)', opacity:0.28, name:'25th–75th percentile'}],
       series:[{name:'Median', color:'var(--accent)', data:P[50]}]})
    + '<p class="note">1,500 simulated paths; yearly returns drawn from lognormal distributions with the averages and volatilities above; mix rebalanced annually; contributions at year end; all values in today’s money. These are assumptions, not predictions. Real markets have fatter tails and long dry spells.</p>'
    + '<button class="btn ghost small" data-act="reseed">Draw new random futures</button>';
  }}
};

function fieldHTML(t, saved){
  return '<div class="fields">'+t.fields.map(function(fl){
    var val = saved[fl.k]!=null ? saved[fl.k] : fl.v;
    return '<div class="field"><label>'+esc(fl.l)+'</label><div class="in"><input type="number" inputmode="decimal" step="'+fl.step+'" data-k="'+fl.k+'" value="'+val+'">'+(fl.s?'<span class="suf">'+esc(fl.s)+'</span>':'')+'</div></div>';
  }).join('')+'</div>';
}
function mountTool(el, id){
  var t = TOOLS[id]; if(!t) return;
  var saved = store.get('tool_'+id, {}), seed = store.get('seed_'+id, 7);
  el.innerHTML = '<h3>'+esc(t.title)+'</h3><p class="note" style="margin-top:-4px;margin-bottom:10px">'+esc(t.desc)+'</p>'+fieldHTML(t, saved)+'<div class="result"></div>';
  var res = $('.result', el), timer = null;
  function read(){
    var v = {}, keep = {};
    t.fields.forEach(function(fl){
      var inp = $('input[data-k="'+fl.k+'"]', el), x = parseFloat(String(inp.value).replace(',', '.'));
      if(!isFinite(x)) x = fl.v;
      if(fl.min!=null) x = Math.max(fl.min, x);
      if(fl.max!=null) x = Math.min(fl.max, x);
      v[fl.k] = x; keep[fl.k] = inp.value;
    });
    store.set('tool_'+id, keep);
    return v;
  }
  function run(){ try{ res.innerHTML = t.run(read(), seed); }catch(e){ res.innerHTML = '<p class="note">Check your inputs.</p>'; } }
  el.addEventListener('input', function(){ clearTimeout(timer); timer = setTimeout(run, t.seeded?200:30); });
  el.addEventListener('click', function(e){ var b = e.target.closest('[data-act="reseed"]'); if(b){ seed = Math.floor(Math.random()*1e9); store.set('seed_'+id, seed); run(); } });
  run();
}


/* ---------- segments (global switcher) ---------- */
state.seg = store.get('seg', {});
function segSel(){ var out = []; SEGS.forEach(function(d){ var v = state.seg[d.k]; if(v){ d.vals.forEach(function(x){ if(x.v===v) out.push({dim:d, val:x}); }); } }); return out; }
function segLabel(){ var s = segSel(); return s.length ? s.map(function(x){ return x.val.l; }).join(' · ') : 'Everyone (no segment)'; }
function segBar(){ return ''; }
function segBarOld(){
  var n = segSel().length;
  return '<button class="segbar" data-act="seg" aria-label="Change segment"><span class="sb-v">'+esc(n?segLabel():'Everyone')+'</span><span class="sb-c" title="'+(n?n+' set':'Choose')+'">'+ico('sliders',22)+'</span></button>';
}
function segMatch(seg){
  if(!seg) return false;
  var hit = false;
  Object.keys(seg).forEach(function(k){ if(state.seg[k] && seg[k].indexOf(state.seg[k])>-1) hit = true; });
  return hit;
}
function openSheet(){
  var old = $('#sheet'); if(old) old.remove();
  var el = document.createElement('div'); el.id = 'sheet'; el.className = 'sheet';
  function body(){
    return '<div class="sheet-bg" data-act="close"></div><div class="sheet-p" role="dialog" aria-label="Segment"><div class="sheet-sc">'
     + '<div class="sheet-h"><b>Who are you designing for?</b><button class="ibtn" data-act="close" aria-label="Close">'+ico('close',22)+'</button></div>'
     + '<p class="sheet-sub">Pick any mix. Topics, patterns, pitfalls, the checklist and the translator re-frame to match.</p>'
     + SEGS.map(function(d){
        return '<div class="sg"><div class="sg-h">'+esc(d.label)+'</div><div class="chips">'+d.vals.map(function(x){
          return '<button class="chip'+(state.seg[d.k]===x.v?' on':'')+'" data-k="'+d.k+'" data-v="'+x.v+'" title="'+esc(x.d)+'">'+esc(x.l)+'</button>';
        }).join('')+'</div></div>';
      }).join('')
     + '<div class="sg-d" id="sgd"></div></div><div class="sheet-ft"><div class="row"><button class="btn ghost" style="flex:0 0 auto;width:auto;margin:0" data-act="clear">Clear all</button><button class="btn" style="margin:0" data-act="close">Done</button></div></div></div>';
  }
  el.innerHTML = body(); document.body.appendChild(el);
  function desc(){
    var s = segSel(); $('#sgd').innerHTML = s.length ? s.map(function(x){ return '<p><b>'+esc(x.val.l)+':</b> '+esc(x.val.d)+'</p>'; }).join('') : '<p class="note">No segment chosen: you see the general picture plus every segment’s notes.</p>';
  }
  desc();
  el.addEventListener('click', function(e){
    var t = e.target.closest('[data-act],[data-k]'); if(!t) return;
    if(t.dataset.act==='close'){ el.remove(); return; }
    if(t.dataset.act==='clear'){ state.seg = {}; }
    else if(t.dataset.k){ if(state.seg[t.dataset.k]===t.dataset.v) delete state.seg[t.dataset.k]; else state.seg[t.dataset.k] = t.dataset.v; }
    store.set('seg', state.seg);
    $$('.chip[data-k]', el).forEach(function(c){ c.classList.toggle('on', state.seg[c.dataset.k]===c.dataset.v); });
    desc(); render(true);
  });
}
document.addEventListener('click', function(e){ if(e.target.closest('[data-act="seg"]')) openSheet(); });

function srcLinks(keys){
  return '<div class="srcs">'+keys.filter(function(k){ return SRC[k]; }).map(function(k){ return '<a href="'+SRC[k].u+'" target="_blank" rel="noopener">'+esc(SRC[k].l)+'</a>'; }).join('')+'</div>';
}
function stamp(d){ return '<span class="stamp">Verified '+esc(d)+'</span>'; }
function row(href, num, title, desc, meta){
  return '<a class="card link'+(!desc&&!meta?' compact':'')+'" href="'+href+'"><div class="row">'+(num?'<div class="num">'+num+'</div>':'')+'<div class="grow"><h3>'+esc(title)+'</h3>'+(desc?'<p>'+esc(desc)+'</p>':'')+(meta?'<p class="meta">'+meta+'</p>':'')+'</div>'+ico('chevron-right',22)+'</div></a>';
}
function backBtn(href, txt){ return ''; }
function backBtnOld(href, txt){ return '<a class="back" href="'+href+'">'+ico('chevron-left',20)+txt+'</a>'; }
function linkBtn(href, txt){ return '<a class="btn ghost" href="'+href+'">'+txt+'</a>'; }

/* ---------- views ---------- */
function topicTitle(h){
  var r = '';
  if(h.indexOf('tp-')===0){ var id = h.slice(3).split('.')[0]; TOPICS.forEach(function(t){ if(t.id===id) r = t.title; }); }
  else if(h.indexOf('m-')===0){ var m0 = h.slice(2); MODS.forEach(function(m){ if(m.id===m0) r = m.title; }); }
  return r;
}
function searchIndex(){
  var out = [];
  TOPICS.forEach(function(t){ out.push({k:'Topic', t:t.title, d:t.summary, h:'#tp-'+t.id}); });
  MODS.forEach(function(m){ out.push({k:'Module', t:m.title, d:m.summary, h:'#m-'+m.id}); });
  out.push({k:'Tool', t:'Design review checklist', d:'Feature, markets and segment give rules and pitfalls.', h:'#t-review'});
  out.push({k:'Tool', t:'Jargon translator', d:'Any term in plain words.', h:'#t-jargon'});
  Object.keys(TOOLS).forEach(function(k){ out.push({k:'Tool', t:TOOLS[k].title, d:TOOLS[k].desc, h:'#t-'+k}); });
  allTerms().forEach(function(g){ out.push({k:'Term', t:g[0], d:g[1]+' '+(((window.TERMDEPTH||{})[g[0].toLowerCase()]||{}).d||''), s:g[1], h:'#glossary', q:tslug(g[0])}); });
  return out;
}
function bindSearch(){
  var inp = $('#hs'), box = $('#hsr'); if(!inp) return;
  var IDX = searchIndex();
  function rank(x, q){ var t = x.t.toLowerCase(); return t.indexOf(q)===0 ? 0 : t.indexOf(q)>-1 ? 1 : 2; }
  inp.addEventListener('input', function(){
    var q = inp.value.toLowerCase().trim();
    if(q.length<2){ box.innerHTML = ''; return; }
    var hits = IDX.filter(function(x){ return x.t.toLowerCase().indexOf(q)>-1 || x.d.toLowerCase().indexOf(q)>-1; });
    hits.sort(function(a,b){ return rank(a,q)-rank(b,q); });
    box.innerHTML = hits.length ? hits.slice(0,8).map(function(x){
      return '<a href="'+x.h+'"'+(x.q?' data-q="'+esc(x.q)+'"':'')+'><span class="k">'+x.k+'</span><span class="grow"><b>'+hl(x.t,q)+'</b><small>'+esc(x.d.length>90?x.d.slice(0,88)+'…':x.d)+'</small></span>'+ico('chevron-right',20)+'</a>';
    }).join('') : '<p class="muted" style="padding:10px 6px">No match.</p>';
  });
  box.addEventListener('click', function(e){ var a = e.target.closest('a[data-q]'); if(a) window.__open = a.dataset.q; });
  if(window.__focusSearch){ window.__focusSearch = false; inp.focus(); }
}
function pick3(){
  var T = allTerms(), DEP = window.TERMDEPTH || {};
  var pool = T.filter(function(g){ return DEP[g[0].toLowerCase()]; });
  var seen = store.get('seen', []);
  var fresh = pool.filter(function(g){ return seen.indexOf(tslug(g[0]))<0; });
  if(fresh.length<3){ seen = []; fresh = pool.slice(); }
  for(var k=fresh.length-1;k>0;k--){ var r = Math.floor(Math.random()*(k+1)), t = fresh[k]; fresh[k] = fresh[r]; fresh[r] = t; }
  var pick = fresh.slice(0,3).map(function(g){ return tslug(g[0]); });
  store.set('seen', seen.concat(pick)); window.__hset = pick;
  return pick;
}
function todayIdx(pool){ var n = new Date(), k = n.getFullYear()*372+n.getMonth()*31+n.getDate(), h = 0; for(var i=0;i<String(k).length;i++) h = (h*31 + k*7 + i)|0; return Math.abs(k*2654435761 % pool.length); }
function viewHome(){
  var DEP = window.TERMDEPTH || {}, SAY = window.TERMSAY || {};
  var pool = allTerms().filter(function(g){ return DEP[g[0].toLowerCase()] && SAY[g[0].toLowerCase()]; });
  var off = window.__homeOff || 0;
  function card(){
    var g = pool[(todayIdx(pool)+off) % pool.length], key = g[0].toLowerCase(), sy = SAY[key], v = (window.TERMVIS||{})[key] || {};
    var one = v.one || g[1];
    return '<article class="today"><div class="tlab"><span>'+(off? 'Another term' : 'Term of the day')+'</span></div><h1 class="tti">'+esc(g[0])+'</h1><p class="tone">'+esc(one)+'</p>'
      + '<div class="tsay"><div class="lab">In plain words</div><p>'+esc(sy[0])+'</p><div class="lab">Like this</div><p>'+esc(sy[1])+'</p></div>'
      + '<div class="tbtns"><a class="tgo" href="#glossary/'+tslug(g[0])+'">Open term</a>'
      + '<button class="tmore" type="button">Another</button></div></article>';
  }
  window.__todayHtml = card;
  app.innerHTML = '<div class="tick" id="mkt"></div><div id="today">'+card()+'</div>';
  marketWidget(document.getElementById('mkt'));
  document.getElementById('today').onclick = function(e){ if(e.target.closest && e.target.closest('.tmore')){ window.__homeOff = (window.__homeOff||0)+1; off = window.__homeOff; this.innerHTML = card(); } };
}

function viewLearn(){
  app.innerHTML = '<div class="eyebrow">Learn</div><h1>Topics</h1>'+segBar()
   + '<div class="cards">'+TOPICS.map(function(t,i){ return row('#tp-'+t.id, ('0'+(i+1)).slice(-2), t.title, t.summary, stamp(t.verified)); }).join('')+'</div>'
   + '<div class="sech"><h2>Foundations</h2></div><p class="muted" style="margin-top:6px">Core finance, in order. Read once, return when a topic assumes it.</p>'
   + '<div class="cards">'+MODS.map(function(m,i){ return row('#m-'+m.id, ('0'+(i+1)).slice(-2), m.title, m.summary, '<span class="stamp">'+esc(m.time)+'</span>'); }).join('')+'</div>';
}

var LENSES = [['overview','Overview'],['mechanics','Mechanics'],['user','User lens'],['patterns','Patterns'],['reg','Regulation'],['pitfalls','Pitfalls'],['sources','Sources']];
function viewTopic(arg){
  var parts = arg.split('.'), id = parts[0], lens = parts[1] || '', t = null, ti = 0;
  TOPICS.forEach(function(x,i){ if(x.id===id){ t = x; ti = i; } });
  if(!t){ location.hash = '#learn'; return; }
  if(!lens) return topicSummary(t, ti);
  var li = -1; LENSES.forEach(function(l,i){ if(l[0]===lens) li = i; });
  if(li<0){ location.hash = '#tp-'+id; return; }
  return reader(t, ti, li, parseInt(parts[2],10)||1);
}
function parseCards(html){
  var box = document.createElement('div'); box.innerHTML = html;
  var out = [], cur = null;
  Array.prototype.slice.call(box.childNodes).forEach(function(n){
    var tag = n.nodeType===1 ? n.tagName : '';
    if(tag==='H2' || tag==='H3'){
      if(cur && !cur.h.trim()){ cur.k = cur.t; cur.t = n.textContent; }
      else { cur = {t:n.textContent, h:''}; out.push(cur); }
    } else {
      if(!cur){ cur = {t:'', h:''}; out.push(cur); }
      cur.h += n.nodeType===1 ? n.outerHTML : (n.textContent.trim() ? '<p>'+esc(n.textContent)+'</p>' : '');
    }
  });
  return out.filter(function(c){ return c.h.trim(); });
}
var REGN = {EU:'European Union',EE:'Estonia',LV:'Latvia',LT:'Lithuania',UK:'United Kingdom',US:'United States'};
function lensCards(t, lens){
  var c = [];
  if(lens==='overview') return parseCards(t.overview);
  if(lens==='mechanics') return parseCards(t.mechanics);
  if(lens==='user'){
    var u = t.user;
    c.push({k:'User lens', t:'How people approach it', h:'<p>'+u.general+'</p>'+(segSel().length?'':'<p class="muted">No segment chosen. The next cards cover everyone; pick a segment with the sliders button to see only yours.</p>')});
    SEGS.forEach(function(d){
      var chosen = state.seg[d.k];
      d.vals.forEach(function(x){
        if(chosen && x.v!==chosen) return;
        var s = u.seg[x.v];
        if(!s){ if(chosen) c.push({k:d.label, t:x.l, h:'<p>No specific note for this topic. '+esc(x.d)+' Use the general picture.</p>'}); return; }
        c.push({k:d.label, t:x.l, h:'<p><b>Mental model.</b> '+s.m+'</p><p><b>Design for it.</b> '+s.d+'</p><p class="warnp"><b>Watch out.</b> '+s.p+'</p>'});
      });
    });
    return c;
  }
  if(lens==='patterns'){
    RULES.filter(function(r){ return r.seg && segMatch(r.seg) && r.f.some(function(x){ return (TFEAT[t.id]||[]).indexOf(x)>-1; }); }).forEach(function(r){
      var s = SRC[r.s];
      c.push({k:'For your segment', t:r.x, h:'<p>'+esc(r.w)+'</p>'+(s?'<p class="src"><a href="'+s.u+'" target="_blank" rel="noopener">'+esc(s.l)+'</a></p>':'')});
    });
    ['protect','option'].forEach(function(k){
      t.patterns.filter(function(p){ return p.k===k; }).forEach(function(p){
        c.push({k:k==='protect'?'Firm · protect the user':'Your call · trade-off', t:p.t, h:p.h, warn:k==='protect'});
      });
    });
    return c;
  }
  if(lens==='reg'){
    return t.reg.map(function(r){ return {k:'Verified '+r.verified, t:REGN[r.r]||r.r, h:r.h+srcLinks(r.src)}; });
  }
  if(lens==='pitfalls'){
    var items = t.pitfalls.map(function(p,i){ return {p:p, m:segMatch(p.seg), i:i}; });
    items.sort(function(a,b){ return (b.m?1:0)-(a.m?1:0) || a.i-b.i; });
    return items.map(function(x){ return {k:x.m?'Matches your segment':'Pitfall', t:x.p.t, h:x.p.h, warn:true}; });
  }
  return [{k:'Verified '+t.verified, t:'Sources', h:'<p class="muted">Where rules were unsettled or coverage is light, the cards say so.</p>'+srcLinks(t.sources)}];
}
function allDeck(t){ return LENSES.map(function(l){ return lensCards(t, l[0]); }); }
function reader(t, ti, li, n){
  var deck = allDeck(t), id = t.id, cards = deck[li], total = cards.length;
  if(n<1) n = 1; if(n>total) n = total;
  var c = cards[n-1], lens = LENSES[li][0];
  var pos = li*1000+n, dir = (window.__rpos==null || pos===window.__rpos) ? 0 : (pos>window.__rpos ? 1 : -1); window.__rpos = pos; window.__rdir = dir;
  function hashOf(l,k){ return '#tp-'+id+'.'+LENSES[l][0]+'.'+k; }
  var prevH = n>1 ? hashOf(li,n-1) : (li>0 ? hashOf(li-1, deck[li-1].length) : '#tp-'+id);
  var nextH, nextT = 'Continue';
  if(n<total) nextH = hashOf(li,n+1);
  else if(li<deck.length-1){ nextH = hashOf(li+1,1); nextT = 'Next: '+LENSES[li+1][1]; }
  else { nextH = '#tp-'+id; nextT = 'Done'; }
  window.__nextH = nextH; window.__prevH = prevH;
  var segs = deck.map(function(cs,i){ var f = i<li ? 100 : i===li ? Math.round(n/total*100) : 0; return '<i class="rseg'+(i===li?' cur':'')+'" title="'+LENSES[i][1]+'"><b style="width:'+f+'%"></b></i>'; }).join('');
  document.body.dataset.lens = lens;
  app.innerHTML = '<div class="reader">'
   + '<div class="rtop"><a class="ibtn" href="#tp-'+id+'" aria-label="Close">'+ico('close',22)+'</a><div class="rtitle">'+esc(t.title)+'</div><button class="ibtn" data-act="lensmenu" data-t="'+id+'" data-li="'+li+'" aria-label="Sections">'+ico('layout-columns',22)+'</button><button class="ibtn" data-act="seg" aria-label="Change segment">'+ico('sliders',22)+'</button></div>'
   + '<div class="dwrap"><div class="dcard'+(c.warn?' warnc':'')+(c.h.length<460?' short':'')+'" id="dcard"><div class="dbody">'
   + (c.k?'<div class="sg-h">'+esc(c.k)+'</div>':'') + (c.t?'<h2 class="dt">'+esc(c.t)+'</h2>':'') + '<div class="db">'+c.h.replace(/<p>Estonian: [\s\S]*?<\/p>/g,'')+'</div></div></div></div>'
   + '<div class="rnav"><a class="ibtn big" href="'+prevH+'" aria-label="Previous">'+ico('chevron-left',24)+'</a><div class="rstep"><b>'+n+' / '+total+'</b><span>'+LENSES[li][1]+'</span></div><a class="btn" href="'+nextH+'">'+nextT+' '+ico('arrow-right',22)+'</a></div>'
   + '</div>';
}
function openLensMenu(tid, cur){
  var t = null; TOPICS.forEach(function(x){ if(x.id===tid) t = x; }); if(!t) return;
  var deck = allDeck(t);
  var old = $('#sheet'); if(old) old.remove();
  var el = document.createElement('div'); el.id = 'sheet'; el.className = 'sheet';
  el.innerHTML = '<div class="sheet-bg" data-act="close"></div><div class="sheet-p" role="dialog" aria-label="Sections"><div class="sheet-sc"><div class="sheet-h"><b>Jump to</b><button class="ibtn" data-act="close" aria-label="Close">'+ico('close',22)+'</button></div><p class="sheet-sub">'+esc(t.title)+'</p>'
   + LENSES.map(function(l,i){ return '<a class="card link compact'+(i===cur?' curlens':'')+'" href="#tp-'+tid+'.'+l[0]+'.1" data-act="close"><div class="row"><div class="grow"><h3>'+l[1]+'</h3><p>'+deck[i].length+' card'+(deck[i].length===1?'':'s')+'</p></div>'+ico('chevron-right',22)+'</div></a>'; }).join('')
   + '</div></div>';
  document.body.appendChild(el);
  el.addEventListener('click', function(e){ if(e.target.closest('[data-act="close"]')) setTimeout(function(){ el.remove(); }, 0); });
}
document.addEventListener('click', function(e){
  var m = e.target.closest('[data-act="lensmenu"]'); if(m) openLensMenu(m.dataset.t, +m.dataset.li);
});
document.addEventListener('keydown', function(e){
  if(!$('.reader') || /input|textarea/i.test(e.target.tagName||'')) return;
  if(e.key==='ArrowRight' && window.__nextH) location.hash = window.__nextH;
  if(e.key==='ArrowLeft' && window.__prevH) location.hash = window.__prevH;
});
(function(){
  var sx = 0, sy = 0;
  document.addEventListener('touchstart', function(e){ if(!e.target.closest('#dcard')) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, {passive:true});
  document.addEventListener('touchend', function(e){
    if(!e.target.closest('#dcard') || !sx) return;
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = 0;
    if(Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy)*1.6){ var h = dx<0 ? window.__nextH : window.__prevH; if(h) location.hash = h; }
  }, {passive:true});
})();
function segCard(d, x, d2){
  return '<div class="card seg"><div class="sg-h">'+esc(d.label)+'</div><h3>'+esc(x.l)+'</h3>'
   +'<p><b>Mental model.</b> '+d2.m+'</p><p><b>Design for it.</b> '+d2.d+'</p><p class="warnp"><b>Watch out.</b> '+d2.p+'</p></div>';
}
function lensUser(t){
  var u = t.user, h = '<h2>How people approach it</h2><p>'+u.general+'</p>', sel = segSel();
  if(!sel.length) h += '<div class="callout"><b class="t">Tip</b><p>Choose a segment above to see only the people you are designing for. Below is everyone.</p></div>';
  SEGS.forEach(function(d){
    var chosen = state.seg[d.k];
    if(chosen){
      d.vals.forEach(function(x){ if(x.v!==chosen) return; h += u.seg[x.v] ? segCard(d, x, u.seg[x.v]) : '<div class="card seg"><div class="sg-h">'+esc(d.label)+'</div><h3>'+esc(x.l)+'</h3><p>No specific note for this topic. '+esc(x.d)+' Use the general picture above.</p></div>'; });
    }
  });
  SEGS.forEach(function(d){
    if(state.seg[d.k]) return;
    if(!d.vals.some(function(x){ return u.seg[x.v]; })) return;
    h += '<h3>'+esc(d.label)+'</h3>'+d.vals.map(function(x){
      var s = u.seg[x.v]; if(!s) return '';
      return '<details><summary>'+esc(x.l)+'</summary><p><b>Mental model.</b> '+s.m+'</p><p><b>Design for it.</b> '+s.d+'</p><p class="warnp"><b>Watch out.</b> '+s.p+'</p></details>';
    }).join('');
  });
  return h;
}
function ruleHTML(r){
  var feat = r.f.map(function(id){ var f0 = FEATS.filter(function(x){ return x.id===id; })[0]; return f0?f0.l:id; }).join(', ');
  var s = SRC[r.s];
  return '<div class="rule '+r.t+'"><p class="rx">'+esc(r.x)+'</p><p class="rw">'+esc(r.w)+'</p><p class="rm"><span class="tag '+(r.c==='checked'?'ok':'')+'">'+(r.c==='checked'?'checked against source':'standard rule, not re-fetched')+'</span> '+(s?'<a href="'+s.u+'" target="_blank" rel="noopener">'+esc(s.l)+'</a>':'')+'</p></div>';
}
var TFEAT = {risk:['riskq','recommend','review','onboard'], trade:['order','warn'], pension:['pension','switch'], robo:['recommend','riskq','review'], costs:['costs','perf'], engage:['engage'], complex:['leverage','crypto','warn','discover'], esg:['esg']};
function lensPatterns(t){
  var h = '<h2>Design patterns</h2><p class="muted"><span class="tag prot">Firm</span> user-protection positions. <span class="tag opt">Your call</span> neutral trade-offs.</p>';
  var segRules = RULES.filter(function(r){ return r.seg && segMatch(r.seg) && r.f.some(function(x){ return (TFEAT[t.id]||[]).indexOf(x)>-1; }); });
  if(segRules.length) h += '<h3>For your segment</h3>'+segRules.map(ruleHTML).join('');
  else if(!segSel().length) h += '<div class="callout"><b class="t">Tip</b><p>Choose a segment to add segment-specific rules here.</p></div>';
  ['protect','option'].forEach(function(k){
    var items = t.patterns.filter(function(p){ return p.k===k; });
    h += '<h3>'+(k==='protect'?'Firm: protect the user':'Your call: trade-offs')+'</h3>'+items.map(function(p){
      return '<details'+(k==='protect'?'':'')+'><summary>'+esc(p.t)+'</summary>'+p.h+'</details>';
    }).join('');
  });
  return h;
}
function lensReg(t){
  var names = {EU:'EU',EE:'Estonia',LV:'Latvia',LT:'Lithuania',UK:'United Kingdom',US:'United States'};
  var h = '<h2>Regulation</h2><p class="muted">Each region carries its own verified-on stamp. Education, not legal advice.</p>';
  t.reg.forEach(function(r,i){
    h += '<details'+(i===0?' open':'')+'><summary>'+esc(names[r.r])+' '+stamp(r.verified)+'</summary>'+r.h+srcLinks(r.src)+'</details>';
  });
  return h;
}
function lensPitfalls(t){
  var items = t.pitfalls.map(function(p,i){ return {p:p, m:segMatch(p.seg), i:i}; });
  items.sort(function(a,b){ return (b.m?1:0)-(a.m?1:0) || a.i-b.i; });
  return '<h2>Pitfalls and dark patterns</h2><p class="muted">Flagged ones match your segment.</p>'+items.map(function(x){
    return '<div class="card pit'+(x.m?' match':'')+'"><h3>'+esc(x.p.t)+(x.m?' <span class="tag opt">your segment</span>':'')+'</h3>'+x.p.h+'</div>';
  }).join('');
}

function firstP(h){ var m = /<p[^>]*>([\s\S]*?)<\/p>/.exec(h||''); return m ? m[1] : (h||''); }
function keyRule(t){
  var feats = TFEAT[t.id]||[];
  var rs = RULES.filter(function(r){ return r.f.some(function(x){ return feats.indexOf(x)>-1; }); });
  var pick = rs.filter(function(r){ return r.t==='must' && r.seg && segMatch(r.seg); })[0] || rs.filter(function(r){ return r.t==='must'; })[0] || rs[0];
  if(pick) return {x:pick.x, w:pick.w, must:pick.t==='must'};
  var p = t.patterns.filter(function(q){ return q.k==='protect'; })[0] || t.patterns[0];
  return p ? {x:p.t, w:firstP(p.h).replace(/<[^>]+>/g,''), must:false} : null;
}
function keyPit(t){
  var items = t.pitfalls.map(function(p,i){ return {p:p, m:segMatch(p.seg), i:i}; });
  items.sort(function(a,b){ return (b.m?1:0)-(a.m?1:0) || a.i-b.i; });
  return items[0] ? items[0].p : null;
}
function briefText(t){
  var r = keyRule(t), p = keyPit(t);
  return t.title+'\n'+t.summary+'\n\nFor: '+segLabel()+(r?'\nKey rule: '+r.x:'')+(p?'\nKey pitfall: '+p.t+'. '+firstP(p.h).replace(/<[^>]+>/g,''):'')+'\nVerified '+t.verified+'. Investory. Education, not advice.';
}
var LENSINFO = {
  overview:['book','What it is, and the one idea to keep'],
  mechanics:['sliders','How it works underneath'],
  user:['chat','How different people approach it'],
  patterns:['layout-columns','Firm protections and open design choices'],
  reg:['shield','Rules by region, each with a date'],
  pitfalls:['alert','Dark patterns and common mistakes'],
  sources:['notes','Where each fact comes from']
};
function lensMeta(t, k){
  if(k==='patterns') return t.patterns.length+' patterns';
  if(k==='reg') return t.reg.length+' regions';
  if(k==='pitfalls') return t.pitfalls.length+' pitfalls';
  if(k==='sources') return t.sources.length+' sources';
  if(k==='user') return SEGS.length+' segment lenses';
  return '';
}
function topicSummary(t, ti){
  var r = keyRule(t), p = keyPit(t), id = t.id, nx = TOPICS[ti+1];
  var rest = LENSES.filter(function(l){ return l[0]!=='overview'; });
  app.innerHTML = '<h1>'+esc(t.title)+'</h1>'
   + '<p class="lead">'+esc(t.summary)+'</p>'
   + '<div class="sech"><h2>At a glance</h2></div>'
   + '<div class="glance">'
   + (r ? '<div class="card'+(r.must?' must':'')+'"><div class="sg-h" style="color:'+(r.must?'var(--warm)':'var(--accent)')+'">Key rule</div><h3 style="margin-top:8px;line-height:1.45">'+esc(r.x)+'</h3>'+(r.w?'<p>'+esc(r.w)+'</p>':'')+'<a class="more" href="#tp-'+id+'.patterns.1">All patterns and rules '+ico('chevron-right',16)+'</a></div>' : '')
   + (p ? '<div class="card pit match"><div class="sg-h" style="color:var(--warm)">Key pitfall</div><h3 style="margin-top:8px">'+esc(p.t)+'</h3><p>'+firstP(p.h)+'</p><a class="more" href="#tp-'+id+'.pitfalls.1">All '+t.pitfalls.length+' pitfalls '+ico('chevron-right',16)+'</a></div>' : '')
   + '</div>'
   + '<div class="sech"><h2>Explore</h2></div>'
   + '<div class="tiles">'+rest.map(function(l){
       var info = LENSINFO[l[0]], m = lensMeta(t, l[0]);
       return '<a class="card link tile" href="#tp-'+id+'.'+l[0]+'.1"><span class="tic">'+ico(info[0],26)+'</span><h3>'+l[1]+'</h3><p>'+info[1]+'</p>'+(m?'<span class="sg-h">'+m+'</span>':'')+'</a>';
     }).join('')+'</div>'
   ;
}
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-brief]'); if(!b) return;
  var t = null; TOPICS.forEach(function(x){ if(x.id===b.dataset.brief) t = x; });
  if(t) copyText(briefText(t), b);
});
function viewSaved(){
  var AC = ['sage','sand','clay'];
  var items = state.saved.map(function(h){ return {h:h, t:topicTitle(h)}; }).filter(function(x){ return x.t; });
  app.innerHTML = '<div class="eyebrow">Yours</div><h1>Saved</h1>'
   + (items.length ? items.map(function(x,i){ return '<a class="card link '+AC[i%3]+'" href="#'+x.h+'"><div class="row"><div class="grow"><div class="sg-h">'+(x.h.indexOf('tp-')===0?'Topic':'Foundations')+'</div><h3 style="margin-top:6px">'+esc(x.t)+'</h3></div>'+ico('chevron-right',22)+'</div></a>'; }).join('')
     : '<div class="card"><h3>Nothing saved yet</h3><p>Tap the bookmark on any topic or module to keep it here. Saved on this device only.</p></div><a class="btn" href="#learn">Browse topics</a>');
}

function viewModule(id){
  var idx = -1; MODS.forEach(function(m,i){ if(m.id===id) idx = i; });
  if(idx<0){ location.hash = '#learn'; return; }
  var m = MODS[idx], nx = MODS[idx+1], pv = MODS[idx-1];
  app.innerHTML = '<div class="tbar">'+backBtn('#learn','All topics').replace('class="back"','class="back" style="margin:0"')+'<span class="grow"></span>'+saveBtn('m-'+id)+'</div><div class="eyebrow">Foundations · '+(idx+1)+' of '+MODS.length+' · '+esc(m.time)+'</div><h1>'+esc(m.title)+'</h1><p class="muted">'+esc(m.summary)+'</p>'
   + m.sections.map(function(s){ return '<h2>'+esc(s.h)+'</h2>'+s.html; }).join('')
   + '<div class="takeaways"><h3>Key takeaways</h3><ul>'+m.takeaways.map(function(t){ return '<li>'+t+'</li>'; }).join('')+'</ul></div>'
   + (nx ? linkBtn('#m-'+nx.id,'Next: '+esc(nx.title)+' '+ico('arrow-right',20)) : linkBtn('#tools','Tools'))
   + (pv ? linkBtn('#m-'+pv.id,ico('chevron-left',20)+' '+esc(pv.title)) : '');
  $$('[data-widget]').forEach(function(el){ mountTool(el, el.dataset.widget); });
  var cl = $('#checklist'); if(cl) mountChecklist(cl);
}
var CHECK = [
 'Emergency fund of 3–6 months set aside',
 'Expensive debt paid off or on a clear plan',
 'Goals and time horizons written down',
 'Target mix of shares/bonds/cash chosen',
 'Broker or bank verified in an official register',
 'Investment account (investeerimiskonto) opened, if suitable',
 'Core funds checked: index, domicile, cost, size',
 'Monthly standing order set up',
 'Rebalancing rule written down',
 'One-page investment policy written',
 'Pension pillars II and III reviewed',
 'Scam red flags read and understood'
];
function mountChecklist(el){
  el.innerHTML = CHECK.map(function(t,i){ return '<label class="check"><input type="checkbox" data-i="'+i+'"'+(state.checks[i]?' checked':'')+'><span>'+esc(t)+'</span></label>'; }).join('');
  el.addEventListener('change', function(e){ var c = e.target.closest('input'); if(!c) return; state.checks[c.dataset.i] = c.checked; store.set('checks', state.checks); });
}


function viewTools(){
  var keys = Object.keys(TOOLS);
  app.innerHTML = '<div class="eyebrow">Hands-on</div><h1>Tools</h1>'
   + '<div class="cards">'+row('#t-review','', 'Design review checklist', 'Feature, markets and segment give rules, firm protections and open choices.')
   + row('#t-jargon','', 'Jargon translator', 'Plain-language versions of a term by experience level.')+'</div>'
   + '<div class="sech"><h2>Finance calculators</h2></div>'
   + '<div class="cards">'+keys.map(function(k){ var t = TOOLS[k]; return row('#t-'+k,'', t.title, t.desc); }).join('')+'</div>';
}
function viewTool(k){
  if(k==='jargon') return viewJargon();
  if(k==='review') return viewReview();
  if(!TOOLS[k]){ location.hash = '#tools'; return; }
  app.innerHTML = backBtn('#tools','All tools')+'<div class="widget" id="tw" style="margin-top:4px"></div>';
  mountTool($('#tw'), k);
}

var LEVELS = [['never','Never invested'],['beginner','Beginner'],['intermediate','Intermediate'],['advanced','Advanced']];
var jstate = {q:'', i:0};
function viewJargon(){
  var lv = state.seg.exp || 'beginner';
  app.innerHTML = backBtn('#tools','All tools')+'<div class="eyebrow">Tool</div><h1>Jargon translator</h1><p class="muted">Pick a term; read it at the level of the person you are designing for. Uses the Experience level from your segment (change it below).</p>'+segBar()
   + '<input class="search" id="jq" type="search" placeholder="Search a term" autocomplete="off" value="'+esc(jstate.q)+'"><div id="jl" class="chips"></div><div id="jo"></div>';
  function list(){
    var q = jstate.q.toLowerCase().trim();
    var items = JARGON.map(function(j,i){ return {j:j,i:i}; }).filter(function(x){ return !q || x.j[0].toLowerCase().indexOf(q)>-1; });
    $('#jl').innerHTML = items.map(function(x){ return '<button class="chip'+(x.i===jstate.i?' on':'')+'" data-i="'+x.i+'">'+esc(x.j[0])+'</button>'; }).join('') || '<span class="muted">No match.</span>';
  }
  function out(){
    var j = JARGON[jstate.i], cur = state.seg.exp || 'beginner';
    var idx = {never:2, beginner:3, intermediate:4, advanced:5};
    $('#jo').innerHTML = '<div class="card"><h3>'+esc(j[0])+'</h3><div class="sg-h" style="margin-top:8px">'+esc(LEVELS.filter(function(l){return l[0]===cur;})[0][1])+'</div><p class="big">'+esc(j[idx[cur]])+'</p><button class="btn small ghost" data-act="copyj">Copy</button></div>'
     + '<details><summary>All four levels</summary>'+LEVELS.map(function(l){ return '<p><b>'+l[1]+'.</b> '+esc(j[idx[l[0]]])+'</p>'; }).join('')+'</details>'
     + '<p class="note">Plain-language lines are drafts for design reference. Check wording with compliance before shipping it to users.</p>';
  }
  list(); out();
  $('#jq').addEventListener('input', function(){ jstate.q = this.value; list(); });
  app.onclick = function(e){
    var c = e.target.closest('#jl .chip'); if(c){ jstate.i = parseInt(c.dataset.i,10); list(); out(); return; }
    if(e.target.closest('[data-act="copyj"]')){ var j = JARGON[jstate.i], cur = state.seg.exp || 'beginner'; var idx = {never:2, beginner:3, intermediate:4, advanced:5}; copyText(j[0]+': '+j[idx[cur]], e.target); }
  };
}
function copyText(s, btn){
  function ok(){ if(!btn) return; if(btn.classList.contains('ibtn')){ btn.classList.add('copied'); setTimeout(function(){ btn.classList.remove('copied'); }, 1400); } else btn.textContent = 'Copied'; }
  function no(){ if(btn && !btn.classList.contains('ibtn')) btn.textContent = 'Copy not allowed'; }
  try{ navigator.clipboard.writeText(s).then(ok, no); }catch(e){ no(); }
}

var rv = store.get('rv', {feature:'riskq', regions:['EU','EE']});
function viewReview(){
  app.innerHTML = backBtn('#tools','All tools')+'<div class="eyebrow">Tool</div><h1>Design review checklist</h1><p class="muted">Choose a feature and the markets you launch in. Segment comes from the switcher.</p>'+segBar()
   + '<h3>Feature</h3><div class="chips" id="rf"></div><h3>Markets</h3><div class="chips" id="rr"></div><div id="ro"></div>';
  function chips(){
    $('#rf').innerHTML = FEATS.map(function(f0){ return '<button class="chip'+(rv.feature===f0.id?' on':'')+'" data-f="'+f0.id+'">'+esc(f0.l)+'</button>'; }).join('');
    $('#rr').innerHTML = REGS.map(function(r){ return '<button class="chip'+(rv.regions.indexOf(r.id)>-1?' on':'')+'" data-r="'+r.id+'">'+esc(r.l)+'</button>'; }).join('');
  }
  function pick(){
    var sel = segSel().length>0;
    return RULES.filter(function(r){
      if(r.f.indexOf(rv.feature)<0) return false;
      if(r.r.indexOf('ALL')<0 && !r.r.some(function(x){ return rv.regions.indexOf(x)>-1; })) return false;
      if(r.seg){ if(!sel) return true; return segMatch(r.seg); }
      return true;
    });
  }
  function out(){
    var items = pick(), sel = segSel().length>0;
    var groups = [['must','Regulatory expectations'],['protect','Firm position: protect the user'],['option','Your call: trade-offs']];
    var h = '<h2>'+items.length+' items</h2><p class="note">'+esc(segLabel())+' · '+esc(rv.regions.join(', ') || 'no markets selected')+'</p>';
    groups.forEach(function(g){
      var xs = items.filter(function(r){ return r.t===g[0]; });
      if(xs.length) h += '<h3>'+g[1]+' ('+xs.length+')</h3>'+xs.map(function(r){ return (r.seg && !sel ? '<p class="note" style="margin-bottom:0">Applies to certain segments only.</p>' : '')+ruleHTML(r); }).join('');
    });
    if(!items.length) h += '<p class="muted">Nothing for this combination yet. Select a market.</p>';
    h += '<button class="btn small ghost" data-act="copyr">Copy as text</button><p class="note">Rules marked “not re-fetched” are standard but were not re-checked against the source page. Latvia and Lithuania are thinly covered. Education, not legal advice.</p>';
    $('#ro').innerHTML = h;
  }
  chips(); out();
  app.onclick = function(e){
    var c = e.target.closest('.chip[data-f]'); if(c){ rv.feature = c.dataset.f; }
    var r = e.target.closest('.chip[data-r]'); if(r){ var i = rv.regions.indexOf(r.dataset.r); if(i>-1) rv.regions.splice(i,1); else rv.regions.push(r.dataset.r); }
    if(c||r){ store.set('rv', rv); chips(); out(); return; }
    if(e.target.closest('[data-act="copyr"]')){
      var f0 = FEATS.filter(function(x){ return x.id===rv.feature; })[0];
      var txt = 'Design review: '+f0.l+' | '+segLabel()+' | '+rv.regions.join(', ')+'\n\n'+pick().map(function(x){ return '['+x.t+'] '+x.x; }).join('\n');
      copyText(txt, e.target);
    }
  };
}

var EXTRA = (window.TERMS_EXTRA||[]).concat([
 ['Dark pattern','Interface design that steers users toward choices that benefit the firm, such as hidden costs, prechecked boxes or friction on leaving.','petlik kujundus'],
 ['Digital engagement practice','A design feature that encourages use or trading: gamification, push notifications, streaks, prize draws, confetti. Regulators have studied their effect on risk-taking.',''],
 ['Consumer Duty','UK FCA rule requiring firms to deliver good outcomes for retail customers, including communications they can understand.',''],
 ['Regulation Best Interest (Reg BI)','US SEC rule requiring broker-dealers to act in a retail customer’s best interest when recommending securities.',''],
 ['PRIIPs','EU rules requiring a Key Information Document for packaged retail and insurance-based investment products.',''],
 ['Execution-only','Dealing in non-complex products at the client’s own initiative without advice or an appropriateness test, with a notice to the client.',''],
 ['Targeted support','UK service, live from 6 April 2026, letting firms suggest products or actions to groups of consumers with common characteristics without a full personal recommendation.',''],
 ['Finfluencer','A social-media personality who promotes financial products; a supervisory focus for promotion and disclosure rules.','finfluentser']
]);
var ET = {'Bond':'võlakiri','Equity':'aktsia','Dividend':'dividend','Diversification':'hajutamine','Inflation':'inflatsioon','Volatility':'volatiilsus','Liquidity':'likviidsus','Index fund':'indeksfond','ETF':'börsil kaubeldav fond','Pillar II / III':'II / III sammas','Limit order':'limiithinnaga korraldus','Market order':'turuhinna korraldus','Compounding':'liitintress','Leverage':'finantsvõimendus','Rebalancing':'tasakaalustamine','Withholding tax':'allikamaks','Capital gain':'kapitalikasum','Maturity':'lunastustähtaeg','Coupon':'kuponk','Face value (par)':'nimiväärtus','Custodian':'hoidja','Yield':'tootlus','Drawdown':'languse sügavus','Short selling':'lühikeseks müük','Derivative':'tuletisinstrument','Futures':'futuurid','Options':'optsioonid','Stock split':'aktsiate tükeldamine','IPO':'esmane avalik pakkumine','Expense ratio / TER':'kogukulu','KID':'põhiteabedokument','Risk tolerance':'riskitaluvus','Settlement':'arveldus','Credit rating':'krediidireiting','Bid-ask spread':'ostu- ja müügihinna vahe','Benchmark':'võrdlusindeks','Market capitalisation':'börsiväärtus','Investeerimiskonto':'investeerimiskonto'};
function tagsOf(name){ return (window.TERMTAGS||{})[name.toLowerCase()] || ['g']; }
function allTerms(){
  var seen = {}, out = [];
  function add(n, d, e){ var k = n.toLowerCase(); if(seen[k]) return; seen[k] = 1; out.push([n, d, e||'', tagsOf(n)]); }
  GLOSS.forEach(function(g){ add(g[0], g[1], ET[g[0]]); });
  JARGON.forEach(function(j){ if(['accumulating fund','expense ratio (ter)'].indexOf(j[0].toLowerCase())>-1) return; add(j[0], j[4], j[1]); });
  EXTRA.forEach(function(x){ add(x[0], x[1], x[2]); });
  return out;
}

/* ---------- term deck ---------- */
function tslug(n){ return n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }
function tnorm(n){ return n.toLowerCase().replace(/[^a-z0-9]/g,''); }
function findTerm(slug){ var r = null; allTerms().forEach(function(g){ if(tslug(g[0])===slug) r = g; }); return r; }
function termJargon(name){
  var k = tnorm(name); if(k==='accumulatingaccfund') k = 'accumulatingfund';
  var r = null; JARGON.forEach(function(j){ if(tnorm(j[0])===k) r = j; }); return r;
}
function termAliases(name){
  var base = name.replace(/\(.*?\)/g,' ').split(' / ');
  var out = base.map(function(x){ return x.trim().toLowerCase(); });
  var par = /\((.*?)\)/.exec(name); if(par) out.push(par[1].toLowerCase());
  return out.filter(function(x){ return x.length>=3; });
}
function termMentions(name){
  var al = termAliases(name), out = [];
  var LS = [['overview','Overview'],['mechanics','Mechanics'],['patterns','Patterns'],['reg','Regulation'],['pitfalls','Pitfalls']];
  TOPICS.forEach(function(t){
    var hit = null;
    LS.forEach(function(l){
      if(hit) return;
      var txt = l[0]==='patterns' ? t.patterns.map(function(p){ return p.t+' '+p.h; }).join(' ') : l[0]==='reg' ? t.reg.map(function(r){ return r.h; }).join(' ') : l[0]==='pitfalls' ? t.pitfalls.map(function(p){ return p.t+' '+p.h; }).join(' ') : t[l[0]];
      txt = String(txt||'').replace(/<[^>]+>/g,' ').toLowerCase();
      for(var i=0;i<al.length;i++){ if(txt.indexOf(al[i])>-1){ hit = l; break; } }
    });
    if(hit) out.push({t:t, l:hit});
  });
  return out;
}
function termRelated(g){
  var dep = (window.TERMDEPTH||{})[g[0].toLowerCase()], out = [], all = allTerms();
  var seen = {}; seen[g[0].toLowerCase()] = 1;
  if(dep && dep.r) dep.r.forEach(function(n){ all.forEach(function(x){ if(x[0].toLowerCase()===n && !seen[n]){ seen[n] = 1; out.push(x); } }); });
  var tags = g[3].filter(function(t){ return t!=='g'; });
  if(out.length<4 && tags.length) all.forEach(function(x){ var k = x[0].toLowerCase(); if(out.length>=6 || seen[k]) return; if(x[3].some(function(t){ return tags.indexOf(t)>-1; })){ seen[k] = 1; out.push(x); } });
  return out.slice(0,6);
}
function termCards(g){
  var name = g[0], dep = (window.TERMDEPTH||{})[name.toLowerCase()], j = termJargon(name), c = [];
  var AT = window.ASSET_TYPES || [];
  var tagTxt = g[3].filter(function(t){ return t!=='g'; }).map(function(t){ var a = AT.filter(function(x){ return x.k===t; })[0]; return a?a.l:''; }).filter(Boolean).join(' · ');
  c.push({k:tagTxt||'Term', t:name, h:'<p class="lead2">'+esc(g[1])+'</p>'});
  if(dep) c.push({k:'The decision', t:'What choice does it affect?', h:'<p>'+esc(dep.d)+'</p>'});
  if(dep) c.push({k:'In an app', t:'Where the person meets it', h:'<p>'+esc(dep.a)+'</p>'});
  if(dep) c.push({k:'Design it well', t:'How to show it', h:'<p>'+esc(dep.s)+'</p>', warn:true});
  if(j){
    var cur = state.seg.exp, L = [['never','Never invested',2],['beginner','Beginner',3],['intermediate','Intermediate',4],['advanced','Advanced',5]];
    c.push({k:'Say it to the person', t:'In their words', h:L.map(function(l){ return '<div class="lv'+(cur===l[0]?' me':'')+'"><div class="sg-h">'+l[1]+(cur===l[0]?' · your segment':'')+'</div><p>'+esc(j[l[2]])+'</p></div>'; }).join('')});
  }
  var rel = termRelated(g), men = termMentions(name), h = '';
  if(men.length) h += '<div class="sg-h" style="margin-bottom:8px">Where it appears</div><div class="links">'+men.map(function(m){ return '<a class="lk" href="#tp-'+m.t.id+'.'+m.l[0]+'.1"><b>'+esc(m.t.title)+'</b><span>'+m.l[1]+'</span></a>'; }).join('')+'</div>';
  if(rel.length) h += '<div class="sg-h" style="margin:18px 0 8px">Related terms</div><div class="chips">'+rel.map(function(x){ return '<a class="chip" href="#term-'+tslug(x[0])+'.1">'+esc(x[0])+'</a>'; }).join('')+'</div>';
  if(h) c.push({k:'Connect it', t:'Related', h:h});
  return c;
}
function viewTerm(arg){
  var p = arg.split('.'), slug = p[0], n = parseInt(p[1],10)||1, g = findTerm(slug);
  if(!g){ location.hash = '#glossary'; return; }
  var cards = termCards(g), total = cards.length;
  if(n<1) n = 1; if(n>total) n = total;
  var c = cards[n-1], pos = n+0.5, dir = (window.__rpos==null || window.__rpos===pos) ? 0 : (pos>window.__rpos ? 1 : -1);
  window.__rpos = pos;
  function hh(k){ return '#term-'+slug+'.'+k; }
  var prevH = n>1 ? hh(n-1) : '#glossary', nextH = n<total ? hh(n+1) : '#glossary', nextT = n<total ? 'Continue' : 'Done';
  window.__nextH = nextH; window.__prevH = prevH;
  var segs = cards.map(function(x,i){ return '<i class="rseg'+(i===n-1?' cur':'')+'"><b style="width:'+(i<=n-1?100:0)+'%"></b></i>'; }).join('');
  document.body.dataset.lens = c.warn ? 'pitfalls' : 'overview';
  app.innerHTML = '<div class="reader">'
   + '<div class="rtop"><a class="ibtn" href="#glossary" aria-label="Close">'+ico('close',22)+'</a><div class="rtitle">'+esc(g[0])+'</div><button class="ibtn" data-act="seg" aria-label="Change segment">'+ico('sliders',22)+'</button></div>'
   + '<div class="dwrap"><div class="dcard'+(c.warn?' warnc':'')+(c.h.length<460?' short':'')+'" id="dcard"><div class="dbody">'
   + (c.k?'<div class="sg-h">'+esc(c.k)+'</div>':'') + (c.t?'<h2 class="dt">'+esc(c.t)+'</h2>':'') + '<div class="db">'+c.h+'</div></div></div></div>'
   + '<div class="rnav"><a class="ibtn big" href="'+prevH+'" aria-label="Previous">'+ico('chevron-left',24)+'</a><div class="rstep"><b>'+n+' / '+total+'</b><span>Term</span></div><a class="btn" href="'+nextH+'">'+nextT+' '+ico('arrow-right',22)+'</a></div>'
   + '</div>';
}

var tf = store.get('tf', {sel:[], gen:true});
function hlz(s){ return esc(s).replace(/\[\[(.+?)\]\]/g,'<span class="hlt">$1</span>'); }
function arow(label, body, open){
  return '<div class="arow'+(open?' open':'')+'"><button class="ah" aria-expanded="'+(open?'true':'false')+'"><span>'+esc(label)+'</span>'+ico('chevron-down',22)+'</button><div class="abd"><div><div class="ab">'+body+'</div></div></div></div>';
}

/* ---------- mascot, market snapshot, term of the day ---------- */
var MAS_ROWS = ['......lll.....','.....llll.....','.......o......','...oooooooo...','..offffffffo..','.offffffffffo.','.offffffffffo.','.offffffffffo.','.offffffffffo.','.offffffffffo.','..offffffffo..','...oooooooo...'];
var MAS_MOODS = {
  idle:[[4,6,'e'],[4,7,'e'],[9,6,'e'],[9,7,'e'],[6,9,'e'],[7,9,'e']],
  happy:[[3,7,'e'],[4,6,'e'],[5,7,'e'],[8,7,'e'],[9,6,'e'],[10,7,'e'],[5,9,'e'],[8,9,'e'],[6,10,'e'],[7,10,'e'],[2,8,'c'],[11,8,'c']],
  worried:[[4,6,'e'],[4,7,'e'],[9,6,'e'],[9,7,'e'],[3,5,'e'],[4,4,'e'],[9,4,'e'],[10,5,'e'],[6,9,'e'],[7,9,'e'],[5,10,'e'],[8,10,'e']],
  curious:[[4,6,'e'],[9,6,'e'],[10,6,'e'],[9,7,'e'],[10,7,'e'],[7,9,'e']]
};
function mascot(mood, w){
  var g = MAS_ROWS.map(function(r){ return r.split(''); });
  (MAS_MOODS[mood] || MAS_MOODS.idle).forEach(function(p){ g[p[1]][p[0]] = p[2]; });
  var col = {o:'var(--mo)', f:'var(--mf)', l:'var(--ml)', e:'var(--me)', c:'var(--mc)'}, r = '';
  g.forEach(function(row, y){
    var x = 0;
    while(x < row.length){
      var ch = row[x]; if(ch === '.'){ x++; continue; }
      var x2 = x; while(x2 < row.length && row[x2] === ch) x2++;
      r += '<rect x="'+x+'" y="'+y+'" width="'+(x2-x)+'" height="1" style="fill:'+col[ch]+'"/>'; x = x2;
    }
  });
  return '<svg class="mas" width="'+w+'" height="'+Math.round(w*12/14)+'" viewBox="0 0 14 12" shape-rendering="crispEdges" aria-hidden="true">'+r+'</svg>';
}
var MKT = null, DAILY = null;
function loadJSON(url, cb){
  var bust = '?v=' + Math.floor(Date.now()/3600000);
  try{ fetch(url + bust).then(function(r){ if(!r.ok) throw 0; return r.json(); }).then(cb).catch(function(){ cb(null); }); }catch(e){ cb(null); }
}
loadJSON('data/market.json', function(j){ MKT = j; });
var MKT_MAP = {'deposit facility rate':['dfr','mro'],'policy rate':['dfr','mro'],'ecb':['dfr','mro'],'euribor':['euribor6m'],'inflation':['hicp'],'hicp':['hicp']};
var MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
function asOf(s){ var p = String(s).split('-'); return p.length===3 ? (+p[2])+' '+MON[+p[1]-1]+' '+p[0] : MON[+p[1]-1]+' '+p[0]; }
function mval(i){ return i.value.toFixed(2)+(i.unit||''); }
function liveBlock(key){
  var ks = MKT_MAP[key]; if(!ks || !MKT || !MKT.items) return '';
  var it = ks.map(function(k){ return MKT.items[k]; }).filter(Boolean); if(!it.length) return '';
  return '<div class="live"><div class="lab">Right now</div>'
    + it.map(function(i){ return '<div class="liver"><span>'+esc(i.label)+'</span><b>'+mval(i)+'</b></div>'; }).join('')
    + '<p class="zno">As of '+esc(asOf(it[0].asOf))+'. Source: '+esc(it[0].src)+'. Refreshed daily; check the source before relying on it.</p></div>';
}
var TICK_ORDER = ['spx','dfr','euribor6m','hicp','mro'];
var TICK_NAME = {spx:'S&P 500',dfr:'ECB deposit rate',euribor6m:'6M Euribor',hicp:'Euro inflation',mro:'ECB main rate'};
var TICK_SLUG = {dfr:'deposit-facility-rate', mro:'policy-rate', euribor6m:'euribor', hicp:'hicp', spx:'index-fund'};
function fmtIdx(v){ return v.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, ','); }
function tickVal(k, i){ return k==='spx' ? fmtIdx(i.value) : i.value.toFixed(2)+(i.unit||''); }
function tickChg(i){ if(typeof i.ytd!=='number') return ''; var up = i.ytd>=0; return '<em class="'+(up?'up':'dn')+'">'+(up?'▲':'▼')+' '+Math.abs(i.ytd).toFixed(1)+'% YTD</em>'; }
function tsOf(d){ var p = String(d).split('-'); return Date.UTC(+p[0], +p[1]-1, p.length>2 ? +p[2] : 15); }
function chartSvg(k, j){
  var ser = ((j.series||{})[k]||[]).slice(), it = j.items[k];
  if(ser.length < 2) return '<p class="zno">No history to chart yet.</p>';
  var step = (k==='dfr' || k==='mro');
  if(step){ var lastD = it.asOf; if(ser[ser.length-1][0] < lastD) ser.push([lastD, ser[ser.length-1][1]]); }
  var W = 320, H = 150, L = 6, R = 6, T = 14, B = 22;
  var xs = ser.map(function(p){ return tsOf(p[0]); }), ys = ser.map(function(p){ return p[1]; });
  var x0 = xs[0], x1 = xs[xs.length-1] || x0+1;
  if(k==='spx'){ var jan = Date.UTC(new Date(x1).getUTCFullYear(), 0, 1); x0 = Math.min(x0, jan); }
  var lo = Math.min.apply(null, ys), hi = Math.max.apply(null, ys);
  if(k==='spx'){ lo = Math.min(lo, 0); hi = Math.max(hi, 0); }
  var pad = (hi-lo)*0.15 || 0.5; lo -= pad; hi += pad;
  function X(t){ return L + (t-x0)/(x1-x0||1)*(W-L-R); } function Y(v){ return T + (hi-v)/(hi-lo)*(H-T-B); }
  var d = '';
  ser.forEach(function(p,i){ var x = X(xs[i]), y = Y(ys[i]);
    d += i===0 ? 'M'+x.toFixed(1)+' '+y.toFixed(1) : (step ? 'H'+x.toFixed(1)+'V'+y.toFixed(1) : 'L'+x.toFixed(1)+' '+y.toFixed(1)); });
  var lx = X(xs[xs.length-1]), ly = Y(ys[ys.length-1]);
  var area = d + 'L'+lx.toFixed(1)+' '+(H-B)+'L'+X(xs[0]).toFixed(1)+' '+(H-B)+'Z';
  var zero = (k==='spx') ? '<line x1="'+L+'" x2="'+(W-R)+'" y1="'+Y(0).toFixed(1)+'" y2="'+Y(0).toFixed(1)+'" style="stroke:var(--ink)" stroke-opacity=".25" stroke-dasharray="3 4"/>' : '';
  var fm = function(t){ var q = new Date(t); return MON[q.getUTCMonth()] + (q.getUTCFullYear()!==new Date(x1).getUTCFullYear() ? ' '+String(q.getUTCFullYear()).slice(2) : ''); };
  var unit = k==='spx' ? '%' : (it.unit||'');
  return '<svg class="mch" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(TICK_NAME[k])+' chart"><path d="'+area+'" style="fill:var(--mint)" fill-opacity=".18"/>'+zero
    + '<path d="'+d+'" fill="none" style="stroke:var(--accent)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>'
    + '<circle cx="'+lx.toFixed(1)+'" cy="'+ly.toFixed(1)+'" r="4" style="fill:var(--accent);stroke:var(--card)" stroke-width="2"/>'
    + '<text x="'+L+'" y="'+(H-5)+'" class="ct">'+fm(x0)+'</text><text x="'+(W-R)+'" y="'+(H-5)+'" class="ct" text-anchor="end">'+fm(x1)+'</text>'
    + '<text x="'+(W-R)+'" y="'+Math.max(10, ly-9).toFixed(1)+'" class="ct b" text-anchor="end">'+(k==='spx'?(ys[ys.length-1]>=0?'+':'')+ys[ys.length-1].toFixed(1):ys[ys.length-1].toFixed(2))+unit+'</text></svg>';
}
function openSheet(j, k){
  var old = document.getElementById('msheet'); if(old) old.remove();
  var ks = TICK_ORDER.filter(function(q){ return j.items[q]; });
  var el = document.createElement('div'); el.id = 'msheet'; el.className = 'msheet';
  function paint(k){
    var i = j.items[k], sub = k==='spx' ? 'Change since 1 Jan'+(typeof i.fromHigh==='number' ? '. '+Math.abs(i.fromHigh).toFixed(1)+'% '+(i.fromHigh<0?'below':'at')+' its high this year' : '') : (k==='euribor6m' ? 'Monthly averages, last 12 months. The big number is the latest daily value.' : (k==='hicp' ? 'Annual rate, last 12 months' : 'Rate changes since June'));
    var hasT = (k!=='spx');
    el.innerHTML = '<div class="msc"><button class="mx" aria-label="Close">'+ico('close',22)+'</button><div class="mtabs">'
      + ks.map(function(q){ return '<button data-k="'+q+'"'+(q===k?' class="on"':'')+'>'+esc(TICK_NAME[q])+'</button>'; }).join('')+'</div>'
      + '<div class="mbig"><b>'+tickVal(k,i)+'</b>'+tickChg(i)+'</div><p class="msub">'+esc(sub)+'</p>'+chartSvg(k, j)
      + '<p class="zno">'+esc(i.note||'')+'. As of '+esc(asOf(i.asOf))+'. Source: <a href="'+esc(i.url)+'" target="_blank" rel="noopener">'+esc(i.src)+'</a>. Not investment advice.</p>'
      + (hasT||true ? '<a class="btn tbtn" href="#glossary/'+TICK_SLUG[k]+'">What is this?'+ico('arrow-right',22)+'</a>' : '')+'</div>';
    el.querySelector('.mx').onclick = close;
    [].forEach.call(el.querySelectorAll('.mtabs button'), function(b){ b.onclick = function(){ paint(b.getAttribute('data-k')); }; });
  }
  function close(){ el.classList.remove('in'); setTimeout(function(){ el.remove(); }, 200); }
  el.addEventListener('click', function(e){ if(e.target===el) close(); });
  window.addEventListener('hashchange', function(){ el.remove(); }, {once:true});
  document.body.appendChild(el); paint(k); requestAnimationFrame(function(){ el.classList.add('in'); });
}
function marketWidget(el){
  if(!el) return;
  loadJSON('data/market.json', function(j){
    if(!j || !j.items){ return; }
    MKT = j;
    var ks = TICK_ORDER.filter(function(k){ return j.items[k]; });
    var one = ks.map(function(k){ var i = j.items[k];
      return '<button class="ti" data-k="'+k+'"><span>'+esc(TICK_NAME[k])+'</span><b>'+tickVal(k,i)+'</b>'+tickChg(i)+'</button>'; }).join('');
    el.innerHTML = '<div class="tk" id="tk"><div class="tt">'+one+one+'</div></div>';
    var old = window.__tk; if(old) old.__dead = 1; var tk = document.getElementById('tk'); window.__tk = tk; var tt = tk.firstChild, paused = 0, rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches, pos = 0, last = 0, hold = 0;
    function half(){ return tt.scrollWidth/2; }
    function hit(){ paused = 1; clearTimeout(hold); hold = setTimeout(function(){ paused = 0; pos = tk.scrollLeft; }, 2200); }
    ['touchstart','wheel','mousedown'].forEach(function(ev){ tk.addEventListener(ev, hit, {passive:true}); });
    tk.addEventListener('scroll', function(){ var h = half(); if(h && tk.scrollLeft >= h){ tk.scrollLeft -= h; pos = tk.scrollLeft; } else if(tk.scrollLeft <= 0 && paused){ tk.scrollLeft += h; } }, {passive:true});
    function step(t){
      if(tk.__dead) return; if(!tk.isConnected){ last = 0; requestAnimationFrame(step); return; }
      var dt = last ? Math.min(50, t-last) : 16; last = t;
      if(!paused && !rm){ pos += dt*0.045; var h = half(); if(h && pos >= h) pos -= h; tk.scrollLeft = pos; }
      requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    el.onclick = function(e){ var b = e.target.closest ? e.target.closest('.ti') : null; if(b) openSheet(j, b.getAttribute('data-k')); };
  });
}
function todWidget(el){
  if(!el) return;
  var feed = location.host ? 'webcal://'+location.host+location.pathname.replace(/[^\/]*$/, '')+'data/term-of-the-day.ics' : '';
  el.innerHTML = '<div class="lab">Term of the day</div><p class="todp">A new term every morning on your phone.</p><div class="todt" id="todt"></div>'
    + (feed ? '<a class="btn tbtn" href="'+feed+'">Add to Calendar'+ico('arrow-right',22)+'</a>' : '')
    + '<div class="arow todd"><button class="ah" aria-expanded="false"><span>Or use a Shortcut</span>'+ico('chevron-down',22)+'</button><div class="abd"><div><ol><li>Open Shortcuts, then Automation, then New Automation, Time of Day.</li><li>Add <b>Get contents of URL</b> with this address: <code>'+esc(location.origin+location.pathname.replace(/[^\\/]*$/, ''))+'data/daily.txt</code></li><li>Add <b>Show notification</b> and choose <b>Contents of URL</b> as the text. That is all.</li></ol><p class="zno">Want the parts separately? Use <b>daily.json</b> instead, add <b>Get dictionary from input</b> after the first step, then <b>Get dictionary value</b>.</p></div></div></div>';
  loadJSON('data/daily.json', function(d){ var t = document.getElementById('todt'); if(!t) return; if(!d){ t.remove(); return; } DAILY = d;
    t.innerHTML = '<a href="#glossary/'+esc(tslug(d.term))+'"><span>Today</span><b>'+esc(d.term)+'</b><i>'+esc(d.plain)+'</i></a>'; });
}
var RISKY = ['pump and dump','short selling','short squeeze','penny stock (microcap)','leverage','margin call','cfd','finfluencer','fomo (fear of missing out)'];
function careBlock(g){
  var t = g[3] || [], k = g[0].toLowerCase();
  if(t.indexOf('d')<0 && t.indexOf('x')<0 && RISKY.indexOf(k)<0) return '';
  return '<div class="care">'+mascot('worried', 40)+'<span>Higher-risk area. Losses can be large or fast.</span></div>';
}

function termBody(g){
  var name = g[0], key = name.toLowerCase(), dep = (window.TERMDEPTH||{})[key], v = (window.TERMVIS||{})[key] || {}, j = termJargon(name), h = '';
  h += careBlock(g);
  if(v.one) h += '<p class="one">'+esc(v.one)+'</p>';
  if(v.zone){
    var z = v.zone;
    h += '<div class="zbox"><div class="lab">'+esc(z.title)+'</div><div class="zwrap"><div class="zmark" style="left:'+z.pos+'%"><b>'+esc(z.val)+'</b><i></i></div><div class="zbar">'
      + z.z.map(function(q){ return '<div style="flex:'+q[2]+'"><div class="zseg'+(q[3]?' on':'')+'"></div><div class="zn'+(q[3]?' on':'')+'">'+esc(q[0])+'</div><div class="zr">'+esc(q[1])+'</div></div>'; }).join('')
      + '</div></div><p class="zno">'+esc(z.note)+'</p></div>';
  }
  if(v.eq){
    h += '<div class="exbox"><div class="lab">'+(v.exl||'Worked example')+'</div><div class="exeq">'+hlz(v.eq)+'</div>'
      + '<div class="extab">'+v.rows.map(function(r,i){ return '<div class="exr'+(i===v.rows.length-1?' tot':'')+'"><span>'+esc(r[0])+'</span><span>'+esc(r[1])+'</span></div>'; }).join('')+'</div>'
      + '<p class="zno">Illustrative numbers.</p></div>';
  }
  var rows = '';
  h += liveBlock(key);
  var sy = (window.TERMSAY||{})[key];
  if(sy){
    h += '<div class="say"><div class="lab">Ways to explain it</div>'
      + '<div class="sayr"><b>In plain words</b><p>'+esc(sy[0])+'</p></div>'
      + '<div class="sayr"><b>As a metaphor</b><p>'+esc(sy[1])+'</p></div>'
      + '<div class="sayr"><b>From '+esc(sy[2].toLowerCase())+'</b><p>'+esc(sy[3].charAt(0).toUpperCase()+sy[3].slice(1))+'</p></div></div>';
  }
  return h;
}
document.addEventListener('keydown', function(e){ /* hkeys */
  if(!document.getElementById('htrack') || document.getElementById('gs2')) return;
  var t = e.target; if(t && /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return;
  if(e.key==='ArrowRight'){ window.__hgo && window.__hgo(1); } else if(e.key==='ArrowLeft'){ window.__hgo && window.__hgo(-1); }
});
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('.ah'); if(!b) return;
  var r = b.parentNode, o = r.classList.toggle('open'); b.setAttribute('aria-expanded', o?'true':'false');
});

/* ---------- Terms guide: right-edge scrubber ---------- */
var SCR = {groups:[], labels:[], active:-1, el:null, bub:null, raf:0};
function buildScrub(mode){
  var gl = document.getElementById('gl');
  var gs = gl ? [].slice.call(gl.querySelectorAll(':scope > .card.list')) : [];
  var el = document.getElementById('gscrub');
  if(!el){ el = document.createElement('div'); el.id = 'gscrub'; document.body.appendChild(el); }
  var bub = document.getElementById('gbub');
  if(!bub){ bub = document.createElement('div'); bub.id = 'gbub'; document.body.appendChild(bub); }
  SCR.el = el; SCR.bub = bub; SCR.groups = gs;
  SCR.labels = gs.map(function(g){ var l = g.querySelector('.letter'); return l && l.firstChild ? l.firstChild.textContent.trim() : ''; });
  el.className = mode==='topic' ? 'dots' : 'abc';
  el.style.display = gs.length>1 ? '' : 'none';
  el.innerHTML = gs.map(function(g,i){ return '<i data-i="'+i+'">'+(mode==='topic' ? '' : esc(SCR.labels[i]))+'</i>'; }).join('');
  SCR.active = -1; scrubActive();
}
function scrubActive(){
  if(!SCR.el) return; var best = 0;
  SCR.groups.forEach(function(g,i){ if(g.getBoundingClientRect().top <= 150) best = i; });
  if(window.scrollY < 20) best = 0;
  if(best===SCR.active) return;
  var ch = SCR.el.children; if(SCR.active>=0 && ch[SCR.active]) ch[SCR.active].classList.remove('on'); if(ch[best]) ch[best].classList.add('on'); SCR.active = best;
}
(function(){
  var down = false;
  function idxAt(y){ var ch = SCR.el.children; if(!ch.length) return -1; var r0 = ch[0].getBoundingClientRect(), r1 = ch[ch.length-1].getBoundingClientRect(); var t = (y - r0.top)/Math.max(1, r1.bottom - r0.top); return Math.max(0, Math.min(ch.length-1, Math.floor(t*ch.length))); }
  function go(y){
    var i = idxAt(y); if(i<0) return; var g = SCR.groups[i]; if(!g) return;
    window.scrollTo(0, g.getBoundingClientRect().top + window.scrollY - 78);
    var c = SCR.el.children[i], r = c.getBoundingClientRect();
    SCR.bub.textContent = SCR.labels[i]; SCR.bub.style.top = Math.max(120, Math.min(window.innerHeight-160, r.top + r.height/2)) + 'px'; SCR.bub.classList.add('show');
    scrubActive();
  }
  document.addEventListener('touchstart', function(e){ var t = e.target.closest && e.target.closest('#gscrub'); if(!t) return; down = true; document.body.classList.add('scrubbing'); if(e.cancelable) e.preventDefault(); go(e.touches[0].clientY); }, {passive:false});
  document.addEventListener('touchmove', function(e){ if(!down) return; if(e.cancelable) e.preventDefault(); go(e.touches[0].clientY); }, {passive:false});
  function up(){ if(!down) return; down = false; document.body.classList.remove('scrubbing'); if(SCR.bub) SCR.bub.classList.remove('show'); }
  document.addEventListener('touchend', up, {passive:true}); document.addEventListener('touchcancel', up, {passive:true});
  window.addEventListener('scroll', function(){ if(SCR.raf) return; SCR.raf = requestAnimationFrame(function(){ SCR.raf = 0; if(document.body.classList.contains('is-terms')) scrubActive(); }); }, {passive:true});
})();

function viewGlossary(){
  var T = allTerms(), AT = window.ASSET_TYPES || [];
  tf.gen = true;
  app.innerHTML = '<div class="eyebrow">Reference</div><h1>Terms</h1>'
   + '<div class="tbar" id="tbar"><div class="fcount" id="gc"></div><div class="gmode" id="gmode" role="tablist"><button data-m="topic" role="tab" aria-label="Group by topic" title="By topic">'+ico('layout-columns',22)+'</button><button data-m="az" role="tab" aria-label="Sort A to Z" title="A to Z">'+ico('notes',22)+'</button></div><button class="tfb" id="gfb" aria-label="Filter terms" title="Filter">'+ico('sliders',22)+'</button></div>'
   + '<div id="gl" class="tlist"></div>';
  var gmode = store.get('gmode','topic');
  function filtered(){ return !!(tf.sel.length || tf.ctx); }
  function draw(){
    var DEP = window.TERMDEPTH || {}, q = '';
    var items = T.filter(function(g){
      if(tf.ctx && !DEP[g[0].toLowerCase()]) return false;
      if(tf.sel.length){
        var hit = g[3].some(function(t){ return tf.sel.indexOf(t)>-1; });
        if(!(hit || g[3].indexOf('g')>-1)) return false;
      }
      return !q || g[0].toLowerCase().indexOf(q)>-1 || g[1].toLowerCase().indexOf(q)>-1;
    }).sort(function(a,b){ return a[0].localeCompare(b[0]); });
    var names = tf.sel.map(function(k){ var a = AT.filter(function(x){ return x.k===k; })[0]; return a?a.l:''; });
    if(tf.ctx) names.unshift('In context');
    $('#gc').textContent = items.length+(items.length===1?' term':' terms')+(names.length?' · '+names.join(', '):'');
    $('#gfb').classList.toggle('pri', filtered());
    var groups = [], cur = null;
    Array.prototype.forEach.call(document.querySelectorAll('#gmode button'), function(b){ var on = b.dataset.m===gmode; b.classList.toggle('on', on); b.setAttribute('aria-selected', on?'true':'false'); });
    if(gmode==='topic' && window.TERMTOPICS){
      var pos = {};
      window.TERMTOPICS.forEach(function(tp, ti){ tp.t.forEach(function(n, ni){ pos[n.toLowerCase()] = [ti, ni]; }); });
      var by = {};
      items.forEach(function(g){ var p = pos[g[0].toLowerCase()] || [99, 0]; (by[p[0]] = by[p[0]] || []).push([p[1], g]); });
      Object.keys(by).map(Number).sort(function(a,b){ return a-b; }).forEach(function(ti){
        var tp = window.TERMTOPICS[ti] || {l:'Other', d:''};
        groups.push({L:tp.l, d:tp.d, topic:true, a:by[ti].sort(function(a,b){ return a[0]-b[0]; }).map(function(x){ return x[1]; })});
      });
    } else {
    items.forEach(function(g){
      var L = g[0].charAt(0).toUpperCase(); if(/[0-9]/.test(L)) L = '#';
      if(!cur || cur.L!==L){ cur = {L:L, a:[]}; groups.push(cur); }
      cur.a.push(g);
    });
    }
    $('#gl').innerHTML = groups.length ? groups.map(function(gr){
      return '<div class="card list"><div class="letter'+(gr.topic?' tpc':'')+'">'+esc(gr.L)+(gr.topic?'<span class="tcnt">'+gr.a.length+'</span>':'')+'</div>'+(gr.topic&&gr.d?'<p class="tdesc">'+esc(gr.d)+'</p>':'')+gr.a.map(function(g){
        return '<div class="tacc" id="t-'+tslug(g[0])+'" data-s="'+tslug(g[0])+'"><button class="thead" aria-expanded="false"><span class="tx"><span class="tt">'+esc(g[0])+'</span><span class="tp">'+esc(g[1])+'</span></span>'+ico('plus',22)+'</button><div class="tbody"><div><div class="tin"></div></div></div></div>';
      }).join('')+'</div>';
    }).join('') : '<div class="nomatch">'+mascot('curious',56)+'<p class="muted">No match.</p></div>';
    buildScrub(gmode);
  }
  function openTerm(slug, scroll){
    var el = document.getElementById('t-'+slug); if(!el) return;
    if(scroll){ var r0 = el.getBoundingClientRect(); window.scrollTo(0, Math.max(0, window.scrollY + r0.top - window.innerHeight/3)); }
    openZoom(slug, el.querySelector('.thead') || el);
  }
  function openFilter(){
    var old = $('#sheet'); if(old) old.remove();
    var el = document.createElement('div'); el.id = 'sheet'; el.className = 'sheet';
    function body(){
      return '<div class="sheet-bg" data-act="close"></div><div class="sheet-p" role="dialog" aria-label="Filter terms"><div class="sheet-sc">'
       + '<div class="sheet-h"><b>Filter terms</b><button class="ibtn" data-act="close" aria-label="Close">'+ico('close',22)+'</button></div>'
       + '<div class="sg"><div class="sg-h">Show</div><div class="chips"><button class="chip'+(tf.ctx?'':' on')+'" data-f="all">All terms</button><button class="chip'+(tf.ctx?' on':'')+'" data-f="ctx">With app context</button></div></div>'
       + '<div class="sg"><div class="sg-h">Asset type</div><div class="chips">'+AT.map(function(a){ return '<button class="chip'+(tf.sel.indexOf(a.k)>-1?' on':'')+'" data-f="'+a.k+'">'+esc(a.l)+'</button>'; }).join('')+'</div></div>'
       + '</div><div class="sheet-ft"><div class="row"><button class="btn ghost" style="flex:0 0 auto;width:auto;margin:0" data-f="reset">Reset</button><button class="btn" style="margin:0" data-act="close">Done</button></div></div></div>';
    }
    el.innerHTML = body(); document.body.appendChild(el);
    el.addEventListener('click', function(e){
      if(e.target.closest('[data-act="close"]')){ el.remove(); return; }
      var c = e.target.closest('[data-f]'); if(!c) return;
      var f = c.dataset.f;
      if(f==='reset'){ tf.sel = []; tf.ctx = false; }
      else if(f==='all') tf.ctx = false;
      else if(f==='ctx') tf.ctx = true;
      else { var i = tf.sel.indexOf(f); if(i>-1) tf.sel.splice(i,1); else tf.sel.push(f); }
      store.set('tf', tf);
      var sc = el.querySelector('.sheet-sc'), top = sc.scrollTop; el.innerHTML = body(); el.querySelector('.sheet-sc').scrollTop = top;
      draw();
    });
  }
  var openSlug = window.__open; window.__open = '';
  draw();
  $('#gfb').addEventListener('click', openFilter);
  (function(){ var tb = document.getElementById('tbar'); if(!tb) return;
    function chk(){ var t = document.getElementById('tbar'); if(!t) return; t.classList.toggle('stuck', t.getBoundingClientRect().top <= 1 && window.scrollY > 40); }
    window.addEventListener('scroll', chk, {passive:true}); chk(); })();
  $('#gmode').addEventListener('click', function(e){ var b = e.target.closest('button'); if(!b) return; gmode = b.dataset.m; store.set('gmode', gmode); draw(); window.scrollTo(0,0); });
  if(openSlug){ if(!document.getElementById('t-'+openSlug)){ tf.sel = []; tf.ctx = false; draw(); } openTerm(openSlug, true); }
  app.onclick = function(e){
    var h = e.target.closest('.thead');
    if(h){
      openZoom(h.parentNode.getAttribute('data-s'), h);
      return;
    }
    var o = e.target.closest('[data-open]');
    if(o){ var sl = o.getAttribute('data-open'); if(!document.getElementById('t-'+sl)){ tf.sel = []; tf.ctx = false; draw(); } openTerm(sl, true); }
  };
}

function viewSources(){
  var L = [
   ['ECB: key interest rates','https://www.ecb.europa.eu/stats/monetary/html/index.en.html'],
   ['EMTA: securities and the investment account','https://emta.ee/en/private-client/taxes-and-payment/taxable-income/securities-and-investment-account'],
   ['EMTA: contributions to the supplementary funded pension (pillar III)','https://emta.ee/en/private-client/taxes-and-payment/tax-incentives/contributions-supplementary-funded-pension'],
   ['EY: significant tax changes in Estonia from 2026 (rate stays 22%)','https://globaltaxnews.ey.com/news/2025-2446'],
   ['Nasdaq Baltic: 30 years of Nasdaq Tallinn','https://nasdaqbaltic.com/news/celebrating-30-years-of-nasdaq-tallinn-and-the-rise-of-100000-local-investors/'],
   ['Nasdaq Baltic: baltic equities and the role of retail investors','https://nasdaqbaltic.com/news/baltic-equities-are-now-at-the-fingertips-of-nordic-investors/'],
   ['ERR News: Estonian government retail bond, 3.3%','https://news.err.ee/1609436744/estonian-government-bonds-go-on-sale-at-3-3-percent-interest-rate'],
   ['ERR: retail subscription results (7,304 retail investors)','https://www.err.ee/1609450208/investorid-markisid-eesti-riigivolakirjade-emissiooni-neli-korda-ule'],
   ['Ministry of Finance: Estonia €1bn 3.5% bond due 2036','https://fin.ee/sites/default/files/documents/2026-05/Republic%20of%20Estonia%202036_kodulehele%20est.pdf'],
   ['Euronews: US 10-year yield breaches 5% (Sep 2026)','https://www.euronews.com/2026/09/15/us-10-year-treasury-yield-breaches-5-as-global-bond-sell-off-deepens'],
   ['Euronews: European bond yields ease after sell-off (Sep 2026)','https://www.euronews.com/2026/09/25/european-bond-yields-ease-after-sell-off-as-us-mortgage-rates-hit-a-high-in-trumps-term'],
   ['Trading Economics: Bund yield, late Oct 2026','https://tradingeconomics.com/germany/government-bond-yield/news/595016'],
   ['LPL Research: weekly market performance, 13 Nov 2026','https://www.lpl.com/research/blog/weekly-market-performance-november-13-2026.html'],
   ['European Pensions: Estonian pillar II reform (in force 1 Nov 2026)','https://europeanpensions.net/ep/Estonia-Riigikogu-adopts-amendments-to-Funded-Pensions-Act-and-Taxation-Act.php'],
   ['European Pensions: OECD on Estonia’s second pillar','https://europeanpensions.net/ep/OECD-calls-for-abolition-of-10-year-rule-on-rejoining-Estonias-second-pension-pillar.php'],
   ['LHV: more people raising pillar II contributions','https://www.lhv.ee/en/news/2026/40'],
   ['Global Investment Returns Yearbook 2023 coverage (5% vs 1.7% real)','https://wealthprofessional.ca/investments/mutual-funds/global-investment-returns-yearbook-proves-stocks-are-no-inflation-hedge/374063'],
   ['UCITS ETF withholding tax: Irish vs Luxembourg domicile','https://www.taxesforexpats.com/articles/investments/ucits-etf-withholding-tax.html']
  ];
  var topicSrc = {}; TOPICS.forEach(function(t){ t.sources.forEach(function(k){ topicSrc[k] = 1; }); });
  app.innerHTML = backBtn('#home','Home')+'<h1>Sources</h1><p class="muted">Every fact-bearing block carries a verified-on stamp. Foundations and market snapshot: checked about 30 Nov 2026. Topics: checked 1 Dec 2026. Refreshed only on request. Verify tax and legal detail before acting.</p>'
   + '<h2>Market snapshot <span class="stamp">checked 30 Nov 2026</span></h2><div class="card" style="font-size:.92rem"><p style="color:var(--ink)"><b>ECB deposit rate:</b> 2.25% (since 17 Jun 2026; was 2.00% in 2025).</p><p style="color:var(--ink)"><b>Bonds:</b> German 10-year about 3.4% (late Oct); US 10-year touched about 5% in September; France’s 10-year near 4.7% in late September.</p><p style="color:var(--ink)"><b>Shares:</b> S&amp;P 500 about +10% year-to-date on 13 Nov after an AI-worry pullback; STOXX 600 hit a record that week.</p><p style="color:var(--ink)"><b>Estonia:</b> income tax 22%; new pillar II rules from 1 Nov 2026; the 3.3% retail government bond matured 16 Sep 2026.</p><p class="src" style="margin-top:8px">Snapshots go stale; refreshed only on request. Education, not advice.</p></div>'
   + '<h2>Stance</h2><div class="card"><p style="color:var(--ink)">Firm on user protection: risk, fees and dark patterns. Neutral on everything else: trade-offs are laid out, not decided. Conceptual only; no UI screenshots.</p></div>'
   + '<h2>Links</h2><h3>Topics: regulation and design</h3>'+srcLinks(Object.keys(topicSrc))
   + '<h3>Foundations and market snapshot</h3><div class="srcs">'+L.map(function(x){ return '<a href="'+x[1]+'" target="_blank" rel="noopener">'+esc(x[0])+'</a>'; }).join('')+'</div>'
   + '<p class="note" style="margin-top:14px">Educational. Not personal investment, tax or legal advice. Investments can lose value.</p>';
}

/* ---------- motion ---------- */
var REDUCED = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var typeTimer = null;
function typeIn(h1){
  if(!h1 || REDUCED) return;
  var chars = [];
  (function walk(n){
    Array.prototype.slice.call(n.childNodes).forEach(function(c){
      if(c.nodeType===3){
        var f = document.createDocumentFragment();
        c.nodeValue.split('').forEach(function(ch){ var sp = document.createElement('span'); sp.className = 'ch'; sp.textContent = ch; f.appendChild(sp); chars.push(sp); });
        n.replaceChild(f, c);
      } else if(c.nodeType===1) walk(c);
    });
  })(h1);
  if(!chars.length) return;
  var cur = document.createElement('span'); cur.className = 'cur'; h1.appendChild(cur);
  var i = 0, step = Math.max(1, Math.ceil(chars.length/26)), ms = 32;
  clearInterval(typeTimer);
  typeTimer = setInterval(function(){
    for(var k=0;k<step && i<chars.length;k++){ chars[i].classList.add('on'); i++; }
    if(i>=chars.length){ clearInterval(typeTimer); setTimeout(function(){ if(cur.parentNode) cur.parentNode.removeChild(cur); }, 380); }
  }, ms);
}
function dissolve(el){
  if(!el || REDUCED) return;
  var r = el.getBoundingClientRect(), W = Math.ceil(r.width), H = Math.min(Math.ceil(r.height), 640);
  var cell = 14, cols = Math.ceil(W/cell), rows = Math.ceil(H/cell);
  var cv = document.createElement('canvas'); cv.className = 'dsv'; cv.width = W; cv.height = H; cv.style.width = W+'px'; cv.style.height = H+'px';
  el.appendChild(cv);
  var ctx = cv.getContext('2d'), bg = getComputedStyle(document.body).backgroundColor, cells = [];
  for(var y=0;y<rows;y++) for(var x=0;x<cols;x++) cells.push([x,y]);
  ctx.fillStyle = bg; ctx.fillRect(0,0,W,H);
  var tick = 0, total = 6;
  (function frame(){
    tick++;
    var keep = cells.length * (1 - tick/total);
    cells.sort(function(){ return Math.random()-.5; });
    while(cells.length > keep){ var c = cells.pop(); ctx.clearRect(c[0]*cell, c[1]*cell, cell, cell); }
    if(tick<total) setTimeout(frame, 70); else if(cv.parentNode) cv.parentNode.removeChild(cv);
  })();
}
function popIcons(){
  if(REDUCED) return;
  $$('#tabs a.on .ico, #side .ni.on .ico').forEach(function(s){ s.classList.remove('pop'); void s.getBoundingClientRect(); s.classList.add('pop'); });
}
function enter(){
  var kids = $$('#app > *');
  kids.forEach(function(k,i){ if(i<9 && k.tagName!=='H1'){ k.classList.add('pg'); k.style.setProperty('--n', i); } });
}

/* ---------- shell: sidebar, tabs, floating segment pill ---------- */
var NAV = [['home','Home','home','#home'],['glossary','Terms','notes','#glossary']];
state.nav = store.get('nav', false);
function applyNav(){ document.body.classList.toggle('nav-open', !!state.nav); }
function buildSide(tab, h){
  var side = $('#side'); if(!side) return;
  var cur = h.indexOf('tp-')===0 ? h.slice(3).split('.')[0] : '';
  var html = '<div class="sn-top"><span class="logo">'+ico('trending-up',24)+'</span><span class="wm">Investory</span></div>'
   + '<button class="sbtn" data-act="navtog" aria-label="'+(state.nav?'Collapse sidebar':'Expand sidebar')+'">'+ico(state.nav?'chevron-left':'chevron-right',22)+'</button>'
   + '<nav>';
  NAV.forEach(function(n){
    html += '<a class="ni'+(n[0]===tab?' on':'')+'" href="'+n[3]+'" title="'+n[1]+'" aria-label="'+n[1]+'">'+ico(n[2],22)+'<span class="t">'+n[1]+'</span></a>';
    if(n[0]==='learn'){
      html += '<div class="tree">'+TOPICS.slice(0,5).map(function(t){
        return '<a class="tr'+(t.id===cur?' on':'')+'" href="#tp-'+t.id+'"><i class="v1"></i><i class="v2"></i><i class="h"></i>'+esc(t.title)+'</a>';
      }).join('')+'<a class="tr more" href="#learn"><i class="v1"></i><i class="h"></i>All '+TOPICS.length+' ›</a></div>';
    }
  });
  side.innerHTML = html+'</nav>';
}

var SIDX = null;
function openZoom(slug, originEl){
  var g = findTerm(slug); if(!g || document.getElementById('tz')) return;
  var back = window.__fromSearch; window.__fromSearch = null;
  var el = document.createElement('div'); el.id = 'tz'; el.className = 'tz';
  var topic = ''; 
  el.innerHTML = '<div class="tz-bg"></div><article class="tz-card" role="dialog" aria-label="'+esc(g[0])+'"><button class="tz-x" type="button" aria-label="Close">'+ico('close',22)+'</button><div class="tz-sc"><h1 class="tz-t">'+esc(g[0])+'</h1><p class="tz-p">'+esc(g[1])+'</p><div class="tin">'+termBody(g)+'</div></div></article>';
  var o = originEl && originEl.getBoundingClientRect ? originEl.getBoundingClientRect() : null;
  if(!o || !o.width) o = {left:window.innerWidth/2-60, right:window.innerWidth/2+60, top:window.innerHeight/2-30, bottom:window.innerHeight/2+30, width:120, height:60};
  document.body.appendChild(el); document.body.classList.add('zooming');
  var card = el.querySelector('.tz-card'), sc = el.querySelector('.tz-sc'), bg = el.querySelector('.tz-bg');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clipFrom(r){ var c = card.getBoundingClientRect(); return 'inset('+Math.max(0,r.top-c.top)+'px '+Math.max(0,c.right-r.right)+'px '+Math.max(0,c.bottom-r.bottom)+'px '+Math.max(0,r.left-c.left)+'px round 18px)'; }
  var EASE = 'cubic-bezier(.2,.9,.25,1)';
  if(!reduce){
    card.style.transition = 'none'; card.style.clipPath = clipFrom(o); card.style.transform = 'scale(.97)'; el.classList.add('pre'); void card.offsetWidth;
    requestAnimationFrame(function(){ el.classList.remove('pre'); card.style.transition = 'clip-path .5s '+EASE+', transform .5s '+EASE; card.style.clipPath = 'inset(0 0 0 0 round 34px)'; card.style.transform = 'none'; });
  }
  var closing = false;
  function done(reopen){ document.body.classList.remove('zooming'); el.remove(); if(reopen && back) openSearch(back); }
  function close(fromDrag){
    if(closing) return; closing = true; el.classList.add('tzout'); bg.style.transition = 'opacity .25s ease'; bg.style.opacity = '0';
    var oe = originEl && originEl.isConnected ? originEl.getBoundingClientRect() : null;
    if(reduce){ setTimeout(function(){ done(true); }, 150); return; }
    if(oe && oe.width && oe.bottom>0 && oe.top<window.innerHeight && !fromDrag){
      card.style.transition = 'clip-path .28s '+EASE+', transform .28s '+EASE+', opacity .18s ease-in .1s'; card.style.clipPath = clipFrom(oe); card.style.transform = 'scale(.97)'; card.style.opacity = '0'; setTimeout(function(){ done(true); }, 285);
    } else {
      card.style.transition = 'transform .26s '+EASE+', opacity .22s ease'; card.style.transform = 'translateY(' + (fromDrag? window.innerHeight : 60) + 'px) scale(.94)'; card.style.opacity = '0'; setTimeout(function(){ done(true); }, 265);
    }
  }
  el.addEventListener('click', function(e){
    if(e.target.closest('.tz-x') || e.target === el || e.target === bg){ close(); return; }
    var op = e.target.closest('[data-open]'); if(op){ var sl = op.getAttribute('data-open'); window.__fromSearch = back; done(); openZoom(sl, null); return; }
    var a = e.target.closest('a[href^="#"]'); if(a){ done(); }
  });
  document.addEventListener('keydown', function esc2(e){ if(!document.getElementById('tz')){ document.removeEventListener('keydown', esc2); return; } if(e.key==='Escape') close(); });
  /* swipe down to dismiss */
  var y0 = 0, dy = 0, drag = false, t0 = 0;
  card.addEventListener('touchstart', function(e){ if(e.touches.length!==1 || closing) return; y0 = e.touches[0].clientY; dy = 0; drag = false; t0 = Date.now(); card.style.transition = 'none'; }, {passive:true});
  card.addEventListener('touchmove', function(e){
    if(closing) return; var d = e.touches[0].clientY - y0;
    if(!drag){ if(d>6 && sc.scrollTop<=0) drag = true; else return; }
    dy = Math.max(0, d); if(e.cancelable) e.preventDefault();
    var k = Math.min(1, dy/500); card.style.transform = 'translateY('+dy*0.9+'px) scale('+(1-k*0.08)+')'; card.style.borderRadius = (34 + k*10)+'px'; bg.style.opacity = String(1-k*0.9);
  }, {passive:false});
  function endDrag(){
    if(!drag) return; drag = false;
    var v = dy/Math.max(1, Date.now()-t0);
    if(dy>120 || v>0.6){ close(true); }
    else { card.style.transition = 'transform .35s '+EASE+', border-radius .35s ease'; card.style.transform = 'none'; card.style.borderRadius = ''; bg.style.opacity = ''; }
  }
  card.addEventListener('touchend', endDrag, {passive:true}); card.addEventListener('touchcancel', endDrag, {passive:true});
}
function openSearch(initial){
  var ex = document.getElementById('gs2'); if(ex && ex.classList.contains('out')){ ex.remove(); ex = null; } if(ex){ ex.querySelector('input').focus(); return; }
  if(!SIDX) SIDX = searchIndex();
  var el = document.createElement('div'); el.id = 'gs2'; el.className = 'gsrch';
  el.innerHTML = '<div class="gs-body" aria-live="polite"></div><div class="gs-bar"><label class="sbox">'+ico('search',22)+'<input type="search" placeholder="Search topics, terms, tools" autocomplete="off" autocapitalize="off" enterkeyhint="search" aria-label="Search"></label><button class="gcancel" type="button" data-x="1">Cancel</button></div>';
  var nsEl = document.querySelector('#tabs .ns'), nsR = nsEl ? nsEl.getBoundingClientRect() : null;
  document.body.appendChild(el); document.body.classList.add('searching');
  var inp = el.querySelector('input'), bd = el.querySelector('.gs-body'); if(initial) inp.value = initial; try{ inp.focus({preventScroll:true}); }catch(e){ inp.focus(); }
  var barEl = el.querySelector('.sbox');
  function flipTo(r, dur, ease, done){
    var b = barEl.getBoundingClientRect(); if(!r || !b.width) { if(done) done(); return; }
    barEl.style.transformOrigin = '0 0';
    barEl.style.transform = 'translate3d('+(r.left-b.left)+'px,'+(r.top-b.top)+'px,0) scale('+(r.width/b.width)+','+(r.height/b.height)+')';
  }
  if(nsR && !initial && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)){
    var b0 = barEl.getBoundingClientRect();
    barEl.style.transition = 'none'; barEl.style.transformOrigin = '0 0';
    barEl.style.transform = 'translate3d('+(nsR.left-b0.left)+'px,'+(nsR.top-b0.top)+'px,0) scale('+(nsR.width/b0.width)+','+(nsR.height/b0.height)+')';
    el.classList.add('pre'); void el.offsetWidth;
    requestAnimationFrame(function(){ el.classList.remove('pre'); barEl.style.transition = 'transform .46s cubic-bezier(.2,1.05,.25,1), bottom .28s cubic-bezier(.3,.8,.2,1)'; barEl.style.transform = ''; });
  }
  function hl(t,q){ var i = t.toLowerCase().indexOf(q); if(i<0) return esc(t); return esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length)); }
  function rank(x, q){ var t = x.t.toLowerCase(); return t.indexOf(q)===0 ? 0 : t.indexOf(q)>-1 ? 1 : 2; }
  function show(){
    var q = inp.value.toLowerCase().trim();
    if(q.length<1){ bd.innerHTML = ''; el.classList.remove('has'); return; }
    var G = {Terms:[], Topics:[], Tools:[]};
    SIDX.forEach(function(x){
      if(x.t.toLowerCase().indexOf(q)>-1 || x.d.toLowerCase().indexOf(q)>-1){
        G[x.k==='Term'?'Terms':(x.k==='Tool'?'Tools':'Topics')].push(x);
      }
    });
    var names = Object.keys(G).filter(function(k){ return G[k].length; });
    names.forEach(function(k){ G[k].sort(function(a,b){ return rank(a,q)-rank(b,q); }); });
    names.sort(function(a,b){ return rank(G[a][0],q)-rank(G[b][0],q); });
    bd.innerHTML = names.length ? names.map(function(k){
      return '<div class="gsec"><div class="gslab">'+k+'</div>'+G[k].slice(0,8).map(function(x){
        var d = x.s || x.d;
        return '<a class="gr" href="'+x.h+'"'+(x.q?' data-t="'+esc(x.q)+'"':'')+'><span class="grow"><b>'+hl(x.t,q)+'</b><small>'+hl(d.length>110?d.slice(0,108)+'…':d,q)+'</small></span>'+ico('chevron-right',20)+'</a>';
      }).join('')+'</div>';
    }).join('') : '<div class="gs-none"><p class="muted">No match for “'+esc(inp.value.trim())+'”.</p></div>';
    el.classList.add('has');
  }
  var tabsEl = document.getElementById('tabs'), vv = window.visualViewport;
  function place(){
    /* Overlay always covers the whole layout viewport (so the blur never leaves a gap);
       only the bar and results follow the keyboard, using the visual viewport. */
    if(vv){
      var kb = Math.max(0, window.innerHeight - vv.height - vv.offsetTop);
      var kbOpen = document.activeElement === inp && kb > 80;
      el.style.top = vv.offsetTop + 'px'; el.style.height = vv.height + 'px'; el.style.bottom = 'auto';
      el.style.setProperty('--vt', vv.offsetTop + 'px');
      el.style.removeProperty('--kbp');
    }
  }
  place(); [120,300,600].forEach(function(t){ setTimeout(place, t); });
  inp.addEventListener('focus', function(){ place(); setTimeout(place, 250); });
  window.addEventListener('resize', place); window.addEventListener('scroll', place, {passive:true});
  if(vv){ vv.addEventListener('resize', place); vv.addEventListener('scroll', place); }
  function close(){
    if(el.classList.contains('out')) return;
    window.removeEventListener('resize', place); window.removeEventListener('scroll', place); if(vv){ vv.removeEventListener('resize', place); vv.removeEventListener('scroll', place); }
    document.body.classList.remove('searching'); inp.blur();
    var r = nsEl ? nsEl.getBoundingClientRect() : null;
    el.classList.add('out');
    if(r && barEl){ var b = barEl.getBoundingClientRect(); barEl.style.transition = 'transform .34s cubic-bezier(.3,.8,.2,1), bottom .28s cubic-bezier(.3,.8,.2,1)'; barEl.style.transformOrigin = '0 0'; barEl.style.transform = 'translate3d('+(r.left-b.left)+'px,'+(r.top-b.top)+'px,0) scale('+(r.width/b.width)+','+(r.height/b.height)+')'; }
    setTimeout(function(){ el.remove(); }, 340);
  }
  inp.addEventListener('input', show);
  var wasKb = false; function kbWatch(){ if(!vv) return; var open = vv.height < window.innerHeight - 120; if(wasKb && !open && !inp.value.trim()) close(); wasKb = open; }
  if(vv) vv.addEventListener('resize', kbWatch);
  inp.addEventListener('focusout', function(){ setTimeout(function(){ if(document.getElementById('gs2') && !inp.value.trim() && document.activeElement!==inp) close(); }, 180); });
  inp.addEventListener('blur', function(){ setTimeout(function(){ if(document.getElementById('gs2') && !inp.value.trim() && document.activeElement!==inp) close(); }, 180); });
  inp.addEventListener('keydown', function(e){
    if(e.key==='Enter'){ var a = bd.querySelector('a.gr'); if(a) a.click(); }
  });
  el.addEventListener('keydown', function(e){ if(e.key==='Escape') close(); });
  el.addEventListener('click', function(e){
    if(e.target.closest('[data-x]') || e.target === el){ close(); return; }
    var c = e.target.closest('[data-q]'); if(c){ inp.value = c.dataset.q; show(); inp.focus(); return; }
    var a = e.target.closest('a.gr'); if(!a) return;
    var t = a.getAttribute('data-t'); if(t){ window.__open = t; window.__fromSearch = inp.value; }
    var same = a.getAttribute('href') === (location.hash||'#home');
    close();
    if(same){ e.preventDefault(); render(true); }
  });
  show();
}
document.addEventListener('click', function(e){
  var a = e.target.closest && e.target.closest('a.tgo'); if(!a) return;
  var m = (a.getAttribute('href')||'').match(/^#glossary\/(.+)$/); if(!m) return;
  e.preventDefault(); openZoom(m[1], a.closest('.today') || a);
});
function goSearch(){ var ex = document.getElementById('gs2'); if(ex && !ex.classList.contains('out')){ ex.querySelector('[data-x]').click(); return; } openSearch(); }
function goSearchOld(){ window.__focusSearch = true; if((location.hash||'#home')==='#home' || !location.hash) render(true); else location.hash = '#home'; }
document.addEventListener('click', function(e){
  if(e.target.closest('[data-act="navtog"]')){ state.nav = !state.nav; store.set('nav', state.nav); applyNav(); render(true); return; }
  if(e.target.closest('[data-act="gsearch"]')) goSearch();
});
document.addEventListener('keydown', function(e){
  if(e.key==='/' && !/input|textarea/i.test((e.target.tagName||''))){ e.preventDefault(); goSearch(); }
});
var segFloat = $('#segfloat'), lastY = 0;
window.addEventListener('scroll', function(){
  var y = window.scrollY;
  if(y>320 && y<lastY-4) segFloat.classList.add('show');
  else if(y<=320 || y>lastY+4) segFloat.classList.remove('show');
  lastY = y;
}, {passive:true});
$$('#tabs [data-ic]').forEach(function(a){ a.innerHTML = ico(a.dataset.ic, 26) + (a.dataset.act==='seg' ? '<em class="nb"></em>' : ''); });
applyNav();

/* ---------- router ---------- */
function render(keep){
  var y = window.scrollY;
  var h = (location.hash||'#home').slice(1) || 'home';
  if(keep!==true){ var sh0 = document.getElementById('sheet'); if(sh0) sh0.remove(); var tz0 = document.getElementById('tz'); if(tz0){ tz0.remove(); document.body.classList.remove('zooming'); } var gs0 = document.getElementById('gs2'); if(gs0){ gs0.remove(); document.body.classList.remove('searching'); } }
  var pageKey = h.split('.')[0], samePage = (pageKey === window.__pk) && keep!==true;
  window.__pk = pageKey;
  var want = h==='home' ? 'home' : (h==='glossary' && !window.__open ? 'glossary' : '');
  if(VIEW && keep!==true && VIEW!==want){ var f0 = document.createDocumentFragment(); while(app.firstChild) f0.appendChild(app.firstChild); [].forEach.call(f0.querySelectorAll('.pg,.pop'), function(e){ e.classList.remove('pg'); e.classList.remove('pop'); }); STASH[VIEW] = {f:f0, click:app.onclick, y:y}; }
  VIEW = '';
  var restored = false, ry = 0;
  if(want && keep!==true && STASH[want]){ var sv = STASH[want]; STASH[want] = null; app.innerHTML = ''; app.appendChild(sv.f); app.onclick = sv.click; ry = sv.y; restored = true; VIEW = want; }
  else app.onclick = null;
  delete document.body.dataset.lens;
  var tab = 'home';
  if(restored){ tab = want; }
  else if(h==='home') viewHome();
  else if(h==='learn'){ tab='learn'; viewLearn(); }
  else if(h.indexOf('tp-')===0){ tab='learn'; viewTopic(h.slice(3)); }
  else if(h.indexOf('m-')===0){ tab='learn'; viewModule(h.slice(2)); }
  else if(h==='tools'){ tab='tools'; viewTools(); }
  else if(h.indexOf('t-')===0){ tab='tools'; viewTool(h.slice(2)); }
  else if(h==='glossary' || h.indexOf('glossary/')===0){ tab='glossary'; if(h.indexOf('/')>0) window.__open = h.split('/')[1]; viewGlossary(); }
  else if(h.indexOf('term-')===0){ tab='glossary'; viewTerm(h.slice(5)); }
  else if(h==='sources'){ viewSources(); }
  else viewHome();
  VIEW = document.getElementById('today') ? 'home' : (document.getElementById('gl') ? 'glossary' : ''); if(VIEW) STASH[VIEW] = null;
  document.body.classList.toggle('is-home', !!document.getElementById('today'));
  document.body.classList.toggle('is-terms', VIEW==='glossary');
  if(VIEW==='glossary' && SCR.el) setTimeout(scrubActive, 0);
  $$('#tabs a').forEach(function(a){ a.classList.toggle('on', a.dataset.tab===tab); });
  (function(){ var sg = document.querySelector('#tabs .seg2'); if(sg){ sg.style.setProperty('--tr', window.__swiped ? '0s' : '.32s'); sg.style.setProperty('--p', tab==='glossary' ? 1 : 0); sg.classList.toggle('none', tab!=='home' && tab!=='glossary'); } })();
  var nbk = $('#navback'), bk = '';
  if(!$('.reader')){
    if(h.indexOf('tp-')===0 || h.indexOf('m-')===0) bk = '#learn';
    else if(h.indexOf('t-')===0) bk = '#tools';
    else if(h==='sources') bk = '#home';
  }
  if(nbk){ nbk.setAttribute('href', bk||'#home'); nbk.innerHTML = ico('chevron-left',26); }
  document.body.classList.toggle('has-back', !!bk);
  buildSide(tab, h);
  segFloat.innerHTML = ''; segFloat.classList.remove('show');
  var nb = $('#tabs .nb'), nn = segSel().length; if(nb){ nb.textContent = nn||''; nb.style.display = nn?'grid':'none'; }
  document.body.classList.toggle('has-lbar', !!$('.lbar'));
  document.body.classList.toggle('same-page', samePage);
  document.body.classList.toggle('reading', !!$('.reader'));
  if(!$('.reader')) window.__rpos = null;
  if(samePage){
    var hh = $('.h1s'); var tgt = hh ? hh.getBoundingClientRect().bottom + window.scrollY + 6 : 0;
    window.scrollTo(0, Math.min(y, tgt));
    var lb0 = $('.lens-body'); if(lb0) dissolve(lb0);
  } else {
    window.scrollTo(0, restored ? ry : (keep===true ? y : 0));
    if(restored) setTimeout(function(){ window.dispatchEvent(new Event('scroll')); }, 0);
    if(keep!==true && !restored){
      enter(); if(!window.__swiped) typeIn($('#app h1'));
      if(tab!==window.__tab) popIcons();
      var lb = $('.lens-body'); if(lb) dissolve(lb);
    }
  }
  window.__tab = tab;
  if(window.__afterRender){ var af = window.__afterRender; window.__afterRender = null; af(); }
  var on0 = $('.lbar .lens.on'); if(on0){ var sc = on0.parentNode; sc.scrollLeft = on0.offsetLeft - 60; }
}

/* ---------- haptics (iOS 17.4+ switch tick, Android vibrate) ---------- */
var hxL = document.createElement('label');
hxL.setAttribute('aria-hidden','true'); hxL.style.cssText = 'position:fixed;left:-99px;top:0;opacity:0;pointer-events:none';
hxL.innerHTML = '<input type="checkbox" switch tabindex="-1">'; document.body.appendChild(hxL);
function tap(){ try{ if(navigator.vibrate && navigator.vibrate(8)) return; hxL.click(); }catch(e){} }
document.addEventListener('click', function(e){
  if(e.target.closest('.thead, .ah, #tabs a, #tabs button, .chip, .btn, .ibtn, .gr, a.card, .lk, .rnav a, #navback')) tap();
}, true);
window.addEventListener('hashchange', function(){ if(window.__skipHash){ var k = window.__skipHash; window.__skipHash = null; if(k===location.hash) return; } render(); });
render();
/* prewarm the other main page so the first swipe is already smooth */
function prewarm(){
  var h = (location.hash||'#home').slice(1) || 'home';
  var other = h==='home' ? 'glossary' : (h==='glossary' ? 'home' : '');
  if(!other || STASH[other] || window.__open || document.getElementById('gs2')) return;
  var real = app, pre = document.createElement('div');
  pre.style.cssText = 'position:absolute;left:-9999px;top:0;width:390px;visibility:hidden;pointer-events:none';
  document.body.appendChild(pre);
  try{
    app = pre; app.onclick = null;
    if(other==='glossary') viewGlossary(); else viewHome();
    var f = document.createDocumentFragment(), click = pre.onclick;
    while(pre.firstChild) f.appendChild(pre.firstChild);
    STASH[other] = {f:f, click:click, y:0};
  }catch(e){}
  app = real; pre.remove();
}
if(window.requestIdleCallback) requestIdleCallback(function(){ setTimeout(prewarm, 400); }, {timeout:2500}); else setTimeout(prewarm, 1800);
/* interactive swipe between Home and Terms, with a live neighbour page */
(function(){
  var x0=0,y0=0,lastX=0,lastT=0,vel=0,st=0,el=null,gh=null,gin=null,gdir=0,gTo='',gLive=false;
  function setNavP(p, anim){ var n = document.getElementById('tabs'); if(!n) return; var sg = n.querySelector('.seg2'); if(!sg) return; sg.style.setProperty('--tr', anim ? '.32s' : '0s'); sg.style.setProperty('--p', p); }
  function giveBack(){ if(gLive && gin && STASH[gTo]){ while(gin.firstChild) STASH[gTo].f.appendChild(gin.firstChild); } gLive = false; }
  function route(){ var h = (location.hash||'#home').slice(1); return (h===''||h==='home') ? 'home' : (h==='glossary' ? 'glossary' : ''); }
  function W(){ return window.innerWidth; }
  function ghostHtml(to){
    if(to==='home') return '<div class="tick"></div><div data-g="today">'+(window.__todayHtml ? window.__todayHtml() : '')+'</div>';
    var tp = (window.TERMTOPICS||[])[0], g = tp ? tp.t.slice(0,6).map(function(n){ var t = allTerms().filter(function(x){ return x[0].toLowerCase()===n.toLowerCase(); })[0]; return t ? '<div class="tacc"><div class="thead"><span class="tx"><span class="tt">'+esc(t[0])+'</span><span class="tp">'+esc(t[1])+'</span></span></div></div>' : ''; }).join('') : '';
    return '<div class="eyebrow">Reference</div><h1>Terms</h1><div class="tbar"><div class="fcount">'+allTerms().length+' terms</div></div><div class="tlist"><div class="card list"><div class="letter tpc">'+esc(tp?tp.l:'')+'</div>'+(tp?'<p class="tdesc">'+esc(tp.d)+'</p>':'')+g+'</div></div>';
  }
  function mkGhost(dir){
    var to = route()==='home' ? 'glossary' : 'home';
    gh = document.createElement('div'); gh.id = 'ghost'; gh.className = dir>0 ? 'ghr' : 'ghl';
    gin = document.createElement('div'); gin.className = 'gin '+(to==='home' ? 'gh-home' : 'gh-terms'); gTo = to;
    if(STASH[to]){ gin.appendChild(STASH[to].f); gLive = true; if(to==='glossary') gin.style.marginTop = (-STASH[to].y)+'px'; } else { gin.innerHTML = ghostHtml(to); gLive = false; }
    gh.appendChild(gin); document.body.appendChild(gh); gdir = dir;
  }
  function kill(){ giveBack(); if(gh){ gh.remove(); gh = null; gin = null; } if(el){ el.style.filter = ''; el.style.opacity = ''; } }
  function pos(dx, anim){
    var p = Math.min(1, Math.abs(dx)/W()), tr = anim ? 'transform '+anim+', filter '+anim+', opacity '+anim : 'none';
    el.style.transition = tr; el.style.transform = dx ? 'translate3d('+dx+'px,0,0)' : '';
    el.style.filter = p>0.01 ? 'blur('+(p*5).toFixed(1)+'px)' : ''; el.style.opacity = p>0.01 ? String(1-p*.4) : '';
    if(gh){ gh.style.transition = tr; gh.style.transform = 'translate3d('+(dx + gdir*W())+'px,0,0)'; gin.style.transition = tr; gin.style.filter = 'blur('+((1-p)*9).toFixed(1)+'px)'; gin.style.opacity = String(.45+.55*p); }
  }
  document.addEventListener('touchstart', function(e){
    st = 0; el = document.getElementById('app');
    if(e.touches.length!==1 || !route() || !el || document.getElementById('gs2') || document.getElementById('tz') || document.getElementById('msheet')) return;
    if(e.target.closest && e.target.closest('.tk, .mtabs, input, textarea, #tabs, .tbar, #gscrub')) return;
    var t = e.touches[0]; x0 = lastX = t.clientX; y0 = t.clientY; lastT = Date.now(); vel = 0; st = 1; kill();
  }, {passive:true});
  document.addEventListener('touchmove', function(e){
    if(!st) return;
    var t = e.touches[0], dx = t.clientX - x0, dy = t.clientY - y0;
    if(st===1){
      if(Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if(Math.abs(dx) > Math.abs(dy)*1.3){ st = 2; document.body.classList.add('swiping'); } else { st = 0; return; }
    }
    var r = route(), ok = (r==='home' && dx<0) || (r==='glossary' && dx>0);
    var n = Date.now(); vel = (t.clientX - lastX)/Math.max(1, n-lastT); lastX = t.clientX; lastT = n;
    if(e.cancelable) e.preventDefault();
    if(ok){ if(!gh) mkGhost(dx<0 ? 1 : -1); pos(dx); var pr = Math.min(1, Math.abs(dx)/W()); setNavP(r==='home' ? pr : 1-pr, false); }
    else { kill(); pos(dx*0.25); }
  }, {passive:false});
  function end(e){
    if(st!==2){ st = 0; return; } st = 0; setTimeout(function(){ document.body.classList.remove('swiping'); }, 350);
    var t = (e.changedTouches||[])[0], dx = t ? t.clientX - x0 : 0, r = route();
    var ok = (r==='home' && dx<0) || (r==='glossary' && dx>0);
    var commit = ok && gh && (Math.abs(dx) > W()*.33 || (Math.abs(vel) > .5 && Math.abs(dx) > 40 && (vel<0) === (dx<0)));
    if(!commit){ pos(0, '.4s cubic-bezier(.2,1.25,.4,1)'); setNavP(r==='home' ? 0 : 1, true); setTimeout(kill, 420); return; }
    finish(dx<0 ? -1 : 1, 1 - Math.min(1, Math.abs(dx)/W()));
  }
  function finish(dir, rem){
    el = document.getElementById('app'); rem = rem==null ? 1 : rem;
    var dur = Math.round(260 + 200*rem);
    pos(dir*W(), (dur/1000)+'s cubic-bezier(.22,.82,.24,1)');
    setNavP(dir<0 ? 1 : 0, true);
    setTimeout(function(){
      window.__swiped = 1; var g0 = gh, live = gLive; giveBack(); gh = null;
      window.__afterRender = function(){
        var e2 = document.getElementById('app') || el; e2.style.transition = 'none'; e2.style.transform = ''; e2.style.filter = ''; e2.style.opacity = '';
        if(g0 && live){ g0.remove(); window.__swiped = 0; }
        else if(g0){ g0.style.transition = 'opacity .22s ease'; requestAnimationFrame(function(){ g0.style.opacity = '0'; }); setTimeout(function(){ g0.remove(); window.__swiped = 0; }, 260); }
        else window.__swiped = 0;
        setTimeout(function(){ e2.style.transition = ''; }, 30);
      };
      var nh = dir<0 ? '#glossary' : '#home'; window.__skipHash = nh; location.hash = nh; render();
    }, dur+20);
  }
  /* tapping the navbar uses the same transition */
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('#tabs .seg2 a'); if(!a) return;
    var r = route(), to = a.getAttribute('data-tab');
    if(!r || st===2 || gh || window.__swiped || (r==='home' && to==='home') || (r==='glossary' && to==='glossary')) { if(r && r===to) e.preventDefault(); return; }
    e.preventDefault(); el = document.getElementById('app'); kill();
    var dir = to==='glossary' ? -1 : 1; mkGhost(-dir); pos(0);
    void gh.offsetWidth; finish(dir);
  }, true);
  document.addEventListener('touchend', end, {passive:true});
  document.addEventListener('touchcancel', function(){ if(st===2){ st = 0; document.body.classList.remove('swiping'); pos(0, '.3s ease'); setNavP(route()==='home'?0:1, true); setTimeout(kill, 320); } st = 0; }, {passive:true});
})();
})();
