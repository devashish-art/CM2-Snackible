/* ═══════════════════════════════════════════════════
   Snackible QCom CM2 Dashboard · app.js
   ═══════════════════════════════════════════════════ */

const STORE_KEY = 'snackible_cm2_v2';
const isAdmin = new URLSearchParams(window.location.search).get('admin') === 'true';

const MONTHS = [
  'April 2025','May 2025','June 2025','July 2025','August 2025','September 2025',
  'October 2025','November 2025','December 2025','January 2026','February 2026','March 2026',
  'April 2026','May 2026','June 2026','July 2026','August 2026','September 2026',
  'October 2026','November 2026','December 2026','January 2027','February 2027','March 2027',
];

const DEFAULT_CONFIG = {
  blinkit:   { commission:35, tax:5, directExp:2.90, labour:2.00, logistics:8.00 },
  zepto:     { commission:30, tax:5, directExp:2.90, labour:2.00, logistics:8.00 },
  instamart: { commission:35, tax:5, directExp:2.90, labour:2.00, logistics:8.00 },
};

const PORTAL_SKUS = {
  blinkit: [
    'Snackible Baked Pizza Sticks with Jalapeno Dip 75 g',
    'Snackible Biscuit Sticks with Chocolatey Dip 34 g',
    'Snackible Chatpata Crunch Ragi Chips 57 g',
    'Snackible Cheddar Cheese Jowar Healthy Chips 55 g',
    'Snackible Cheese Dosa Khakhra 100 g',
    'Snackible Desi Masala Ragi Chips 57 g',
    'Snackible Dipsters Piri Piri Ragi Chips with Cheesy Jalapeno Dip 60 g',
    'Snackible Dipsters Vanilla Creme Dip with Biscuit Sticks 34 g',
    'Snackible Munchies Gift Pack 420 g',
    'Snackible Nacho Cheese Jowar Puffs 35 g',
    'Snackible Peri Peri Ragi Chips 57 g',
    'Snackible Pistachio Dipsters Biscuit Sticks 44 g',
    'Snackible Salted Banana Chips 72 g',
    'Snackible Sweet Chilli Jowar Healthy Chips 55 g',
  ],
  zepto: [
    'Snackible Baked Pizza Sticks with a Cheesy Jalapeno Dip | No Maida 75.0 GRAM',
    'Snackible Biscuit Sticks | with Chocolatey Dip | Made with Jaggery 34.0 GRAM',
    'Snackible Chatpata Crispy Sweet Corn | Vacuum Fried, 70% Less Oil, No Palm Oil 45.0 GRAM',
    'Snackible Chatpata Crunch Ragi Chips- No Palm Oil 57.0 GRAM',
    'Snackible Cheese Dosa Khakhra | Millet Snack 100.0 GRAM',
    'Snackible Desi Masala Ragi Chips | High Fibre, No Palm Oil 57.0 GRAM',
    'Snackible Holi Snacks Hamper with Phool Natural Gulaal 400.0 GRAM',
    'Snackible Jalapeno Ragi Chips | with Spicy Mayo Dip | High Fibre 60.0 GRAM',
    'Snackible Kunafa Chocolate Bites 1.0 PIECE',
    'Snackible Millet Protein Bhujia | High Protein - No Palm Oil 2.0 PIECE',
    'Snackible Nacho Cheese Jowar Puffs | Millet Snack 35.0 GRAM',
    'Snackible Peanuts | Roasted - High Protein - No Palm Oil 3.0 PIECE',
    'Snackible Peri Peri Ragi Chips - High Fibre, No Palm Oil 57.0 GRAM',
    'Snackible Piri Piri Ragi Chips | with Cheesy Jalapeno Dip | High Fibre 60.0 GRAM',
    'Snackible Protein Bhujia Masala | 21% Protein Per serve 60.0 GRAM',
    'Snackible Protein Bhujia Pudina | 23% Protein Per serve 60.0 GRAM',
    'Snackible Salted Banana chips | No Palm Oil 72.0 GRAM',
    'Snackible Sriracha Quinoa Puffs | No Palm Oil, Roasted, Source of Protein 38.0 GRAM',
    'Snackible Tomato Dosa Khakra | Millet Snack 100.0 GRAM',
  ],
  instamart: [
    'Snackible Baked Pizza Sticks with Cheesy Jalapeno Dip - Baked, No Palm Oil, Source of Protein',
    'Snackible Cheddar Cheese Jowar Chips',
    'Snackible Cheese & Herb Multigrain Chips - Baked, No Palm Oil, Source of Protein',
    'Snackible Dahi Papdi Quinoa Puffs - Roasted, No Palm Oil, Made with Supergrains',
    'Snackible Desi Masala Ragi Chips - High Fibre',
    'Snackible Dipsters - Biscuit Sticks with Caramel Dip (No Refined Sugar)',
    'Snackible Dipsters - Biscuit Sticks with Chocolatey Dip (No Refined Sugar)',
    'Snackible Dipsters - Biscuit Sticks with Vanilla Dip (No Refined Sugar)',
    'Snackible Dipsters Jalapeno Ragi Chips with Spicy Mayo Dip - No Palm Oil, Made with Millets',
    'Snackible Dipsters Peri Peri Ragi Chips with Cheesy Jalapeno Dip - No Palm Oil, Made with Millets',
    'Snackible Flaming Hot Cheese Quinoa Puffs - Roasted, No Palm Oil, Made with Supergrains',
    'Snackible Garlic Bread Chickpea Popped Chips - Popped, No Palm Oil, Rich in Protein',
    'Snackible Gourmet Snacks Gift Box',
    'Snackible Healthy Snacks Diwali Hamper',
    'Snackible Hot Chocolate Mix',
    'Snackible Korean Barbeque Chickpea Popped Chips - Rich in Dietary Fibre, No Palm Oil',
    'Snackible Korean BBQ Jowar Puffs - Made with Millet, No Palm Oil',
    'Snackible Nacho Cheese Jowar Puffs - Millet Snack',
    'Snackible Peri Peri Ragi Chips',
    'Snackible Salted Banana Chips - No Palm Oil',
    'Snackible Sour Cream & Onion Multigrain Chips - Baked, No Palm Oil, Source of Protein',
    'Snackible Sriracha Quinoa Puffs - Roasted, No Palm Oil, Made with Supergrains',
    'Snackible Tangy Tomato Chickpea Puffs - High Protein',
  ],
};

const NLC_SKUS = [
  'Snackible Chatpata Masala Millet Fingers - Made With Millet, Roasted, No Palm Oil-45 g',
  'Snackible Cheese Dosa Khakra - Roasted, No Palm Oil, Source Of Protein-100 g',
  'Snackible Masala Protein Baked Bhujia - 21% Protein Per Serve-60 g',
  'Snackible Peri Peri Ragi Chips - High Fibre-55 g',
  'Snackible Pudina Protein Baked Bhujia - 23% Protein Per Serve-60 g',
];

const S = {
  config: JSON.parse(JSON.stringify(DEFAULT_CONFIG)),
  data:   {},
  view:   'dashboard',
  portal: 'blinkit',
  month:  null,
  dashSplit: 'netSales',
  combineMode: 'single', // 'single' | 'range'
  combineFrom: null,
  combineTo:   null,
  sideCollapsed: false,
  showPromoPct: false,
  showPrev: false,
  prevN: 1,
  showPct: false,
  ueMode: 'single',
  ueMonth: null,
  ueFrom: null,
  ueTo: null,
  ueOpen: {},
  paMode: 'single',
  paMonth: null,
  paFrom: null,
  paTo: null,
  paLabel: null,
  paOpen: {},
};

// Saves one chunk. Tries POST first (no size limit), falls back to GET for older backends.
// GET puts the whole month in the URL, which fails silently once a month has many SKUs.
async function saveChunk(chunkKey, obj) {
  const payload = JSON.stringify(obj);
  const parse = async r => { const t = await r.text(); try { return JSON.parse(t); } catch (e) { return { _raw: t }; } };
  try {
    const r = await fetch(SHEET_IMPORT_URL, { method:'POST', headers:{ 'Content-Type':'text/plain;charset=utf-8' }, body: JSON.stringify({ action:'saveChunk', chunkKey, payload }) });
    const j = await parse(r);
    if (r.ok && !j._raw && !j.error) return { ok:true, via:'POST' };
  } catch (e) {}
  try {
    const url = SHEET_IMPORT_URL + '?action=saveChunk&chunkKey=' + encodeURIComponent(chunkKey) + '&payload=' + encodeURIComponent(payload);
    const r = await fetch(url, { cache:'no-store' });
    const j = await parse(r);
    if (!r.ok) return { ok:false, err:'Server refused the save (HTTP ' + r.status + ', ' + Math.round(url.length / 1024) + ' KB request). Add doPost to the Apps Script.' };
    if (j.error) return { ok:false, err:String(j.error) };
    return { ok:true, via:'GET' };
  } catch (e) { return { ok:false, err:String(e.message || e) }; }
}
// Fingerprint used to confirm the server really holds what was saved
function entrySig(e) {
  const all = [...((e && e.skus) || []), ...((e && e.nlcSkus) || [])];
  const s = k => Math.round(all.reduce((a, x) => a + (+x[k] || 0), 0));
  const pt = (e && e.portalTotals) || {}, nt = (e && e.nlcTotals) || {};
  return [all.length, s('gmv'), s('qty'), s('promos'), s('ads'), s('visibility'), +pt.promos || 0, +pt.ads || 0, +pt.vis || 0, +nt.promos || 0, +nt.ads || 0, +nt.vis || 0].join('|');
}
async function save(explicitKey) {
  // Config + each portal-month entry are separate chunks to stay under the 50KB cell limit
  const key   = explicitKey || dKey(S.portal, S.month);
  const entry = S.data[key];
  if (!key || !entry) return { ok:false, err:'Nothing to save' };
  const a = await saveChunk('cm2_chunk_' + key, entry);
  if (!a.ok) return a;
  const b = await saveChunk('cm2_config', S.config);
  if (!b.ok) return b;
  // Read back and compare, so a silent server failure can never pass as saved
  try {
    const r = await (await fetch(SHEET_IMPORT_URL + '?action=loadAllChunks&t=' + Date.now(), { cache:'no-store' })).json();
    const got = r && r.data && r.data[key];
    if (!got) return { ok:false, err:'Saved month not found on the server after saving' };
    if (entrySig(got) !== entrySig(entry)) return { ok:false, err:'Server copy does not match what you entered (saved via ' + a.via + ')' };
  } catch (e) { return { ok:true, via:a.via, unverified:true }; }
  return { ok:true, via:a.via };
}

async function load() {
  try {
    // Load all keys from server
    const res  = await fetch(SHEET_IMPORT_URL + '?action=loadAllChunks', { cache: 'no-store' });
    const r    = await res.json();
    if (r.config) S.config = r.config;
    if (r.data)   S.data   = r.data;
  } catch(e) {
    try {
      const r = JSON.parse(localStorage.getItem(STORE_KEY)||'{}');
      if (r.config) S.config = r.config;
      if (r.data)   S.data   = r.data;
    } catch(e2) {}
  }
}

// ── Calc ──────────────────────────────────────────────
// number 0 or blank/null/undefined → use portal allocation
// string (typed by user, including '0') → use that value explicitly
const blankOrUndef = v => v===''||v===null||v===undefined||v===0||v===0.0;
const skuOverride  = (skuVal, alloc) => blankOrUndef(skuVal) ? (alloc||0) : (+skuVal||0);
function calcSKU(sku, cfg, isNLC, adsAlloc, visAlloc, promosAlloc) {
  const gmv      = +sku.gmv        || 0;
  const qty      = +sku.qty        || 0;
  const cost     = +sku.cost       || 0;
  const nlcPrice = +sku.nlc_price  || 0;

  const _p = sku.promos; const _a = sku.ads; const _v = sku.visibility;
  const promos = (_p===''||_p===null||_p===undefined) ? (promosAlloc||0) : (+_p||0);
  const ads    = (_a===''||_a===null||_a===undefined) ? (adsAlloc   ||0) : (+_a||0);
  const vis    = (_v===''||_v===null||_v===undefined) ? (visAlloc   ||0) : (+_v||0);

  const commPct = (+cfg.commission)/100;
  const taxPct  = (+cfg.tax)/100;
  const dePct   = (+cfg.directExp)/100;
  const labPct  = (+cfg.labour)/100;
  const logPct  = (+cfg.logistics)/100;

  // Waterfall
  let commission, grossSales, netSales;
  if (sku.custom && (+sku.c_gross > 0 || +sku.c_net > 0)) {
    grossSales = +sku.c_gross || 0;
    netSales   = +sku.c_net   || 0;
    commission = gmv - grossSales;
  } else if (isNLC) {
    commission = 0;
    grossSales = nlcPrice * qty;
    netSales   = grossSales / (1 + taxPct);
  } else {
    commission = gmv * commPct;
    grossSales = gmv * (1 - commPct);          // (1 - comm%) × GMV
    netSales   = grossSales / (1 + taxPct);    // remove GST
  }

  const taxAmt     = grossSales - netSales;
  const cogs       = cost * qty;
  const directExp  = netSales * dePct;
  const grossMargin= netSales - cogs - directExp;
  const labour     = netSales * labPct;
  const logistics  = netSales * logPct;
  const cm1        = grossMargin - labour - logistics;
  const cm1Pct     = netSales > 0 ? (cm1/netSales)*100 : 0;
  const cm2        = cm1 - promos - ads - vis;
  const cm2Pct     = netSales > 0 ? (cm2/netSales)*100 : 0;
  const promosPct  = gmv > 0 ? promos/gmv*100 : 0;

  return { gmv, qty, cost, nlcPrice, commission, grossSales, taxAmt, netSales,
           cogs, directExp, grossMargin, labour, logistics,
           cm1, cm1Pct, promos, promosPct, ads, vis, cm2, cm2Pct };
}

// Pass portalTotals = {ads, vis, promos, splitBy} for regular allocation
// Pass nlcPortalTotals = {ads, vis, splitBy} for NLC allocation (optional, falls back to portalTotals)
function totals(skus, nlcSkus, cfg, portalTotals, nlcPortalTotals) {
  const acc = { gmv:0,qty:0,commission:0,grossSales:0,taxAmt:0,netSales:0,
                cogs:0,directExp:0,grossMargin:0,labour:0,logistics:0,
                cm1:0,promos:0,ads:0,vis:0,cm2:0 };

  const nlcPT   = nlcPortalTotals || portalTotals || {};
  const splitBy = portalTotals?.splitBy || nlcPT?.splitBy || 'netSales';

  // Helper to process a set of SKUs with their own portal totals
  function processGroup(skuArr, isNLC, groupPT) {
    const rawVals = skuArr.map(s => {
      const c = calcSKU(s, cfg, isNLC, 0, 0, 0);
      return { netSales: c.netSales, qty: c.qty || (+s.qty||0) };
    });
    const totalWeight = splitBy === 'qty'
      ? rawVals.reduce((a,v)=>a+(v.qty||0),0)
      : rawVals.reduce((a,v)=>a+(v.netSales||0),0);
    const pAds    = groupPT?.ads    || 0;
    const pVis    = groupPT?.vis    || 0;
    const pPromos = groupPT?.promos || 0;

    skuArr.forEach((s,idx)=>{
      const w = splitBy === 'qty' ? (rawVals[idx].qty||0) : (rawVals[idx].netSales||0);
      const share = totalWeight > 0 ? w/totalWeight : 0;
      const adsAlloc    = blankOrUndef(s.ads)       ? pAds    * share : 0;
      const visAlloc    = blankOrUndef(s.visibility) ? pVis    * share : 0;
      const promosAlloc = blankOrUndef(s.promos)     ? pPromos * share : 0;
      const c = calcSKU(s, cfg, isNLC, adsAlloc, visAlloc, promosAlloc);
      acc.gmv         += c.gmv;
      acc.qty         += c.qty;
      acc.commission  += c.commission;
      acc.grossSales  += c.grossSales;
      acc.taxAmt      += c.taxAmt;
      acc.netSales    += c.netSales;
      acc.cogs        += c.cogs;
      acc.directExp   += c.directExp;
      acc.grossMargin += c.grossMargin;
      acc.labour      += c.labour;
      acc.logistics   += c.logistics;
      acc.cm1         += c.cm1;
      acc.promos      += c.promos;
      acc.ads         += c.ads;
      acc.vis         += c.vis;
      acc.cm2         += c.cm2;
    });
  }

  processGroup(skus||[], false, portalTotals);
  processGroup(nlcSkus||[], true, nlcPT);

  acc.cm1Pct    = acc.netSales > 0 ? acc.cm1/acc.netSales*100 : 0;
  acc.cm2Pct    = acc.netSales > 0 ? acc.cm2/acc.netSales*100 : 0;
  acc.promosPct = acc.gmv > 0 ? acc.promos/acc.gmv*100 : 0;
  return acc;
}

// ── Helpers ───────────────────────────────────────────
const fmt    = n => Math.round(n).toLocaleString('en-IN');
const fmtPct = n => (+n||0).toFixed(2)+'%';
const pBadge = p => ({'blinkit':'<span class="pbadge blinkit">🟡 Blinkit</span>','zepto':'<span class="pbadge zepto">🟠 Zepto</span>','instamart':'<span class="pbadge instamart">🔵 Instamart</span>'}[p]||'');
const pColor = p => ({'blinkit':'#FBAE25','zepto':'#E35C25','instamart':'#4C94D0'}[p]||'#02514F');
const pLabel = p => ({'blinkit':'Blinkit','zepto':'Zepto','instamart':'Instamart'}[p]||p);
const dKey   = (p,m) => p+'_'+m;
const shortN = n => n.replace(/^Snackible\s+/i,'').replace(/[\s\|]+\d+[\.\d]*\s*(g|gram|piece|ml)\b.*/i,'').trim();
const monthsFor = p => MONTHS.filter(m => S.data[dKey(p,m)]);
const pc     = v => v >= 0 ? 'pos' : 'neg';
const emptyRow = (cols,msg) => '<tr><td colspan="'+cols+'" style="text-align:center;padding:20px;color:var(--tx3)">'+msg+'</td></tr>';

function toast(msg, type) {
  let t = document.getElementById('_toast');
  if (!t){ t=document.createElement('div'); t.id='_toast'; t.className='toast'; document.body.appendChild(t); }
  t.textContent=msg; t.className='toast show'+(type==='err'?' err':'');
  clearTimeout(t._t); t._t=setTimeout(()=>{ t.className='toast'; },2800);
}

// ── Excel Export ──────────────────────────────────────
function exportAllPortalsCurrentMonth() {
  // Formula-driven export: inputs are values, every calculated column is a live Excel formula
  const portals = ['blinkit', 'zepto', 'instamart'];
  const sel = (S.month && MONTHS.includes(S.month)) ? S.month : null;
  const byQty = S.dashSplit === 'qty';
  const f = x => ({ t:'n', f:x });

  const COLS = ['Portal','Month','SKU','Type','GMV (Rs)','Qty','Cost/Unit (Rs)',
    'Gross Sales (Rs)','GST (Rs)','Net Sales (Rs)','Commission (Rs)','COGS (Rs)',
    'Direct Exp (Rs)','Gross Margin (Rs)','Labour (Rs)','Logistics (Rs)',
    'CM1 (Rs)','CM1%','Promos (Rs)','Ads (Rs)','Visibility (Rs)','CM2 (Rs)','CM2%',
    'Commission %','GST %','Direct Exp %','Labour %','Logistics %','NLC Price','Custom Gross','Custom Net',
    'Split Basis ('+(byQty?'Qty':'Net Sales')+')','Pool Basis Total','Share of Pool',
    'Promos Entered','Ads Entered','Vis Entered','Promos Pool','Ads Pool','Vis Pool','Pool Group'];
  const HEAD_ROW = 8;               // Excel row of the header
  let r = HEAD_ROW;                 // last written Excel row
  const aoa = [];                   // rows from HEAD_ROW onwards
  const blank = () => { aoa.push([]); r++; };
  const totalRowsByPortal = {};
  const exportMonths = {};
  let anyData = false;
  const sharedCfg = S.config[portals[0]];
  const pctColsSheet1 = ['R','W','X','Y','Z','AA','AB','AH'];

  aoa.push(COLS);

  portals.forEach((portal, pi) => {
    const months = monthsFor(portal);
    const month = (sel && months.includes(sel)) ? sel : months.length ? months[months.length - 1] : null;
    if (!month) return;
    exportMonths[portal] = month;
    const e   = S.data[dKey(portal, month)] || {};
    const cfg = e.config || S.config[portal];
    const pt  = e.portalTotals || {}, nt = e.nlcTotals || {};
    if (pi > 0 && aoa.length > 1) blank();
    const first = r + 1;
    const ov = v => blankOrUndef(v) ? '' : (+v || 0);

    const addRows = (arr, isNLC) => {
      const pool = isNLC ? nt : pt;
      arr.forEach(sku => {
        anyData = true; r++;
        const cust = sku.custom && (+sku.c_gross > 0 || +sku.c_net > 0);
        const type = cust ? 'Custom' : (isNLC ? 'NLC' : 'Regular');
        const grp = isNLC ? 'NLC' : 'Regular';
        const R = r;
        aoa.push([
          pLabel(portal), month, sku.name, type,
          +sku.gmv || 0, +sku.qty || 0, +sku.cost || 0,
          f('IF(D'+R+'="Custom",AD'+R+',IF(D'+R+'="NLC",F'+R+'*AC'+R+',E'+R+'*(1-X'+R+')))'),
          f('H'+R+'-J'+R),
          f('IF(D'+R+'="Custom",AE'+R+',H'+R+'/(1+Y'+R+'))'),
          f('IF(D'+R+'="NLC",0,E'+R+'-H'+R+')'),
          f('F'+R+'*G'+R),
          f('J'+R+'*Z'+R),
          f('J'+R+'-L'+R+'-M'+R),
          f('J'+R+'*AA'+R),
          f('J'+R+'*AB'+R),
          f('N'+R+'-O'+R+'-P'+R),
          f('IF(J'+R+'=0,0,Q'+R+'/J'+R+')'),
          f('IF(AI'+R+'="",AL'+R+'*AH'+R+',AI'+R+')'),
          f('IF(AJ'+R+'="",AM'+R+'*AH'+R+',AJ'+R+')'),
          f('IF(AK'+R+'="",AN'+R+'*AH'+R+',AK'+R+')'),
          f('Q'+R+'-S'+R+'-T'+R+'-U'+R),
          f('IF(J'+R+'=0,0,V'+R+'/J'+R+')'),
          (+cfg.commission||0)/100, (+cfg.tax||0)/100, (+cfg.directExp||0)/100, (+cfg.labour||0)/100, (+cfg.logistics||0)/100,
          isNLC ? (+sku.nlc_price||0) : '', cust ? (+sku.c_gross||0) : '', cust ? (+sku.c_net||0) : '',
          f(byQty ? 'F'+R : 'J'+R),
          null, // AG filled after the portal block is known
          f('IF(AG'+R+'=0,0,AF'+R+'/AG'+R+')'),
          ov(sku.promos), ov(sku.ads), ov(sku.visibility),
          +pool.promos || 0, +pool.ads || 0, +pool.vis || 0,
          grp
        ]);
      });
    };
    addRows(e.skus || [], false);
    addRows(e.nlcSkus || [], true);
    const last = r;
    // Pool basis total = SUMIFS over this portal block, same pool group
    for (let R = first; R <= last; R++) {
      aoa[R - HEAD_ROW][32] = f('SUMIFS($AF$'+first+':$AF$'+last+',$AO$'+first+':$AO$'+last+',AO'+R+')');
    }
    r++;
    const S_ = c => f('SUM('+c+first+':'+c+last+')');
    aoa.push([pLabel(portal), month, '▶ TOTAL', '',
      S_('E'), S_('F'), '', S_('H'), S_('I'), S_('J'), S_('K'), S_('L'), S_('M'), S_('N'), S_('O'), S_('P'), S_('Q'),
      f('IF(J'+r+'=0,0,Q'+r+'/J'+r+')'), S_('S'), S_('T'), S_('U'), S_('V'), f('IF(J'+r+'=0,0,V'+r+'/J'+r+')')]);
    totalRowsByPortal[portal] = r;
  });

  if (!anyData) { toast('No data found for selected month', 'err'); return; }

  function doExport() {
    const wb = XLSX.utils.book_new();
    const metricsAoa = [
      ['CM2 Calculation Metrics'],
      ['Metric', 'Value'],
      ['Direct Exp %', sharedCfg.directExp / 100],
      ['Labour %',     sharedCfg.labour    / 100],
      ['Logistics %',  sharedCfg.logistics  / 100],
      [],
      ['Black columns A–W are formulas; inputs and allocation working sit in X onwards. Promos/Ads/Vis = Entered value, else Pool × Share of Pool (Regular and NLC pools split separately, by '+(byQty?'Qty':'Net Sales')+').'],
    ];
    const ws1 = XLSX.utils.aoa_to_sheet(metricsAoa);
    ['B3','B4','B5'].forEach(a => { if (ws1[a]) ws1[a].z = '0.00%'; });
    XLSX.utils.sheet_add_aoa(ws1, aoa, { origin: { r: HEAD_ROW - 1, c: 0 } });
    for (let R = HEAD_ROW + 1; R <= r; R++) {
      ['E','G','H','I','J','K','L','M','N','O','P','Q','S','T','U','V','AC','AD','AE','AF','AG','AI','AJ','AK','AL','AM','AN']
        .forEach(c => { if (ws1[c+R]) ws1[c+R].z = '#,##0.00'; });
      pctColsSheet1.forEach(c => { if (ws1[c+R]) ws1[c+R].z = '0.00%'; });
    }
    ws1['!cols'] = [{wch:12},{wch:14},{wch:50},{wch:10},{wch:14},{wch:9},{wch:13},{wch:16},{wch:12},{wch:16},{wch:16},
      {wch:13},{wch:14},{wch:16},{wch:12},{wch:14},{wch:13},{wch:9},{wch:13},{wch:12},{wch:14},{wch:13},{wch:9},
      {wch:13},{wch:9},{wch:12},{wch:10},{wch:11},{wch:11},{wch:13},{wch:12},{wch:20},{wch:16},{wch:13},
      {wch:14},{wch:12},{wch:12},{wch:13},{wch:12},{wch:12},{wch:11}];
    XLSX.utils.book_append_sheet(wb, ws1, 'SKU Breakdown');

    // Sheet 2: Combined view, linked to the TOTAL rows of sheet 1
    const SB = "'SKU Breakdown'!";
    const CH = ['Portal','Month','GMV (Rs)','Net Sales (Rs)','Gross Margin (Rs)','CM1 (Rs)','CM1% Net Sales','CM1% GMV',
      'Promos (Rs)','Ads+Vis (Rs)','CM2 (Rs)','CM2% Net Sales','CM2% GMV'];
    const c2 = [CH]; let rr = 1; const portalRows = [];
    portals.forEach(p => {
      const t = totalRowsByPortal[p]; if (!t) return;
      if (portalRows.length) { c2.push([]); rr++; }
      rr++; portalRows.push(rr);
      c2.push([pLabel(p), exportMonths[p], f(SB+'E'+t), f(SB+'J'+t), f(SB+'N'+t), f(SB+'Q'+t),
        f('IF(D'+rr+'=0,0,F'+rr+'/D'+rr+')'), f('IF(C'+rr+'=0,0,F'+rr+'/C'+rr+')'),
        f(SB+'S'+t), f(SB+'T'+t+'+'+SB+'U'+t), f(SB+'V'+t),
        f('IF(D'+rr+'=0,0,K'+rr+'/D'+rr+')'), f('IF(C'+rr+'=0,0,K'+rr+'/C'+rr+')')]);
    });
    c2.push([]); rr++; rr++;
    const sumOf = c => f(portalRows.map(x => c+x).join('+') || '0');
    c2.push(['ALL PORTALS', sel || '', sumOf('C'), sumOf('D'), sumOf('E'), sumOf('F'),
      f('IF(D'+rr+'=0,0,F'+rr+'/D'+rr+')'), f('IF(C'+rr+'=0,0,F'+rr+'/C'+rr+')'),
      sumOf('I'), sumOf('J'), sumOf('K'), f('IF(D'+rr+'=0,0,K'+rr+'/D'+rr+')'), f('IF(C'+rr+'=0,0,K'+rr+'/C'+rr+')')]);
    const ws2 = XLSX.utils.aoa_to_sheet(c2);
    for (let R = 2; R <= rr; R++) {
      ['C','D','E','F','I','J','K'].forEach(c => { if (ws2[c+R]) ws2[c+R].z = '#,##0.00'; });
      ['G','H','L','M'].forEach(c => { if (ws2[c+R]) ws2[c+R].z = '0.00%'; });
    }
    ws2['!cols'] = [{wch:14},{wch:14},{wch:14},{wch:16},{wch:16},{wch:12},{wch:16},{wch:12},{wch:14},{wch:14},{wch:12},{wch:16},{wch:12}];
    XLSX.utils.book_append_sheet(wb, ws2, 'Combined View');

    const month = sel || exportMonths.blinkit || exportMonths.zepto || exportMonths.instamart || 'Export';
    XLSX.writeFile(wb, 'Snackible_CM2_' + month.replace(/ /g, '_') + '.xlsx');
    toast('✅ Excel exported!');
  }

  if (typeof XLSX !== 'undefined') {
    doExport();
  } else {
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
    s.onload = doExport;
    s.onerror = () => toast('Failed to load XLSX library', 'err');
    document.head.appendChild(s);
  }
}

// ── Combined Export (one sheet per month, all 3 portals, plain values) ──
// SKU level across portals: each SKU's P&L (same allocation as totals()) summed by SKU_Map Master · Pack
function combSkuGroups(months) {
  const KEYS = ['gmv','commission','grossSales','taxAmt','netSales','qty','cogs','directExp','grossMargin','labour','logistics','cm1','promos','ads','vis','cm2'];
  const blank = () => { const a = {}; KEYS.forEach(k => a[k] = 0); return a; };
  const add = (a, c) => KEYS.forEach(k => a[k] += c[k] || 0);
  const groups = {}, all = blank();
  months.forEach(m => ['blinkit','zepto','instamart'].forEach(p => {
    const e = S.data[dKey(p, m)]; if (!e) return;
    const cfg = e.config || S.config[p], pt = e.portalTotals || {}, npt = e.nlcTotals || e.portalTotals || {};
    const splitBy = pt.splitBy || npt.splitBy || 'netSales';
    const grp = (arr, isNLC, g) => {
      const raw = arr.map(x => { const c = calcSKU(x, cfg, isNLC, 0, 0, 0); return splitBy === 'qty' ? (c.qty || +x.qty || 0) : (c.netSales || 0); });
      const tw = raw.reduce((a, v) => a + v, 0);
      arr.forEach((x, i) => {
        const sh = tw > 0 ? raw[i] / tw : 0;
        const c = calcSKU(x, cfg, isNLC, blankOrUndef(x.ads) ? (g.ads||0)*sh : 0, blankOrUndef(x.visibility) ? (g.vis||0)*sh : 0, blankOrUndef(x.promos) ? (g.promos||0)*sh : 0);
        const mp = ueMapLookup(p, x.name);
        let key, label, mapped = !!mp;
        if (mp) { key = 'M|' + mp.master.toLowerCase() + '|' + mp.pack; label = mp.master + (mp.pack ? ' · ' + mp.pack : ''); }
        else { const gr = ueGrams(x.name); key = 'A|' + (ueKey(x.name) || x.name) + '|' + gr; label = ueDisplay(x.name) + (gr ? ' · ' + gr : ''); }
        const G = groups[key] = groups[key] || { label, mapped, acc: blank(), byP: {}, nlc: false, names: new Set(), months: new Set() };
        add(G.acc, c); add(all, c);
        const bp = G.byP[p] = G.byP[p] || blank(); add(bp, c);
        if (isNLC) G.nlc = true; G.names.add(pLabel(p) + ': ' + x.name); G.months.add(m);
      });
    };
    grp(e.skus || [], false, pt); grp(e.nlcSkus || [], true, npt);
  }));
  const fin = a => { a.cm1Pct = a.netSales > 0 ? a.cm1/a.netSales*100 : 0; a.cm2Pct = a.netSales > 0 ? a.cm2/a.netSales*100 : 0; a.costUnit = a.qty > 0 ? a.cogs/a.qty : 0; return a; };
  const list = Object.values(groups).map(G => { fin(G.acc); Object.values(G.byP).forEach(fin); return G; }).sort((a, b) => b.acc.netSales - a.acc.netSales);
  return { list, total: fin(all) };
}

function combSkuCard(months, periodLabel) {
  if (!UE_MAP && typeof ueLoadMap === 'function') ueLoadMap();
  if (UE_MAP_LOADING) return '<div class="card tcard mt20" style="margin-top:20px;padding:18px;color:var(--tx3)">Loading SKU_Map to group SKUs across portals…</div>';
  const { list, total } = combSkuGroups(months);
  if (!list.length) return '';
  const q = (S.combSkuQ || '').toLowerCase();
  const shown = q ? list.filter(g => g.label.toLowerCase().includes(q)) : list;
  const P = ['blinkit','zepto','instamart'];
  const rs = v => '₹' + fmt(v);
  const pct = v => '<span class="pill ' + pc(v) + '" style="font-size:10px">' + fmtPct(v) + '</span>';
  const cell = (a, k) => '<td class="r">' + rs(a[k]) + '</td>';
  const pcm2 = G => P.map(p => { const b = G.byP[p]; return '<td class="r" style="border-left:' + (p==='blinkit'?'2px solid var(--border)':'0') + '">' + (b ? rs(b.cm2) + '<div style="font-size:10px;color:var(--tx3)">' + fmtPct(b.cm2Pct) + '</div>' : '<span style="color:var(--tx3)">—</span>') + '</td>'; }).join('');
  const row = G => { const a = G.acc;
    return '<tr><td title="' + rcEscC([...G.names].join('\n')) + '"><b>' + rcEscC(G.label) + '</b>' + (G.nlc ? ' <span class="ntag">NLC</span>' : '') + (G.mapped ? '' : ' <span style="font-size:10px;color:#C0392B;font-weight:600">not in SKU_Map</span>') + '<div style="font-size:10px;color:var(--tx3)">' + P.filter(p => G.byP[p]).map(pLabel).join(' · ') + '</div></td>'
      + '<td class="r">' + fmt(a.qty) + '</td>' + cell(a,'gmv') + cell(a,'netSales') + '<td class="r">' + (a.qty > 0 ? '₹' + a.costUnit.toFixed(2) : '—') + '</td>' + cell(a,'cogs') + cell(a,'grossMargin') + cell(a,'cm1') + '<td class="r">' + pct(a.cm1Pct) + '</td>'
      + cell(a,'promos') + cell(a,'ads') + cell(a,'vis') + '<td class="r"><b>' + rs(a.cm2) + '</b></td><td class="r">' + pct(a.cm2Pct) + '</td>' + pcm2(G) + '</tr>'; };
  const t = total, unm = list.filter(g => !g.mapped).length;
  const tp = P.map(p => { const b = list.reduce((s, G) => s + (G.byP[p] ? G.byP[p].cm2 : 0), 0); return '<td class="r">' + rs(b) + '</td>'; }).join('');
  return '<div class="card tcard" style="margin-top:20px"><div class="thead-row"><div class="thead-title">SKU Level Combined CM2 · ' + periodLabel + '</div>'
    + '<div style="display:flex;gap:10px;align-items:center"><span style="font-size:11.5px;color:var(--tx3)">' + list.length + ' SKUs · same product on all portals added into one row (SKU_Map Master · Pack)' + (unm ? ' · <span style="color:#C0392B">' + unm + ' not in SKU_Map</span>' : '') + '</span>'
    + '<input class="msel" placeholder="Search SKU" value="' + rcEscC(S.combSkuQ || '') + '" oninput="S.combSkuQ=this.value;clearTimeout(window._csq);window._csq=setTimeout(()=>{render();const i=document.querySelector(\'input[placeholder=&quot;Search SKU&quot;]\');if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length);}},300)" style="width:170px"></div></div>'
    + '<div class="twrap" style="max-height:620px"><table><thead><tr><th rowspan="2">SKU (all portals)</th><th class="r" rowspan="2">Qty</th><th class="r" rowspan="2">GMV</th><th class="r" rowspan="2">Net Sales</th><th class="r" rowspan="2">Cost/Unit</th><th class="r" rowspan="2">COGS</th><th class="r" rowspan="2">Gross Margin</th><th class="r" rowspan="2">CM1</th><th class="r" rowspan="2">CM1%</th><th class="r" rowspan="2">Promos</th><th class="r" rowspan="2">Ads</th><th class="r" rowspan="2">Visibility</th><th class="r" rowspan="2">CM2</th><th class="r" rowspan="2">CM2%</th><th class="c" colspan="3" style="border-left:2px solid var(--border)">CM2 by Portal</th></tr>'
    + '<tr>' + P.map(p => '<th class="r"' + (p==='blinkit' ? ' style="border-left:2px solid var(--border)"' : '') + '>' + pLabel(p) + '</th>').join('') + '</tr></thead><tbody>' + shown.map(row).join('')
    + (q ? '' : '<tr class="gt"><td>Total (ties to Combined)</td><td class="r">' + fmt(t.qty) + '</td>' + cell(t,'gmv') + cell(t,'netSales') + '<td></td>' + cell(t,'cogs') + cell(t,'grossMargin') + cell(t,'cm1') + '<td class="r">' + pct(t.cm1Pct) + '</td>' + cell(t,'promos') + cell(t,'ads') + cell(t,'vis') + '<td class="r">' + rs(t.cm2) + '</td><td class="r">' + pct(t.cm2Pct) + '</td>' + tp + '</tr>')
    + '</tbody></table></div><div style="padding:8px 18px;font-size:11px;color:var(--tx3)">Hover a SKU to see its listing name on each portal. Each portal row uses that portal\'s own commission, GST, cost and Ads/Vis/Promos split, exactly as in its CM2 tab, then the rows are added.</div></div>';
}
const rcEscC = v => String(v == null ? '' : v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

function exportCombinedRange() {
  const months = (window.COMB_SEL || []).filter(m => ['blinkit','zepto','instamart'].some(p => S.data[dKey(p,m)]));
  if (!months.length) { toast('No data for selected period', 'err'); return; }
  const portals = ['blinkit','zepto','instamart'];
  const HEAD = ['Portal','SKU','Type','GMV','Commission','Gross Sales','GST','Net Sales','Qty','Cost/Unit','COGS','Direct Exp',
    'Gross Margin','Labour','Logistics','CM1','CM1%','Promos','Ads','Visibility','CM2','CM2%'];
  const PCT_COLS = [16, 21];
  const r2 = v => Math.round((+v||0)*100)/100;
  const p4 = v => Math.round((+v||0)*100)/10000; // % number → fraction for Excel %
  const line = (portal, name, type, c, cost) => [portal, name, type, r2(c.gmv), r2(c.commission), r2(c.grossSales), r2(c.taxAmt), r2(c.netSales),
    r2(c.qty), cost === '' ? '' : r2(cost), r2(c.cogs), r2(c.directExp), r2(c.grossMargin), r2(c.labour), r2(c.logistics),
    r2(c.cm1), p4(c.cm1Pct), r2(c.promos), r2(c.ads), r2(c.vis), r2(c.cm2), p4(c.cm2Pct)];

  // Per SKU rows, same allocation as totals() so subtotals tie to the Combined tab
  let RAW = [];
  function skuRows(p, e) {
    const cfg = e.config || S.config[p];
    const pt = e.portalTotals || {};
    const npt = e.nlcTotals || e.portalTotals || {};
    const splitBy = pt.splitBy || npt.splitBy || 'netSales';
    const out = [];
    const grp = (arr, isNLC, g) => {
      const raw = arr.map(s => { const c = calcSKU(s, cfg, isNLC, 0, 0, 0); return splitBy === 'qty' ? (c.qty || +s.qty || 0) : (c.netSales || 0); });
      const tw = raw.reduce((a, v) => a + v, 0);
      arr.forEach((s, i) => {
        const sh = tw > 0 ? raw[i] / tw : 0;
        const c = calcSKU(s, cfg, isNLC,
          blankOrUndef(s.ads) ? (g.ads || 0) * sh : 0,
          blankOrUndef(s.visibility) ? (g.vis || 0) * sh : 0,
          blankOrUndef(s.promos) ? (g.promos || 0) * sh : 0);
        const cust = s.custom && (+s.c_gross > 0 || +s.c_net > 0);
        out.push(line(pLabel(p), s.name, cust ? 'Custom' : (isNLC ? 'NLC' : 'Regular'), c, +s.cost || 0));
        RAW.push({ p, name: s.name, nlc: isNLC, c });
      });
    };
    grp(e.skus || [], false, pt);
    grp(e.nlcSkus || [], true, npt);
    return out;
  }
  const blankAcc = () => ({gmv:0,commission:0,grossSales:0,taxAmt:0,netSales:0,qty:0,cogs:0,directExp:0,grossMargin:0,labour:0,logistics:0,cm1:0,promos:0,ads:0,vis:0,cm2:0});
  const addAcc = (a, t) => Object.keys(a).forEach(k => a[k] += t[k] || 0);
  const finish = a => { a.cm1Pct = a.netSales > 0 ? a.cm1/a.netSales*100 : 0; a.cm2Pct = a.netSales > 0 ? a.cm2/a.netSales*100 : 0; return a; };

  function doExport() {
    const wb = XLSX.utils.book_new();
    const fmtSheet = (ws, nRows, pctCols, nCols) => {
      for (let R = 1; R < nRows; R++) for (let C = 0; C < nCols; C++) {
        const cell = ws[XLSX.utils.encode_cell({r:R, c:C})];
        if (!cell || cell.t !== 'n') continue;
        cell.z = pctCols.includes(C) ? '0.00%' : '#,##0.00';
      }
    };

    // Summary sheet
    const SH = ['Month','Portal','GMV','Net Sales','Gross Margin','CM1','CM1% NS','CM1% GMV','Promos','Ads+Vis','CM2','CM2% NS','CM2% GMV'];
    const sRow = (m, lbl, t) => [m, lbl, r2(t.gmv), r2(t.netSales), r2(t.grossMargin), r2(t.cm1),
      t.netSales > 0 ? r2(t.cm1/t.netSales*100)/100 : 0, t.gmv > 0 ? r2(t.cm1/t.gmv*100)/100 : 0,
      r2(t.promos), r2(t.ads + t.vis), r2(t.cm2),
      t.netSales > 0 ? r2(t.cm2/t.netSales*100)/100 : 0, t.gmv > 0 ? r2(t.cm2/t.gmv*100)/100 : 0];
    const summary = [SH];
    const range = blankAcc();
    const monthSheets = [];

    months.forEach(m => {
      const aoa = [HEAD];
      const monthAcc = blankAcc();
      portals.forEach(p => {
        const e = S.data[dKey(p, m)]; if (!e) return;
        const t = totals(e.skus, e.nlcSkus, e.config || S.config[p], e.portalTotals, e.nlcTotals);
        const before = RAW.length;
        skuRows(p, e).forEach(r => aoa.push(r));
        for (let i = before; i < RAW.length; i++) RAW[i].month = m;
        aoa.push(line(pLabel(p), '▶ ' + pLabel(p) + ' Total', '', t, ''));
        aoa.push([]);
        addAcc(monthAcc, t);
        summary.push(sRow(m, pLabel(p), t));
      });
      finish(monthAcc);
      aoa.push(line('All Portals', '▶ GRAND TOTAL', '', monthAcc, ''));
      summary.push(sRow(m, 'All Portals', monthAcc));
      summary.push([]);
      addAcc(range, monthAcc);
      monthSheets.push([m, aoa]);
    });
    if (months.length > 1) summary.push(sRow(months[0] + ' – ' + months[months.length-1], 'All Portals (Range)', finish(range)));

    const ws0 = XLSX.utils.aoa_to_sheet(summary);
    fmtSheet(ws0, summary.length, [6,7,11,12], SH.length);
    ws0['!cols'] = [{wch:30},{wch:20},...SH.slice(2).map(h => ({wch:Math.max(13, h.length+2)}))];
    XLSX.utils.book_append_sheet(wb, ws0, 'Combined');

    // SKU Cumulative: each portal's SKUs summed across the selected months.
    // Old and new listing names of the same product are grouped through SKU_Map (Master SKU · Pack).
    const rangeLbl = months.length > 1 ? months[0] + ' – ' + months[months.length-1] : months[0];
    const groups = {};
    RAW.forEach(x => {
      const mp = ueMapLookup(x.p, x.name);
      let key, label;
      if (mp) { key = 'M|' + mp.master.toLowerCase() + '|' + mp.pack; label = mp.master + (mp.pack ? ' · ' + mp.pack : ''); }
      else { const g = ueGrams(x.name); key = 'A|' + (ueKey(x.name) || x.name) + '|' + g; label = ueDisplay(x.name) + (g ? ' · ' + g : '') + ' (unmapped)'; }
      const type = x.nlc ? 'NLC' : 'Regular';
      const k = x.p + '¦' + key + '¦' + type;
      const G = groups[k] = groups[k] || { p: x.p, label, type, acc: blankAcc(), months: new Set(), names: new Set() };
      addAcc(G.acc, x.c); G.months.add(x.month); G.names.add(x.name);
    });
    const CH = ['Portal','SKU (Master · Pack)','Type','Months with sales','GMV','Commission','Gross Sales','GST','Net Sales','Qty','Avg Cost/Unit','COGS','Direct Exp',
      'Gross Margin','Labour','Logistics','CM1','CM1%','Promos','Ads','Visibility','CM2','CM2%','Portal listing names'];
    const cum = [['SKU Cumulative · ' + rangeLbl + ' · each portal separately'], [], CH];
    const pTot = {};
    portals.forEach(p => {
      const list = Object.values(groups).filter(g => g.p === p).sort((a, b) => b.acc.netSales - a.acc.netSales);
      if (!list.length) return;
      const tot = blankAcc();
      list.forEach(g => {
        const a = finish(g.acc); addAcc(tot, a);
        cum.push([pLabel(p), g.label, g.type, g.months.size, r2(a.gmv), r2(a.commission), r2(a.grossSales), r2(a.taxAmt), r2(a.netSales), r2(a.qty),
          a.qty > 0 ? r2(a.cogs / a.qty) : '', r2(a.cogs), r2(a.directExp), r2(a.grossMargin), r2(a.labour), r2(a.logistics),
          r2(a.cm1), p4(a.cm1Pct), r2(a.promos), r2(a.ads), r2(a.vis), r2(a.cm2), p4(a.cm2Pct), [...g.names].join(' ; ')]);
      });
      finish(tot); pTot[p] = tot;
      cum.push([pLabel(p), '▶ ' + pLabel(p) + ' Total', '', '', r2(tot.gmv), r2(tot.commission), r2(tot.grossSales), r2(tot.taxAmt), r2(tot.netSales), r2(tot.qty), '',
        r2(tot.cogs), r2(tot.directExp), r2(tot.grossMargin), r2(tot.labour), r2(tot.logistics), r2(tot.cm1), p4(tot.cm1Pct), r2(tot.promos), r2(tot.ads), r2(tot.vis), r2(tot.cm2), p4(tot.cm2Pct), '']);
      cum.push([]);
    });
    const wsC = XLSX.utils.aoa_to_sheet(cum);
    for (let R = 3; R < cum.length; R++) for (let C = 4; C < 23; C++) {
      const cell = wsC[XLSX.utils.encode_cell({ r: R, c: C })];
      if (cell && cell.t === 'n') cell.z = (C === 17 || C === 22) ? '0.00%' : '#,##0.00';
    }
    wsC['!cols'] = [{wch:12},{wch:48},{wch:9},{wch:10},...CH.slice(4, 23).map(h => ({wch:Math.max(12, h.length+2)})),{wch:90}];
    wsC['!freeze'] = { xSplit: 2, ySplit: 3 };
    XLSX.utils.book_append_sheet(wb, wsC, 'SKU Cumulative');

    // SKU Combined: the same product on all portals added into one row, with CM2 by portal
    const SC = combSkuGroups(months), PP = ['blinkit','zepto','instamart'];
    const XH = ['SKU (Master · Pack)','In SKU_Map','NLC on any portal','Portals','Months with sales','Qty','GMV','Commission','Gross Sales','GST','Net Sales','Avg Cost/Unit','COGS','Direct Exp',
      'Gross Margin','Labour','Logistics','CM1','CM1%','Promos','Ads','Visibility','CM2','CM2%', ...PP.flatMap(p => [pLabel(p)+' Net Sales', pLabel(p)+' CM2', pLabel(p)+' CM2%']), 'Portal listing names'];
    const xr = (lbl, G, a) => [lbl, G ? (G.mapped?'Yes':'No') : '', G ? (G.nlc?'Yes':'') : '', G ? PP.filter(p=>G.byP[p]).map(pLabel).join(', ') : '', G ? G.months.size : '',
      r2(a.qty), r2(a.gmv), r2(a.commission), r2(a.grossSales), r2(a.taxAmt), r2(a.netSales), a.qty>0 ? r2(a.cogs/a.qty) : '', r2(a.cogs), r2(a.directExp), r2(a.grossMargin), r2(a.labour), r2(a.logistics),
      r2(a.cm1), p4(a.cm1Pct), r2(a.promos), r2(a.ads), r2(a.vis), r2(a.cm2), p4(a.cm2Pct),
      ...PP.flatMap(p => { const b = G ? G.byP[p] : null; return b ? [r2(b.netSales), r2(b.cm2), p4(b.cm2Pct)] : (G ? ['','',''] : ['','','']); }),
      G ? [...G.names].join(' ; ') : ''];
    const sc = [['SKU Combined · ' + rangeLbl + ' · same product on Blinkit, Zepto and Instamart added into one row'], [], XH];
    SC.list.forEach(G => sc.push(xr(G.label, G, G.acc)));
    const totRow = xr('▶ TOTAL (ties to Combined)', null, SC.total);
    PP.forEach((p, i) => { const ns = SC.list.reduce((s,G)=>s+(G.byP[p]?G.byP[p].netSales:0),0), cm = SC.list.reduce((s,G)=>s+(G.byP[p]?G.byP[p].cm2:0),0); totRow[24+i*3] = r2(ns); totRow[25+i*3] = r2(cm); totRow[26+i*3] = ns>0 ? p4(cm/ns*100) : 0; });
    sc.push(totRow);
    const wsS = XLSX.utils.aoa_to_sheet(sc);
    const pctC = [18, 23, 26, 29, 32];
    for (let R = 3; R < sc.length; R++) for (let C = 5; C < 33; C++) {
      const cell = wsS[XLSX.utils.encode_cell({ r: R, c: C })];
      if (cell && cell.t === 'n') cell.z = pctC.includes(C) ? '0.00%' : '#,##0.00';
    }
    wsS['!cols'] = [{wch:44},{wch:11},{wch:10},{wch:26},{wch:10},...XH.slice(5, 33).map(h => ({wch:Math.max(12, h.length+2)})),{wch:90}];
    wsS['!freeze'] = { xSplit: 1, ySplit: 3 };
    XLSX.utils.book_append_sheet(wb, wsS, 'SKU Combined');

    // SKU Combined by Month: the same table for each month on its own, one block per month (filter on Month)
    if (months.length > 1) {
      const mb = [['SKU Combined by Month · ' + rangeLbl + ' · each month separately, same product on all portals added into one row'], [], ['Month', ...XH]];
      months.forEach(m => {
        const MS = combSkuGroups([m]); if (!MS.list.length) return;
        MS.list.forEach(G => mb.push([m, ...xr(G.label, G, G.acc)]));
        const tr = xr('▶ ' + m + ' TOTAL', null, MS.total);
        PP.forEach((p, i) => { const ns = MS.list.reduce((s,G)=>s+(G.byP[p]?G.byP[p].netSales:0),0), cm = MS.list.reduce((s,G)=>s+(G.byP[p]?G.byP[p].cm2:0),0); tr[24+i*3] = r2(ns); tr[25+i*3] = r2(cm); tr[26+i*3] = ns>0 ? p4(cm/ns*100) : 0; });
        mb.push([m, ...tr]); mb.push([]);
      });
      const wsM = XLSX.utils.aoa_to_sheet(mb);
      for (let R = 3; R < mb.length; R++) for (let C = 6; C < 34; C++) {
        const cell = wsM[XLSX.utils.encode_cell({ r: R, c: C })];
        if (cell && cell.t === 'n') cell.z = pctC.includes(C-1) ? '0.00%' : '#,##0.00';
      }
      wsM['!cols'] = [{wch:16},{wch:44},{wch:11},{wch:10},{wch:26},{wch:10},...XH.slice(5, 33).map(h => ({wch:Math.max(12, h.length+2)})),{wch:90}];
      wsM['!freeze'] = { xSplit: 2, ySplit: 3 };
      wsM['!autofilter'] = { ref: XLSX.utils.encode_range({ s:{r:2,c:0}, e:{r:mb.length-1, c:XH.length} }) };
      XLSX.utils.book_append_sheet(wb, wsM, 'SKU Combined by Month');
    }

    monthSheets.forEach(([m, aoa]) => {
      const ws = XLSX.utils.aoa_to_sheet(aoa);
      fmtSheet(ws, aoa.length, PCT_COLS, HEAD.length);
      ws['!cols'] = [{wch:12},{wch:60},{wch:10},...HEAD.slice(3).map(h => ({wch:Math.max(12, h.length+2)}))];
      ws['!freeze'] = {xSplit:2, ySplit:1};
      XLSX.utils.book_append_sheet(wb, ws, m.slice(0, 31));
    });

    const tag = months.length > 1 ? months[0] + '_to_' + months[months.length-1] : months[0];
    XLSX.writeFile(wb, 'Snackible_CM2_Combined_' + tag.replace(/ /g, '_') + '.xlsx');
    toast('✅ Exported ' + months.length + ' month' + (months.length > 1 ? 's' : ''));
  }

  // SKU_Map groups old and new listing names in the SKU Cumulative sheet; wait for it (max ~8s)
  const go = () => {
    if (typeof XLSX !== 'undefined') doExport();
    else {
      const s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js';
      s.onload = doExport;
      s.onerror = () => toast('Failed to load XLSX library', 'err');
      document.head.appendChild(s);
    }
  };
  if (UE_MAP && !UE_MAP_LOADING) { go(); return; }
  ueLoadMap(); toast('Loading SKU_Map…');
  let waited = 0;
  const t = setInterval(() => { waited += 250; if ((UE_MAP && !UE_MAP_LOADING) || waited >= 8000) { clearInterval(t); go(); } }, 250);
}

// ── Sidebar ───────────────────────────────────────────
function sidebar() {
  const nv=(v,ic,lb)=>'<div class="nav-item'+(S.view===v?' active':'')+'" onclick="go(\''+v+'\')" title="'+lb+'"><span class="nav-icon">'+ic+'</span><span class="sb-lbl">'+lb+'</span></div>';
  const cp=(p,ic,lb)=>'<div class="pchip '+p+(S.portal===p?' active':'')+'" onclick="setPortal(\''+p+'\')" title="'+lb+'">'+ic+'<span class="sb-lbl"> '+lb+'</span></div>';
  const tgl='<button class="sb-toggle" onclick="toggleSidebar()" title="'+(S.sideCollapsed?'Expand':'Collapse')+' sidebar">'+(S.sideCollapsed?'»':'«')+'</button>';
  return '<div class="sidebar'+(S.sideCollapsed?' collapsed':'')+'"><div class="logo sb-logo"><div class="sb-lbl"><div class="logo-brand">Snackible</div><div class="logo-sub">QCom CM2</div></div>'+tgl+'</div><div class="sec-label">Views</div>'+nv('dashboard','📊','Dashboard')+(isAdmin?nv('entry','➕','Enter Data'):'')+nv('combined','🔀','Combined')+nv('trends','📈','Trends')+nv('pa','🎯','Proj vs Actual')+nv('running','🏃','Running CM2')+nv('unit','🧮','Unit Economics')+nv('insights','🤖','AI Insights')+'<div class="sec-label">Portal</div><div class="portal-chips">'+cp('blinkit','🟡','Blinkit')+cp('zepto','🟠','Zepto')+cp('instamart','🔵','Instamart')+'</div><div class="sec-label">Links</div><a href="https://snackible-cm-2-projections.vercel.app/" target="_blank" class="pchip" style="text-decoration:none;display:block;color:rgba(255,255,255,.6)" title="Projections">🔮<span class="sb-lbl"> Projections ↗</span></a></div>';
}

// ── SKU LEADERS ───────────────────────────────────────
function skuLeaders(dAllSkus, cfg, dRawVals, regTotalW, nlcTotalW, pAds, pVis, pPromos, nAds, nVis, nPromos) {
  const splitBy = S.dashSplit;
  const skuCalcs = dAllSkus.map(({s:sku, n:isNLC}, idx) => {
    const raw = dRawVals[idx];
    const w = splitBy==='qty' ? (raw.qty||0) : (raw.netSales||0);
    const totalW = isNLC ? nlcTotalW : regTotalW;
    const share = totalW > 0 ? w/totalW : 0;
    const aA = blankOrUndef(sku.ads)        ? (isNLC?nAds:pAds)*share : 0;
    const vA = blankOrUndef(sku.visibility) ? (isNLC?nVis:pVis)*share : 0;
    const pA = blankOrUndef(sku.promos)     ? (isNLC?nPromos:pPromos)*share : 0;
    const c  = calcSKU(sku, cfg, isNLC, aA, vA, pA);
    return { name: shortN(sku.name), gmv: c.gmv, netSales: c.netSales, cm2: c.cm2, cm2Pct: c.cm2Pct, isNLC };
  }).filter(x => x.gmv > 0 || x.netSales > 0);

  // Top 3 by GMV (for Instamart NLC gmv is ref, still rank by it)
  const byGMV  = [...skuCalcs].sort((a,b)=>b.gmv-a.gmv).slice(0,3);
  // Top 3 by CM2% (exclude NLC skus whose netSales=0 causing inf, keep only finite)
  const byCM2  = [...skuCalcs].filter(x=>x.netSales>0).sort((a,b)=>b.cm2Pct-a.cm2Pct).slice(0,3);

  const medal  = ['🥇','🥈','🥉'];
  const colHdr = '<div class="sl-hdr"><span></span><span></span><span class="sl-hdr-gmv">GMV</span><span class="sl-hdr-cm2">CM2%</span></div>';
  const mkRow  = (x,i) => '<div class="sl-row">'
    +'<span class="sl-medal">'+medal[i]+'</span>'
    +'<span class="sl-name" title="'+x.name+'">'+shortN(x.name)+(x.isNLC?' <span class="ntag">NLC</span>':'')+'</span>'
    +'<span class="sl-gmv">₹'+fmt(x.gmv)+'</span>'
    +'<span class="sl-pill '+pc(x.cm2Pct)+'">'+fmtPct(x.cm2Pct)+'</span>'
    +'</div>';

  return '<div class="g2 mb20">'
    +'<div class="card" style="padding:16px 20px"><div class="lbl" style="margin-bottom:8px;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.5px">🏆 Top 3 by GMV</div>'+colHdr
    +(byGMV.length ? byGMV.map(mkRow).join('') : '<div style="color:var(--tx3);font-size:13px">No data</div>')
    +'</div>'
    +'<div class="card" style="padding:16px 20px"><div class="lbl" style="margin-bottom:8px;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.5px">🚀 Top 3 by CM2%</div>'+colHdr
    +(byCM2.length ? byCM2.map(mkRow).join('') : '<div style="color:var(--tx3);font-size:13px">No data</div>')
    +'</div>'
    +'</div>';
}

// ── Dashboard table helpers ───────────────────────────
// Promo % sub-row shown below each SKU row (hidden until toggled)
function promoSubRow(c){
  const g = c.gmv>0 ? fmtPct(c.promos/c.gmv*100) : '—';
  const n = c.netSales>0 ? fmtPct(c.promos/c.netSales*100) : '—';
  let cells='<td class="ps-lbl">↳ Promo %</td>';
  for(let i=1;i<18;i++){
    cells += i===13
      ? '<td class="r ps-val"><span>'+g+' <small>GMV</small></span><span>'+n+' <small>NS</small></span></td>'
      : '<td></td>';
  }
  return '<tr class="promo-sub">'+cells+'</tr>';
}
// % rows below a total: Direct Exp, Labour, Logistics as % of NS; Promos, Ads, Vis as % of GMV and NS
function pctRows(t){
  if(!t) return '';
  const pg = v => t.gmv>0 ? fmtPct(v/t.gmv*100) : '—';
  const pn = v => t.netSales>0 ? fmtPct(v/t.netSales*100) : '—';
  const gmvMap = {13:pg(t.promos),14:pg(t.ads),15:pg(t.vis)};
  const nsMap  = {7:pn(t.directExp),9:pn(t.labour),10:pn(t.logistics),13:pn(t.promos),14:pn(t.ads),15:pn(t.vis)};
  const mk=(label,map)=>{
    let cells='<td>'+label+'</td>';
    for(let i=1;i<18;i++) cells+='<td class="r">'+(map[i]||'')+'</td>';
    return '<tr class="pct-row">'+cells+'</tr>';
  };
  return mk('% of GMV',gmvMap)+mk('% of Net Sales',nsMap);
}
// Expand button row placed right below Grand Total; it also expands subtotal % rows
function pctToggleRow(){
  let cells='<td><button id="pct-btn" class="pct-btn" onclick="togglePct()">'+(S.showPct?'▴ Hide %':'▾ Show %')+'</button></td>';
  for(let i=1;i<18;i++) cells+='<td></td>';
  return '<tr class="pct-toggle">'+cells+'</tr>';
}
function togglePct(){
  S.showPct=!S.showPct;
  const tb=document.querySelector('.dash-tbl'); if(tb) tb.classList.toggle('show-pct',S.showPct);
  const b=document.getElementById('pct-btn'); if(b) b.textContent=S.showPct?'▴ Hide %':'▾ Show %';
}
// KPI strip shown only in expanded (fullscreen) view
function fsStrip(t,sel){
  const chip=(lb,val,sub,cls)=>'<div class="fs-chip"><div class="fs-chip-lb">'+lb+'</div><div class="fs-chip-val '+(cls||'')+'">'+val+'</div>'+(sub?'<div class="fs-chip-sub">'+sub+'</div>':'')+'</div>';
  return '<div class="fs-strip">'
    +'<div class="fs-meta">'+pBadge(S.portal)+'<span class="fs-month">'+sel+'</span></div>'
    +'<div class="fs-chips">'
    +chip('GMV','₹'+fmt(t.gmv))
    +chip('Net Sales','₹'+fmt(t.netSales))
    +chip('CM1','₹'+fmt(t.cm1),fmtPct(t.cm1Pct)+' NS · '+fmtPct(t.gmv>0?t.cm1/t.gmv*100:0)+' GMV',pc(t.cm1Pct))
    +chip('CM2','₹'+fmt(t.cm2),fmtPct(t.cm2Pct)+' NS · '+fmtPct(t.gmv>0?t.cm2/t.gmv*100:0)+' GMV',pc(t.cm2Pct))
    +'</div></div>';
}
// Expand the SKU table to true fullscreen; falls back to a full-window overlay
function toggleSkuFullscreen(){
  const card=document.getElementById('sku-card'); if(!card) return;
  const fsEl=document.fullscreenElement||document.webkitFullscreenElement;
  if(fsEl){ (document.exitFullscreen||document.webkitExitFullscreen).call(document); return; }
  if(card.classList.contains('is-fs')){ setSkuFs(false); return; }
  const req=card.requestFullscreen||card.webkitRequestFullscreen;
  if(req){
    try{ const pr=req.call(card); if(pr&&pr.catch) pr.catch(()=>setSkuFs(true)); }
    catch(e){ setSkuFs(true); }
  } else setSkuFs(true);
}
function setSkuFs(on){
  const card=document.getElementById('sku-card'); if(!card) return;
  card.classList.toggle('is-fs',on);
  document.body.style.overflow=on?'hidden':'';
  const b=document.getElementById('fs-btn'); if(b) b.textContent=on?'✕ Exit':'⛶ Expand';
}
['fullscreenchange','webkitfullscreenchange'].forEach(ev=>document.addEventListener(ev,()=>{
  const fsEl=document.fullscreenElement||document.webkitFullscreenElement;
  setSkuFs(!!fsEl && fsEl.id==='sku-card');
}));
document.addEventListener('keydown',e=>{
  const card=document.getElementById('sku-card');
  if(e.key==='Escape'&&card&&card.classList.contains('is-fs')&&!document.fullscreenElement) setSkuFs(false);
});
function togglePromoPct(){
  S.showPromoPct=!S.showPromoPct;
  const tb=document.querySelector('.dash-tbl'); if(tb) tb.classList.toggle('show-promo',S.showPromoPct);
  const b=document.getElementById('promo-pct-btn'); if(b) b.textContent=(S.showPromoPct?'▴ Hide':'▾ Show')+' Promo %';
}
function toggleSidebar(){ S.sideCollapsed=!S.sideCollapsed; render(); }

// ── Previous month comparison (per SKU) ───────────────
// Per SKU calcs for a saved portal-month, same allocation as the dashboard table
function dashSkuCalcs(p,m){
  const e=S.data[dKey(p,m)]; if(!e) return null;
  const cfg=e.config||S.config[p];
  const pt=Object.assign({},e.portalTotals||{}), np=Object.assign({},e.nlcTotals||{});
  const by=S.dashSplit;
  const pool=(arr,isNLC,tot)=>{
    const raw=arr.map(s=>{const c=calcSKU(s,cfg,isNLC,0,0,0);return by==='qty'?(c.qty||+s.qty||0):(c.netSales||0);});
    const W=raw.reduce((a,v)=>a+v,0);
    return arr.map((s,i)=>{
      const sh=W>0?raw[i]/W:0;
      const c=calcSKU(s,cfg,isNLC,
        blankOrUndef(s.ads)?(tot.ads||0)*sh:0,
        blankOrUndef(s.visibility)?(tot.vis||0)*sh:0,
        blankOrUndef(s.promos)?(tot.promos||0)*sh:0);
      c.name=s.name; c.nlc=isNLC; return c;
    });
  };
  return {reg:pool(e.skus||[],false,pt), nlc:pool(e.nlcSkus||[],true,np)};
}
const PV_KEYS=['gmv','netSales','qty','cogs','grossMargin','cm1','promos','ads','vis','cm2'];
// Index previous month SKUs by exact name and by SKU_Map master (old listing names merge)
function prevSkuIndex(p,m){
  const d=dashSkuCalcs(p,m); if(!d) return null;
  const byName={}, byKey={};
  const add=(o,k,c)=>{ const x=o[k]||(o[k]={}); PV_KEYS.forEach(f=>x[f]=(x[f]||0)+(c[f]||0)); };
  [...d.reg,...d.nlc].forEach(c=>{
    const t=c.nlc?'N':'R';
    add(byName,t+'|'+ueNorm(c.name),c);
    const mm=ueMapLookup(p,c.name); if(mm) add(byKey,t+'|'+mm.master+'|'+mm.pack,c);
  });
  return {byName,byKey};
}
function prevSkuFind(idx,p,name,isNLC){
  if(!idx) return null;
  const t=isNLC?'N':'R', mm=ueMapLookup(p,name);
  if(mm&&idx.byKey[t+'|'+mm.master+'|'+mm.pack]) return idx.byKey[t+'|'+mm.master+'|'+mm.pack];
  return idx.byName[t+'|'+ueNorm(name)]||null;
}
// Sub row: previous month value on top, change below. ₹ cols: (cur − prev) / prev. % cols: pp change
function prevSubRow(c,pv,lbl,cls){
  const shortM=lbl;
  if(!lbl) return '<tr class="prev-sub'+(cls?' '+cls:'')+'"><td class="pv-lbl">↳ No earlier month saved</td>'+'<td></td>'.repeat(17)+'</tr>';
  if(!pv) return '<tr class="prev-sub'+(cls?' '+cls:'')+'"><td class="pv-lbl">↳ '+shortM+' · <b>Not sold</b> that month</td>'+'<td></td>'.repeat(17)+'</tr>';
  const pctOf=(x,k)=>x.netSales>0?x[k]/x.netSales*100:null;
  const chgSpan=(cur,old,cost,neutral)=>{
    if(!old) return '—';
    const d=(cur-old)/Math.abs(old)*100;
    if(Math.abs(d)<0.05) return '<span>0.0%</span>';
    const k=neutral?'':((cost?d<=0:d>=0)?'up':'dn');
    return '<span class="'+k+'">'+(d>=0?'▲ ':'▼ ')+Math.abs(d).toFixed(1)+'%</span>';
  };
  const chgPP=(cur,old)=>{
    if(cur===null||old===null) return '—';
    const d=cur-old; if(Math.abs(d)<0.05) return '<span>0.0pp</span>'; return '<span class="'+(d>=0?'up':'dn')+'">'+(d>=0?'▲ ':'▼ ')+Math.abs(d).toFixed(1)+'pp</span>';
  };
  const amt=(k,cost,neutral)=>'<td class="r pv-c"><div class="pv-v">₹'+fmt(pv[k])+'</div><div class="pv-d">'+chgSpan(c[k],pv[k],cost,neutral)+'</div></td>';
  const pct=k=>{ const a=pctOf(c,k), b=pctOf(pv,k); return '<td class="c pv-c"><div class="pv-v">'+(b===null?'—':fmtPct(b))+'</div><div class="pv-d">'+chgPP(a,b)+'</div></td>'; };
  const cpu=x=>(+x.qty>0)?x.cogs/x.qty:0;
  const qtyCell='<td class="r pv-c"><div class="pv-v">'+fmt(pv.qty||0)+'</div><div class="pv-d">'+chgSpan(c.qty||0,pv.qty||0)+'</div></td>';
  const cpuCell='<td class="r pv-c"><div class="pv-v">₹'+cpu(pv).toFixed(2)+'</div><div class="pv-d">'+chgSpan(cpu(c),cpu(pv),true)+'</div></td>';
  const gmA=pctOf(c,'grossMargin'), gmB=pctOf(pv,'grossMargin');
  const gm='<td class="r pv-c"><div class="pv-v">₹'+fmt(pv.grossMargin)+' <small>· GM '+(gmB===null?'—':fmtPct(gmB))+'</small></div>'
    +'<div class="pv-d">'+chgSpan(c.grossMargin,pv.grossMargin)+' · '+chgPP(gmA,gmB)+'</div></td>';
  const map={1:amt('gmv'),3:amt('netSales'),4:qtyCell,5:cpuCell,8:gm,11:amt('cm1'),12:pct('cm1'),13:amt('promos',true),14:amt('ads',true),15:amt('vis',true),16:amt('cm2'),17:pct('cm2')};
  let cells='<td class="pv-lbl">↳ '+shortM+'<small>Prev · Δ</small></td>';
  for(let i=1;i<18;i++) cells+=map[i]||'<td></td>';
  return '<tr class="prev-sub'+(cls?' '+cls:'')+'">'+cells+'</tr>';
}
function togglePrev(){
  S.showPrev=!S.showPrev;
  const tb=document.querySelector('.dash-tbl'); if(tb) tb.classList.toggle('show-prev',S.showPrev);
  const b=document.getElementById('prev-btn'); if(b) b.textContent=(S.showPrev?'▴ Hide':'▾ Show')+' Prev Months';
}
// 1, 2 or 3 earlier months; rows are already built, so no re-render (keeps Expand view open)
function setPrevN(n){
  S.prevN=+n||1;
  const tb=document.querySelector('.dash-tbl'); if(!tb) return;
  tb.classList.remove('pvn1','pvn2','pvn3'); tb.classList.add('pvn'+S.prevN);
  if(!S.showPrev) togglePrev();
}

// Shared KPI mini grid: This month / Prev / MoM / 3M avg (agg=null hides 3M row)
function kpiGridHTML(cols,cost,t,prev,prevLbl,agg,hideAgg){
  const cellVal=(col,src,isAgg)=>{
    if(!src) return null;
    if(col.type==='amt'){ const v=col.val(src); return isAgg?v/src.n:v; }
    const d=col.den(src); return d>0?col.num(src)/d*100:null;
  };
  const multi=cols.length>1;
  const hasPct=cols.some(c=>c.type==='pct');
  const fA=multi?fmtL:(v=>'₹'+fmt(v));
  const fmtCell=(col,v)=>v===null?'—':(col.type==='amt'?fA(v):fmtPct(v));
  let h='<table class="kpi-grid">';
  if(multi) h+='<tr><th></th>'+cols.map(c=>'<th>'+c.h+'</th>').join('')+'</tr>';
  if(hasPct) h+='<tr class="kg-now"><td>Current</td>'+cols.map(c=>'<td>'+(c.type==='amt'?'':fmtPct(cellVal(c,t)))+'</td>').join('')+'</tr>';
  h+='<tr><td>'+prevLbl+'</td>'+cols.map(c=>'<td>'+fmtCell(c,cellVal(c,prev))+'</td>').join('')+'</tr>';
  h+='<tr><td>Change</td>'+cols.map(c=>{
    const cur=cellVal(c,t), pv=cellVal(c,prev);
    if(cur===null||pv===null) return '<td>—</td>';
    let d, txt;
    if(c.type==='amt'){ if(!pv) return '<td>—</td>'; d=(cur-pv)/Math.abs(pv)*100; txt=Math.abs(d).toFixed(1)+'%'; }
    else { d=cur-pv; txt=Math.abs(d).toFixed(1)+'pp'; }
    const good=cost?d<=0:d>=0;
    return '<td class="'+(good?'kg-up':'kg-dn')+'">'+(d>=0?'▲ ':'▼ ')+txt+'</td>';
  }).join('')+'</tr>';
  if(!hideAgg) h+='<tr><td>3M avg'+(agg&&agg.n<3?' ('+agg.n+'M)':'')+'</td>'+cols.map(c=>'<td>'+fmtCell(c,cellVal(c,agg,true))+'</td>').join('')+'</tr>';
  return h+'</table>';
}
// Combined (all portals) totals for one month, same basis as Combined view
function combMonthTotals(m){
  const keys=['gmv','netSales','grossMargin','logistics','cm1','cm2','promos','ads','vis'];
  const acc={}; keys.forEach(k=>acc[k]=0); let any=false;
  ['blinkit','zepto','instamart'].forEach(p=>{
    const e=S.data[dKey(p,m)]; if(!e) return;
    const t=totals(e.skus,e.nlcSkus,e.config||S.config[p],e.portalTotals,e.nlcTotals);
    keys.forEach(k=>acc[k]+=t[k]||0); any=true;
  });
  return any?acc:null;
}
function sumTotals(list){
  if(!list.length) return null;
  const keys=['gmv','netSales','grossMargin','logistics','cm1','cm2','promos','ads','vis'];
  const a={n:list.length}; keys.forEach(k=>a[k]=list.reduce((x,y)=>x+(y[k]||0),0)); return a;
}
// Top 4 KPI cards for Combined view (single month: prev month + 3M avg; range: prev equal period)
function combKpiCards(comb,selMonths,mode){
  if(mode!=='single'){
    // Range mode: original simple cards (no detail grid)
    const c1=comb.netSales>0?comb.cm1/comb.netSales*100:0, c2=comb.netSales>0?comb.cm2/comb.netSales*100:0;
    const g1=comb.gmv>0?comb.cm1/comb.gmv*100:0, g2=comb.gmv>0?comb.cm2/comb.gmv*100:0;
    return '<div class="g4 mb20"><div class="card stat"><div class="lbl">Total GMV</div><div class="val pos">₹'+fmt(comb.gmv)+'</div></div>'
      +'<div class="card stat"><div class="lbl">Net Sales</div><div class="val">₹'+fmt(comb.netSales)+'</div></div>'
      +'<div class="card stat"><div class="lbl">CM1</div><div class="val '+pc(c1)+'">₹'+fmt(comb.cm1)+'</div><div class="sub">'+fmtPct(c1)+' Net Sales · '+fmtPct(g1)+' GMV</div></div>'
      +'<div class="card stat"><div class="lbl">CM2</div><div class="val '+pc(c2)+'">₹'+fmt(comb.cm2)+'</div><div class="sub">'+fmtPct(c2)+' Net Sales · '+fmtPct(g2)+' GMV</div></div></div>';
  }
  const firstIdx=MONTHS.indexOf(selMonths[0]);
  const len=selMonths.length;
  let prev=null, prevLbl='Prev', agg=null, hideAgg=false;
  if(mode==='single'){
    const pm=firstIdx>0?MONTHS[firstIdx-1]:null;
    prev=pm?combMonthTotals(pm):null; prevLbl=pm?'Prev ('+pm.slice(0,3)+')':'Prev';
    const win=[]; for(let i=firstIdx-3;i<firstIdx;i++){ if(i>=0){ const x=combMonthTotals(MONTHS[i]); if(x) win.push(x); } }
    agg=sumTotals(win);
  } else {
    const list=[]; for(let i=firstIdx-len;i<firstIdx;i++){ if(i>=0){ const x=combMonthTotals(MONTHS[i]); if(x) list.push(x); } }
    prev=sumTotals(list); prevLbl='Prev '+len+'M'; hideAgg=true;
  }
  const amt=(h,f)=>({h:h,type:'amt',val:f});
  const pct=(h,n,d)=>({h:h,type:'pct',num:n,den:d});
  const NS=x=>x.netSales, GMV=x=>x.gmv;
  const card=(lbl,val,cls,cols)=>'<div class="card stat"><div class="lbl">'+lbl+'</div><div class="val '+(cls||'')+'">₹'+fmt(val)+'</div>'+kpiGridHTML(cols,false,comb,prev,prevLbl,agg,hideAgg)+'</div>';
  const c1=comb.netSales>0?comb.cm1/comb.netSales*100:0, c2=comb.netSales>0?comb.cm2/comb.netSales*100:0;
  return '<div class="g4 mb20">'
    +card('Total GMV',comb.gmv,'',[amt('₹',GMV)])
    +card('Net Sales',comb.netSales,'',[amt('₹',NS)])
    +card('CM1',comb.cm1,pc(c1),[amt('₹',x=>x.cm1),pct('% NS',x=>x.cm1,NS),pct('% GMV',x=>x.cm1,GMV)])
    +card('CM2',comb.cm2,pc(c2),[amt('₹',x=>x.cm2),pct('% NS',x=>x.cm2,NS),pct('% GMV',x=>x.cm2,GMV)])
    +'</div>';
}

// ── KPI cards (current vs prev month vs 3 month avg) ──
// Totals for a portal-month using the same allocation basis as the dashboard
function dashMonthTotals(p,m){
  const e=S.data[dKey(p,m)]; if(!e) return null;
  const cfg=e.config||S.config[p];
  const pt=Object.assign({},e.portalTotals||{},{splitBy:S.dashSplit});
  const np=Object.assign({},e.nlcTotals||{},{splitBy:S.dashSplit});
  return totals(e.skus,e.nlcSkus,cfg,pt,np);
}
// Compact rupee format for multi-column grids: ₹37.9L / ₹1.79Cr
function fmtL(n){
  const a=Math.abs(n), sg=n<0?'-':'';
  if(a>=1e7) return '₹'+sg+(a/1e7).toFixed(2)+'Cr';
  if(a>=1e5) return '₹'+sg+(a/1e5).toFixed(1)+'L';
  return '₹'+sg+fmt(a);
}
function kpiCards(t,sel){
  const idx=MONTHS.indexOf(sel);
  const prevM=idx>0?MONTHS[idx-1]:null;
  const prev=prevM?dashMonthTotals(S.portal,prevM):null;
  // 3 calendar months before current, weighted (sum of amounts / sum of base)
  const win=[];
  for(let i=idx-3;i<idx;i++){ if(i>=0){ const x=dashMonthTotals(S.portal,MONTHS[i]); if(x) win.push(x); } }
  const keys=['gmv','netSales','grossMargin','logistics','cm1','cm2','promos','ads','vis'];
  let agg=null;
  if(win.length){ agg={n:win.length}; keys.forEach(k=>{ agg[k]=win.reduce((a,x)=>a+(x[k]||0),0); }); }

  const grid=(cols,cost)=>kpiGridHTML(cols,cost,t,prev,prevM?'Prev ('+prevM.slice(0,3)+')':'Prev',agg);
  const amt=(h,f)=>({h:h,type:'amt',val:f});
  const pct=(h,n,d)=>({h:h,type:'pct',num:n,den:d});
  const NS=x=>x.netSales, GMV=x=>x.gmv;
  const card=(lbl,val,cls,cols,cost,bar)=>'<div class="card stat"><div class="lbl">'+lbl+'</div><div class="val '+(cls||'')+'">₹'+fmt(val)+'</div>'+grid(cols,cost)+'</div>';
  const adsVis=x=>x.ads+x.vis;

  return '<div class="g4 mb20">'
    +card('Total GMV',t.gmv,'',[amt('₹',GMV)],false,pColor(S.portal))
    +card('Net Sales',t.netSales,'',[amt('₹',NS)],false,'var(--mint)')
    +card('CM1',t.cm1,pc(t.cm1Pct),[amt('₹',x=>x.cm1),pct('% NS',x=>x.cm1,NS),pct('% GMV',x=>x.cm1,GMV)],false,'var(--blue)')
    +card('CM2',t.cm2,pc(t.cm2Pct),[amt('₹',x=>x.cm2),pct('% NS',x=>x.cm2,NS),pct('% GMV',x=>x.cm2,GMV)],false,(t.cm2Pct>=0?'var(--pos)':'var(--neg)'))
    +'</div><div class="g4 mb20">'
    +card('Logistics',t.logistics,'warn',[amt('₹',x=>x.logistics),pct('% NS',x=>x.logistics,NS)],true)
    +card('Gross Margin',t.grossMargin,'',[amt('₹',x=>x.grossMargin),pct('% NS',x=>x.grossMargin,NS)],false)
    +card('Promos',t.promos,'warn',[amt('₹',x=>x.promos),pct('% NS',x=>x.promos,NS),pct('% GMV',x=>x.promos,GMV)],true)
    +card('Ads + Visibility',t.ads+t.vis,'warn',[amt('₹',adsVis),pct('% NS',adsVis,NS),pct('% GMV',adsVis,GMV)],true)
    +'</div>';
}

// ── DASHBOARD ─────────────────────────────────────────
function viewDashboard() {
  const months = monthsFor(S.portal);
  if (!months.length) return '<div class="ph"><div><div class="ph-title">Dashboard</div><div class="ph-sub">'+pLabel(S.portal)+'</div></div></div><div class="card empty"><div class="eicon">📂</div><p>No data for '+pLabel(S.portal)+' yet.</p>'+(isAdmin?'<br><button class="btn btn-yellow" onclick="go(\'entry\')">+ Enter Data</button>':'')+'</div>';

  const sel  = (S.month && months.includes(S.month)) ? S.month : months[months.length-1];
  const e    = S.data[dKey(S.portal,sel)] || {};
  const cfg  = e.config || S.config[S.portal];
  const pt   = Object.assign({}, e.portalTotals||{}, {splitBy: S.dashSplit});
  const nlcPT= Object.assign({}, e.nlcTotals||{}, {splitBy: S.dashSplit});
  const t    = totals(e.skus, e.nlcSkus, cfg, pt, nlcPT);

  let mom=null;
  // Use MONTHS order for correct chronological prev month
  const selIdxGlobal = MONTHS.indexOf(sel);
  const prev = selIdxGlobal > 0 ? MONTHS.slice(0, selIdxGlobal).reverse().find(m => S.data[dKey(S.portal, m)]) : null;
  if (prev){ const pe=S.data[dKey(S.portal,prev)]||{}; const pCfg=pe.config||cfg; const pPT=Object.assign({},pe.portalTotals||{},{splitBy:S.dashSplit}); const pNlcPT=Object.assign({},pe.nlcTotals||pe.portalTotals||{}); const pt=totals(pe.skus,pe.nlcSkus,pCfg,pPT,pNlcPT); mom={gmv:pt.gmv>0?(t.gmv-pt.gmv)/pt.gmv*100:null,cm1Pct:t.cm1Pct-pt.cm1Pct,cm2Pct:t.cm2Pct-pt.cm2Pct}; }
  if(!UE_MAP) ueLoadMap();
  // Up to 3 earlier saved months, latest first; the selector chooses how many are visible
  const pvMonths = MONTHS.slice(0, selIdxGlobal).reverse().filter(m => S.data[dKey(S.portal, m)]).slice(0,3);
  const pvList = pvMonths.map(m=>({m, lbl:m.slice(0,3)+" '"+m.slice(-2), idx:prevSkuIndex(S.portal,m)}));
  const pvTotOf = (m,which)=>{
    const pe=S.data[dKey(S.portal,m)]||{}, pc2=pe.config||S.config[S.portal];
    const ppt=Object.assign({},pe.portalTotals||{},{splitBy:S.dashSplit}), pnp=Object.assign({},pe.nlcTotals||{},{splitBy:S.dashSplit});
    if(which==='reg') return totals(pe.skus||[],[],pc2,ppt,null);
    if(which==='nlc') return (pe.nlcSkus||[]).length?totals([],pe.nlcSkus||[],pc2,pnp,pnp):null;
    return totals(pe.skus,pe.nlcSkus,pc2,ppt,pnp);
  };
  const pvWrap = (html,k)=>html.replace('<tr class="prev-sub','<tr class="prev-sub pv-k'+k);
  const pvSku = (c,sku,isNLC)=> pvList.length
    ? pvList.map((x,i)=>pvWrap(prevSubRow(c,prevSkuFind(x.idx,S.portal,sku.name,isNLC),x.lbl),i+1)).join('')
    : pvWrap(prevSubRow(c,null,''),1);
  const pvTotRows = (c,which)=> pvList.length
    ? pvList.map((x,i)=>pvWrap(prevSubRow(c,pvTotOf(x.m,which),x.lbl,'pv-tot'),i+1)).join('')
    : pvWrap(prevSubRow(c,null,'','pv-tot'),1);
  const delta=(v,suf)=>v==null?'':'<span style="font-size:10px;margin-left:5px;color:'+(v>=0?'var(--pos)':'var(--neg)')+';">'+(v>=0?'▲':'▼')+' '+Math.abs(v).toFixed(1)+(suf||'pp')+' MoM</span>';

  // Separate weights per group so allocation matches totals() exactly
  const dRegSkus =(e.skus||[]).map(s=>({s,n:false}));
  const dNlcSkus =(e.nlcSkus||[]).map(s=>({s,n:true}));
  const dAllSkus =[...dRegSkus,...dNlcSkus];

  function groupWeight(arr,isNLC){
    return arr.map(({s})=>{const c=calcSKU(s,cfg,isNLC,0,0,0);return{netSales:c.netSales,qty:c.qty||+s.qty||0};});
  }
  const dRegRaw=groupWeight(dRegSkus,false);
  const dNlcRaw=groupWeight(dNlcSkus,true);
  const dRawVals=[...dRegRaw,...dNlcRaw];

  const splitBy=S.dashSplit;
  const regTotalW=splitBy==='qty'?dRegRaw.reduce((a,v)=>a+(v.qty||0),0):dRegRaw.reduce((a,v)=>a+(v.netSales||0),0);
  const nlcTotalW=splitBy==='qty'?dNlcRaw.reduce((a,v)=>a+(v.qty||0),0):dNlcRaw.reduce((a,v)=>a+(v.netSales||0),0);

  const pAds=pt.ads||0, pVis=pt.vis||0, pPromos=pt.promos||0;
  const nAds=nlcPT.ads||0, nVis=nlcPT.vis||0, nPromos=nlcPT.promos||0;

  // For skuLeaders we still need a combined dTotalW (used only for display ranking, not CM calc)
  const dTotalW=dRawVals.reduce((a,v)=>a+(splitBy==='qty'?v.qty||0:v.netSales||0),0);

  // Build regular rows
  const regRows=dRegSkus.map(({s:sku},idx)=>{
    const raw=dRegRaw[idx];
    const w=splitBy==='qty'?(raw.qty||0):(raw.netSales||0);
    const share=regTotalW>0?w/regTotalW:0;
    const aA=blankOrUndef(sku.ads)        ? pAds   *share : 0;
    const vA=blankOrUndef(sku.visibility) ? pVis   *share : 0;
    const pA=blankOrUndef(sku.promos)     ? pPromos*share : 0;
    const c=calcSKU(sku,cfg,false,aA,vA,pA);
    return '<tr'+(sku.custom?' style="background:#EFF6FF"':'')+'>'
      +'<td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="'+sku.name+'">'+(sku.custom?'<span class="ntag" style="background:#4C94D0;color:#fff;margin-right:4px">Custom</span>':'')+shortN(sku.name)+'</td>'
      +'<td class="r">₹'+fmt(c.gmv)+'</td>'
      +'<td class="r">₹'+fmt(c.grossSales)+'</td>'
      +'<td class="r">₹'+fmt(c.netSales)+'</td>'
      +'<td class="r">'+fmt(c.qty)+'</td>'
      +'<td class="r">₹'+((+c.cost||0).toFixed(2))+'</td>'
      +'<td class="r">₹'+fmt(c.cogs)+'</td>'
      +'<td class="r">₹'+fmt(c.directExp)+'</td>'
      +'<td class="r">₹'+fmt(c.grossMargin)+'</td>'
      +'<td class="r">₹'+fmt(c.labour)+'</td>'
      +'<td class="r">₹'+fmt(c.logistics)+'</td>'
      +'<td class="r">₹'+fmt(c.cm1)+'</td>'
      +'<td class="c"><span class="pill '+pc(c.cm1Pct)+'">'+fmtPct(c.cm1Pct)+'</span></td>'
      +'<td class="r">₹'+fmt(c.promos)+'</td>'
      +'<td class="r">₹'+fmt(c.ads)+'</td>'
      +'<td class="r">₹'+fmt(c.vis)+'</td>'
      +'<td class="r">₹'+fmt(c.cm2)+'</td>'
      +'<td class="c"><span class="pill '+pc(c.cm2Pct)+'">'+fmtPct(c.cm2Pct)+'</span></td>'
      +'</tr>'+promoSubRow(c)+pvSku(c,sku,false);
  }).join('');

  // Regular subtotal (only for Instamart which has NLC)
  const tReg = (e.nlcSkus||[]).length > 0 ? totals(e.skus||[], [], cfg, pt, null) : null;
  const regSubtotal = tReg ? '<tr class="gt" style="background:#E8F5F4">'
    +'<td>Regular Subtotal</td>'
    +'<td class="r">₹'+fmt(tReg.gmv)+'</td>'
    +'<td class="r">₹'+fmt(tReg.grossSales)+'</td>'
    +'<td class="r">₹'+fmt(tReg.netSales)+'</td>'
    +'<td class="r">'+fmt(tReg.qty)+'</td>'
    +'<td class="r">—</td>'
    +'<td class="r">₹'+fmt(tReg.cogs)+'</td>'
    +'<td class="r">₹'+fmt(tReg.directExp)+'</td>'
    +'<td class="r">₹'+fmt(tReg.grossMargin)+'</td>'
    +'<td class="r">₹'+fmt(tReg.labour)+'</td>'
    +'<td class="r">₹'+fmt(tReg.logistics)+'</td>'
    +'<td class="r">₹'+fmt(tReg.cm1)+'</td>'
    +'<td class="c"><span class="pill '+pc(tReg.cm1Pct)+'">'+fmtPct(tReg.cm1Pct)+'</span></td>'
    +'<td class="r">₹'+fmt(tReg.promos)+'</td>'
    +'<td class="r">₹'+fmt(tReg.ads)+'</td>'
    +'<td class="r">₹'+fmt(tReg.vis)+'</td>'
    +'<td class="r">₹'+fmt(tReg.cm2)+'</td>'
    +'<td class="c"><span class="pill '+pc(tReg.cm2Pct)+'">'+fmtPct(tReg.cm2Pct)+'</span></td>'
    +'</tr>'+pvTotRows(tReg,'reg')+pctRows(tReg) : '';

  // NLC section header + rows
  const nlcSectionHdr = dNlcSkus.length > 0 ? '<tr style="background:#DCEEFF"><td colspan="18" style="font-size:11px;font-weight:700;color:#235D8A;padding:6px 8px;letter-spacing:.04em">NLC SKUs</td></tr>' : '';
  const nlcRows=dNlcSkus.map(({s:sku},idx)=>{
    const raw=dNlcRaw[idx];
    const w=splitBy==='qty'?(raw.qty||0):(raw.netSales||0);
    const share=nlcTotalW>0?w/nlcTotalW:0;
    const aA=blankOrUndef(sku.ads)        ? nAds*share : 0;
    const vA=blankOrUndef(sku.visibility) ? nVis*share : 0;
    const pA=blankOrUndef(sku.promos)     ? nPromos*share : 0;
    const c=calcSKU(sku,cfg,true,aA,vA,pA);
    return '<tr style="background:#F0F7FF">'
      +'<td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" title="'+sku.name+'"><span class="ntag">NLC</span> '+shortN(sku.name)+'</td>'
      +'<td class="r nlc-ref" title="Reference only, not used in calculations">₹'+fmt(c.gmv)+'</td>'
      +'<td class="r">₹'+fmt(c.grossSales)+'</td>'
      +'<td class="r">₹'+fmt(c.netSales)+'</td>'
      +'<td class="r">'+fmt(c.qty)+'</td>'
      +'<td class="r">₹'+((+c.cost||0).toFixed(2))+'</td>'
      +'<td class="r">₹'+fmt(c.cogs)+'</td>'
      +'<td class="r">₹'+fmt(c.directExp)+'</td>'
      +'<td class="r">₹'+fmt(c.grossMargin)+'</td>'
      +'<td class="r">₹'+fmt(c.labour)+'</td>'
      +'<td class="r">₹'+fmt(c.logistics)+'</td>'
      +'<td class="r">₹'+fmt(c.cm1)+'</td>'
      +'<td class="c"><span class="pill '+pc(c.cm1Pct)+'">'+fmtPct(c.cm1Pct)+'</span></td>'
      +'<td class="r">₹'+fmt(c.promos)+'</td>'
      +'<td class="r">₹'+fmt(c.ads)+'</td>'
      +'<td class="r">₹'+fmt(c.vis)+'</td>'
      +'<td class="r">₹'+fmt(c.cm2)+'</td>'
      +'<td class="c"><span class="pill '+pc(c.cm2Pct)+'">'+fmtPct(c.cm2Pct)+'</span></td>'
      +'</tr>'+promoSubRow(c)+pvSku(c,sku,true);
  }).join('');

  // NLC subtotal
  const tNlc = dNlcSkus.length > 0 ? totals([], e.nlcSkus||[], cfg, nlcPT, nlcPT) : null;
  const nlcSubtotal = tNlc ? '<tr class="gt" style="background:#DCEEFF">'
    +'<td>NLC Subtotal</td>'
    +'<td class="r nlc-ref" title="Reference only, not used in calculations">₹'+fmt(tNlc.gmv)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.grossSales)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.netSales)+'</td>'
    +'<td class="r">'+fmt(tNlc.qty)+'</td>'
    +'<td class="r">—</td>'
    +'<td class="r">₹'+fmt(tNlc.cogs)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.directExp)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.grossMargin)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.labour)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.logistics)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.cm1)+'</td>'
    +'<td class="c"><span class="pill '+pc(tNlc.cm1Pct)+'">'+fmtPct(tNlc.cm1Pct)+'</span></td>'
    +'<td class="r">₹'+fmt(tNlc.promos)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.ads)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.vis)+'</td>'
    +'<td class="r">₹'+fmt(tNlc.cm2)+'</td>'
    +'<td class="c"><span class="pill '+pc(tNlc.cm2Pct)+'">'+fmtPct(tNlc.cm2Pct)+'</span></td>'
    +'</tr>'+pvTotRows(tNlc,'nlc')+pctRows(tNlc) : '';

  const rows = regRows + regSubtotal + nlcSectionHdr + nlcRows + nlcSubtotal;
  const splitToggle='<div style="display:flex;gap:0;border:1.5px solid var(--border);border-radius:6px;overflow:hidden">'
    +'<button onclick="setDashSplit(\'netSales\')" style="padding:5px 11px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+(S.dashSplit==='netSales'?'var(--green)':'#fff')+';color:'+(S.dashSplit==='netSales'?'#fff':'var(--tx3)')+'">Net Sales</button>'
    +'<button onclick="setDashSplit(\'qty\')" style="padding:5px 11px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+(S.dashSplit==='qty'?'var(--green)':'#fff')+';color:'+(S.dashSplit==='qty'?'#fff':'var(--tx3)')+'">Qty Sold</button>'
    +'</div>';
  const msel='<select class="msel" onchange="S.month=this.value;render()">'+months.map(m=>'<option value="'+m+'"'+(m===sel?' selected':'')+'>'+m+'</option>').join('')+'</select>';

  return '<div class="ph"><div><div class="ph-title">Dashboard</div><div class="ph-sub">'+pLabel(S.portal)+' · '+sel+'</div></div><div class="ph-right" style="gap:8px">'+pBadge(S.portal)+' '+splitToggle+' '+msel+(isAdmin?'<button class="btn btn-yellow" onclick="esNewMonth()">+ New Month</button>':'')
+'<button class="btn btn-outline btn-sm" onclick="exportAllPortalsCurrentMonth()" style="background:#fff;border:1.5px solid var(--green);color:var(--green);font-weight:600;white-space:nowrap">📥 Export Excel</button>'
+'</div></div>'
  +kpiCards(t,sel)
  +skuLeaders(dAllSkus,cfg,dRawVals,regTotalW,nlcTotalW,pAds,pVis,pPromos,nAds,nVis,nPromos)
  +'<div class="card tcard sku-card" id="sku-card"><div class="thead-row"><div class="thead-title">SKU Breakdown · '+sel+'</div><div class="flex gap8">'+(isAdmin?'<button class="btn btn-outline btn-sm" onclick="S.month=\''+sel+'\';esOpen(\''+sel+'\')">✏️ Edit</button><button class="btn btn-sm" style="background:#FEE2E2;color:#DC2626;border:1px solid #FECACA" onclick="deleteMonth(\''+sel+'\')">🗑 Delete Month</button>':'')+'<button id="promo-pct-btn" class="btn btn-outline btn-sm" onclick="togglePromoPct()">'+(S.showPromoPct?'▴ Hide':'▾ Show')+' Promo %</button><span class="pv-ctl"><button id="prev-btn" class="btn btn-outline btn-sm" onclick="togglePrev()" title="'+(pvMonths.length?'Compare with '+pvMonths.join(', '):'No earlier month saved')+'">'+(S.showPrev?'▴ Hide':'▾ Show')+' Prev Months</button><select class="pv-sel" onchange="setPrevN(this.value)" title="How many earlier months">'+[1,2,3].map(n=>'<option value="'+n+'"'+(n===S.prevN?' selected':'')+'>'+n+'M</option>').join('')+'</select></span><button id="fs-btn" class="btn btn-sm fs-btn" onclick="toggleSkuFullscreen()">⛶ Expand</button></div></div>'+fsStrip(t,sel)+'<div class="twrap"><table class="dash-tbl'+(S.showPromoPct?' show-promo':'')+(S.showPct?' show-pct':'')+(S.showPrev?' show-prev':'')+' pvn'+S.prevN+'"><thead><tr>'
  +'<th>SKU</th><th class="r">GMV</th><th class="r">Gross Sales</th><th class="r">Net Sales</th><th class="r">Qty</th><th class="r">Cost/Unit</th><th class="r">COGS</th><th class="r">Direct Exp</th><th class="r">Gross Margin</th><th class="r">Labour</th><th class="r">Logistics</th><th class="r">CM1 ₹</th><th class="c">CM1%</th><th class="r">Promos</th><th class="r">Ads</th><th class="r">Visibility</th><th class="r">CM2 ₹</th><th class="c">CM2%</th>'
  +'</tr></thead><tbody>'+(rows||emptyRow(18,'No SKUs'))
  +'<tr class="gt"><td>Grand Total</td><td class="r">₹'+fmt(t.gmv)+'</td><td class="r">₹'+fmt(t.grossSales)+'</td><td class="r">₹'+fmt(t.netSales)+'</td><td class="r">'+fmt(t.qty)+'</td><td class="r">—</td><td class="r">₹'+fmt(t.cogs)+'</td><td class="r">₹'+fmt(t.directExp)+'</td><td class="r">₹'+fmt(t.grossMargin)+'</td><td class="r">₹'+fmt(t.labour)+'</td><td class="r">₹'+fmt(t.logistics)+'</td><td class="r">₹'+fmt(t.cm1)+'</td><td class="c"><span class="pill '+pc(t.cm1Pct)+'">'+fmtPct(t.cm1Pct)+'</span></td><td class="r">₹'+fmt(t.promos)+'</td><td class="r">₹'+fmt(t.ads)+'</td><td class="r">₹'+fmt(t.vis)+'</td><td class="r">₹'+fmt(t.cm2)+'</td><td class="c"><span class="pill '+pc(t.cm2Pct)+'">'+fmtPct(t.cm2Pct)+'</span></td>'
  +'</tr>'+pvTotRows(t,'all')+pctToggleRow()+pctRows(t)+'</tbody></table></div>'
  // ── Saved metrics bar ──────────────────────────────
  +'<div class="saved-metrics" style="margin-top:16px;background:#1E2A35;border-radius:10px;padding:14px 20px">'
  +'<div style="font-size:11px;font-weight:700;color:#94A3B8;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">Saved Metrics (% of Net Sales)</div>'
  +'<div style="display:flex;flex-wrap:wrap;gap:10px">'
  +[
    {label:'Commission',   val: cfg.commission,  unit:'%'},
    {label:'Tax',          val: cfg.tax,          unit:'%'},
    {label:'Direct Exp',   val: cfg.directExp,    unit:'%'},
    {label:'Labour',       val: cfg.labour,       unit:'%'},
    {label:'Logistics',    val: cfg.logistics,    unit:'%'},
  ].map(m=>`<div style="background:rgba(255,255,255,0.07);border-radius:8px;padding:8px 14px;min-width:110px">
    <div style="font-size:10px;color:#94A3B8;margin-bottom:3px">${m.label}</div>
    <div style="font-size:16px;font-weight:700;color:#F1F5F9">${(+m.val).toFixed(2)}${m.unit}</div>
  </div>`).join('')
  +'</div></div></div>';
}

// ── ENTRY ─────────────────────────────────────────────
let ES = { skus:[], nlcSkus:[], month:'', portalTotals:{ads:'',vis:'',promos:'',splitBy:'netSales'}, nlcTotals:{ads:'',vis:''} };

// Enter Data state: loads the saved month (latest by default) and keeps unsaved edits across re-renders
function esLoad(portal, month) {
  const ex = S.data[dKey(portal, month)];
  ES.portal = portal; ES.month = month; ES._key = portal + '|' + month;
  if (ex) {
    if (ex.config) S.config[portal] = JSON.parse(JSON.stringify(ex.config));
    const blank0 = v => (v===0||v===''||v===null||v===undefined) ? '' : v;
    ES.skus = JSON.parse(JSON.stringify(ex.skus || [])).map(s => ({
      ...s, promos: blank0(s.promos), ads: blank0(s.ads), visibility: blank0(s.visibility),
      custom: s.custom || false, c_gross: s.c_gross || '', c_net: s.c_net || '',
    }));
    ES.nlcSkus = JSON.parse(JSON.stringify(ex.nlcSkus || [])).map(s => ({ ...s, promos: blank0(s.promos), ads: blank0(s.ads), visibility: blank0(s.visibility) }));
    ES.portalTotals = JSON.parse(JSON.stringify(ex.portalTotals || { ads:'', vis:'', promos:'', splitBy:'netSales' }));
    ES.nlcTotals    = JSON.parse(JSON.stringify(ex.nlcTotals    || { ads:'', vis:'' }));
    ES.saved = true;
  } else {
    ES.skus = []; ES.nlcSkus = [];
    ES.portalTotals = { ads:'', vis:'', promos:'', splitBy:'netSales' };
    ES.nlcTotals    = { ads:'', vis:'' };
    ES.saved = false;
  }
}
function initES() {
  // Same portal and month already loaded → keep what is on screen (unsaved edits survive re-renders)
  if (ES._key && ES.portal === S.portal) return;
  const saved = monthsFor(S.portal);
  const m = (ES._want && MONTHS.includes(ES._want)) ? ES._want
          : saved.length ? saved[saved.length - 1]
          : (MONTHS.includes('July 2026') ? 'July 2026' : MONTHS[MONTHS.length - 1]);
  ES._want = null;
  esLoad(S.portal, m);
}
// Month dropdown: switch to that month's saved data, or a blank form for a new month
function esChangeMonth(m) {
  esLoad(S.portal, m);
  render();
  toast(ES.saved ? 'Loaded saved ' + pLabel(S.portal) + ' · ' + m : m + ' has no data yet · new month');
}
// Open Enter Data on a specific month (Edit button) or a fresh month (+ New Month)
function esOpen(m) { ES._key = null; ES._want = m || null; go('entry'); }
function esNewMonth() {
  const saved = monthsFor(S.portal), last = saved[saved.length - 1];
  const i = last ? MONTHS.indexOf(last) + 1 : -1;
  esOpen(i > 0 && i < MONTHS.length ? MONTHS[i] : null);
}

const blankSku = n => ({name:n||'',gmv:'',qty:'',cost:'',promos:'',ads:'',visibility:''});
const blankCustomSku = () => ({name:'',gmv:'',qty:'',cost:'',promos:'',ads:'',visibility:'',custom:true,c_gross:'',c_net:''});
const blankNlc = n => ({name:n||'',gmv:'',qty:'',nlc_price:'',cost:'',promos:'',ads:'',visibility:''});

function viewEntry() {
  initES();
  const cfg  = S.config[S.portal];
  const isIM = S.portal==='instamart';
  const slist = PORTAL_SKUS[S.portal]||[];
  const regRows = ES.skus.map((s,i)=>regRow(s,i,cfg)).join('');
  const nlcHtml = isIM ? ES.nlcSkus.map((s,i)=>nlcRow(s,i,cfg)).join('') : '';

  const pt = ES.portalTotals;
  const cfgPart = '<div class="card mb20"><div class="fbet mb20"><div class="thead-title">Portal Settings · '+pLabel(S.portal)+'</div><span style="font-size:11px;color:var(--tx3)">All % are of net-of-tax sales</span></div>'
    +'<div class="cfg-row">'
    +'<div class="cfg-item"><label>Month</label><select id="es-month" style="width:190px" onchange="esChangeMonth(this.value)">'+MONTHS.map(m=>'<option value="'+m+'"'+(m===ES.month?' selected':'')+'>'+m+(S.data[dKey(S.portal,m)]?'  ✓ saved':'')+'</option>').join('')+'</select></div>'
    +'<div class="cfg-item"><label>Commission %</label><input type="number" value="'+cfg.commission+'" step="0.1" onchange="updateCfg(\'commission\',this.value)"></div>'
    +'<div class="cfg-item"><label>GST %</label><input type="number" value="'+cfg.tax+'" step="0.5" onchange="updateCfg(\'tax\',this.value)"></div>'
    +'<div class="cfg-item"><label>Direct Exp %</label><input type="number" value="'+cfg.directExp+'" step="0.01" onchange="updateCfg(\'directExp\',this.value)"></div>'
    +'<div class="cfg-item"><label>Labour %</label><input type="number" value="'+cfg.labour+'" step="0.01" onchange="updateCfg(\'labour\',this.value)"></div>'
    +'<div class="cfg-item"><label>Logistics %</label><input type="number" value="'+cfg.logistics+'" step="0.01" onchange="updateCfg(\'logistics\',this.value)"></div>'
    +'</div>'
    +'<div style="border-top:1px solid var(--border);margin:14px 0 12px"></div>'
    +'<div style="font-size:11px;font-weight:700;color:var(--green);letter-spacing:.05em;text-transform:uppercase;margin-bottom:10px">Portal-Level Spends (auto-split by net sales share · overridden if SKU-level value entered)</div>'
    +'<div class="cfg-row">'
    +'<div class="cfg-item"><label>Total Ads (₹)</label><input type="number" id="pt-ads" value="'+(pt.ads||'')+'" placeholder="0" oninput="updatePT(\'ads\',this.value)"></div>'
    +'<div class="cfg-item"><label>Total Visibility (₹)</label><input type="number" id="pt-vis" value="'+(pt.vis||'')+'" placeholder="0" oninput="updatePT(\'vis\',this.value)"></div>'
    +'<div class="cfg-item"><label>Total Promos (₹)</label><input type="number" id="pt-promos" value="'+(pt.promos||'')+'" placeholder="0" oninput="updatePT(\'promos\',this.value)"></div>'
    +'<div class="cfg-item"><label>Split Basis</label><div style="display:flex;gap:0;border:1.5px solid var(--border);border-radius:6px;overflow:hidden;width:fit-content">'
    +'<button id="split-ns" onclick="updatePT(\'splitBy\',\'netSales\')" style="padding:6px 12px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+((!pt.splitBy||pt.splitBy==='netSales')?'var(--green)':'#fff')+';color:'+((!pt.splitBy||pt.splitBy==='netSales')?'#fff':'var(--tx3)')+'">Net Sales</button>'
    +'<button id="split-qty" onclick="updatePT(\'splitBy\',\'qty\')" style="padding:6px 12px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+(pt.splitBy==='qty'?'var(--green)':'#fff')+';color:'+(pt.splitBy==='qty'?'#fff':'var(--tx3)')+'">Qty Sold</button>'
    +'</div></div>'
    +'<div class="cfg-item" style="justify-content:flex-end"><label>Import from Sheet</label>'
    +'<button class="btn btn-blue btn-sm" onclick="importFromSheet()">📥 Import GMV Data</button></div>'
    +'</div></div>';

  const regTbl = '<div class="card tcard mb20">'
    +'<div class="thead-row"><div class="thead-title">Regular SKUs · '+pLabel(S.portal)+'</div>'
    +'<div class="flex gap8"><button class="btn btn-outline btn-sm" onclick="addReg()">+ Add Row</button><button class="btn btn-outline btn-sm" onclick="addCustomReg()" style="border-color:#4C94D0;color:#4C94D0">+ Custom SKU</button></div></div>'
    +'<div class="twrap"><table id="reg-tbl"><thead><tr>'
    +'<th style="min-width:220px">SKU</th>'
    +'<th class="r" style="min-width:105px">GMV (₹)</th>'
    +'<th class="r" style="min-width:110px">Gross Sales</th>'
    +'<th class="r" style="min-width:110px">Net Sales</th>'
    +'<th class="r" style="min-width:60px">Qty</th>'
    +'<th class="r" style="min-width:75px">Cost/U</th>'
    +'<th class="r" style="min-width:105px">COGS</th>'
    +'<th class="r" style="min-width:100px">Dir Exp</th>'
    +'<th class="r" style="min-width:110px">Gr Margin</th>'
    +'<th class="r" style="min-width:100px">Labour</th>'
    +'<th class="r" style="min-width:105px">Logistics</th>'
    +'<th class="r" style="min-width:110px">CM1 ₹</th>'
    +'<th class="r" style="min-width:65px">CM1%</th>'
    +'<th class="r" style="min-width:105px">Promos</th>'
    +'<th class="r" style="min-width:105px">Ads</th>'
    +'<th class="r" style="min-width:105px">Visibility</th>'
    +'<th class="r" style="min-width:110px">CM2 ₹</th>'
    +'<th class="r" style="min-width:65px">CM2%</th>'
    +'<th style="min-width:24px"></th></tr></thead>'
    +'<tbody id="reg-body">'+(regRows||emptyRow(19,'Click + Add Row or Prefill All'))+'</tbody>'
    +'<tfoot id="reg-foot"></tfoot>'
    +'</table></div></div>';

  const nlcTbl = !isIM ? '' :
    '<div class="card tcard mb20 nlc-section">'
    +'<div class="thead-row"><div class="thead-title">NLC Products <span class="ntag">Instamart only</span></div>'
    +'<div class="flex gap8"><button class="btn btn-outline btn-sm" onclick="addNlc()">+ Add Row</button></div></div>'
    +'<p style="padding:2px 18px 6px;font-size:11px;color:var(--tx3)">GMV = reference only. <strong>Gross Sales = NLC Price × Qty</strong>. No commission deducted.</p>'
    +'<div style="padding:10px 18px 14px;border-bottom:1px solid var(--border);display:flex;gap:20px;align-items:flex-end;flex-wrap:wrap">'
    +'<div style="font-size:11px;font-weight:700;color:var(--green);text-transform:uppercase;letter-spacing:.05em;width:100%;margin-bottom:4px">NLC Portal-Level Spends (auto-split by '+((ES.portalTotals.splitBy||'netSales')==='qty'?'Qty Sold':'Net Sales')+' share)</div>'
    +'<div class="cfg-item"><label>NLC Ads (₹)</label><input type="number" value="'+(ES.nlcTotals.ads||'')+'" placeholder="0" oninput="updateNLCT(\'ads\',this.value)"></div>'
    +'<div class="cfg-item"><label>NLC Visibility (₹)</label><input type="number" value="'+(ES.nlcTotals.vis||'')+'" placeholder="0" oninput="updateNLCT(\'vis\',this.value)"></div>'
    +'<div class="cfg-item"><label>NLC Promos (₹)</label><input type="number" value="'+(ES.nlcTotals.promos||'')+'" placeholder="0" oninput="updateNLCT(\'promos\',this.value)"></div>'
    +'</div>'
    +'<div class="twrap"><table id="nlc-tbl"><thead><tr>'
    +'<th style="min-width:220px">SKU</th>'
    +'<th class="r" style="min-width:105px">GMV (ref)</th>'
    +'<th class="r" style="min-width:100px">NLC Price</th>'
    +'<th class="r" style="min-width:60px">Qty</th>'
    +'<th class="r" style="min-width:110px">Gross Sales</th>'
    +'<th class="r" style="min-width:110px">Net Sales</th>'
    +'<th class="r" style="min-width:80px">Cost/Unit</th>'
    +'<th class="r" style="min-width:105px">COGS</th>'
    +'<th class="r" style="min-width:100px">Dir Exp</th>'
    +'<th class="r" style="min-width:110px">Gr Margin</th>'
    +'<th class="r" style="min-width:100px">Labour</th>'
    +'<th class="r" style="min-width:105px">Logistics</th>'
    +'<th class="r" style="min-width:110px">CM1 ₹</th>'
    +'<th class="r" style="min-width:65px">CM1%</th>'
    +'<th class="r" style="min-width:105px">Promos</th>'
    +'<th class="r" style="min-width:105px">Ads</th>'
    +'<th class="r" style="min-width:105px">Visibility</th>'
    +'<th class="r" style="min-width:110px">CM2 ₹</th>'
    +'<th class="r" style="min-width:65px">CM2%</th>'
    +'<th style="min-width:24px"></th></tr></thead>'
    +'<tbody id="nlc-body">'+(nlcHtml||emptyRow(20,'Click + Add Row or Prefill All NLC SKUs'))+'</tbody>'
    +'<tfoot id="nlc-foot"></tfoot>'
    +'</table></div></div>';

  // Combined total card (regular + NLC)
  const combinedCard = !isIM ? '' : '<div id="entry-combined-total"></div>';

  const actions = '<div style="display:flex;justify-content:flex-end;gap:10px;margin-top:4px">'
    +'<button class="btn btn-outline" onclick="go(\'dashboard\')">Cancel</button>'
    +'<button class="btn btn-primary" onclick="saveEntry()">💾 Save Month Data</button></div>';

  const status = ES.saved
    ? '<span style="font-size:12px;font-weight:600;color:var(--green);background:#E3F5EE;border-radius:6px;padding:4px 10px">Editing saved data · '+ES.month+' · no re-import needed</span>'
    : '<span style="font-size:12px;font-weight:600;color:#9A5B00;background:#FFF4E5;border-radius:6px;padding:4px 10px">New month · '+ES.month+' · import or add SKUs</span>';
  return '<div class="ph"><div><div class="ph-title">Enter Data</div><div class="ph-sub">'+pLabel(S.portal)+' · '+ES.month+'</div></div><div class="ph-right" style="gap:8px">'+status+pBadge(S.portal)+'</div></div>'
    +(isIM&&typeof rcNlcWarn==='function'?rcNlcWarn(ES.month):'')+cfgPart+regTbl+nlcTbl+(combinedCard||'')+actions
    +'<script>try{refreshRegFoot();'+(isIM?'refreshNlcFoot();':'')+'if(typeof refreshCombinedTotal==="function")refreshCombinedTotal();}catch(e){}</script>';
}

function regRow(sku,i,cfg){
  const pt=ES.portalTotals;
  const splitBy = pt.splitBy || 'netSales';
  const allRaw=ES.skus.map(s=>calcSKU(s,cfg,false,0,0,0));
  const totalWeight = splitBy==='qty'
    ? allRaw.reduce((a,c)=>a+(c.qty||0),0)
    : allRaw.reduce((a,c)=>a+(c.netSales||0),0);
  const myWeight = splitBy==='qty' ? (allRaw[i]?.qty||0) : (allRaw[i]?.netSales||0);
  const share = totalWeight>0 ? myWeight/totalWeight : 0;
  const adsAlloc   =blankOrUndef(sku.ads)       ? (+pt.ads   ||0)*share : 0;
  const visAlloc   =blankOrUndef(sku.visibility)? (+pt.vis   ||0)*share : 0;
  const proAlloc   =blankOrUndef(sku.promos)    ? (+pt.promos||0)*share : 0;
  const c=calcSKU(sku,cfg,false,adsAlloc,visAlloc,proAlloc);

  // Name field — custom = free text input, regular = dropdown
  let nameHtml;
  if(sku.custom){
    nameHtml='<div style="display:flex;flex-direction:column;gap:3px">'
      +'<span style="font-size:9px;font-weight:700;color:#4C94D0;text-transform:uppercase;letter-spacing:.05em">Custom SKU</span>'
      +'<input type="text" style="width:200px" placeholder="Enter SKU name" value="'+(sku.name||'')+'" oninput="updateReg('+i+',\'name\',this.value)">'
      +'</div>';
  } else {
    const nameInList=(PORTAL_SKUS[S.portal]||[]).includes(sku.name);
    const opts=['<option value="">-- Select SKU --</option>',...(PORTAL_SKUS[S.portal]||[]).map(n=>'<option value="'+n+'"'+(n===sku.name?' selected':'')+'>'+n+'</option>')].join('');
    nameHtml=nameInList||!sku.name
      ?'<select style="width:220px" onchange="updateReg('+i+',\'name\',this.value)">'+opts+'</select>'
      :'<select style="width:220px" onchange="updateReg('+i+',\'name\',this.value)"><option value="'+sku.name+'" selected>'+sku.name+'</option>'+opts+'</select>';
  }

  const fro = v => v>0?'₹'+fmt(v):'—';
  const rowStyle=sku.custom?'style="background:#F0F7FF"':'';
  // Both custom and regular SKUs use portal allocation when blank
  const promosPlaceholder = proAlloc>0?Math.round(proAlloc):'0';
  const adsPlaceholder    = adsAlloc>0?Math.round(adsAlloc):'0';
  const visPlaceholder    = visAlloc>0?Math.round(visAlloc):'0';

  const es='style="background:#EFF6FF;border-color:#4C94D044"';
  return '<tr class="erow" data-ri="'+i+'" '+rowStyle+'>'
    +'<td>'+nameHtml+'</td>'
    +'<td><input type="number" value="'+(sku.gmv||'')+'" placeholder="0" oninput="updateReg('+i+',\'gmv\',this.value)"></td>'
    +(sku.custom
      ?'<td><input type="number" value="'+(sku.c_gross||'')+'" placeholder="0" '+es+' oninput="updateReg('+i+',\'c_gross\',this.value)"></td>'
       +'<td><input type="number" value="'+(sku.c_net||'')+'" placeholder="0" '+es+' oninput="updateReg('+i+',\'c_net\',this.value)"></td>'
      :'<td><input class="ro" type="text" value="'+fro(c.grossSales)+'" readonly></td>'
       +'<td><input class="ro" type="text" value="'+fro(c.netSales)+'" readonly></td>'
    )
    +'<td><input type="number" value="'+(sku.qty||'')+'" placeholder="0" oninput="updateReg('+i+',\'qty\',this.value)"></td>'
    +'<td><input type="number" value="'+(sku.cost||'')+'" placeholder="0.00" step="0.01" oninput="updateReg('+i+',\'cost\',this.value)"></td>'
    +'<td><input class="ro" type="text" value="'+fro(c.cogs)+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+fro(c.directExp)+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.grossMargin):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.labour):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.logistics):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.cm1):'—')+'" readonly></td>'
    +'<td><input class="ro '+pc(c.cm1Pct)+'" type="text" value="'+(c.netSales>0?fmtPct(c.cm1Pct):'—')+'" readonly></td>'
    +'<td><input type="number" value="'+(sku.promos||'')+'" placeholder="'+promosPlaceholder+'" oninput="updateReg('+i+',\'promos\',this.value)"></td>'
    +'<td><input type="number" value="'+(sku.ads||'')+'" placeholder="'+adsPlaceholder+'" oninput="updateReg('+i+',\'ads\',this.value)"></td>'
    +'<td><input type="number" value="'+(sku.visibility||'')+'" placeholder="'+visPlaceholder+'" oninput="updateReg('+i+',\'visibility\',this.value)"></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.cm2):'—')+'" readonly></td>'
    +'<td><input class="ro '+pc(c.cm2Pct)+'" type="text" value="'+(c.netSales>0?fmtPct(c.cm2Pct):'—')+'" readonly></td>'
    +'<td><button class="delbtn" onclick="delReg('+i+')">✕</button></td></tr>';
}

function nlcRow(sku,i,cfg){
  const pt=ES.portalTotals;
  const splitBy=pt.splitBy||'netSales';
  // NLC allocation — use nlcSkus array for weight
  const allRaw=ES.nlcSkus.map(s=>calcSKU(s,cfg,true,0,0,0));
  const totalWeight=splitBy==='qty'?allRaw.reduce((a,c)=>a+(c.qty||0),0):allRaw.reduce((a,c)=>a+(c.netSales||0),0);
  const myWeight=splitBy==='qty'?(allRaw[i]?.qty||0):(allRaw[i]?.netSales||0);
  const share=totalWeight>0?myWeight/totalWeight:0;
  const adsAlloc   =blankOrUndef(sku.ads)       ? (+ES.nlcTotals.ads||0)*share : 0;
  const visAlloc   =blankOrUndef(sku.visibility)? (+ES.nlcTotals.vis||0)*share : 0;
  const proAlloc   =blankOrUndef(sku.promos)    ? (+ES.nlcTotals.promos||0)*share : 0;
  const c=calcSKU(sku,cfg,true,adsAlloc,visAlloc,proAlloc);
  const opts=['<option value="">-- Select NLC SKU --</option>',...NLC_SKUS.map(n=>'<option value="'+n+'"'+(n===sku.name?' selected':'')+'>'+n+'</option>')].join('');
  // If name not in NLC_SKUS list (imported), add it as a selected option
  const nameInList=NLC_SKUS.includes(sku.name);
  const selectHtml=nameInList
    ?'<select style="width:220px" onchange="updateNlc('+i+',\'name\',this.value)">'+opts+'</select>'
    :'<select style="width:220px" onchange="updateNlc('+i+',\'name\',this.value)"><option value="'+sku.name+'" selected>'+sku.name+'</option>'+opts+'</select>';
  return '<tr class="erow" data-ni="'+i+'" style="background:#F5F9FF">'
    +'<td>'+selectHtml+'</td>'
    +'<td><input type="number" value="'+(sku.gmv||'')+'" placeholder="ref only" oninput="updateNlc('+i+',\'gmv\',this.value)"></td>'
    +'<td><input type="number" value="'+(sku.nlc_price||'')+'" placeholder="NLC price" step="0.01" oninput="updateNlc('+i+',\'nlc_price\',this.value)"></td>'
    +'<td><input type="number" value="'+(sku.qty||'')+'" placeholder="0" oninput="updateNlc('+i+',\'qty\',this.value)"></td>'
    +'<td><input class="ro" type="text" value="'+(c.grossSales>0?'₹'+fmt(c.grossSales):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.netSales):'—')+'" readonly></td>'
    +'<td><input type="number" value="'+(sku.cost||'')+'" placeholder="0.00" step="0.01" oninput="updateNlc('+i+',\'cost\',this.value)"></td>'
    +'<td><input class="ro" type="text" value="'+(c.cogs>0?'₹'+fmt(c.cogs):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.directExp):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.grossMargin):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.labour):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.logistics):'—')+'" readonly></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.cm1):'—')+'" readonly></td>'
    +'<td><input class="ro '+pc(c.cm1Pct)+'" type="text" value="'+(c.netSales>0?fmtPct(c.cm1Pct):'—')+'" readonly></td>'
    +'<td><input type="number" value="'+(sku.promos||'')+'" placeholder="'+(proAlloc>0?Math.round(proAlloc):'0')+'" oninput="updateNlc('+i+',\'promos\',this.value)"></td>'
    +'<td><input type="number" value="'+(sku.ads||'')+'" placeholder="'+(adsAlloc>0?Math.round(adsAlloc):'0')+'" oninput="updateNlc('+i+',\'ads\',this.value)"></td>'
    +'<td><input type="number" value="'+(sku.visibility||'')+'" placeholder="'+(visAlloc>0?Math.round(visAlloc):'0')+'" oninput="updateNlc('+i+',\'visibility\',this.value)"></td>'
    +'<td><input class="ro" type="text" value="'+(c.netSales>0?'₹'+fmt(c.cm2):'—')+'" readonly></td>'
    +'<td><input class="ro '+pc(c.cm2Pct)+'" type="text" value="'+(c.netSales>0?fmtPct(c.cm2Pct):'—')+'" readonly></td>'
    +'<td><button class="delbtn" onclick="delNlc('+i+')">✕</button></td></tr>';
}

function refreshReg(){ 
  const b=document.getElementById('reg-body'); if(!b)return; 
  const cfg=S.config[S.portal]; 
  b.innerHTML=ES.skus.length?ES.skus.map((s,i)=>regRow(s,i,cfg)).join(''):emptyRow(19,'Click + Add Row'); 
  refreshRegFoot(); 
  refreshCombinedTotal(); 
}

function refreshRegFoot(){
  const foot=document.getElementById('reg-foot'); if(!foot)return;
  const cfg=S.config[S.portal];
  const pt=ES.portalTotals;
  const t=totals(ES.skus,[],cfg,pt,null);
  if(!t||t.gmv===0){foot.innerHTML='';refreshCombinedTotal();return;}
  foot.innerHTML='<tr class="gt">'
    +'<td>Grand Total</td>'
    +'<td class="r">₹'+fmt(t.gmv)+'</td>'
    +'<td class="r">₹'+fmt(t.grossSales)+'</td>'
    +'<td class="r">₹'+fmt(t.netSales)+'</td>'
    +'<td class="r">'+fmt(t.qty)+'</td>'
    +'<td class="r">—</td>'
    +'<td class="r">₹'+fmt(t.cogs)+'</td>'
    +'<td class="r">₹'+fmt(t.directExp)+'</td>'
    +'<td class="r">₹'+fmt(t.grossMargin)+'</td>'
    +'<td class="r">₹'+fmt(t.labour)+'</td>'
    +'<td class="r">₹'+fmt(t.logistics)+'</td>'
    +'<td class="r">₹'+fmt(t.cm1)+'</td>'
    +'<td class="r"><span class="pill '+pc(t.cm1Pct)+'">'+fmtPct(t.cm1Pct)+'</span></td>'
    +'<td class="r">₹'+fmt(t.promos)+'</td>'
    +'<td class="r">₹'+fmt(t.ads)+'</td>'
    +'<td class="r">₹'+fmt(t.vis)+'</td>'
    +'<td class="r">₹'+fmt(t.cm2)+'</td>'
    +'<td class="r"><span class="pill '+pc(t.cm2Pct)+'">'+fmtPct(t.cm2Pct)+'</span></td>'
    +'<td></td></tr>';
  refreshCombinedTotal();
}
function refreshNlc(){ const b=document.getElementById('nlc-body'); if(!b)return; const cfg=S.config[S.portal]; b.innerHTML=ES.nlcSkus.length?ES.nlcSkus.map((s,i)=>nlcRow(s,i,cfg)).join(''):emptyRow(20,'Click + Add Row'); refreshNlcFoot(); refreshCombinedTotal(); }

function refreshNlcFoot(){
  const foot=document.getElementById('nlc-foot'); if(!foot)return;
  const cfg=S.config[S.portal];
  const t=totals([],ES.nlcSkus,cfg,ES.portalTotals,ES.nlcTotals);
  if(!t||t.grossSales===0){foot.innerHTML='';refreshCombinedTotal();return;}
  foot.innerHTML='<tr class="gt" style="background:#E8F0FF">'
    +'<td>NLC Total</td>'
    +'<td class="r">₹'+fmt(t.gmv)+'</td>'
    +'<td class="r">—</td>'
    +'<td class="r">'+fmt(t.qty)+'</td>'
    +'<td class="r">₹'+fmt(t.grossSales)+'</td>'
    +'<td class="r">₹'+fmt(t.netSales)+'</td>'
    +'<td class="r">—</td>'
    +'<td class="r">₹'+fmt(t.cogs)+'</td>'
    +'<td class="r">₹'+fmt(t.directExp)+'</td>'
    +'<td class="r">₹'+fmt(t.grossMargin)+'</td>'
    +'<td class="r">₹'+fmt(t.labour)+'</td>'
    +'<td class="r">₹'+fmt(t.logistics)+'</td>'
    +'<td class="r">₹'+fmt(t.cm1)+'</td>'
    +'<td class="r"><span class="pill '+pc(t.cm1Pct)+'">'+fmtPct(t.cm1Pct)+'</span></td>'
    +'<td class="r">'+(t.promos>0?'₹'+fmt(t.promos):'0')+'</td>'
    +'<td class="r">'+(t.ads>0?'₹'+fmt(t.ads):'0')+'</td>'
    +'<td class="r">'+(t.vis>0?'₹'+fmt(t.vis):'0')+'</td>'
    +'<td class="r">₹'+fmt(t.cm2)+'</td>'
    +'<td class="r"><span class="pill '+pc(t.cm2Pct)+'">'+fmtPct(t.cm2Pct)+'</span></td>'
    +'<td></td></tr>';
  refreshCombinedTotal();
}

function refreshCombinedTotal(){
  const el=document.getElementById('entry-combined-total'); if(!el)return;
  const cfg=S.config[S.portal];
  // Read directly from input fields to avoid any stale ES.portalTotals state
  const ptPromos = parseFloat(document.getElementById('pt-promos')?.value||'0') || (+ES.portalTotals.promos||0);
  const ptAds    = parseFloat(document.getElementById('pt-ads')?.value||'0')    || (+ES.portalTotals.ads   ||0);
  const ptVis    = parseFloat(document.getElementById('pt-vis')?.value||'0')    || (+ES.portalTotals.vis   ||0);
  const pt = Object.assign({}, ES.portalTotals, {promos:ptPromos, ads:ptAds, vis:ptVis});

  // Compute reg and nlc independently — each group uses its own portal totals
  const reg=totals(ES.skus,   [], cfg, pt,             null);
  const nlc=totals([], ES.nlcSkus, cfg, pt, ES.nlcTotals);

  const gmv      = reg.gmv      + nlc.gmv;
  const netSales = reg.netSales + nlc.netSales;
  const cm1      = reg.cm1      + nlc.cm1;

  // Promos: regular + NLC
  const promos   = reg.promos + nlc.promos;

  // Ads + Visibility: both groups
  const ads      = reg.ads + nlc.ads;
  const vis      = reg.vis + nlc.vis;

  const cm2      = cm1 - promos - ads - vis;
  const cm1Pct   = netSales > 0 ? cm1/netSales*100 : 0;
  const cm2Pct   = netSales > 0 ? cm2/netSales*100 : 0;

  if(!gmv){el.innerHTML='';return;}
  el.innerHTML='<div class="card mb20" style="border:2px solid var(--green)">'
    +'<div style="padding:14px 18px;font-size:13px;font-weight:700;color:var(--green);border-bottom:1px solid var(--border)">Combined Total (Regular + NLC)</div>'
    +'<div style="padding:12px 18px;display:flex;gap:28px;flex-wrap:wrap">'
    +'<div><div style="font-size:10px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:.04em">Total GMV</div><div style="font-size:16px;font-weight:700">₹'+fmt(gmv)+'</div></div>'
    +'<div><div style="font-size:10px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:.04em">Net Sales</div><div style="font-size:16px;font-weight:700">₹'+fmt(netSales)+'</div></div>'
    +'<div><div style="font-size:10px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:.04em">CM1 ₹</div><div style="font-size:16px;font-weight:700;color:var(--blue)">₹'+fmt(cm1)+'</div></div>'
    +'<div><div style="font-size:10px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:.04em">CM1%</div><div style="font-size:16px;font-weight:700;color:var(--blue)">'+fmtPct(cm1Pct)+'</div></div>'
    +'<div><div style="font-size:10px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:.04em">Promos (Reg+NLC)</div><div style="font-size:16px;font-weight:700;color:var(--warn)">₹'+fmt(promos)+'</div></div>'
    +'<div><div style="font-size:10px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:.04em">Ads+Vis (Reg+NLC)</div><div style="font-size:16px;font-weight:700;color:var(--warn)">₹'+fmt(ads+vis)+'</div></div>'
    +'<div><div style="font-size:10px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:.04em">CM2 ₹</div><div style="font-size:16px;font-weight:700;color:'+(cm2>=0?'var(--pos)':'var(--neg)')+'">₹'+fmt(cm2)+'</div></div>'
    +'<div><div style="font-size:10px;color:var(--tx3);font-weight:700;text-transform:uppercase;letter-spacing:.04em">CM2%</div><div style="font-size:16px;font-weight:700;color:'+(cm2Pct>=0?'var(--pos)':'var(--neg)')+'">'+fmtPct(cm2Pct)+'</div></div>'
    +'</div></div>';
}

function updateReg(i,f,v){
  ES.skus[i][f]=v;
  if(ES.skus[i].custom) _refreshCustomRow(i);
  else _refreshRegRow(i);
}

function _refreshCustomRow(i){
  const sku=ES.skus[i];
  const cfg=S.config[S.portal];
  const pt=ES.portalTotals;
  const splitBy=pt.splitBy||'netSales';
  const allRaw=ES.skus.map(s=>calcSKU(s,cfg,false,0,0,0));
  const totalWeight=splitBy==='qty'?allRaw.reduce((a,c)=>a+(c.qty||0),0):allRaw.reduce((a,c)=>a+(c.netSales||0),0);
  const myWeight=splitBy==='qty'?(allRaw[i]?.qty||0):(allRaw[i]?.netSales||0);
  const share=totalWeight>0?myWeight/totalWeight:0;
  const adsAlloc  =blankOrUndef(sku.ads)       ? (+pt.ads   ||0)*share : 0;
  const visAlloc  =blankOrUndef(sku.visibility)? (+pt.vis   ||0)*share : 0;
  const proAlloc  =blankOrUndef(sku.promos)    ? (+pt.promos||0)*share : 0;
  const c=calcSKU(sku,cfg,false,adsAlloc,visAlloc,proAlloc);
  const row=document.querySelector('[data-ri="'+i+'"]'); if(!row)return;
  const ros=row.querySelectorAll('input.ro');
  // custom ro order: cogs(0), directExp(1), grossMargin(2), labour(3), logistics(4), cm1(5), cm1%(6), cm2(7), cm2%(8)
  // (grossSales and netSales are editable number inputs, not ro)
  const fv=v=>v>0?'₹'+fmt(v):'—';
  if(ros[0])ros[0].value=fv(c.cogs);
  if(ros[1])ros[1].value=fv(c.directExp);
  if(ros[2])ros[2].value=c.netSales>0?'₹'+fmt(c.grossMargin):'—';
  if(ros[3])ros[3].value=c.netSales>0?'₹'+fmt(c.labour):'—';
  if(ros[4])ros[4].value=c.netSales>0?'₹'+fmt(c.logistics):'—';
  if(ros[5])ros[5].value=c.netSales>0?'₹'+fmt(c.cm1):'—';
  if(ros[6]){ros[6].value=c.netSales>0?fmtPct(c.cm1Pct):'—';ros[6].className='ro '+pc(c.cm1Pct);}
  if(ros[7])ros[7].value=c.netSales>0?'₹'+fmt(c.cm2):'—';
  if(ros[8]){ros[8].value=c.netSales>0?fmtPct(c.cm2Pct):'—';ros[8].className='ro '+pc(c.cm2Pct);}
  refreshRegFoot();
}
function updateNlc(i,f,v){ ES.nlcSkus[i][f]=v; _refreshNlcRow(i); }

function _refreshRegRow(i){
  const pt=ES.portalTotals;
  const splitBy=pt.splitBy||'netSales';
  const allRaw=ES.skus.map(s=>calcSKU(s,S.config[S.portal],false,0,0,0));
  const totalWeight=splitBy==='qty'?allRaw.reduce((a,c)=>a+(c.qty||0),0):allRaw.reduce((a,c)=>a+(c.netSales||0),0);
  const myWeight=splitBy==='qty'?(allRaw[i]?.qty||0):(allRaw[i]?.netSales||0);
  const share=totalWeight>0?myWeight/totalWeight:0;
  const sku=ES.skus[i];
  const adsAlloc   =blankOrUndef(sku.ads)       ? (+pt.ads   ||0)*share : 0;
  const visAlloc   =blankOrUndef(sku.visibility)? (+pt.vis   ||0)*share : 0;
  const proAlloc   =blankOrUndef(sku.promos)    ? (+pt.promos||0)*share : 0;
  const c=calcSKU(sku,S.config[S.portal],false,adsAlloc,visAlloc,proAlloc);
  const row=document.querySelector('[data-ri="'+i+'"]'); if(!row)return;
  const ros=row.querySelectorAll('input.ro');
  // order: grossSales, netSales, cogs, directExp, grossMargin, labour, logistics, cm1₹, cm1%, cm2₹, cm2%
  const f=v=>v>0?'₹'+fmt(v):'—';
  if(ros[0])ros[0].value=f(c.grossSales);
  if(ros[1])ros[1].value=f(c.netSales);
  if(ros[2])ros[2].value=f(c.cogs);
  if(ros[3])ros[3].value=f(c.directExp);
  if(ros[4])ros[4].value=f(c.grossMargin);
  if(ros[5])ros[5].value=f(c.labour);
  if(ros[6])ros[6].value=f(c.logistics);
  if(ros[7])ros[7].value=f(c.cm1);
  if(ros[8]){ros[8].value=c.netSales>0?fmtPct(c.cm1Pct):'—';ros[8].className='ro '+pc(c.cm1Pct);}
  if(ros[9])ros[9].value=f(c.cm2);
  if(ros[10]){ros[10].value=c.netSales>0?fmtPct(c.cm2Pct):'—';ros[10].className='ro '+pc(c.cm2Pct);}
}
function _refreshNlcRow(i){
  const c=calcSKU(ES.nlcSkus[i],S.config[S.portal],true);
  const row=document.querySelector('[data-ni="'+i+'"]'); if(!row)return;
  const ros=row.querySelectorAll('input.ro');
  if(ros[0])ros[0].value='₹'+fmt(c.netOfTax);
  if(ros[1]){ros[1].value=fmtPct(c.cm1Pct);ros[1].className='ro '+pc(c.cm1Pct);}
  if(ros[2]){ros[2].value=fmtPct(c.cm2Pct);ros[2].className='ro '+pc(c.cm2Pct);}
}

function updateCfg(f,v){ S.config[S.portal][f]=parseFloat(v)||0; refreshReg(); refreshNlc(); }
function updatePT(f,v){ 
  ES.portalTotals[f] = f==='splitBy' ? v : (parseFloat(v)||0); 
  if(f==='splitBy'){
    const nsBtn=document.getElementById('split-ns');
    const qtyBtn=document.getElementById('split-qty');
    if(nsBtn&&qtyBtn){
      nsBtn.style.background = v==='netSales'?'var(--green)':'#fff';
      nsBtn.style.color      = v==='netSales'?'#fff':'var(--tx3)';
      qtyBtn.style.background= v==='qty'?'var(--green)':'#fff';
      qtyBtn.style.color     = v==='qty'?'#fff':'var(--tx3)';
    }
  }
  refreshReg(); refreshRegFoot(); 
}
function updateNLCT(f,v){ ES.nlcTotals[f]=parseFloat(v)||0; refreshNlc(); }
function addReg()    { ES.skus.push(blankSku());    refreshReg(); }
function addCustomReg() { ES.skus.push(blankCustomSku()); refreshReg(); }
function addNlc()    { ES.nlcSkus.push(blankNlc()); refreshNlc(); }
function delReg(i)   { ES.skus.splice(i,1);    refreshReg(); }
function delNlc(i)   { ES.nlcSkus.splice(i,1); refreshNlc(); }
function prefillReg(){ const ex=new Set(ES.skus.map(s=>s.name)); (PORTAL_SKUS[S.portal]||[]).forEach(n=>{ if(!ex.has(n))ES.skus.push(blankSku(n)); }); refreshReg(); }
function prefillNlc(){ const ex=new Set(ES.nlcSkus.map(s=>s.name)); NLC_SKUS.forEach(n=>{ if(!ex.has(n))ES.nlcSkus.push(blankNlc(n)); }); refreshNlc(); }

const SHEET_IMPORT_URL = 'https://script.google.com/macros/s/AKfycbzZWmiZk9RCmg6RTqqgObYjzMn545VGHorUQg66yHo1R-f9NbpDqyjBqRXlnJWpLHU-/exec';

async function importFromSheet() {
  const month = document.getElementById('es-month')?.value || ES.month;
  if (!SHEET_IMPORT_URL) { toast('Set SHEET_IMPORT_URL in app.js first','err'); return; }
  if (!month) { toast('Select a month first','err'); return; }
  const portalMap = { blinkit:'Blinkit', zepto:'Zepto', instamart:'Instamart' };
  const portalLabel = portalMap[S.portal] || S.portal;
  try {
    toast('Importing…');
    const url = SHEET_IMPORT_URL + '?month=' + encodeURIComponent(month) + '&portal=' + encodeURIComponent(portalLabel);
    const res = await fetch(url);
    const rows = await res.json(); // [{name, gmv, qty, cost}]
    if (!rows || !rows.length) { toast('No data found for '+portalLabel+' · '+month,'err'); return; }
    // Always overwrite — clear existing before import
    ES.skus = []; ES.nlcSkus = [];
    const toTitleCase = s => s.replace(/\b\w/g, c => c.toUpperCase());
    rows.forEach(r => {
      r.name = toTitleCase(r.name);
      const isNLC = r.nlc_price > 0;
      const targetArr = isNLC ? ES.nlcSkus : ES.skus;
      const existing = targetArr.find(s => s.name === r.name);
      if (existing) {
        existing.gmv        = r.gmv        || existing.gmv;
        existing.qty        = r.qty        || existing.qty;
        existing.cost       = r.cost       || existing.cost;
        if (isNLC) existing.nlc_price = r.nlc_price;
        // Only set if explicitly non-zero in sheet; leave blank otherwise so portal allocation kicks in
        if (r.promos > 0) existing.promos = r.promos;
        if (r.ads > 0)              existing.ads        = r.ads;
        if (r.visibility > 0)       existing.visibility = r.visibility;
      } else {
        targetArr.push({
          name: r.name, gmv: r.gmv||'', qty: r.qty||'', cost: r.cost||'',
          nlc_price: r.nlc_price||'',
          promos: r.promos > 0 ? r.promos : '',
          ads: r.ads > 0 ? r.ads : '',
          visibility: r.visibility > 0 ? r.visibility : ''
        });
      }
    });
    refreshReg();
    refreshRegFoot();
    refreshNlc();
    toast('✅ Imported '+rows.length+' SKUs from sheet');
  } catch(e) {
    toast('Import failed: '+e.message,'err');
  }
}

function saveEntry(){
  const month=document.getElementById('es-month')?.value||ES.month;
  if(!month){toast('Select a month','err');return;}
  const normalizeSpend = s => { 
    const n = parseFloat(s); 
    return (!s && s!=='0') || n === 0 ? '' : n; 
  };
  const vs=ES.skus.filter(s=>s.name&&+s.gmv>0).map(s=>({
    ...s,
    promos: normalizeSpend(s.promos),
    ads: normalizeSpend(s.ads),
    visibility: normalizeSpend(s.visibility),
    custom: s.custom||false,
    c_gross: s.c_gross||'',
    c_net: s.c_net||'',
  }));
  const vn=ES.nlcSkus.filter(s=>s.name&&(+s.qty>0||+s.nlc_price>0)).map(s=>({
    ...s,
    promos: normalizeSpend(s.promos),
    ads: normalizeSpend(s.ads),
    visibility: normalizeSpend(s.visibility)
  }));
  if(!vs.length&&!vn.length){toast('Enter at least one SKU with data','err');return;}
  S.data[dKey(S.portal,month)]={skus:vs,nlcSkus:vn,portalTotals:JSON.parse(JSON.stringify(ES.portalTotals)),nlcTotals:JSON.parse(JSON.stringify(ES.nlcTotals)),config:JSON.parse(JSON.stringify(S.config[S.portal])),saved:new Date().toISOString()};
  toast('Saving…');
  save(dKey(S.portal,month)).then(res => {
    S.month=month;
    if(!res.ok){ console.error('CM2 save failed', res.err); toast('❌ Not saved: '+res.err,'err'); alert('NOT SAVED to server\n\n'+res.err+'\n\nYour entries are still on screen. Fix the backend and click Save again.'); return; }
    ES._key = null;
    toast('✅ '+pLabel(S.portal)+' · '+month+' saved'+(res.unverified?' (could not verify)':''));
    go('dashboard');
  });
}

// ── COMBINED ──────────────────────────────────────────
function viewCombined(){
  const allM=[...new Set(['blinkit','zepto','instamart'].flatMap(p=>monthsFor(p)))].sort((a,b)=>MONTHS.indexOf(a)-MONTHS.indexOf(b));
  if(!allM.length)return '<div class="ph"><div><div class="ph-title">Combined View</div></div></div><div class="card empty"><div class="eicon">🔀</div><p>No data yet.</p></div>';
  const portals=['blinkit','zepto','instamart'];
  const mode=S.combineMode||'single';
  const modeToggle='<div style="display:flex;gap:0;border:1.5px solid var(--border);border-radius:6px;overflow:hidden">'
    +'<button onclick="S.combineMode=\'single\';render()" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+(mode==='single'?'var(--green)':'#fff')+';color:'+(mode==='single'?'#fff':'var(--tx3)')+'">Single Month</button>'
    +'<button onclick="S.combineMode=\'range\';render()" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+(mode==='range'?'var(--green)':'#fff')+';color:'+(mode==='range'?'#fff':'var(--tx3)')+'">Month Range</button>'
    +'</div>';
  let selMonths=[],headerSub='',periodLabel='';
  if(mode==='single'){
    const sel=(S.month&&allM.includes(S.month))?S.month:allM[allM.length-1];
    S.month=sel; selMonths=[sel]; periodLabel=sel;
    const msel='<select class="msel" onchange="S.month=this.value;render()">'+allM.map(m=>'<option value="'+m+'"'+(m===sel?' selected':'')+'>'+m+'</option>').join('')+'</select>';
    headerSub='<div class="ph-right" style="gap:8px"><span class="pbadge combined">🔀 All Portals</span>'+modeToggle+' '+msel+'<button class="btn btn-outline btn-sm" onclick="exportCombinedRange()" style="background:#fff;border:1.5px solid var(--green);color:var(--green);font-weight:600;white-space:nowrap">📥 Export Excel</button>'+'</div>';
  } else {
    const from=S.combineFrom&&allM.includes(S.combineFrom)?S.combineFrom:allM[0];
    const to=S.combineTo&&allM.includes(S.combineTo)?S.combineTo:allM[allM.length-1];
    S.combineFrom=from; S.combineTo=to;
    selMonths=allM.slice(allM.indexOf(from),allM.indexOf(to)+1);
    periodLabel=from+' – '+to+' ('+selMonths.length+' months)';
    const fsel='<select class="msel" onchange="S.combineFrom=this.value;render()" style="width:130px">'+allM.map(m=>'<option value="'+m+'"'+(m===from?' selected':'')+'>'+m+'</option>').join('')+'</select>';
    const tsel='<select class="msel" onchange="S.combineTo=this.value;render()" style="width:130px">'+allM.map(m=>'<option value="'+m+'"'+(m===to?' selected':'')+'>'+m+'</option>').join('')+'</select>';
    headerSub='<div class="ph-right" style="gap:8px"><span class="pbadge combined">🔀 All Portals</span>'+modeToggle+'<span style="font-size:12px;color:var(--tx3)">From</span>'+fsel+'<span style="font-size:12px;color:var(--tx3)">To</span>'+tsel+'<button class="btn btn-outline btn-sm" onclick="exportCombinedRange()" style="background:#fff;border:1.5px solid var(--green);color:var(--green);font-weight:600;white-space:nowrap">📥 Export Excel</button>'+'</div>';
  }
  window.COMB_SEL=selMonths;
  const tMap={};
  portals.forEach(p=>{
    const acc={gmv:0,netSales:0,grossSales:0,grossMargin:0,cm1:0,cm2:0,promos:0,ads:0,vis:0,cogs:0,directExp:0,labour:0,logistics:0};
    selMonths.forEach(m=>{const e=S.data[dKey(p,m)];if(!e)return;const t=totals(e.skus,e.nlcSkus,e.config||S.config[p],e.portalTotals,e.nlcTotals);Object.keys(acc).forEach(k=>{if(t[k]!==undefined)acc[k]+=t[k];});});
    if(acc.gmv>0){acc.cm1Pct=acc.netSales>0?acc.cm1/acc.netSales*100:0;acc.cm2Pct=acc.netSales>0?acc.cm2/acc.netSales*100:0;tMap[p]=acc;}
  });
  const comb={gmv:0,netSales:0,grossMargin:0,cm1:0,cm2:0,promos:0,ads:0,vis:0,logistics:0};
  Object.values(tMap).forEach(t=>{comb.gmv+=t.gmv;comb.netSales+=t.netSales;comb.grossMargin+=t.grossMargin;comb.cm1+=t.cm1;comb.cm2+=t.cm2;comb.promos+=t.promos;comb.ads+=t.ads;comb.vis+=t.vis;});
  const cCM1=comb.netSales>0?comb.cm1/comb.netSales*100:0;
  const cCM2=comb.netSales>0?comb.cm2/comb.netSales*100:0;
  const cCM1gmv=comb.gmv>0?comb.cm1/comb.gmv*100:0;
  const cCM2gmv=comb.gmv>0?comb.cm2/comb.gmv*100:0;
  let imRegPromos=0,imRegNetSales=0;
  selMonths.forEach(m=>{const e=S.data[dKey('instamart',m)];if(!e)return;const reg=totals(e.skus,[],e.config||S.config['instamart'],e.portalTotals,null);const full=totals(e.skus,e.nlcSkus,e.config||S.config['instamart'],e.portalTotals,e.nlcTotals);imRegPromos+=full.promos;imRegNetSales+=reg.netSales;});
  const pCards=portals.map(p=>{
    const t=tMap[p];
    if(!t)return '<div class="card stat"><div class="lbl">'+pLabel(p)+'</div><div class="val" style="font-size:15px;color:var(--tx3)">No data</div><div class="sub"><button class="btn btn-outline btn-sm" onclick="setPortal(\''+p+'\');go(\'entry\')">+ Enter</button></div></div>';
    let sub='';
    if(p==='instamart'){const pn=imRegNetSales>0?imRegPromos/imRegNetSales*100:0;const av=t.netSales>0?(t.ads+t.vis)/t.netSales*100:0;sub='<div style="font-size:11px;margin-top:4px;line-height:1.8"><span>Promos: <b>'+fmtPct(pn)+'</b> of Regular SKU Net Sales</span><br><span>Ads+Vis: <b>'+fmtPct(av)+'</b> of Combined Net Sales</span></div>';}
    else{const pn=t.netSales>0?t.promos/t.netSales*100:0;const av=t.netSales>0?(t.ads+t.vis)/t.netSales*100:0;sub='<div style="font-size:11px;margin-top:4px;line-height:1.8"><span>Promos: <b>'+fmtPct(pn)+'</b> of Net Sales</span><br><span>Ads+Vis: <b>'+fmtPct(av)+'</b> of Net Sales</span></div>';}
    return '<div class="card stat"><div class="lbl">'+pLabel(p)+'</div><div class="val" style="color:'+pColor(p)+';font-size:18px">₹'+fmt(t.netSales)+'</div><div class="sub" style="font-size:10px;color:var(--tx3);margin-top:2px">GMV: ₹'+fmt(t.gmv)+'</div>'+sub+'<div class="abar" style="background:'+pColor(p)+'"></div></div>';
  }).join('');
  const cmpRows=portals.map(p=>{
    const t=tMap[p];if(!t)return '<tr><td>'+pBadge(p)+'</td><td colspan="11" style="color:var(--tx3)">No data for period</td></tr>';
    const cm1gmv=t.gmv>0?t.cm1/t.gmv*100:0;const cm2gmv=t.gmv>0?t.cm2/t.gmv*100:0;
    return '<tr><td>'+pBadge(p)+'</td><td class="r">₹'+fmt(t.gmv)+'</td><td class="r">₹'+fmt(t.netSales)+'</td><td class="r">₹'+fmt(t.grossMargin)+'</td><td class="r">₹'+fmt(t.cm1)+'</td><td class="r"><span class="pill '+pc(t.cm1Pct)+'" style="font-size:10px">'+fmtPct(t.cm1Pct)+'</span></td><td class="r"><span class="pill '+pc(cm1gmv)+'" style="font-size:10px">'+fmtPct(cm1gmv)+'</span></td><td class="r">₹'+fmt(t.promos)+'</td><td class="r">₹'+fmt(t.ads+t.vis)+'</td><td class="r">₹'+fmt(t.cm2)+'</td><td class="r"><span class="pill '+pc(t.cm2Pct)+'" style="font-size:10px">'+fmtPct(t.cm2Pct)+'</span></td><td class="r"><span class="pill '+pc(cm2gmv)+'" style="font-size:10px">'+fmtPct(cm2gmv)+'</span></td></tr>';
  }).join('');
  return '<div class="ph"><div><div class="ph-title">Combined View</div><div class="ph-sub">All Portals · '+periodLabel+'</div></div>'+headerSub+'</div>'
    +combKpiCards(comb,selMonths,mode)
    +'<div class="g3 mb20">'+pCards+'</div>'
    +'<div class="card tcard"><div class="thead-row"><div class="thead-title">Portal Comparison · '+periodLabel+'</div></div><div class="twrap"><table><thead><tr><th>Portal</th><th class="r">GMV</th><th class="r">Net Sales</th><th class="r">Gross Margin</th><th class="r">CM1 ₹</th><th class="r">CM1% Net</th><th class="r">CM1% GMV</th><th class="r">Promos ₹</th><th class="r">Ads+Vis ₹</th><th class="r">CM2 ₹</th><th class="r">CM2% Net</th><th class="r">CM2% GMV</th></tr></thead><tbody>'+cmpRows
    +'<tr class="gt"><td>Combined</td><td class="r">₹'+fmt(comb.gmv)+'</td><td class="r">₹'+fmt(comb.netSales)+'</td><td class="r">₹'+fmt(comb.grossMargin)+'</td><td class="r">₹'+fmt(comb.cm1)+'</td><td class="r"><span class="pill '+pc(cCM1)+'" style="font-size:10px">'+fmtPct(cCM1)+'</span></td><td class="r"><span class="pill '+pc(cCM1gmv)+'" style="font-size:10px">'+fmtPct(cCM1gmv)+'</span></td><td class="r">₹'+fmt(comb.promos)+'</td><td class="r">₹'+fmt(comb.ads+comb.vis)+'</td><td class="r">₹'+fmt(comb.cm2)+'</td><td class="r"><span class="pill '+pc(cCM2)+'" style="font-size:10px">'+fmtPct(cCM2)+'</span></td><td class="r"><span class="pill '+pc(cCM2gmv)+'" style="font-size:10px">'+fmtPct(cCM2gmv)+'</span></td></tr></tbody></table></div></div>'
    +combSkuCard(selMonths,periodLabel);
}

// ── TRENDS ────────────────────────────────────────────
function viewTrends(){
  const portals=['blinkit','zepto','instamart'];
  const pColors={blinkit:'#FBAE25',zepto:'#9B59B6',instamart:'#E35C25'};
  const allMonths=MONTHS.filter(m=>portals.some(p=>S.data[dKey(p,m)]));
  if(!allMonths.length) return '<div class="ph"><div><div class="ph-title">Trends</div></div></div><div class="card empty"><div class="eicon">📈</div><p>No data yet.</p><button class="btn btn-yellow" onclick="go(\'entry\')">+ Enter Data</button></div>';

  const shortM=m=>{const pts=m.split(' ');return pts[0].slice(0,3)+"'"+pts[1].slice(2);};
  const getTotals=(p,m)=>{const e=S.data[dKey(p,m)];if(!e)return null;return totals(e.skus,e.nlcSkus,e.config||S.config[p],e.portalTotals,e.nlcTotals);};
  const portalMonths=p=>allMonths.filter(m=>S.data[dKey(p,m)]);

  const secHead=(n,title,sub)=>`<div style="margin:32px 0 16px;border-left:4px solid var(--green);padding-left:12px"><div style="font-size:16px;font-weight:700;color:var(--tx)">${n}. ${title}</div><div style="font-size:12px;color:var(--tx3);margin-top:3px">${sub}</div></div>`;

  const rangeFilter=`<div style="display:flex;align-items:center;gap:12px;background:var(--card);border:1.5px solid var(--border);border-radius:10px;padding:12px 18px;margin-bottom:24px;flex-wrap:wrap">
    <span style="font-size:12px;font-weight:600;color:var(--tx2)">Date Range</span>
    <select id="range-from" onchange="applyTrendRange()" style="font-family:Poppins,sans-serif;font-size:12px;border:1px solid var(--border);border-radius:6px;padding:4px 8px;color:var(--tx)">
      ${allMonths.map((m,i)=>`<option value="${i}">${shortM(m)}</option>`).join('')}
    </select>
    <span style="font-size:12px;color:var(--tx3)">to</span>
    <select id="range-to" onchange="applyTrendRange()" style="font-family:Poppins,sans-serif;font-size:12px;border:1px solid var(--border);border-radius:6px;padding:4px 8px;color:var(--tx)">
      ${allMonths.map((m,i)=>`<option value="${i}" ${i===allMonths.length-1?'selected':''}>${shortM(m)}</option>`).join('')}
    </select>
    <button onclick="resetTrendRange()" style="font-family:Poppins,sans-serif;font-size:11px;font-weight:600;padding:4px 12px;border:1.5px solid var(--border);border-radius:6px;background:transparent;color:var(--tx3);cursor:pointer">Reset</button>
  </div>`;

  const mktToggle=`<div style="display:flex;gap:0;border:1.5px solid rgba(255,255,255,0.15);border-radius:6px;overflow:hidden;width:fit-content;margin-bottom:16px">
    <button id="mkt-toggle-ns" onclick="setMktBasis('netSales')" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:var(--green);color:#fff">% Net Sales</button>
    <button id="mkt-toggle-gmv" onclick="setMktBasis('gmv')" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:transparent;color:#94A3B8">% GMV</button>
  </div>`;

  // Multi-pane card: 3 stacked canvases sharing x-axis label only on bottom
  const multiPane=(title,ids,h=160)=>`
    <div class="card mb20" style="padding:18px;background:#1E2A35">
      <div style="font-size:12px;font-weight:700;color:#94A3B8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:12px">${title}</div>
      ${ids.map((obj,i)=>`
        <div style="display:flex;align-items:stretch;margin-bottom:${i<ids.length-1?'4px':'0'}">
          <div style="width:68px;display:flex;align-items:center;justify-content:flex-end;padding-right:8px">
            <span style="font-size:10px;font-weight:700;color:${obj.color};white-space:nowrap">${obj.label}</span>
          </div>
          <div style="flex:1;position:relative;height:${h}px"><canvas id="${obj.id}"></canvas></div>
        </div>
        ${i<ids.length-1?'<div style="height:1px;background:rgba(255,255,255,0.05);margin:0 0 4px 68px"></div>':''}`).join('')}
    </div>`;

  const pLabel2=p=>p==='blinkit'?'Blinkit':p==='zepto'?'Zepto':'Instamart';

  const html=
    rangeFilter
    +secHead(1,'GMV Trends','Portal GMV over time — hover any month to compare all portals')
    +multiPane('GMV (₹ Lakhs)',portals.map(p=>({id:'c-gmv-'+p,label:pLabel2(p),color:pColors[p]})),160)
    +`<div class="card mb20" style="padding:18px;background:#1E2A35">
        <div style="font-size:12px;font-weight:700;color:#94A3B8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:14px">GMV Comparison · All Portals</div>
        <div style="position:relative;height:280px"><canvas id="c-gmv-cross"></canvas></div>
      </div>`

    +secHead(2,'Marketing Spends','Ads+Visibility & Promos — hover to compare portals')
    +mktToggle
    +multiPane('Ads + Visibility %',portals.map(p=>({id:'c-adsv-'+p,label:pLabel2(p),color:pColors[p]})),140)
    +multiPane('Promos %',portals.map(p=>({id:'c-promo-'+p,label:pLabel2(p),color:pColors[p]})),140)

    +secHead(3,'CM2 Margins','CM2% with GMV trend — hover to compare portals')
    +`<div style="display:flex;gap:0;border:1.5px solid rgba(255,255,255,0.15);border-radius:6px;overflow:hidden;width:fit-content;margin-bottom:16px">
      <button id="cm2-toggle-ns" onclick="setCm2Basis('netSales')" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:var(--green);color:#fff">% Net Sales</button>
      <button id="cm2-toggle-gmv" onclick="setCm2Basis('gmv')" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:transparent;color:#94A3B8">% GMV</button>
    </div>`
    +multiPane('CM2%',portals.map(p=>({id:'c-cm2-'+p,label:pLabel2(p),color:pColors[p]})),160)
    +'<div style="margin:16px 0 12px;font-size:12px;color:var(--tx3);font-style:italic">↓ Blended CM2% — combined across all portals per month</div>'
    +`<div class="card mb20" style="padding:18px;background:#1E2A35">
        <div style="font-size:12px;font-weight:700;color:#94A3B8;text-transform:uppercase;letter-spacing:.05em;margin-bottom:14px" id="cum-cm2-title">Blended CM2% · % of Net Sales</div>
        <div style="position:relative;height:300px"><canvas id="c-cum-cm2"></canvas></div>
      </div>`;

  // Pre-compute all data
  const allData = {};
  portals.forEach(p=>{
    const pm = portalMonths(p);
    allData[p] = {
      months: pm,
      gmv:      pm.map(m=>{const t=getTotals(p,m);return t?+(t.gmv/100000).toFixed(1):null;}),
      adsvNet:  pm.map(m=>{const t=getTotals(p,m);return t&&t.netSales>0?+((t.ads+t.vis)/t.netSales*100).toFixed(1):null;}),
      adsvGmv:  pm.map(m=>{const t=getTotals(p,m);return t&&t.gmv>0?+((t.ads+t.vis)/t.gmv*100).toFixed(1):null;}),
      promosNet:pm.map(m=>{const e=S.data[dKey(p,m)];if(!e)return null;const full=getTotals(p,m);if(!full)return null;
        if(p==='instamart'){const reg=totals(e.skus,[],e.config||S.config[p],e.portalTotals,null);return reg.netSales>0?+(full.promos/reg.netSales*100).toFixed(1):null;}
        return full.netSales>0?+(full.promos/full.netSales*100).toFixed(1):null;}),
      promosGmv:pm.map(m=>{const e=S.data[dKey(p,m)];if(!e)return null;const full=getTotals(p,m);if(!full)return null;
        if(p==='instamart'){const reg=totals(e.skus,[],e.config||S.config[p],e.portalTotals,null);return reg.gmv>0?+(full.promos/reg.gmv*100).toFixed(1):null;}
        return full.gmv>0?+(full.promos/full.gmv*100).toFixed(1):null;}),
      cm1:      pm.map(m=>{const t=getTotals(p,m);return t?+t.cm1Pct.toFixed(1):null;}),
      cm2:      pm.map(m=>{const t=getTotals(p,m);return t?+t.cm2Pct.toFixed(1):null;}),
    };
  });

  // Precompute cumulative CM2% by Net Sales and GMV
  const cumData = {};
  portals.forEach(p=>{
    let cumCm2=0, cumNs=0, cumGmv=0;
    const ns=[],gv=[];
    allMonths.forEach(m=>{
      const t=getTotals(p,m);
      if(t){cumCm2+=t.cm2;cumNs+=t.netSales;cumGmv+=t.gmv;}
      ns.push(cumNs>0?+(cumCm2/cumNs*100).toFixed(1):null);
      gv.push(cumGmv>0?+(cumCm2/cumGmv*100).toFixed(1):null);
    });
    cumData[p]={ns,gv};
  });
  // Blended monthly CM2% across all portals
  const cumOverallNs=[], cumOverallGmv=[];
  allMonths.forEach(m=>{
    let mCm2=0,mNs=0,mGmv=0;
    portals.forEach(p=>{const t=getTotals(p,m);if(t){mCm2+=t.cm2;mNs+=t.netSales;mGmv+=t.gmv;}});
    cumOverallNs.push(mNs>0?+(mCm2/mNs*100).toFixed(1):null);
    cumOverallGmv.push(mGmv>0?+(mCm2/mGmv*100).toFixed(1):null);
  });

  const script=`(function(){
  if(typeof Chart==='undefined') return;
  Chart.defaults.font.family='Poppins';
  Chart.defaults.font.size=11;
  Chart.defaults.color='#FFFFFF';
  Chart.defaults.plugins.tooltip.backgroundColor='rgba(15,23,42,0.97)';
  Chart.defaults.plugins.tooltip.titleFont={family:'Poppins',size:13,weight:'bold'};
  Chart.defaults.plugins.tooltip.bodyFont={family:'Poppins',size:12};
  Chart.defaults.plugins.tooltip.padding=12;
  Chart.defaults.plugins.tooltip.boxPadding=6;
  Chart.defaults.plugins.tooltip.cornerRadius=8;
  Chart.defaults.plugins.tooltip.titleColor='#fff';
  Chart.defaults.plugins.tooltip.bodyColor='#e2e8f0';

  var portals=${JSON.stringify(portals)};
  var pColors=${JSON.stringify(pColors)};
  var pLabels={blinkit:'Blinkit',zepto:'Zepto',instamart:'Instamart'};
  var allMonths=${JSON.stringify(allMonths)};
  var shortM=function(m){var pts=m.split(' ');return pts[0].slice(0,3)+"'"+pts[1].slice(2);};
  var allLabels=allMonths.map(shortM);
  var allData=${JSON.stringify(allData)};
  var cumData=${JSON.stringify(cumData)};
  var cumOverallNs=${JSON.stringify(cumOverallNs)};
  var cumOverallGmv=${JSON.stringify(cumOverallGmv)};
  var mktBasis='netSales';
  var charts={};
  var rangeFrom=0,rangeTo=allMonths.length-1;

  function destroy(id){if(charts[id])try{charts[id].destroy();}catch(e){}delete charts[id];}

  // Dark bg plugin
  Chart.register({id:'snackBG',beforeDraw:function(chart){
    var ctx=chart.ctx;ctx.save();ctx.fillStyle='#1E2A35';ctx.fillRect(0,0,chart.width,chart.height);ctx.restore();
  }});

  // Data label plugin
  Chart.register({id:'snackDL',afterDatasetsDraw:function(chart){
    var ctx=chart.ctx;var isBar=chart.config.type==='bar';
    // Collect all label positions per x to avoid overlap
    var posMap={};
    chart.data.datasets.forEach(function(ds,di){
      var meta=chart.getDatasetMeta(di);if(meta.hidden)return;
      if(ds.yAxisID==='yGmv') return; // skip GMV shadow labels
      if(chart._gmvCross && meta.type==='bar') return; // skip individual portal bar labels on cross chart
      var isPct=chart._snackPct;var unit=chart._snackUnit||'L';
      meta.data.forEach(function(el,idx){
        var v=ds.data[idx];if(v===null||v===undefined)return;
        var label=isPct?v.toFixed(1)+'%':v.toFixed(1)+unit;
        ctx.save();
        ctx.font='bold 11.5px Poppins,sans-serif';
        var tw=ctx.measureText(label).width;
        var px=el.x;
        var py;
        if(isBar){
          py=v>=0?el.y-4:el.y+17;
        } else {
          // Smart vertical positioning — avoid overlap with other labels at same x
          var key=Math.round(px);
          if(!posMap[key]) posMap[key]=[];
          var baseY=el.y-11;
          // Find a non-conflicting position — try above first, then below
          var candidate=baseY;
          var attempts=0;
          while(posMap[key].some(function(ey){return Math.abs(ey-candidate)<18;})&&attempts<6){
            candidate=(attempts%2===0)?baseY-(Math.ceil((attempts+1)/2)*20):baseY+(Math.ceil(attempts/2)*20);
            attempts++;
          }
          py=candidate;
          posMap[key].push(py);
        }
        ctx.fillStyle='#FFFFFF';ctx.strokeStyle='rgba(0,0,0,0.1)';ctx.lineWidth=0.5;
        ctx.beginPath();ctx.roundRect(px-tw/2-5,py-13,tw+10,16,4);ctx.fill();ctx.stroke();
        ctx.fillStyle='#0F172A';ctx.textAlign='center';ctx.textBaseline='bottom';
        ctx.fillText(label,px,py);ctx.restore();
      });
    });
  }});

  var GRID='rgba(255,255,255,0.08)';
  var AXIS='#FFFFFF';

  function yScale(isPct,display){
    return{display:display!==false,grid:{color:GRID},ticks:{font:{size:10},color:AXIS,
      callback:function(v){return isPct?v.toFixed(0)+'%':v.toFixed(0)+'L';}},grace:'15%'};
  }
  function xScale(show){
    return{display:show!==false,grid:{display:false},ticks:{font:{size:10},color:AXIS,
      maxRotation:30,minRotation:0,autoSkip:false}};
  }
  function baseOpts(isPct,unit,showX){return{
    responsive:true,maintainAspectRatio:false,
    layout:{padding:{top:22,right:36,bottom:4,left:4}},
    interaction:{mode:'index',intersect:false},
    plugins:{legend:{display:false},tooltip:{callbacks:{label:function(ctx){
      return ' '+ctx.dataset.label+': '+(isPct?ctx.parsed.y.toFixed(1)+'%':ctx.parsed.y.toFixed(1)+(unit||'L'));
    }}}},
    scales:{x:xScale(showX),y:yScale(isPct)},
    _snackPct:isPct,_snackUnit:unit||'L'
  };}
  function barOpts(isPct){return{
    responsive:true,maintainAspectRatio:false,
    layout:{padding:{top:22,right:36,bottom:4,left:4}},
    interaction:{mode:'index',intersect:false},
    plugins:{legend:{display:true,position:'top',labels:{font:{size:11},color:'#FFFFFF',boxWidth:10,padding:12}},
      tooltip:{callbacks:{label:function(ctx){return ' '+ctx.dataset.label+': '+ctx.parsed.y.toFixed(1)+(isPct?'%':'L');}}}},
    scales:{x:xScale(true),y:yScale(isPct)},
    barPercentage:0.6,categoryPercentage:0.7,_snackPct:isPct
  };}

  function sliceMonths(months,field){
    var result=[],labs=[];
    months.forEach(function(m,i){
      var ai=allMonths.indexOf(m);
      if(ai>=rangeFrom&&ai<=rangeTo){result.push(allData[months[i]!==undefined?'':null]);labs.push(shortM(m));}
    });
    return labs;
  }

  function slicePortal(p,field){
    var d=allData[p];var data=[],labs=[];
    d.months.forEach(function(m,i){
      var ai=allMonths.indexOf(m);
      if(ai>=rangeFrom&&ai<=rangeTo){data.push(d[field][i]);labs.push(shortM(m));}
    });
    return{data:data,labels:labs};
  }

  function sliceCross(field){
    var labels=allMonths.slice(rangeFrom,rangeTo+1).map(shortM);
    var datasets=portals.map(function(p){
      var d=allData[p];
      var data=allMonths.slice(rangeFrom,rangeTo+1).map(function(m){
        var i=d.months.indexOf(m);return i>=0?d[field][i]:null;
      });
      return{label:pLabels[p],data:data,backgroundColor:pColors[p]+'DD',borderColor:pColors[p],borderWidth:1,borderRadius:4};
    });
    return{labels:labels,datasets:datasets};
  }

  // Shared tooltip element
  var ttEl=document.createElement('div');
  ttEl.style.cssText='position:fixed;background:rgba(15,23,42,0.97);color:#e2e8f0;padding:12px 16px;border-radius:8px;font-family:Poppins,sans-serif;font-size:12px;pointer-events:none;z-index:9999;display:none;min-width:160px;box-shadow:0 4px 20px rgba(0,0,0,0.4)';
  document.body.appendChild(ttEl);

  // Pane groups: when hovering one, sync all panes in same group
  var paneGroups={};

  function syncPanes(groupId,activeChart,index,x,y){
    if(activeChart._noTooltip){
      // Still draw sync line but no tooltip
      var group=paneGroups[groupId]||[];
      group.forEach(function(id){var ch=charts[id];if(ch){ch._syncIdx=index;ch.draw();}});
      return;
    }
    var group=paneGroups[groupId]||[];
    // Build combined tooltip content
    var label=activeChart.data.labels[index];
    var lines=['<div style="font-size:13px;font-weight:700;color:#fff;margin-bottom:8px">'+label+'</div>'];
    group.forEach(function(id){
      var ch=charts[id];if(!ch)return;
      var ds=ch.data.datasets;
      ds.forEach(function(d){
        var v=d.data[index];if(v===null||v===undefined)return;
        var isPct=ch._snackPct;
        var val=isPct?v.toFixed(1)+'%':v.toFixed(1)+(ch._snackUnit||'L');
        lines.push('<div style="display:flex;align-items:center;gap:8px;margin-top:4px"><span style="width:10px;height:10px;border-radius:50%;background:'+d.borderColor+';flex-shrink:0"></span><span style="color:#94A3B8">'+d.label+'</span><span style="margin-left:auto;font-weight:700;color:#fff">'+val+'</span></div>');
      });
    });
    ttEl.innerHTML=lines.join('');
    ttEl.style.display='block';
    // Position near cursor
    var tx=x+16,ty=y-40;
    if(tx+200>window.innerWidth) tx=x-220;
    ttEl.style.left=tx+'px';ttEl.style.top=ty+'px';
    // Draw sync line on all panes
    group.forEach(function(id){
      var ch=charts[id];if(!ch)return;
      var meta=ch.getDatasetMeta(0);
      if(!meta||!meta.data[index])return;
      ch._syncIdx=index;ch.draw();
    });
  }

  function hideSyncTooltip(groupId){
    ttEl.style.display='none';
    var group=paneGroups[groupId]||[];
    group.forEach(function(id){var ch=charts[id];if(ch){ch._syncIdx=null;ch.draw();}});
  }

  // Sync line plugin
  Chart.register({id:'snackSync',afterDraw:function(chart){
    if(chart._syncIdx===null||chart._syncIdx===undefined)return;
    var idx=chart._syncIdx;
    var meta=chart.getDatasetMeta(0);
    if(!meta||!meta.data[idx])return;
    var x=meta.data[idx].x;
    var ctx=chart.ctx;
    var top=chart.chartArea.top;var bottom=chart.chartArea.bottom;
    ctx.save();
    ctx.beginPath();ctx.moveTo(x,top);ctx.lineTo(x,bottom);
    ctx.strokeStyle='rgba(255,255,255,0.4)';ctx.lineWidth=1;ctx.setLineDash([4,3]);
    ctx.stroke();ctx.restore();
  }});

  function mkLine(id,labels,datasets,isPct,unit,showX,groupId,noTooltip,showLegend){
    destroy(id);var cv=document.getElementById(id);if(!cv)return;
    var opts=baseOpts(isPct,unit,showX);
    if(noTooltip){ opts.plugins.tooltip.enabled=false; opts.plugins.tooltip.external=function(){}; }
    if(showLegend){ opts.plugins.legend={display:true,position:'top',labels:{font:{size:10},color:'#FFFFFF',boxWidth:10,padding:10,usePointStyle:true}}; }
    charts[id]=new Chart(cv,{type:'line',data:{labels:labels,datasets:datasets},options:opts});
    charts[id]._snackPct=isPct;charts[id]._snackUnit=unit||'L';charts[id]._syncIdx=null;charts[id]._noTooltip=noTooltip;
    if(groupId){
      if(!paneGroups[groupId])paneGroups[groupId]=[];
      if(paneGroups[groupId].indexOf(id)<0)paneGroups[groupId].push(id);
    }
    // Mouse events for sync
    cv.addEventListener('mousemove',function(e){
      var ch=charts[id];if(!ch)return;
      var rect=cv.getBoundingClientRect();
      var pts=ch.getElementsAtEventForMode(e,'index',{intersect:false},false);
      if(pts.length&&groupId){syncPanes(groupId,ch,pts[0].index,e.clientX,e.clientY);}
      else if(groupId){hideSyncTooltip(groupId);}
    });
    cv.addEventListener('mouseleave',function(){if(groupId)hideSyncTooltip(groupId);});
  }
  function mkBar(id,labels,datasets,isPct){
    destroy(id);var cv=document.getElementById(id);if(!cv)return;
    charts[id]=new Chart(cv,{type:'bar',data:{labels:labels,datasets:datasets},options:barOpts(isPct)});
    charts[id]._snackPct=isPct;
  }

  function drawAll(){
    // GMV panes — each portal is a separate canvas but shares same x labels concept
    portals.forEach(function(p,pi){
      var s=slicePortal(p,'gmv');var col=pColors[p];
      mkLine('c-gmv-'+p,s.labels,[{label:pLabels[p],data:s.data,borderColor:col,backgroundColor:col+'22',
        fill:true,tension:0.35,pointBackgroundColor:col,pointRadius:4,pointHoverRadius:6,borderWidth:2.5}],
        false,'L',pi===portals.length-1,'gmv');
    });
    // GMV cross — faded bars + bright total line overlay
    var gc=sliceCross('gmv');
    var totalGmv=gc.labels.map(function(lbl,i){
      return gc.datasets.reduce(function(sum,ds){return sum+(ds.data[i]||0);},0);
    });
    destroy('c-gmv-cross');var cv=document.getElementById('c-gmv-cross');if(cv){
      charts['c-gmv-cross']=new Chart(cv,{
        type:'bar',
        data:{labels:gc.labels,datasets:[
          {label:'Blinkit',data:gc.datasets[0].data,backgroundColor:'#FBAE2555',borderColor:'#FBAE2588',borderWidth:1,borderRadius:3,order:2},
          {label:'Zepto',data:gc.datasets[1].data,backgroundColor:'#9B59B655',borderColor:'#9B59B688',borderWidth:1,borderRadius:3,order:2},
          {label:'Instamart',data:gc.datasets[2].data,backgroundColor:'#E35C2555',borderColor:'#E35C2588',borderWidth:1,borderRadius:3,order:2},
          {type:'line',label:'Total GMV',data:totalGmv,borderColor:'#00E5FF',backgroundColor:'#00E5FF22',
           fill:false,tension:0.35,pointBackgroundColor:'#00E5FF',pointRadius:5,pointHoverRadius:7,
           borderWidth:3,order:1,yAxisID:'y'},
        ]},
        options:{
          responsive:true,maintainAspectRatio:false,
          layout:{padding:{top:22,right:36,bottom:4,left:4}},
          interaction:{mode:'index',intersect:false},
          plugins:{legend:{display:true,position:'top',labels:{font:{size:11},color:'#FFFFFF',boxWidth:10,padding:12}},
            tooltip:{callbacks:{label:function(ctx){return ' '+ctx.dataset.label+': '+ctx.parsed.y.toFixed(1)+'L';}}}},

          scales:{
            x:{grid:{display:false},ticks:{font:{size:10},color:'#FFFFFF',maxRotation:30,autoSkip:false}},
            y:{grid:{color:'rgba(255,255,255,0.08)'},ticks:{font:{size:10},color:'#FFFFFF',callback:function(v){return v+'L';}},grace:'15%'}
          },
          barPercentage:0.6,categoryPercentage:0.7,_snackPct:false,_snackUnit:'L'
        }
      });
      charts['c-gmv-cross']._snackPct=false;charts['c-gmv-cross']._snackUnit='L';charts['c-gmv-cross']._gmvCross=true;
    }

    drawCm2();
    drawCumulative();

    drawMkt();
  }

  function drawMkt(){
    var isGmv=mktBasis==='gmv';
    var avF=isGmv?'adsvGmv':'adsvNet';
    var prF=isGmv?'promosGmv':'promosNet';

    portals.forEach(function(p,pi){
      var av=slicePortal(p,avF);var pr=slicePortal(p,prF);var col=pColors[p];
      var gmv=slicePortal(p,'gmv');
      var isLast=pi===portals.length-1;

      var gmvShadowDs={
        label:'GMV (L)',data:gmv.data,
        borderColor:'rgba(99,179,237,0.5)',backgroundColor:'rgba(30,42,53,0.85)',
        fill:{target:'origin',above:'rgba(99,179,237,0.18)'},
        tension:0.35,pointRadius:0,borderWidth:1.5,order:3,
        yAxisID:'yGmv',
        tooltip:{enabled:false},
        datalabels:{display:false}
      };

      // Ads+Vis pane with GMV shadow
      destroy('c-adsv-'+p);var cv1=document.getElementById('c-adsv-'+p);if(cv1){
        var opts1=baseOpts(true,'%',isLast);
        opts1.scales.yGmv={display:false,position:'right',grid:{display:false}};
        opts1.plugins.legend={display:false};
        opts1.plugins.tooltip.enabled=false;
        charts['c-adsv-'+p]=new Chart(cv1,{type:'line',data:{labels:av.labels,datasets:[
          gmvShadowDs,
          {label:'Ads+Vis',data:av.data,borderColor:'#38BDF8',backgroundColor:'transparent',fill:false,tension:0.35,pointBackgroundColor:'#38BDF8',pointRadius:4,pointHoverRadius:6,borderWidth:2.5,order:1,yAxisID:'y'}
        ]},options:opts1});
        charts['c-adsv-'+p]._snackPct=true;charts['c-adsv-'+p]._snackUnit='%';charts['c-adsv-'+p]._syncIdx=null;

      }

      // Promos pane with GMV shadow
      destroy('c-promo-'+p);var cv2=document.getElementById('c-promo-'+p);if(cv2){
        var opts2=baseOpts(true,'%',isLast);
        opts2.scales.yGmv={display:false,position:'right',grid:{display:false}};
        opts2.plugins.legend={display:false};
        opts2.plugins.tooltip.enabled=false;
        charts['c-promo-'+p]=new Chart(cv2,{type:'line',data:{labels:pr.labels,datasets:[
          gmvShadowDs,
          {label:'Promos',data:pr.data,borderColor:col,backgroundColor:'transparent',fill:false,tension:0.35,pointBackgroundColor:col,pointRadius:4,pointHoverRadius:6,borderWidth:2.5,order:1,yAxisID:'y'}
        ]},options:opts2});
        charts['c-promo-'+p]._snackPct=true;charts['c-promo-'+p]._snackUnit='%';charts['c-promo-'+p]._syncIdx=null;

      }
    });
  }

  var cm2Basis='netSales';
  function drawCm2(){
    portals.forEach(function(p,pi){
      var col=pColors[p];
      var gmv=slicePortal(p,'gmv');
      var cm2F=cm2Basis==='gmv'?'cm2':'cm2';
      // CM2% of NetSales vs GMV
      var cm2Data;
      if(cm2Basis==='gmv'){
        var d=allData[p];
        cm2Data={labels:[],data:[]};
        d.months.forEach(function(m,i){
          var ai=allMonths.indexOf(m);
          if(ai>=rangeFrom&&ai<=rangeTo){
            var e=S.data[dKey(p,m)];
            var t=e?totals(e.skus,e.nlcSkus,e.config||S.config[p],e.portalTotals,e.nlcTotals):null;
            cm2Data.labels.push(shortM(m));
            cm2Data.data.push(t&&t.gmv>0?+(t.cm2/t.gmv*100).toFixed(1):null);
          }
        });
      } else {
        cm2Data=slicePortal(p,'cm2');
      }
      var isLast=pi===portals.length-1;
      var gmvShadow={
        label:'GMV (L)',data:gmv.data,
        borderColor:'rgba(99,179,237,0.5)',
        fill:{target:'origin',above:'rgba(99,179,237,0.18)'},
        backgroundColor:'rgba(30,42,53,0.85)',
        tension:0.35,pointRadius:0,borderWidth:1.5,order:3,
        yAxisID:'yGmv',tooltip:{enabled:false},datalabels:{display:false}
      };
      destroy('c-cm2-'+p);var cv=document.getElementById('c-cm2-'+p);if(!cv)return;
      var opts=baseOpts(true,'%',isLast);
      opts.scales.yGmv={display:false,position:'right',grid:{display:false}};
      opts.plugins.legend={display:false};
      opts.plugins.tooltip.enabled=false;
      opts.events=[];
      charts['c-cm2-'+p]=new Chart(cv,{type:'line',data:{labels:cm2Data.labels,datasets:[
        gmvShadow,
        {label:'CM2%',data:cm2Data.data,borderColor:col,backgroundColor:'transparent',fill:false,
         tension:0.35,pointBackgroundColor:col,pointRadius:4,pointHoverRadius:6,borderWidth:2.5,order:1,yAxisID:'y'}
      ]},options:opts});
      charts['c-cm2-'+p]._snackPct=true;charts['c-cm2-'+p]._snackUnit='%';charts['c-cm2-'+p]._syncIdx=null;

    });
  }

  function drawCumulative(){
    var labels=allMonths.slice(rangeFrom,rangeTo+1).map(shortM);
    var isGmv=cm2Basis==='gmv';
    var overallArr=isGmv?cumOverallGmv:cumOverallNs;
    var title=document.getElementById('cum-cm2-title');
    if(title)title.textContent='Blended CM2% · % of '+(isGmv?'GMV':'Net Sales');

    var data=allMonths.slice(rangeFrom,rangeTo+1).map(function(m,mi){return overallArr[rangeFrom+mi]||null;});
    var datasets=[{
      label:'Blended CM2%',data:data,
      borderColor:'#00E5FF',backgroundColor:'#00E5FF18',
      fill:true,tension:0.4,pointBackgroundColor:'#00E5FF',
      pointRadius:5,pointHoverRadius:7,borderWidth:3
    }];

    destroy('c-cum-cm2');var cv=document.getElementById('c-cum-cm2');if(!cv)return;
    var opts=baseOpts(true,'%',true);
    opts.interaction={mode:'index',intersect:false};
    opts.plugins.legend={display:false};
    opts.plugins.tooltip.callbacks.label=function(ctx){return ' Blended CM2%: '+ctx.parsed.y.toFixed(3)+'%';};
    charts['c-cum-cm2']=new Chart(cv,{type:'line',data:{labels:labels,datasets:datasets},options:opts});
    charts['c-cum-cm2']._snackPct=true;charts['c-cum-cm2']._snackUnit='%';
  }

  window.setCm2Basis=function(basis){
    cm2Basis=basis;
    var ns=document.getElementById('cm2-toggle-ns');var gv=document.getElementById('cm2-toggle-gmv');
    if(ns){ns.style.background=basis==='netSales'?'var(--green)':'transparent';ns.style.color=basis==='netSales'?'#fff':'#94A3B8';}
    if(gv){gv.style.background=basis==='gmv'?'var(--green)':'transparent';gv.style.color=basis==='gmv'?'#fff':'#94A3B8';}
    paneGroups['cm2']=[];
    drawCm2();
    drawCumulative();
  };

  window.setMktBasis=function(basis){
    mktBasis=basis;
    var ns=document.getElementById('mkt-toggle-ns');var gv=document.getElementById('mkt-toggle-gmv');
    if(ns){ns.style.background=basis==='netSales'?'var(--green)':'transparent';ns.style.color=basis==='netSales'?'#fff':'#94A3B8';}
    if(gv){gv.style.background=basis==='gmv'?'var(--green)':'transparent';gv.style.color=basis==='gmv'?'#fff':'#94A3B8';}
    drawMkt();
  };
  window.applyTrendRange=function(){
    var f=parseInt(document.getElementById('range-from').value);
    var t=parseInt(document.getElementById('range-to').value);
    if(f>t){var tmp=f;f=t;t=tmp;}rangeFrom=f;rangeTo=t;drawAll();
  };
  window.resetTrendRange=function(){
    rangeFrom=0;rangeTo=allMonths.length-1;
    document.getElementById('range-from').value=0;
    document.getElementById('range-to').value=allMonths.length-1;
    drawAll();
  };
  drawAll();
})();`;

  return '<div class="ph"><div><div class="ph-title">Trends</div><div class="ph-sub">All Portals · All Months</div></div></div>'
    +html+'<script>'+script+'<\/script>';
}

// ── UNIT ECONOMICS ────────────────────────────────────
// Separate from CM2: every SKU (incl. NLC) goes GMV → commission → GST → Net Sales → costs → Net Earning

// Auto match key: ignores grammage, brand, descriptors; same flavour + product = same SKU
const UE_STOP = new Set(['snackible','dipsters','with','made','millet','millets','no','palm','oil','high','fibre','fiber',
  'roasted','baked','source','of','rich','in','dietary','refined','sugar','healthy','snack','snacks','per','serve',
  'vacuum','fried','less','supergrains','popped','maida','jaggery','creme','a','the','and','gram','grams','g','gm',
  'piece','pieces','pc','pcs','ml','kg','pack','cheesy']);
function ueKey(name){
  let n=(name||'').toLowerCase();
  n=n.replace(/\d+\s*%\s*protein\s*per\s*serve/g,' ')
     .replace(/(high|source of|rich in)\s+protein/g,' ')
     .replace(/khakhra/g,'khakra').replace(/piri/g,'peri')
     .replace(/barbeque|barbecue/g,'bbq')
     .replace(/[0-9.]+/g,' ')
     .replace(/[^a-z]+/g,' ');
  const toks=[...new Set(n.split(' ').filter(w=>w&&!UE_STOP.has(w)))].sort();
  return toks.join(' ');
}
// Readable display name: brand and grammage stripped, descriptors after | or ( cut
function ueDisplay(name){
  let n=(name||'').replace(/^Snackible\s+/i,'');
  n=n.split('|')[0].split('(')[0];
  n=n.replace(/[\s\-]+\d+[\.\d]*\s*(g|gram|grams|piece|pieces|ml)\b.*$/i,'').trim();
  if(/^dipsters\s*-\s*/i.test(n)) n=n.replace(/^dipsters\s*-\s*/i,'');
  else if(n.indexOf(' - ')>0 && n.split(' - ')[0].length>12) n=n.split(' - ')[0];
  return n.trim().replace(/\b\w/g,c=>c.toUpperCase());
}

// Pack size from a portal name: "57 g", "57.0 GRAM", "-55 g" → "57g"
function ueGrams(name){
  const m=(name||'').match(/(\d+(?:\.\d+)?)\s*(g|gm|gms|gram|grams)\b/i);
  return m?Math.round(parseFloat(m[1]))+'g':'';
}
function ueNormPack(v){
  const t=String(v||'').trim(); if(!t) return '';
  const m=t.match(/(\d+(?:\.\d+)?)/); return m?Math.round(parseFloat(m[1]))+'g':t;
}
// SKU_Map tab from Google Sheet: Portal | Portal SKU Name | Master SKU | Pack Size
let UE_MAP=null, UE_MAP_LOADING=false, UE_MAP_ERR=false;
function ueLoadMap(force){
  if(UE_MAP_LOADING||(UE_MAP&&!force)) return;
  if(force) toast('Reloading SKU_Map…');
  UE_MAP_LOADING=true; UE_MAP_ERR=false;
  fetch(SHEET_IMPORT_URL+'?action=getSkuMap',{cache:'no-store'})
    .then(r=>r.json())
    .then(r=>{
      const exact={}, base={}; let n=0;
      (r.rows||[]).forEach(x=>{
        const master=String(x.master||'').trim(); if(!x.name||!master) return;
        const val={master:master,pack:ueNormPack(x.pack)};
        const pt=String(x.portal||'').trim().toLowerCase().replace(/\s*nlc$/,'')||'*';
        const nn=ueNorm(x.name), bb=ueBase(x.name);
        exact[pt+'|'+nn]=val; if(!exact['*|'+nn]) exact['*|'+nn]=val;
        (base[pt+'|'+bb]=base[pt+'|'+bb]||[]).push(val);
        n++;
      });
      UE_MAP={exact:exact,base:base,n:n};
      if(force) toast('SKU_Map reloaded · '+n+' rows');
    })
    .catch(()=>{ UE_MAP={}; UE_MAP_ERR=true; })
    .finally(()=>{ UE_MAP_LOADING=false; const fs=document.fullscreenElement||document.webkitFullscreenElement||document.querySelector('.sku-card.is-fs'); if(S.view==='unit'||S.view==='running'||S.view==='entry'||S.view==='combined'||(S.view==='dashboard'&&!fs)) render(); });
}
// Name normalisers: case, punctuation and spacing never matter; ueBase also drops pack size
function ueNorm(n){ return String(n||'').toLowerCase().replace(/[^a-z0-9.]+/g,' ').replace(/\s+/g,' ').trim(); }
function ueBase(n){ return ueNorm(String(n||'').toLowerCase().replace(/\d+(?:\.\d+)?\s*(g|gm|gms|gram|grams|piece|pieces|pc|pcs)\b/g,' ')); }
// 1) exact name  2) same name ignoring pack text, accepted only if pack sizes agree (±15%)
function ueMapLookup(p,name){
  if(!UE_MAP||!UE_MAP.exact) return null;
  const nn=ueNorm(name);
  const hit=UE_MAP.exact[p+'|'+nn]||UE_MAP.exact['*|'+nn]; if(hit) return hit;
  const list=UE_MAP.base[p+'|'+ueBase(name)]||UE_MAP.base['*|'+ueBase(name)];
  if(!list||!list.length) return null;
  const g=parseFloat(ueGrams(name))||0;
  const ok=list.filter(v=>{ const pk=parseFloat(v.pack)||0; return !g||!pk||Math.abs(g-pk)/pk<=0.15; });
  if(!ok.length) return null;
  return ok.find(v=>(parseFloat(v.pack)||0)===g)||ok[0];
}
function ueCopyUnmapped(){
  const t=(window.UE_UNMAPPED||[]).map(x=>x.join('\t')).join('\n');
  const done=()=>toast('Copied '+(window.UE_UNMAPPED||[]).length+' rows. Paste into SKU_Map and fill Master SKU');
  if(navigator.clipboard) navigator.clipboard.writeText(t).then(done).catch(()=>prompt('Copy these rows:',t));
  else prompt('Copy these rows:',t);
}

const UE_KEYS=['gmv','qty','comm','gst','ns','cogs','de','lab','log','promos','adsvis'];
const ueBlank=()=>{const a={};UE_KEYS.forEach(k=>a[k]=0);return a;};
const ueAdd=(a,b)=>{UE_KEYS.forEach(k=>a[k]+=b[k]||0);};

// Per SKU unit-economics rows for one portal-month
function ueRowsFor(p,m){
  const e=S.data[dKey(p,m)]; if(!e) return [];
  const cfg=e.config||S.config[p];
    // Gross / Net Sales exactly as the CM2 dashboard: NLC = Qty × NLC price (no commission), custom overrides respected
  const mk=(s,isNLC)=>{
    const c=calcSKU(s,cfg,isNLC,0,0,0);
    const gmv=c.gmv, qty=c.qty, gross=c.grossSales, ns=c.netSales;
    return {s, name:s.name, nlc:isNLC, gmv, qty, comm:gmv-gross, gst:gross-ns, ns, cogs:c.cogs, de:c.directExp, lab:c.labour, log:c.logistics};
  };
  const items=[...(e.skus||[]).map(s=>mk(s,false)),...(e.nlcSkus||[]).map(s=>mk(s,true))].filter(x=>x.gmv>0||x.qty>0);
  // Portal level spends (regular + NLC pools) split by the dashboard basis; SKU level values override
  const pt=e.portalTotals||{}, nt=e.nlcTotals||{};
  const pool={promos:(+pt.promos||0)+(+nt.promos||0), ads:(+pt.ads||0)+(+nt.ads||0), vis:(+pt.vis||0)+(+nt.vis||0)};
  const wOf=x=>S.dashSplit==='qty'?x.qty:x.ns;
  const totW=items.reduce((a,x)=>a+wOf(x),0);
  items.forEach(x=>{
    const sh=totW>0?wOf(x)/totW:0;
    const pr=blankOrUndef(x.s.promos)?pool.promos*sh:(+x.s.promos||0);
    const ad=blankOrUndef(x.s.ads)?pool.ads*sh:(+x.s.ads||0);
    const vi=blankOrUndef(x.s.visibility)?pool.vis*sh:(+x.s.visibility||0);
    x.promos=pr; x.adsvis=ad+vi;
  });
  return items;
}

function ueMonthsAll(){
  return [...new Set(['blinkit','zepto','instamart'].flatMap(p=>monthsFor(p)))].sort((a,b)=>MONTHS.indexOf(a)-MONTHS.indexOf(b));
}

function ueToggle(i){
  S.ueOpen[i]=!S.ueOpen[i];
  document.querySelectorAll('.ue-sub-'+i).forEach(r=>r.style.display=S.ueOpen[i]?'table-row':'none');
  const c=document.getElementById('ue-car-'+i); if(c) c.textContent=S.ueOpen[i]?'▾':'▸';
}
function ueToggleAll(open){
  document.querySelectorAll('[data-ue]').forEach(el=>{
    const i=el.getAttribute('data-ue'); if(!!S.ueOpen[i]!==open) ueToggle(i);
  });
}

// ── Unit Economics: Excel export with live formulas ──
function ueExportWorking(){
  const run=()=>{
    const months=window.UE_SEL||[];
    if(!months.length){ toast('Nothing to export','err'); return; }
    const byQty=S.dashSplit==='qty';
    const W=[], P=[];
    // Pools sheet rows: one per portal-month
    ['blinkit','zepto','instamart'].forEach(p=>months.forEach(m=>{
      const e=S.data[dKey(p,m)]; if(!e) return;
      const pt=e.portalTotals||{}, nt=e.nlcTotals||{};
      P.push([m,pLabel(p),+pt.promos||0,+nt.promos||0,+pt.ads||0,+nt.ads||0,+pt.vis||0,+nt.vis||0]);
    }));
    ['blinkit','zepto','instamart'].forEach(p=>months.forEach(m=>{
      const e=S.data[dKey(p,m)]; if(!e) return;
      const cfg=e.config||S.config[p];
      const add=(sk,type)=>{
        const gmv=+sk.gmv||0, qty=+sk.qty||0; if(!gmv&&!qty) return;
        const mp=ueMapLookup(p,sk.name);
        const label=mp?mp.master+(mp.pack?' · '+mp.pack:''):ueDisplay(sk.name)+(ueGrams(sk.name)?' · '+ueGrams(sk.name):'')+' (unmapped)';
        const ov=v=>blankOrUndef(v)?'':(+v||0);
        const cust=sk.custom&&(+sk.c_gross>0||+sk.c_net>0);
        const t2=cust?'Custom':type;
        W.push({m,portal:pLabel(p),name:sk.name,label,type:t2,nlcPrice:type==='NLC'?(+sk.nlc_price||0):'',cGross:cust?(+sk.c_gross||0):'',cNet:cust?(+sk.c_net||0):'',gmv,qty,cost:+sk.cost||0,
          comm:(+cfg.commission||0)/100,tax:(+cfg.tax||0)/100,de:(+cfg.directExp||0)/100,lab:(+cfg.labour||0)/100,log:(+cfg.logistics||0)/100,
          pr:ov(sk.promos),ad:ov(sk.ads),vi:ov(sk.visibility)});
      };
      (e.skus||[]).forEach(sk=>add(sk,'Regular'));
      (e.nlcSkus||[]).forEach(sk=>add(sk,'NLC'));
    }));
    const n=W.length, last=n+1;
    const H=['Month','Portal','Portal SKU','Master SKU · Pack','Type','GMV','Qty','Cost / Unit','Commission %','GST %','Direct Exp %','Labour %','Logistics %',
      'Commission','Gross Sales','Net Sales','GST','COGS','Direct Exp','Labour','Logistics','CM1',
      'Split Basis ('+(byQty?'Qty':'Net Sales')+')','Portal Basis Total','Share of Portal',
      'Promos Entered','Ads Entered','Vis Entered','Promos Pool','Ads Pool','Vis Pool',
      'Promos Used','Ads Used','Vis Used','Net Earning','Net Earning / Unit','% of Net Sales','NLC Price','Custom Gross','Custom Net'];
    const f=x=>({t:'n',f:x});
    const rows=[H];
    W.forEach((w,i)=>{
      const r=i+2;
      rows.push([w.m,w.portal,w.name,w.label,w.type,w.gmv,w.qty,w.cost,w.comm,w.tax,w.de,w.lab,w.log,
        f('F'+r+'-O'+r),
        f('IF(E'+r+'="NLC",G'+r+'*AL'+r+',IF(E'+r+'="Custom",AM'+r+',F'+r+'*(1-I'+r+')))'),
        f('IF(E'+r+'="Custom",AN'+r+',O'+r+'/(1+J'+r+'))'),
        f('O'+r+'-P'+r), f('H'+r+'*G'+r),
        f('P'+r+'*K'+r), f('P'+r+'*L'+r), f('P'+r+'*M'+r), f('P'+r+'-R'+r+'-S'+r+'-T'+r+'-U'+r),
        f(byQty?'G'+r:'P'+r),
        f('SUMIFS($W$2:$W$'+last+',$A$2:$A$'+last+',A'+r+',$B$2:$B$'+last+',B'+r+')'),
        f('IF(X'+r+'=0,0,W'+r+'/X'+r+')'),
        w.pr,w.ad,w.vi,
        f('SUMIFS(Pools!$E:$E,Pools!$A:$A,A'+r+',Pools!$B:$B,B'+r+')'),
        f('SUMIFS(Pools!$H:$H,Pools!$A:$A,A'+r+',Pools!$B:$B,B'+r+')'),
        f('SUMIFS(Pools!$K:$K,Pools!$A:$A,A'+r+',Pools!$B:$B,B'+r+')'),
        f('IF(Z'+r+'="",AC'+r+'*Y'+r+',Z'+r+')'),
        f('IF(AA'+r+'="",AD'+r+'*Y'+r+',AA'+r+')'),
        f('IF(AB'+r+'="",AE'+r+'*Y'+r+',AB'+r+')'),
        f('V'+r+'-AF'+r+'-AG'+r+'-AH'+r),
        f('IF(G'+r+'=0,0,AI'+r+'/G'+r+')'),
        f('IF(P'+r+'=0,0,AI'+r+'/P'+r+')'),
        w.nlcPrice,w.cGross,w.cNet]);
    });
    const wb=XLSX.utils.book_new();
    const ws=XLSX.utils.aoa_to_sheet(rows);
    ws['!cols']=H.map((h,i)=>({wch:i===2?60:i===3?38:Math.max(12,h.length+2)}));
    ws['!freeze']={xSplit:4,ySplit:1};
    for(let r=2;r<=last;r++){
      ['I','J','K','L','M','Y','AK'].forEach(c=>{ if(ws[c+r]) ws[c+r].z='0.00%'; });
      ['F','H','N','O','P','Q','R','S','T','U','V','W','X','Z','AA','AB','AC','AD','AE','AF','AG','AH','AI','AJ','AL','AM','AN'].forEach(c=>{ if(ws[c+r]) ws[c+r].z='#,##0.00'; });
    }
    // Pools sheet
    const PH=['Month','Portal','Promos (Regular)','Promos (NLC)','Promos Pool','Ads (Regular)','Ads (NLC)','Ads Pool','Vis (Regular)','Vis (NLC)','Vis Pool'];
    const prow=[PH];
    P.forEach((x,i)=>{ const r=i+2;
      prow.push([x[0],x[1],x[2],x[3],f('C'+r+'+D'+r),x[4],x[5],f('F'+r+'+G'+r),x[6],x[7],f('I'+r+'+J'+r)]); });
    const wp=XLSX.utils.aoa_to_sheet(prow); wp['!cols']=PH.map(h=>({wch:Math.max(14,h.length+2)}));
    // Summary by Master SKU
    const labels=[...new Set(W.map(w=>w.label))].sort();
    const SH=['Master SKU · Pack','Qty','GMV','Net Sales','CM1','Promos','Ads','Vis','Net Earning','ASP','Net Realisation / Unit','CM1 / Unit','Promos / Unit','Ads + Vis / Unit','Net Earning / Unit','% of Net Sales'];
    const srow=[SH];
    const sum=(col,r)=>f('SUMIFS(Working!$'+col+'$2:$'+col+'$'+last+',Working!$D$2:$D$'+last+',A'+r+')');
    labels.forEach((l,i)=>{ const r=i+2;
      srow.push([l,sum('G',r),sum('F',r),sum('P',r),sum('V',r),sum('AF',r),sum('AG',r),sum('AH',r),sum('AI',r),
        f('IF(B'+r+'=0,0,C'+r+'/B'+r+')'),f('IF(B'+r+'=0,0,D'+r+'/B'+r+')'),f('IF(B'+r+'=0,0,E'+r+'/B'+r+')'),
        f('IF(B'+r+'=0,0,F'+r+'/B'+r+')'),f('IF(B'+r+'=0,0,(G'+r+'+H'+r+')/B'+r+')'),f('IF(B'+r+'=0,0,I'+r+'/B'+r+')'),f('IF(D'+r+'=0,0,I'+r+'/D'+r+')')]); });
    const tr=labels.length+2;
    srow.push(['All SKUs',...['B','C','D','E','F','G','H','I'].map(c=>f('SUM('+c+'2:'+c+(tr-1)+')')),
      f('IF(B'+tr+'=0,0,C'+tr+'/B'+tr+')'),f('IF(B'+tr+'=0,0,D'+tr+'/B'+tr+')'),f('IF(B'+tr+'=0,0,E'+tr+'/B'+tr+')'),
      f('IF(B'+tr+'=0,0,F'+tr+'/B'+tr+')'),f('IF(B'+tr+'=0,0,(G'+tr+'+H'+tr+')/B'+tr+')'),f('IF(B'+tr+'=0,0,I'+tr+'/B'+tr+')'),f('IF(D'+tr+'=0,0,I'+tr+'/D'+tr+')')]);
    const wsu=XLSX.utils.aoa_to_sheet(srow);
    wsu['!cols']=SH.map((h,i)=>({wch:i===0?40:Math.max(13,h.length+2)}));
    for(let r=2;r<=tr;r++){ 'BCDEFGHIJKLMNO'.split('').forEach(c=>{ if(wsu[c+r]) wsu[c+r].z='#,##0.00'; }); if(wsu['P'+r]) wsu['P'+r].z='0.00%'; }
    // Notes
    const notes=[['How to read this file'],
      ['Working: one row per portal listing per month. Grey inputs come from the dashboard; every other column is a formula.'],
      ['Regular: Gross Sales = GMV × (1 − Commission%). NLC: Gross Sales = Qty × NLC Price (column AL), no commission. Same as the CM2 dashboard.'],
      ['Commission column = GMV − Gross Sales (for NLC this is the gap between portal GMV and what we bill). Net Sales = Gross Sales ÷ (1 + GST%).'],
      ['Direct Exp, Labour, Logistics = % × Net Sales. CM1 = Net Sales − COGS − DE − Labour − Logistics.'],
      ['Promos / Ads / Vis: if a value is entered against the SKU (Entered columns) it is used as is.'],
      ['Otherwise SKU gets Pool × Share of Portal. Share = SKU Split Basis ÷ total Split Basis of all SKUs on that portal in that month (Regular + NLC together).'],
      ['Split basis currently: '+(byQty?'Qty sold':'Net Sales')+' (same as the toggle on the page).'],
      ['Pools: portal level Promos / Ads / Vis entered on the dashboard, Regular + NLC added together.'],
      ['Summary: totals by Master SKU · Pack (from SKU_Map), per unit = total ÷ total qty. Should match the Unit Economics page.']];
    const wn=XLSX.utils.aoa_to_sheet(notes); wn['!cols']=[{wch:140}];
    XLSX.utils.book_append_sheet(wb,wsu,'Summary');
    XLSX.utils.book_append_sheet(wb,ws,'Working');
    XLSX.utils.book_append_sheet(wb,wp,'Pools');
    XLSX.utils.book_append_sheet(wb,wn,'Notes');
    const tag=months.length>1?months[0]+'_to_'+months[months.length-1]:months[0];
    XLSX.writeFile(wb,'Snackible_Unit_Economics_'+tag.replace(/ /g,'_')+'.xlsx');
    toast('✅ Unit Economics working exported');
  };
  if(typeof XLSX!=='undefined') run();
  else { const sc=document.createElement('script'); sc.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; sc.onload=run; sc.onerror=()=>toast('Failed to load XLSX library','err'); document.head.appendChild(sc); }
}

function viewUnitEconomics(){
  const allM=ueMonthsAll();
  if(!allM.length) return '<div class="ph"><div><div class="ph-title">Unit Economics</div></div></div><div class="card empty"><div class="eicon">🧮</div><p>No data yet.</p></div>';
  const mode=S.ueMode||'single';
  let selMonths=[], periodLabel='', ctrls='';
  const btn=(on,lbl,click)=>'<button onclick="'+click+'" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+(on?'var(--green)':'#fff')+';color:'+(on?'#fff':'var(--tx3)')+'">'+lbl+'</button>';
  const modeToggle='<div style="display:flex;border:1.5px solid var(--border);border-radius:6px;overflow:hidden">'
    +btn(mode==='single','Single Month',"S.ueMode='single';render()")+btn(mode==='range','Month Range',"S.ueMode='range';render()")+'</div>';
  const splitToggle='<div style="display:flex;border:1.5px solid var(--border);border-radius:6px;overflow:hidden">'
    +btn(S.dashSplit==='netSales','Net Sales',"setDashSplit('netSales')")+btn(S.dashSplit==='qty','Qty Sold',"setDashSplit('qty')")+'</div>';
  const opts=sel=>allM.map(m=>'<option value="'+m+'"'+(m===sel?' selected':'')+'>'+m+'</option>').join('');
  if(mode==='single'){
    const sel=(S.ueMonth&&allM.includes(S.ueMonth))?S.ueMonth:allM[allM.length-1];
    S.ueMonth=sel; selMonths=[sel]; periodLabel=sel;
    ctrls=modeToggle+'<select class="msel" onchange="S.ueMonth=this.value;render()">'+opts(sel)+'</select>';
  } else {
    const from=(S.ueFrom&&allM.includes(S.ueFrom))?S.ueFrom:allM[0];
    const to=(S.ueTo&&allM.includes(S.ueTo))?S.ueTo:allM[allM.length-1];
    S.ueFrom=from; S.ueTo=to;
    const a=allM.indexOf(from), b=allM.indexOf(to);
    selMonths=allM.slice(Math.min(a,b),Math.max(a,b)+1);
    periodLabel=selMonths[0]+' – '+selMonths[selMonths.length-1]+' ('+selMonths.length+' months)';
    ctrls=modeToggle+'<span style="font-size:12px;color:var(--tx3)">From</span><select class="msel" style="width:140px" onchange="S.ueFrom=this.value;render()">'+opts(from)+'</select>'
      +'<span style="font-size:12px;color:var(--tx3)">To</span><select class="msel" style="width:140px" onchange="S.ueTo=this.value;render()">'+opts(to)+'</select>';
  }

  window.UE_SEL=selMonths;
  // Aggregate by matched SKU and portal
  ueLoadMap();
  const groups={}, unm={};
  const grand=ueBlank();
  ['blinkit','zepto','instamart'].forEach(p=>{
    selMonths.forEach(m=>{
      ueRowsFor(p,m).forEach(x=>{
        const mp=ueMapLookup(p,x.name);
        let k, label, mapped;
        if(mp){ k='M|'+mp.master.toLowerCase()+'|'+mp.pack; label=mp.master+(mp.pack?' · '+mp.pack:''); mapped=true; }
        else { const gr=ueGrams(x.name); k='A|'+(ueKey(x.name)||x.name)+'|'+gr; label=ueDisplay(x.name)+(gr?' · '+gr:''); mapped=false;
               unm[p+'|'+x.name]=[pLabel(p),x.name,'',gr]; }
        if(!groups[k]) groups[k]={key:k,names:{},tot:ueBlank(),portals:{},label:label,mapped:true};
        const g=groups[k];
        if(!mapped) g.mapped=false;
        g.names[x.name]=p;
        if(!g.portals[p]) g.portals[p]=ueBlank();
        ueAdd(g.portals[p],x); ueAdd(g.tot,x); ueAdd(grand,x);
      });
    });
  });
  const pickName=g=>g.label+(g.mapped?'':' <span class="ue-unm" title="Not in SKU_Map, matched automatically">Unmapped</span>');
  window.UE_UNMAPPED=Object.values(unm);
  const unmCount=window.UE_UNMAPPED.length;
  const mapBar=UE_MAP_LOADING&&!UE_MAP
    ? '<div class="ue-map-bar">Loading SKU_Map…</div>'
    : (UE_MAP_ERR
      ? '<div class="ue-map-bar warn">SKU_Map could not be loaded, all SKUs are auto matched by flavour + pack size. <button class="btn btn-outline btn-sm" onclick="ueLoadMap(true)">Retry</button></div>'
      : (unmCount
        ? '<div class="ue-map-bar warn">'+unmCount+' portal listing'+(unmCount>1?'s':'')+' not in SKU_Map, auto matched by flavour + pack size. <button class="btn btn-outline btn-sm" onclick="ueCopyUnmapped()">📋 Copy unmapped</button> <button class="btn btn-outline btn-sm" onclick="ueLoadMap(true)">↻ Reload map</button></div>'
        : '<div class="ue-map-bar ok">All listings mapped via SKU_Map. <button class="btn btn-outline btn-sm" onclick="ueLoadMap(true)">↻ Reload map</button></div>'));
  const list=Object.values(groups).sort((a,b)=>b.tot.gmv-a.tot.gmv);

  const pu=(v,q)=>q>0?v/q:0;
  const r2=v=>'₹'+(Math.round(v*100)/100).toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
  const calc=a=>{
    const cm1=a.ns-a.cogs-a.de-a.lab-a.log, net=cm1-a.promos-a.adsvis;
    return {cm1,net,pct:a.ns>0?net/a.ns*100:0};
  };
  const cells=a=>{
    const c=calc(a), q=a.qty;
    return '<td class="r">'+fmt(q)+'</td>'
      +'<td class="r">'+r2(pu(a.gmv,q))+'</td>'
      +'<td class="r ue-cost">'+r2(pu(a.comm,q))+'</td>'
      +'<td class="r ue-cost">'+r2(pu(a.gst,q))+'</td>'
      +'<td class="r ue-key">'+r2(pu(a.ns,q))+'</td>'
      +'<td class="r ue-cost">'+r2(pu(a.cogs,q))+'</td>'
      +'<td class="r ue-cost">'+r2(pu(a.de,q))+'</td>'
      +'<td class="r ue-cost">'+r2(pu(a.lab,q))+'</td>'
      +'<td class="r ue-cost">'+r2(pu(a.log,q))+'</td>'
      +'<td class="r ue-key">'+r2(pu(c.cm1,q))+'</td>'
      +'<td class="r ue-cost">'+r2(pu(a.promos,q))+'</td>'
      +'<td class="r ue-cost">'+r2(pu(a.adsvis,q))+'</td>'
      +'<td class="r ue-net '+pc(c.net)+'">'+r2(pu(c.net,q))+'</td>'
      +'<td class="c"><span class="pill '+pc(c.pct)+'">'+fmtPct(c.pct)+'</span></td>'
      +'<td class="r">₹'+fmt(c.net)+'</td>';
  };
  const portalsOrder=['blinkit','zepto','instamart'];
  const body=list.map((g,i)=>{
    const open=!!S.ueOpen[i];
    const srcTitle=Object.keys(g.names).map(n=>pLabel(g.names[n])+': '+n).join('\n').replace(/"/g,'&quot;');
    const pCount=Object.keys(g.portals).length;
    let h='<tr class="ue-main" data-ue="'+i+'" onclick="ueToggle('+i+')">'
      +'<td title="'+srcTitle+'"><span class="ue-car" id="ue-car-'+i+'">'+(open?'▾':'▸')+'</span><span class="ue-pc">'+pCount+'P</span>'+pickName(g)+'</td>'+cells(g.tot)+'</tr>';
    portalsOrder.forEach(p=>{
      if(!g.portals[p]) return;
      h+='<tr class="ue-sub ue-sub-'+i+'" style="display:'+(open?'table-row':'none')+'"><td class="ue-sub-lbl"><span class="ue-dot" style="background:'+pColor(p)+'"></span>'+pLabel(p)+'</td>'+cells(g.portals[p])+'</tr>';
    });
    return h;
  }).join('');
  const gc=calc(grand);
  const foot='<tr class="gt"><td>All SKUs (weighted)</td>'+cells(grand)+'</tr>';

  const kpi=(lbl,val,sub,cls)=>'<div class="card stat"><div class="lbl">'+lbl+'</div><div class="val '+(cls||'')+'">'+val+'</div><div class="sub">'+sub+'</div></div>';
  const kpis='<div class="g4 mb20">'
    +kpi('Units Sold',fmt(grand.qty),list.length+' matched SKUs across portals')
    +kpi('Avg Selling Price',r2(pu(grand.gmv,grand.qty)),'GMV per unit')
    +kpi('Net Realisation / Unit',r2(pu(grand.ns,grand.qty)),'After commission and GST')
    +kpi('Net Earning / Unit',r2(pu(gc.net,grand.qty)),fmtPct(gc.pct)+' of Net Sales · ₹'+fmt(gc.net)+' total',pc(gc.net))
    +'</div>';

  // Top 5 by Net Sales
  const top=[...list].sort((a,b)=>b.tot.ns-a.tot.ns).slice(0,5);
  const pctOf=(v,b)=>b>0?v/b*100:0;
  const amtPct=(v,b)=>'<div class="t5-amt '+(v<0?'neg':'')+'">₹'+fmt(v)+'</div><div class="t5-sub">'+fmtPct(pctOf(v,b))+' of NS</div>';
  const top5='<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Top 5 SKUs by Net Sales · '+periodLabel+'</div>'
    +'<div style="font-size:11.5px;color:var(--tx3)">All portals combined · CM2 = Net Earning</div></div>'
    +'<div class="twrap"><table class="dash-tbl t5-tbl"><thead><tr><th>SKU</th><th class="r">Qty</th><th class="r">Net Sales</th><th class="r">Gross Margin</th><th class="r">CM1</th><th class="r">Promos + Ads + Vis</th><th class="r">CM2</th><th class="r">Net Earning / Unit</th></tr></thead><tbody>'
    +top.map((g,i)=>{
      const a=g.tot, c=calc(a), gm=a.ns-a.cogs-a.de, mk=a.promos+a.adsvis;
      return '<tr><td><span class="t5-rank">'+(i+1)+'</span>'+g.label+'</td>'
        +'<td class="r">'+fmt(a.qty)+'</td>'
        +'<td class="r"><div class="t5-amt">₹'+fmt(a.ns)+'</div><div class="t5-sub">'+fmtPct(pctOf(a.ns,grand.ns))+' of total</div></td>'
        +'<td class="r">'+amtPct(gm,a.ns)+'</td>'
        +'<td class="r">'+amtPct(c.cm1,a.ns)+'</td>'
        +'<td class="r"><div class="t5-amt">₹'+fmt(mk)+'</div><div class="t5-sub">'+fmtPct(pctOf(mk,a.ns))+' of NS</div></td>'
        +'<td class="r">'+amtPct(c.net,a.ns)+'</td>'
        +'<td class="r"><span class="pill '+pc(c.net)+'">'+r2(pu(c.net,a.qty))+'</span></td></tr>';
    }).join('')
    +'</tbody></table></div>'+top5Insights()+'</div>';

  // 4 auto pointers under the Top 5 table
  function top5Insights(){
    if(!top.length||!(grand.ns>0)) return '';
    const R=g=>{const a=g.tot,c=calc(a);return {g,a,ns:a.ns,cm1:c.cm1,cm2:c.net,
      cm1P:pctOf(c.cm1,a.ns),cm2P:pctOf(c.net,a.ns),mkP:pctOf(a.promos+a.adsvis,a.ns),gmP:pctOf(a.ns-a.cogs-a.de,a.ns)};};
    const T=top.map(R), gc=calc(grand);
    const nm=x=>'<b>'+x.g.label+'</b>';
    const pts=[];
    // 1. Concentration
    const t5ns=T.reduce((s,x)=>s+x.ns,0), t5cm2=T.reduce((s,x)=>s+x.cm2,0);
    pts.push('<b>Concentration:</b> top 5 SKUs make '+fmtPct(pctOf(t5ns,grand.ns))+' of net sales across '+list.length+' SKUs; '+nm(T[0])+' alone is '+fmtPct(pctOf(T[0].ns,grand.ns))+'.');
    // 2. Profitability of the top 5
    const pos=T.filter(x=>x.cm2>=0).length;
    pts.push('<b>Profitability:</b> '+pos+' of '+T.length+' are CM2 positive. Top 5 CM2 is ₹'+fmt(t5cm2)+' ('+fmtPct(pctOf(t5cm2,t5ns))+' of their NS) vs ₹'+fmt(gc.net)+' ('+fmtPct(pctOf(gc.net,grand.ns))+') for the full portfolio.');
    // 3. Biggest drag and cause
    const worst=[...T].sort((a,b)=>a.cm2-b.cm2)[0];
    if(worst.cm2<0){
      const cause=worst.mkP>worst.cm1P
        ? 'promos + ads + vis at '+fmtPct(worst.mkP)+' of NS exceed its CM1 of '+fmtPct(worst.cm1P)+'; spend needs to fall below '+fmtPct(worst.cm1P)+' of NS to break even'
        : 'CM1 is already negative at '+fmtPct(worst.cm1P)+', so the issue is cost/price, not marketing';
      pts.push('<b>Biggest drag:</b> '+nm(worst)+' loses ₹'+fmt(Math.abs(worst.cm2))+'; '+cause+'.');
    } else {
      const best=[...T].sort((a,b)=>b.cm2-a.cm2)[0];
      pts.push('<b>Biggest contributor:</b> '+nm(best)+' earns ₹'+fmt(best.cm2)+' CM2 ('+fmtPct(best.cm2P)+' of NS).');
    }
    // 4. Margin headroom: best CM1% vs lowest gross margin %
    const hiCm1=[...T].sort((a,b)=>b.cm1P-a.cm1P)[0], loGm=[...T].sort((a,b)=>a.gmP-b.gmP)[0];
    pts.push('<b>Margin headroom:</b> '+nm(hiCm1)+' has the strongest CM1 at '+fmtPct(hiCm1.cm1P)+' of NS'
      +(hiCm1.cm2<0?' but still turns negative after spend ('+fmtPct(hiCm1.mkP)+' of NS)':'')
      +(loGm.g!==hiCm1.g?'; '+nm(loGm)+' has the thinnest gross margin at '+fmtPct(loGm.gmP)+', so pricing or COGS is the lever there':'')+'.');
    return '<div class="t5-ins"><div class="t5-ins-h">Key takeaways</div><ul>'+pts.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>';
  }

  // KPI strip shown only in fullscreen
  function ueFsStrip(){
    const chip=(lb,val,sub,cls)=>'<div class="fs-chip"><div class="fs-chip-lb">'+lb+'</div><div class="fs-chip-val '+(cls||'')+'">'+val+'</div>'+(sub?'<div class="fs-chip-sub">'+sub+'</div>':'')+'</div>';
    return '<div class="fs-strip"><div class="fs-meta"><span class="fs-month">All Portals · '+periodLabel+'</span></div><div class="fs-chips">'
      +chip('Units Sold',fmt(grand.qty),list.length+' SKUs')
      +chip('ASP',r2(pu(grand.gmv,grand.qty)),'GMV / unit')
      +chip('Net Realisation',r2(pu(grand.ns,grand.qty)),'per unit')
      +chip('Net Earning',r2(pu(gc.net,grand.qty)),fmtPct(gc.pct)+' of NS',pc(gc.net))
      +'</div></div>';
  }

  const head='<tr><th>SKU</th><th class="r">Qty</th><th class="r">ASP (GMV)</th><th class="r">Commission</th><th class="r">GST</th><th class="r">Net Realisation</th>'
    +'<th class="r">COGS</th><th class="r">Direct Exp</th><th class="r">Labour</th><th class="r">Logistics</th><th class="r">CM1 / Unit</th>'
    +'<th class="r">Promos</th><th class="r">Ads + Vis</th><th class="r">Net Earning / Unit</th><th class="c">% of NS</th><th class="r">Total Net Earning</th></tr>';

  return '<div class="ph"><div><div class="ph-title">Unit Economics</div><div class="ph-sub">All Portals · '+periodLabel+' · per unit</div></div>'
    +'<div class="ph-right" style="gap:8px"><span style="font-size:11px;color:var(--tx3)">Spend split</span>'+splitToggle+ctrls+'</div></div>'
    +kpis
    +(top.length?top5:'')
    +'<div class="card tcard sku-card" id="sku-card"><div class="thead-row"><div class="thead-title">Per Unit Waterfall · '+periodLabel+'</div>'
    +'<div class="flex gap8"><button class="btn btn-outline btn-sm ue-hide-fs" onclick="ueExportWorking()">📥 Export working</button><button class="btn btn-outline btn-sm" onclick="ueToggleAll(true)">▾ Expand all</button><button class="btn btn-outline btn-sm" onclick="ueToggleAll(false)">▴ Collapse all</button><button id="fs-btn" class="btn btn-sm fs-btn" onclick="toggleSkuFullscreen()">⛶ Expand</button></div></div>'
    +ueFsStrip()
    +'<div class="ue-hide-fs" style="padding:0 18px 10px;font-size:11.5px;color:var(--tx3)">GMV → commission (portal rate) → GST → Net Realisation → COGS, Direct Exp, Labour, Logistics → CM1 → Promos, Ads + Vis → Net Earning. NLC SKUs use Qty × NLC price for gross sales, same as the dashboard. Each pack size is its own row. Click a SKU to see each portal; hover the name to see the matched portal listings.</div>'
    +'<div class="ue-hide-fs">'+mapBar+'</div><div class="twrap"><table class="dash-tbl ue-tbl"><thead>'+head+'</thead><tbody>'+(body||emptyRow(16,'No SKUs'))+foot+'</tbody></table></div></div>';
}

// ── PROJECTED VS ACTUAL ───────────────────────────────
// Projections come from the proj_ chunks saved by the Projections app; actuals use the same maths as totals()
const PA_PORTALS = ['blinkit','zepto','instamart'];
const PA_RATES   = { blinkit:35, zepto:30, instamart:35 };
const PA_METRICS = [
  { k:'gmv',    lb:'GMV',       cost:false },
  { k:'ns',     lb:'Net Sales', cost:false },
  { k:'promos', lb:'Promos',    cost:true  },
  { k:'adsVis', lb:'Ads + Vis', cost:true  },
  { k:'cm2',    lb:'CM2',       cost:false },
];
const paBlank = () => ({ gmv:0, ns:0, promos:0, adsVis:0, cm2:0 });
const paAdd   = (a,b) => { PA_METRICS.forEach(m => { a[m.k] += +b[m.k] || 0; }); return a; };

function paVersions(){
  const out = {};
  Object.keys(S.data).forEach(k => {
    if (!k.startsWith('proj_')) return;
    const c = S.data[k];
    if (!c || !c.month || !c.portal || !c.portalSnap) return;
    const lbl = c.label || 'Base Case';
    if (!out[c.month]) out[c.month] = {};
    if (!out[c.month][lbl]) out[c.month][lbl] = {};
    out[c.month][lbl][c.portal] = c.portalSnap;
  });
  return out;
}
function paProjPortal(sn){ return { gmv:+sn.gmv||0, ns:+sn.ns||0, promos:+sn.promos||0, adsVis:+sn.ads||0, cm2:+sn.cm2||0 }; }
function paActualPortal(p,m){
  const e = S.data[dKey(p,m)]; if (!e) return null;
  const t = totals(e.skus, e.nlcSkus, e.config||S.config[p], e.portalTotals, e.nlcTotals);
  return { gmv:t.gmv, ns:t.netSales, promos:t.promos, adsVis:t.ads+t.vis, cm2:t.cm2 };
}
// SKU actuals with the same spend allocation as totals()
function paActualSkus(p,m){
  const e = S.data[dKey(p,m)]; if (!e) return [];
  const cfg = e.config||S.config[p], pt = e.portalTotals||{}, npt = e.nlcTotals||e.portalTotals||{};
  const splitBy = pt.splitBy||npt.splitBy||'netSales';
  const out = [];
  const grp = (arr,isNLC,g) => {
    const raw = arr.map(s => { const c = calcSKU(s,cfg,isNLC,0,0,0); return splitBy==='qty' ? (c.qty||+s.qty||0) : (c.netSales||0); });
    const tw = raw.reduce((a,v)=>a+v,0);
    arr.forEach((s,i) => {
      const sh = tw>0 ? raw[i]/tw : 0;
      const c = calcSKU(s,cfg,isNLC,
        blankOrUndef(s.ads)?(g.ads||0)*sh:0,
        blankOrUndef(s.visibility)?(g.vis||0)*sh:0,
        blankOrUndef(s.promos)?(g.promos||0)*sh:0);
      out.push({ name:s.name, isNLC, gmv:c.gmv, ns:c.netSales, promos:c.promos, adsVis:c.ads+c.vis, cm2:c.cm2 });
    });
  };
  grp(e.skus||[],false,pt);
  grp(e.nlcSkus||[],true,npt);
  return out;
}
const paSkuKey = (n,isNLC) => (isNLC?'n|':'r|')+ueNorm(n);

// Compares only portal-months present on both sides, so totals stay like for like
function paModel(months,label,vers){
  const m = { months:[], portals:{}, tot:{proj:paBlank(),act:paBlank()}, missing:[], rates:[] };
  PA_PORTALS.forEach(p => { m.portals[p] = { proj:paBlank(), act:paBlank(), pairs:0, skuMap:{}, skuMonths:0 }; });
  months.forEach(mo => {
    const row = { month:mo, proj:paBlank(), act:paBlank(), pairs:0, note:[] };
    const v = (vers[mo]||{})[label]||{};
    PA_PORTALS.forEach(p => {
      const sn = v[p], act = paActualPortal(p,mo);
      if (!sn && !act) return;
      if (!sn) { row.note.push(pLabel(p)+': no '+label); m.missing.push(pLabel(p)+' · '+mo+': no '+label); return; }
      if (!act) { row.note.push(pLabel(p)+': no actuals'); m.missing.push(pLabel(p)+' · '+mo+': no actuals'); return; }
      const pr = paProjPortal(sn), P = m.portals[p];
      paAdd(row.proj,pr); paAdd(row.act,act); paAdd(P.proj,pr); paAdd(P.act,act);
      paAdd(m.tot.proj,pr); paAdd(m.tot.act,act);
      row.pairs++; P.pairs++;
      const e = S.data[dKey(p,mo)], rate = +((e.config||S.config[p]).commission);
      if (rate !== PA_RATES[p]) m.rates.push(pLabel(p)+' · '+mo+' actuals use '+rate+'%, projection uses '+PA_RATES[p]+'%');
      const skus = Array.isArray(sn.skus) ? sn.skus : [];
      if (!skus.length) return;
      P.skuMonths++;
      skus.forEach(s => {
        const k = paSkuKey(s.name,s.isNLC);
        if (!P.skuMap[k]) P.skuMap[k] = { name:s.name, isNLC:!!s.isNLC, proj:paBlank(), act:paBlank(), hasP:false, hasA:false };
        paAdd(P.skuMap[k].proj,{ gmv:s.gmv, ns:s.netSales, promos:s.promos, adsVis:s.adsVis, cm2:s.cm2 });
        P.skuMap[k].hasP = true;
      });
      paActualSkus(p,mo).forEach(s => {
        const k = paSkuKey(s.name,s.isNLC);
        if (!P.skuMap[k]) P.skuMap[k] = { name:s.name, isNLC:s.isNLC, proj:paBlank(), act:paBlank(), hasP:false, hasA:false };
        paAdd(P.skuMap[k].act,s);
        P.skuMap[k].hasA = true;
      });
    });
    m.months.push(row);
  });
  return m;
}
function paVarData(proj,act,metric,nsP,nsA){
  const d = act-proj;
  const pct = proj ? d/Math.abs(proj)*100 : null;
  const good = d===0 ? null : (metric.cost ? d<0 : d>0);
  const pp = (nsP>0&&nsA>0) ? act/nsA*100-proj/nsP*100 : null;
  return { d, pct, pp, good, cls: good===null?'':(good?'pa-good':'pa-bad') };
}
const paSign  = v => (v>0?'+':v<0?'-':'');
const paSignL = v => paSign(v)+fmtL(Math.abs(v));
function paCells(proj,act,hasP,hasA){
  return PA_METRICS.map(m => {
    const pv = hasP===false ? '—' : fmtL(proj[m.k]);
    const av = hasA===false ? '—' : fmtL(act[m.k]);
    let vc = '<td class="r">—</td>';
    if (hasP!==false && hasA!==false) {
      const x = paVarData(proj[m.k],act[m.k],m,proj.ns,act.ns);
      const sub = m.k==='cm2'
        ? (x.pp===null?'—':paSign(x.pp)+Math.abs(x.pp).toFixed(2)+'pp')
        : (x.pct===null?'—':paSign(x.pct)+Math.abs(x.pct).toFixed(1)+'%');
      vc = '<td class="r '+x.cls+'">'+paSignL(x.d)+'<small>'+sub+'</small></td>';
    }
    return '<td class="r pa-start">'+pv+'</td><td class="r">'+av+'</td>'+vc;
  }).join('');
}
function paToggle(p){
  S.paOpen[p] = !S.paOpen[p];
  document.querySelectorAll('.pa-sub-'+p).forEach(r => { r.style.display = S.paOpen[p] ? 'table-row' : 'none'; });
  const c = document.getElementById('pa-car-'+p); if (c) c.textContent = S.paOpen[p] ? '▾' : '▸';
}
function paHead(first){
  const g = PA_METRICS.map(m => '<th class="pa-grp" colspan="3">'+m.lb+'</th>').join('');
  const s = PA_METRICS.map(() => '<th class="r pa-start">Proj</th><th class="r">Actual</th><th class="r">Var</th>').join('');
  return '<thead><tr><th>'+first+'</th>'+g+'</tr><tr><th></th>'+s+'</tr></thead>';
}

function viewProjVsActual(){
  const vers = paVersions();
  const allM = MONTHS.filter(m => vers[m]);
  if (!allM.length) return '<div class="ph"><div><div class="ph-title">Projected vs Actual</div></div></div><div class="card empty"><div class="eicon">🎯</div><p>No saved projections yet.</p></div>';
  const mode = S.paMode||'single';
  const opts = sel => allM.map(m => '<option value="'+m+'"'+(m===sel?' selected':'')+'>'+m+'</option>').join('');
  const btn = (on,l,c) => '<button onclick="'+c+'" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+(on?'var(--green)':'#fff')+';color:'+(on?'#fff':'var(--tx3)')+'">'+l+'</button>';
  const toggle = '<div style="display:flex;border:1.5px solid var(--border);border-radius:6px;overflow:hidden">'+btn(mode==='single','Single Month',"S.paMode='single';render()")+btn(mode==='range','Month Range',"S.paMode='range';render()")+'</div>';
  let months, ctrls, period;
  if (mode==='single') {
    const sel = (S.paMonth&&allM.includes(S.paMonth)) ? S.paMonth : allM[allM.length-1];
    S.paMonth = sel; months = [sel]; period = sel;
    ctrls = '<select class="msel" onchange="S.paMonth=this.value;render()">'+opts(sel)+'</select>';
  } else {
    const from = (S.paFrom&&allM.includes(S.paFrom)) ? S.paFrom : allM[0];
    const to   = (S.paTo&&allM.includes(S.paTo)) ? S.paTo : allM[allM.length-1];
    S.paFrom = from; S.paTo = to;
    const a = MONTHS.indexOf(from), b = MONTHS.indexOf(to);
    months = MONTHS.slice(Math.min(a,b),Math.max(a,b)+1).filter(m => vers[m]||PA_PORTALS.some(p=>S.data[dKey(p,m)]));
    period = months[0]+' – '+months[months.length-1];
    ctrls = '<span style="font-size:12px;color:var(--tx3)">From</span><select class="msel" style="width:140px" onchange="S.paFrom=this.value;render()">'+opts(from)+'</select>'
      +'<span style="font-size:12px;color:var(--tx3)">To</span><select class="msel" style="width:140px" onchange="S.paTo=this.value;render()">'+opts(to)+'</select>';
  }
  const labels = [...new Set(months.flatMap(m => Object.keys(vers[m]||{})))].sort();
  const defLabel = labels.find(l => l.toLowerCase()==='base case') || labels[0] || 'Base Case';
  const label = labels.includes(S.paLabel) ? S.paLabel : defLabel;
  S.paLabel = label;
  const lblSel = '<select class="msel" style="width:140px" onchange="S.paLabel=this.value;render()">'+labels.map(l=>'<option value="'+l.replace(/"/g,'&quot;')+'"'+(l===label?' selected':'')+'>'+l+'</option>').join('')+'</select>';
  const m = paModel(months,label,vers);
  window.PA_CTX = { months, label, period, model:m };
  const hdr = '<div class="ph"><div><div class="ph-title">Projected vs Actual</div><div class="ph-sub">All Portals · '+period+' · '+label+'</div></div>'
    +'<div class="ph-right" style="gap:8px;flex-wrap:wrap">'+toggle+ctrls+lblSel
    +'<button class="btn btn-outline btn-sm" onclick="paExport()" style="background:#fff;border:1.5px solid var(--green);color:var(--green);font-weight:600;white-space:nowrap">📥 Export Excel</button></div></div>';

  const pairs = PA_PORTALS.reduce((a,p)=>a+m.portals[p].pairs,0);
  const bars = [];
  if (m.rates.length) bars.push('<div class="ue-map-bar warn" style="margin:0 0 10px">Commission mismatch: '+m.rates.join(' | ')+'. Fix the actuals rate in Enter Data for a like for like view.</div>');
  if (m.missing.length) bars.push('<div class="ue-map-bar warn" style="margin:0 0 10px">Excluded from totals: '+m.missing.join(' | ')+'</div>');
  if (!pairs && mode==='single' && typeof paRunning==='function'){ const r = paRunning(months[0], label); if (r) return r; }
  if (!pairs) return hdr+bars.join('')+'<div class="card empty"><div class="eicon">🎯</div><p>No month here has both '+label+' and actuals.</p></div>';

  const T = m.tot;
  const kpis = '<div class="pa-kpis mb20">'+PA_METRICS.map(x => {
    const v = paVarData(T.proj[x.k],T.act[x.k],x,T.proj.ns,T.act.ns);
    const line = x.k==='cm2'
      ? (v.pp===null?'—':paSign(v.pp)+Math.abs(v.pp).toFixed(2)+'pp · '+fmtPct(T.act.ns>0?T.act.cm2/T.act.ns*100:0)+' vs '+fmtPct(T.proj.ns>0?T.proj.cm2/T.proj.ns*100:0))
      : (v.pct===null?'—':paSign(v.pct)+Math.abs(v.pct).toFixed(1)+'%');
    return '<div class="card stat"><div class="lbl">'+x.lb+'</div><div class="val" style="font-size:20px">'+fmtL(T.act[x.k])+'</div><div class="pa-kpi-p">Proj '+fmtL(T.proj[x.k])+'</div><div class="pa-kpi-v '+v.cls+'">'+line+'</div></div>';
  }).join('')+'</div>';

  const portalRows = PA_PORTALS.map(p => {
    const P = m.portals[p]; if (!P.pairs) return '';
    const open = !!S.paOpen[p], disp = open?'table-row':'none';
    let h = '<tr class="pa-main" onclick="paToggle(\''+p+'\')"><td><span id="pa-car-'+p+'" style="color:var(--green);font-weight:700;margin-right:6px">'+(open?'▾':'▸')+'</span>'+pLabel(p)+'</td>'+paCells(P.proj,P.act)+'</tr>';
    if (P.skuMonths < P.pairs) h += '<tr class="pa-sub pa-note pa-sub-'+p+'" style="display:'+disp+'"><td colspan="16">Saved before SKU rows were stored. Re-pull and re-save in Projections to see SKUs'+(P.skuMonths?' for all months. SKUs below cover only the newer saves.':'.')+'</td></tr>';
    Object.values(P.skuMap).sort((a,b)=>Math.max(b.act.ns,b.proj.ns)-Math.max(a.act.ns,a.proj.ns)).forEach(s => {
      h += '<tr class="pa-sub pa-sub-'+p+'" style="display:'+disp+'"><td title="'+String(s.name).replace(/"/g,'&quot;')+'">'+(s.isNLC?'<span class="ntag">NLC</span> ':'')+shortN(s.name)+'</td>'+paCells(s.proj,s.act,s.hasP,s.hasA)+'</tr>';
    });
    return h;
  }).join('');
  const portalTbl = '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Portal Variance · '+period+'</div><div style="font-size:11.5px;color:var(--tx3)">Click a portal for SKUs · Var = Actual − Proj</div></div>'
    +'<div class="twrap"><table class="dash-tbl pa-tbl">'+paHead('Portal')+'<tbody>'+portalRows
    +'<tr class="gt"><td>Total</td>'+paCells(T.proj,T.act)+'</tr></tbody></table></div></div>';

  const monthTbl = mode!=='range' ? '' : '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Month by Month · '+label+'</div></div>'
    +'<div class="twrap"><table class="dash-tbl pa-tbl">'+paHead('Month')+'<tbody>'
    +m.months.map(r => r.pairs
      ? '<tr><td>'+r.month+(r.note.length?' <span class="ue-unm" title="'+r.note.join(', ')+'">Partial</span>':'')+'</td>'+paCells(r.proj,r.act)+'</tr>'
      : '<tr class="pa-miss"><td>'+r.month+'</td><td colspan="15" style="text-align:center">'+(r.note.join(', ')||'No '+label+' or actuals')+'</td></tr>').join('')
    +'<tr class="gt"><td>Total</td>'+paCells(T.proj,T.act)+'</tr></tbody></table></div></div>';

  return hdr+bars.join('')+kpis+monthTbl+portalTbl;
}

// Month not closed yet: show the Running CM2 total of all portals, with a warning
function paRunning(monthLabel, label){
  const ym = rcYm(monthLabel); if (!ym || !rcMonthsWithData().includes(ym)) return null;
  if (typeof ueLoadMap==='function' && !UE_MAP) ueLoadMap();
  RC_CODE_IX = null;
  const M = rcModel(ym, rcScenOf(label) || S.rcLabel);
  if (!rcLast(M, RC_P)) return null;
  const vers = paVersions(), allM = MONTHS.filter(m => vers[m]);
  const mSel = '<select class="msel" onchange="S.paMonth=this.value;render()">'+allM.map(m => '<option value="'+m+'"'+(m===monthLabel?' selected':'')+'>'+m+'</option>').join('')+'</select>';
  const lSel = '<div class="rc-seg">'+RC_SCEN.map(sc => { const ok = M.proj.labels.includes(sc); return '<button class="'+(sc===M.proj.label?'on':'')+'"'+(ok?' onclick="S.paLabel=\''+sc+'\';S.rcLabel=\''+sc+'\';render()"':' disabled style="opacity:.45;cursor:not-allowed"')+'>'+sc.replace(' Case','')+'</button>'; }).join('')+'</div>';
  const btn = (on,l,c) => '<button onclick="'+c+'" style="padding:5px 14px;font-size:11px;font-weight:600;border:none;cursor:pointer;font-family:Poppins,sans-serif;background:'+(on?'var(--green)':'#fff')+';color:'+(on?'#fff':'var(--tx3)')+'">'+l+'</button>';
  const toggle = '<div style="display:flex;border:1.5px solid var(--border);border-radius:6px;overflow:hidden">'+btn(true,'Single Month',"")+btn(false,'Month Range',"S.paMode='range';render()")+'</div>';
  const last = rcLast(M, RC_P), dd = d => +d.slice(8,10)+' '+RC_MN[+d.slice(5,7)-1].slice(0,3);
  const est = RC_P.filter(p => M.portals[p].promoMissing).map(pLabel);
  const ws = M.warn.filter(Boolean);
  return rcCss()+'<div class="ph"><div><div class="ph-title">Projected vs Actual <span class="rc-draft">RUNNING · DRAFT</span></div><div class="ph-sub">All Portals · '+monthLabel+' · month not closed, running total to '+dd(last)+'</div></div>'
    + '<div class="ph-right" style="gap:8px;flex-wrap:wrap">'+toggle+mSel+lSel+'<button class="btn btn-outline btn-sm" onclick="S.rcMonth=\''+ym+'\';go(\'running\')">Portal wise → Running CM2</button></div></div>'
    + '<div class="rc-banner warn" style="margin:0 0 12px;font-size:13px">⚠ <b>Draft, not final.</b> '+monthLabel+' is not closed, so this is the Running CM2 total of all three portals from the weekly files, compared with the '+(M.proj.label||'projection')+' target for the same days. '
      + 'The final comparison replaces this automatically once '+monthLabel+' CM2 actuals are entered.</div>'
    + (ws.length ? '<div class="ue-map-bar warn" style="margin:0 0 14px">'+ws.join(' · ')+'</div>' : '')
    + rcCompareBanner(M, RC_P) + '<div style="height:12px"></div>' + rcScorecard(M, RC_P) + rcRoom(M, RC_P) + rcWeekTable(M, RC_P) + rcProdTable(M, RC_P);
}

function paExport(){
  const ctx = window.PA_CTX; if (!ctx) return;
  const run = () => {
    const m = ctx.model, r2 = v => Math.round((+v||0)*100)/100;
    const head = first => { const h = first.slice(); PA_METRICS.forEach(x => h.push(x.lb+' Proj',x.lb+' Actual',x.lb+' Var')); h.push('CM2% Proj','CM2% Actual','CM2% Var (pp)'); return h; };
    const vals = (pr,ac,hasP,hasA) => {
      const o = [];
      PA_METRICS.forEach(x => o.push(hasP===false?'':r2(pr[x.k]), hasA===false?'':r2(ac[x.k]), (hasP===false||hasA===false)?'':r2(ac[x.k]-pr[x.k])));
      const cp = pr.ns>0?pr.cm2/pr.ns*100:0, ca = ac.ns>0?ac.cm2/ac.ns*100:0;
      o.push(hasP===false?'':r2(cp), hasA===false?'':r2(ca), (hasP===false||hasA===false)?'':r2(ca-cp));
      return o;
    };
    const wb = XLSX.utils.book_new();
    const pr = [head(['Portal'])];
    PA_PORTALS.forEach(p => { const P = m.portals[p]; if (P.pairs) pr.push([pLabel(p),...vals(P.proj,P.act)]); });
    pr.push(['Total',...vals(m.tot.proj,m.tot.act)]);
    XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(pr),'Portal');
    const mo = [head(['Month'])];
    m.months.forEach(r => { if (r.pairs) mo.push([r.month,...vals(r.proj,r.act)]); });
    XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(mo),'Monthly');
    const sk = [head(['Portal','SKU','Type'])];
    PA_PORTALS.forEach(p => Object.values(m.portals[p].skuMap).forEach(s => sk.push([pLabel(p),s.name,s.isNLC?'NLC':'Regular',...vals(s.proj,s.act,s.hasP,s.hasA)])));
    XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet(sk),'SKU');
    XLSX.writeFile(wb,'Snackible_Proj_vs_Actual_'+(ctx.period+'_'+ctx.label).replace(/[^a-zA-Z0-9]+/g,'_')+'.xlsx');
    toast('✅ Exported');
  };
  if (typeof XLSX !== 'undefined') run();
  else { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload = run; s.onerror = () => toast('Failed to load XLSX library','err'); document.head.appendChild(s); }
}

// ── AI Insights ──────────────────────────────────────
function viewInsights() {
  const portals = ['blinkit', 'zepto', 'instamart'];
  const allMonths = MONTHS.filter(m => portals.some(p => S.data[dKey(p, m)]));

  const monthOptions = allMonths.map(m => `<option value="${m}">${m}</option>`).join('');

  return `<div class="ph"><div><div class="ph-title">AI Insights</div><div class="ph-sub">Ask questions about your CM2 data</div></div></div>
  <div class="card" style="padding:24px;max-width:860px">
    <div style="font-size:13px;font-weight:600;color:var(--tx2);margin-bottom:16px">Select Month Range</div>
    <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:20px">
      <select id="ai-from" style="font-family:Poppins,sans-serif;font-size:13px;padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;color:var(--tx);background:var(--card)">
        ${monthOptions}
      </select>
      <span style="color:var(--tx3);font-size:13px">to</span>
      <select id="ai-to" style="font-family:Poppins,sans-serif;font-size:13px;padding:8px 12px;border:1.5px solid var(--border);border-radius:8px;color:var(--tx);background:var(--card)">
        ${allMonths.map((m,i) => `<option value="${m}" ${i===allMonths.length-1?'selected':''}>${m}</option>`).join('')}
      </select>
    </div>
    <div style="font-size:13px;font-weight:600;color:var(--tx2);margin-bottom:10px">Your Question</div>
    <textarea id="ai-question" placeholder="e.g. What happened to CM2 from April to June 2026? Which portal improved the most?" style="width:100%;box-sizing:border-box;font-family:Poppins,sans-serif;font-size:13px;padding:12px;border:1.5px solid var(--border);border-radius:8px;color:var(--tx);background:var(--card);resize:vertical;min-height:90px;outline:none;line-height:1.6"></textarea>
    <div style="display:flex;gap:10px;margin-top:14px;flex-wrap:wrap">
      <button onclick="runAiInsight()" style="font-family:Poppins,sans-serif;font-size:13px;font-weight:600;padding:10px 24px;background:var(--green);color:#fff;border:none;border-radius:8px;cursor:pointer">✨ Generate Insight</button>
      <button onclick="document.getElementById('ai-question').value='What happened to CM2 across all portals in the selected months?'" style="font-family:Poppins,sans-serif;font-size:12px;padding:10px 14px;background:transparent;color:var(--tx3);border:1.5px solid var(--border);border-radius:8px;cursor:pointer">CM2 Overview</button>
      <button onclick="document.getElementById('ai-question').value='Which portal had the best CM2% and why? What drove the difference?'" style="font-family:Poppins,sans-serif;font-size:12px;padding:10px 14px;background:transparent;color:var(--tx3);border:1.5px solid var(--border);border-radius:8px;cursor:pointer">Portal Comparison</button>
      <button onclick="document.getElementById('ai-question').value='How did marketing spend (Ads+Vis and Promos) impact CM2% over the selected period?'" style="font-family:Poppins,sans-serif;font-size:12px;padding:10px 14px;background:transparent;color:var(--tx3);border:1.5px solid var(--border);border-radius:8px;cursor:pointer">Marketing Impact</button>
    </div>
  </div>
  <div id="ai-result" style="max-width:860px;margin-top:16px"></div>`;
}

async function runAiInsight() {
  const fromMonth = document.getElementById('ai-from').value;
  const toMonth   = document.getElementById('ai-to').value;
  const question  = document.getElementById('ai-question').value.trim();
  if (!question) { toast('Please enter a question', 'err'); return; }

  const portals = ['blinkit', 'zepto', 'instamart'];
  const allMonths = MONTHS.filter(m => portals.some(p => S.data[dKey(p, m)]));
  const fromIdx = allMonths.indexOf(fromMonth);
  const toIdx   = allMonths.indexOf(toMonth);
  const selMonths = allMonths.slice(Math.min(fromIdx, toIdx), Math.max(fromIdx, toIdx) + 1);

  // Build data context
  const dataContext = selMonths.map(m => {
    const row = { month: m };
    portals.forEach(p => {
      const e = S.data[dKey(p, m)];
      if (!e) return;
      const t = totals(e.skus, e.nlcSkus, e.config || S.config[p], e.portalTotals, e.nlcTotals);
      row[p] = {
        gmv:      Math.round(t.gmv),
        netSales: Math.round(t.netSales),
        cm1:      Math.round(t.cm1),
        cm1Pct:   +t.cm1Pct.toFixed(2),
        cm2:      Math.round(t.cm2),
        cm2Pct:   +t.cm2Pct.toFixed(2),
        promos:   Math.round(t.promos),
        ads:      Math.round(t.ads + t.vis),
        commission: Math.round(t.commission),
        cogs:     Math.round(t.cogs),
      };
    });
    return row;
  });

  const resultEl = document.getElementById('ai-result');
  resultEl.innerHTML = `<div class="card" style="padding:24px;max-width:860px">
    <div style="display:flex;align-items:center;gap:12px;color:var(--tx3);font-size:13px">
      <div style="width:20px;height:20px;border:3px solid var(--border);border-top-color:var(--green);border-radius:50%;animation:spin 0.8s linear infinite"></div>
      Analysing your data...
    </div>
  </div>`;

  try {
    const prompt = `You are a financial analyst for Snackible, an Indian D2C millet snack brand. 
You have access to monthly CM2 waterfall data across Blinkit, Zepto, and Instamart (Q-commerce portals).

CM2 Waterfall: GMV → Net Sales (after commission + GST) → Gross Margin (after COGS + Direct Exp) → CM1 (after Labour + Logistics) → CM2 (after Promos + Ads+Visibility).

Here is the monthly data for the selected period:
${JSON.stringify(dataContext, null, 2)}

All monetary values are in Indian Rupees (₹). Percentages are % of Net Sales unless stated otherwise.

Answer this question concisely and insightfully in 150-250 words. Use specific numbers from the data. Format with short paragraphs, no bullet points:
${question}`;

    const res = await fetch('/api/insights', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    const data = await res.json();
    if (data.error) throw new Error(data.error);
    const text = data.text || 'No response received.';

    resultEl.innerHTML = `<div class="card" style="padding:24px;max-width:860px">
      <div style="font-size:11px;font-weight:700;color:var(--tx3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:14px">AI Analysis · ${fromMonth} to ${toMonth}</div>
      <div style="font-size:14px;line-height:1.8;color:var(--tx)">${text.split('\n\n').join('</p><p style="margin-top:12px">').split('\n').join('<br>')}</div>
      <div style="margin-top:16px;font-size:11px;color:var(--tx3);border-top:1px solid var(--border);padding-top:12px">Generated by Claude · Based on ${selMonths.length} month(s) of data across ${portals.filter(p=>selMonths.some(m=>S.data[dKey(p,m)])).length} portals</div>
    </div>`;
  } catch(e) {
    resultEl.innerHTML = `<div class="card" style="padding:24px;max-width:860px;border:1.5px solid #FCA5A5">
      <div style="color:#DC2626;font-size:13px">Error: ${e.message}</div>
    </div>`;
  }
}

// ── Nav ───────────────────────────────────────────────
function deleteMonth(month){
  if(!confirm('Delete '+pLabel(S.portal)+' · '+month+'? This cannot be undone.')) return;
  delete S.data[dKey(S.portal,month)];
  // persist() never existed, so Delete Month used to crash; delete the server chunk instead
  fetch(SHEET_IMPORT_URL + '?action=deleteChunk&chunkKey=' + encodeURIComponent('cm2_chunk_' + dKey(S.portal,month)), { cache: 'no-store' }).catch(()=>{});
  S.month=null;
  render();
  toast('🗑 Deleted '+pLabel(S.portal)+' · '+month);
}

function go(v) { if(v==='entry' && !isAdmin){ toast('Access restricted','err'); return; } if(v==='entry' && S.view!=='entry' && !ES._want) ES._key=null; S.view=v; render(); }
function setPortal(p) { const prevMonth=S.month; S.portal=p; S.month=(prevMonth&&S.data[dKey(p,prevMonth)])?prevMonth:null; render(); }
function setDashSplit(v){ S.dashSplit=v; render(); }
function delMonth(p,m){ if(!confirm('Delete '+pLabel(p)+' · '+m+'?'))return; delete S.data[dKey(p,m)]; fetch(SHEET_IMPORT_URL + '?action=deleteChunk&chunkKey=' + encodeURIComponent('cm2_chunk_' + dKey(p,m)), { cache: 'no-store' }); S.month=null; toast('Deleted '+m); render(); }


// ── Injected UI styles (sidebar collapse, table spacing, frozen SKU column) ──
(function injectUiStyles(){
  if(document.getElementById('cm2-ui-styles')) return;
  const st=document.createElement('style'); st.id='cm2-ui-styles';
  st.textContent=`
  .sidebar{transition:width .2s,min-width .2s}
  .sb-logo{display:flex;align-items:flex-start;justify-content:space-between;gap:8px}
  .sb-toggle{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:#fff;border-radius:6px;cursor:pointer;font-size:14px;line-height:1;padding:4px 8px;font-family:Poppins,sans-serif}
  .sb-toggle:hover{background:rgba(255,255,255,.18)}
  .sidebar.collapsed{width:72px!important;min-width:72px!important;padding-left:10px!important;padding-right:10px!important;overflow:hidden}
  .sidebar.collapsed .sb-lbl,.sidebar.collapsed .sec-label{display:none!important}
  .sidebar.collapsed .sb-logo{justify-content:center}
  .sidebar.collapsed .nav-item{justify-content:center;padding-left:0;padding-right:0}
  .sidebar.collapsed .portal-chips{display:flex;flex-direction:column;gap:6px}
  .sidebar.collapsed .pchip{text-align:center;padding-left:0;padding-right:0}
  .dash-tbl th,.dash-tbl td{padding:13px 16px!important}
  .dash-tbl td{font-size:14px!important}
  .dash-tbl th{font-size:11.5px!important}
  .dash-tbl .pill{font-size:12.5px!important;padding:3px 9px}
  .dash-tbl small{font-size:12px}
  .dash-tbl th:first-child,.dash-tbl td:first-child{position:sticky;left:0;z-index:2;background:#fff;box-shadow:inset -1px 0 0 #D9E3E2}
  .dash-tbl thead th{position:sticky;top:0;z-index:4;background:#F3F8F7;box-shadow:inset 0 -1px 0 #D9E3E2}
  .dash-tbl thead th:first-child{z-index:5;left:0;background:#F3F8F7;box-shadow:inset -1px -1px 0 #D9E3E2}
  .sku-card .twrap{max-height:72vh;overflow:auto}
  .fs-btn{background:var(--green);color:#fff;border:1.5px solid var(--green);font-weight:600;white-space:nowrap}
  .fs-btn:hover{opacity:.9}
  .fs-strip{display:none}
  .ue-tbl tr.ue-main{cursor:pointer}
  .t5-tbl td{vertical-align:middle}
  .t5-ins{margin:4px 18px 16px;padding:12px 16px;background:#F7FBFA;border:1px solid #DCEBE8;border-radius:10px}
  .t5-ins-h{font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#02514F;margin-bottom:6px}
  .t5-ins ul{margin:0;padding-left:18px}
  .t5-ins li{font-size:13px;line-height:1.6;color:#334155;margin:3px 0}
  .t5-ins b{color:#0F172A}
  .t5-tbl .t5-amt{font-weight:700;color:#0F172A}
  .t5-tbl .t5-amt.neg{color:var(--neg)}
  .t5-tbl .t5-sub{font-size:11.5px;color:#64748B;margin-top:2px}
  .t5-tbl .t5-rank{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#02514F;color:#fff;font-size:11px;font-weight:700;margin-right:9px}
  .t5-tbl tbody td:first-child{background:#fff!important}
  .ue-unm{font-size:10px;font-weight:700;color:#9A5B00;background:#FFF4E5;border-radius:4px;padding:1px 6px;margin-left:6px}
  .ue-map-bar{margin:0 18px 10px;padding:8px 12px;border-radius:8px;font-size:12px;background:#F3F8F7;color:#334155;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .ue-map-bar.warn{background:#FFF8EC;color:#7A4A00}
  .ue-map-bar.ok{background:#EEF6F5;color:#02514F}
  .dash-tbl.ue-tbl tbody tr td:first-child{background:#fff!important}
  .dash-tbl.ue-tbl tbody tr.ue-sub td:first-child{background:#FAFCFC!important}
  .dash-tbl.ue-tbl tbody tr.gt td:first-child{background:#EEF6F5!important}
  .dash-tbl.ue-tbl tbody tr.ue-main:hover td{background:#F3F8F7!important}
  .ue-tbl .ue-car{display:inline-block;width:16px;color:var(--green);font-weight:700}
  .ue-tbl .ue-pc{font-size:10px;font-weight:700;color:#64748B;background:#EEF2F1;border-radius:4px;padding:1px 5px;margin-right:7px;display:inline-block;min-width:16px;text-align:center}
  .ue-tbl tr.ue-sub td{background:#FAFCFC;font-size:13px!important;padding-top:9px!important;padding-bottom:9px!important}
  .ue-tbl tr.ue-sub td:first-child{background:#FAFCFC;padding-left:34px!important;color:#475569}
  .ue-tbl .ue-dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px}
  .ue-tbl td.ue-cost{color:#64748B}
  .ue-tbl td.ue-key{font-weight:700;color:#0F172A}
  .ue-tbl td.ue-net{font-weight:700}
  .ue-tbl td.ue-net.pos{color:var(--pos)}
  .ue-tbl td.ue-net.neg{color:var(--neg)}
  .kpi-grid{width:100%;border-collapse:collapse;margin-top:10px;border-top:1px solid #EEF2F1;font-size:12px}
  .kpi-grid th{font-size:10px;color:var(--tx3);font-weight:700;text-align:right;padding:6px 0 2px;text-transform:uppercase;letter-spacing:.03em}
  .kpi-grid td{padding:3px 0 3px 6px;text-align:right;color:#1E293B;white-space:nowrap;font-weight:500}
  .kpi-grid td:first-child,.kpi-grid th:first-child{text-align:left;color:#64748B;font-weight:600;padding-left:0}
  .kpi-grid tr:first-child td{padding-top:7px}
  .kpi-grid tr.kg-now td{font-weight:700;color:#0F172A}
  .kpi-grid td.kg-up{color:var(--pos);font-weight:600}
  .kpi-grid td.kg-dn{color:var(--neg);font-weight:600}
  .sku-card.is-fs{position:fixed;inset:0;z-index:9999;margin:0;border-radius:0;width:100vw;height:100vh;max-width:none;display:flex;flex-direction:column;background:#fff;padding:16px 24px;box-sizing:border-box;overflow:hidden}
  .sku-card:fullscreen{width:100vw;height:100vh;background:#fff}
  .sku-card.is-fs .fs-strip{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;padding:10px 0 14px}
  .sku-card.is-fs .twrap{flex:1;max-height:none;min-height:0}
  .sku-card.is-fs .saved-metrics{display:none}
  .sku-card.is-fs .ue-hide-fs,.sku-card:fullscreen .ue-hide-fs{display:none!important}
  .fs-meta{display:flex;align-items:center;gap:10px}
  .fs-month{font-size:14px;font-weight:600;color:var(--tx)}
  .fs-chips{display:flex;gap:10px;flex-wrap:wrap}
  .fs-chip{background:#F3F8F7;border:1px solid #D9E3E2;border-radius:8px;padding:8px 14px;min-width:120px}
  .fs-chip-lb{font-size:10px;font-weight:700;color:var(--tx3);text-transform:uppercase;letter-spacing:.05em}
  .fs-chip-val{font-size:17px;font-weight:700;color:var(--tx)}
  .fs-chip-sub{font-size:11px;color:var(--tx3)}
  .fs-chip-val.pos{color:var(--pos)}
  .fs-chip-val.neg{color:var(--neg)}
  .dash-tbl tbody td:first-child{white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;max-width:300px!important;width:300px;min-width:300px}
  .dash-tbl thead th:first-child{min-width:300px}
  .dash-tbl tr.gt td:first-child{background:#EEF6F5}
  .dash-tbl tr[style] td:first-child{background:inherit}
  .dash-tbl td.nlc-ref{background:#E4E9F0!important;color:#64748B;font-style:italic}
  .dash-tbl tr.promo-sub{display:none}
  .dash-tbl.show-promo tr.promo-sub{display:table-row}
  .dash-tbl tr.promo-sub td{padding-top:4px!important;padding-bottom:8px!important;background:#FAFCFC;border-top:none;font-size:12.5px!important;color:var(--tx3)}
  .dash-tbl tr.promo-sub td:first-child{background:#FAFCFC;font-style:italic;padding-left:28px!important}
  .dash-tbl .ps-val{white-space:nowrap}
  .dash-tbl .ps-val span{display:inline-block;background:#FFF4E5;color:#9A5B00;border-radius:4px;padding:2px 6px;margin-left:4px;font-weight:600}
  .dash-tbl .ps-val small{font-weight:500;opacity:.8}
  .dash-tbl tr.prev-sub{display:none}
  .dash-tbl.show-prev tr.prev-sub{display:table-row}
  .dash-tbl.pvn1 tr.pv-k2,.dash-tbl.pvn1 tr.pv-k3,.dash-tbl.pvn2 tr.pv-k3{display:none!important}
  .dash-tbl.show-prev tr.prev-sub.pv-k2 td,.dash-tbl.show-prev tr.prev-sub.pv-k3 td{padding-top:2px!important}
  .pv-ctl{display:inline-flex;align-items:stretch}
  .pv-ctl .btn{border-top-right-radius:0;border-bottom-right-radius:0}
  .pv-sel{border:1.5px solid var(--border);border-left:none;border-radius:0 6px 6px 0;font-family:Poppins,sans-serif;font-size:12px;font-weight:600;padding:0 6px;background:#fff;color:var(--tx);cursor:pointer}
  .dash-tbl tr.prev-sub td{padding-top:3px!important;padding-bottom:7px!important;background:#F6F8FC;border-top:none;font-size:12px!important;color:#475569;line-height:1.35}
  .dash-tbl tr.prev-sub td:first-child{background:#F6F8FC;font-style:italic;padding-left:28px!important;color:#64748B}
  .dash-tbl tr.prev-sub.pv-tot td,.dash-tbl tr.prev-sub.pv-tot td:first-child{background:#EAF0F7}
  .dash-tbl .pv-lbl small{display:block;font-size:10.5px;font-style:normal;opacity:.75}
  .dash-tbl .pv-c{white-space:nowrap}
  .dash-tbl .pv-v{font-weight:600;color:#334155}
  .dash-tbl .pv-v small{font-weight:500;color:#64748B;font-size:11px}
  .dash-tbl .pv-d{font-size:11.5px;font-weight:600;color:#64748B}
  .dash-tbl .pv-d .up{color:var(--pos)}
  .dash-tbl .pv-d .dn{color:var(--neg)}
  .dash-tbl tr.pct-row{display:none}
  .dash-tbl.show-pct tr.pct-row{display:table-row}
  .dash-tbl tr.pct-toggle td{padding-top:6px!important;padding-bottom:6px!important;background:#fff;border-bottom:none}
  .dash-tbl .pct-btn{background:#fff;border:1.5px solid var(--green);color:var(--green);border-radius:6px;padding:4px 12px;font-size:12.5px;font-weight:600;cursor:pointer;font-family:Poppins,sans-serif}
  .dash-tbl .pct-btn:hover{background:#EEF6F5}
  .dash-tbl tr.pct-row td{padding-top:8px!important;padding-bottom:8px!important;font-size:13px!important;font-weight:600;color:var(--green);background:#F7FBFA}
  .dash-tbl tr.pct-row td:first-child{background:#F7FBFA;color:#1E293B;font-weight:600;-webkit-font-smoothing:antialiased}
  .dash-tbl tr.pct-row td{color:#02514F}
  .pa-kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:14px}
  .pa-kpi-p{font-size:12px;color:var(--tx3);margin-top:4px}
  .pa-kpi-v{font-size:12.5px;font-weight:600;margin-top:2px}
  .pa-good{color:var(--pos)!important}
  .pa-bad{color:var(--neg)!important}
  .pa-tbl th,.pa-tbl td{padding:10px 12px!important;font-size:13px!important;white-space:nowrap}
  .pa-tbl th{font-size:11px!important}
  .pa-tbl th.pa-grp{text-align:center;border-left:2px solid #D9E3E2}
  .pa-tbl td.pa-start,.pa-tbl th.pa-start{border-left:2px solid #E7EEED}
  .dash-tbl.pa-tbl tbody td:first-child,.dash-tbl.pa-tbl thead th:first-child{min-width:230px!important;width:230px;max-width:230px!important}
  .pa-tbl thead tr:nth-child(2) th{top:37px}
  .pa-tbl td small{display:block;font-size:11px;font-weight:500;opacity:.85}
  .pa-tbl tr.pa-main{cursor:pointer}
  .pa-tbl tr.pa-sub td{background:#FAFCFC;font-size:12.5px!important;color:#475569}
  .dash-tbl.pa-tbl tr.pa-sub td:first-child{padding-left:30px!important;background:#FAFCFC}
  .pa-tbl tr.pa-note td{background:#FFF8EC;color:#7A4A00;font-size:12px!important}
  .dash-tbl.pa-tbl tr.pa-note td:first-child{background:#FFF8EC;position:static;max-width:none!important;width:auto;min-width:0!important;white-space:normal!important}
  .pa-tbl tr.pa-miss td{color:var(--tx3);font-style:italic}
  @media(max-width:1100px){.pa-kpis{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  document.head.appendChild(st);
})();

// Keep main content aligned when the sidebar is position:fixed
function syncSidebarOffset(){
  const sb=document.querySelector('.sidebar'), mn=document.querySelector('.main');
  if(!sb||!mn) return;
  if(getComputedStyle(sb).position==='fixed'){
    mn.style.marginLeft=sb.offsetWidth+'px';
    mn.style.transition='margin-left .2s';
    setTimeout(()=>{ mn.style.marginLeft=sb.offsetWidth+'px'; },220);
  }
}

// ═══════════════════════════════════════════════════════
//  RUNNING CM2 (draft) · weekly portal files vs projection
//  Storage: chunks in the same backend (no backend change)
//    rc_<YYYY-MM>_<portal>_<type>  → day level rows for that month
//    rc_meta                        → new product codes, NLC changes, Ads + Vis to date
// ═══════════════════════════════════════════════════════
const RC_P = ['blinkit','zepto','instamart'];
const RC_KINDS = { 'blinkit|sales':'Blinkit Sales + Promos', 'zepto|sales':'Zepto Sales', 'zepto|promos':'Zepto Promos', 'instamart|sales':'Instamart Sales', 'instamart|promos':'Instamart Promos' };
const RC_MN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const rcYm = label => { const [m,y] = String(label||'').split(' '); const i = RC_MN.indexOf(m); return i<0 ? '' : y+'-'+('0'+(i+1)).slice(-2); };
const rcLabel = ym => RC_MN[+ym.slice(5,7)-1]+' '+ym.slice(0,4);
const rcDays = ym => new Date(+ym.slice(0,4), +ym.slice(5,7), 0).getDate();
const rcEsc = s => String(s==null?'':s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let RC_UP = null;   // parsed files waiting to be saved

function rcMeta(){ const m = S.data.rc_meta; return (m && typeof m==='object') ? m : { codes:{}, nlc:{}, adsvis:{} }; }
function rcChunk(ym,p,t){ return S.data['rc_'+ym+'_'+p+'_'+t] || null; }
function rcMonthsWithData(){
  const s = new Set();
  Object.keys(S.data).forEach(k => { const m = k.match(/^rc_(\d{4}-\d{2})_/); if (m) s.add(m[1]); });
  return [...s].sort();
}

// ── Dates ─────────────────────────────────────────────
function rcDate(v){
  if (v==null || v==='') return null;
  if (v instanceof Date && !isNaN(v)) return v.getFullYear()+'-'+('0'+(v.getMonth()+1)).slice(-2)+'-'+('0'+v.getDate()).slice(-2);
  if (typeof v==='number' && v>20000 && v<80000) { const d = new Date(Math.round((Math.floor(v+1e-6)-25569)*864e5)); return d.toISOString().slice(0,10); }
  const s = String(v).trim(); let x;
  if ((x = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return x[1]+'-'+('0'+x[2]).slice(-2)+'-'+('0'+x[3]).slice(-2);
  if ((x = s.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})/))) return x[3]+'-'+('0'+x[2]).slice(-2)+'-'+('0'+x[1]).slice(-2);
  const mi = (s.toLowerCase().match(/[a-z]{3,}/g)||[]).map(w => RC_MN.map(m=>m.slice(0,3).toLowerCase()).indexOf(w.slice(0,3))).find(i => i>=0);
  const yy = s.match(/\b(\d{4})\b/), dd = s.replace(/\b\d{4}\b/,'').match(/\b(\d{1,2})\b/);
  if (mi!==undefined && yy && dd) return yy[1]+'-'+('0'+(mi+1)).slice(-2)+'-'+('0'+dd[1]).slice(-2);
  return null;
}
const rcNum = v => { if (typeof v==='number') return isFinite(v)?v:0; const n = parseFloat(String(v==null?'':v).replace(/[^0-9.\-]/g,'')); return isFinite(n)?n:0; };
function rcDayList(a,b){ const out=[]; let t=Date.UTC(+a.slice(0,4),+a.slice(5,7)-1,+a.slice(8,10)); const e=Date.UTC(+b.slice(0,4),+b.slice(5,7)-1,+b.slice(8,10)); while(t<=e && out.length<400){ out.push(new Date(t).toISOString().slice(0,10)); t+=864e5; } return out; }
// Monday to Sunday weeks, cut at month start and end
function rcWeeks(ym){
  const n = rcDays(ym), out = []; let cur = null;
  for (let d=1; d<=n; d++){
    const iso = ym+'-'+('0'+d).slice(-2), dow = new Date(+ym.slice(0,4), +ym.slice(5,7)-1, d).getDay();
    if (!cur || dow===1){ cur = { from:iso, to:iso, days:0 }; out.push(cur); }
    cur.to = iso; cur.days++;
  }
  return out.map((w,i) => Object.assign(w, { n:i+1 }));
}

// ── Product identity: portal code → master product ──
// Sales files carry the full name (with grammage); promo files often do not.
// So a code is identified from its sales name first, then from the name in hand.
let RC_CODE_IX = null;
function rcCodeIndex(){
  if (RC_CODE_IX) return RC_CODE_IX;
  const ix = {};
  if (typeof ueMapLookup!=='function' || !UE_MAP || !UE_MAP.exact) return ix;
  const add = (p, code, name) => { const k = p+'|'+code; if (ix[k]) return; const m = ueMapLookup(p, name); if (m) ix[k] = m; };
  Object.keys(S.data).forEach(k => { const c = S.data[k]; if (!/^rc_\d{4}-\d{2}_/.test(k) || !c || c.t!=='sales') return; (c.rows||[]).forEach(r => add(c.p, r[1], r[2])); });
  if (RC_UP) RC_UP.files.filter(f=>!f.err && f.t==='sales').forEach(f => f.recs.forEach(r => add(f.p, r[1], r[2])));
  return (RC_CODE_IX = ix);
}
function rcMasterOf(p, code, name){
  const meta = rcMeta(), o = (meta.codes||{})[p+'|'+code];
  if (o && o.master) return { master:o.master, pack:o.pack||'', src:'confirmed' };
  const ci = rcCodeIndex()[p+'|'+code];
  if (ci) return { master:ci.master, pack:ci.pack, src:'SKU_Map' };
  if (typeof ueMapLookup==='function' && UE_MAP && UE_MAP.exact){
    const m = ueMapLookup(p, name);
    if (m) return { master:m.master, pack:m.pack, src:'SKU_Map' };
  }
  return null;
}
const rcMKey = m => (m.master+'|'+(m.pack||'')).toLowerCase();

// Latest CM2 dashboard month before ym for a portal
function rcPrevCM2(p, ym){
  const idx = MONTHS.indexOf(rcLabel(ym));
  for (let i = (idx<0?MONTHS.length:idx)-1; i>=0; i--){ const e = S.data[dKey(p,MONTHS[i])]; if (e) return { m:MONTHS[i], e }; }
  return null;
}
// cost per master product: same portal last month, else any portal last month, else confirmed cost
function rcCostIndex(ym){
  const idx = { byP:{}, any:{} };
  RC_P.forEach(p => {
    const pv = rcPrevCM2(p, ym); if (!pv) return;
    [...(pv.e.skus||[]), ...(pv.e.nlcSkus||[])].forEach(s => {
      const c = +s.cost||0; if (!c) return;
      const m = (typeof ueMapLookup==='function' && UE_MAP && UE_MAP.exact) ? ueMapLookup(p, s.name) : null; if (!m) return;
      const k = rcMKey(m); (idx.byP[p] = idx.byP[p]||{})[k] = c; if (!idx.any[k]) idx.any[k] = c;
    });
  });
  return idx;
}
// Instamart NLC: products that were NLC in last month's CM2, then this month's changes (from the 1st)
function rcNlcState(ym){
  const base = {};
  const pv = rcPrevCM2('instamart', ym);
  if (pv) (pv.e.nlcSkus||[]).forEach(s => {
    const m = (typeof ueMapLookup==='function' && UE_MAP && UE_MAP.exact) ? ueMapLookup('instamart', s.name) : null;
    if (m && +s.nlc_price>0) base[rcMKey(m)] = { nlc:true, price:+s.nlc_price, master:m.master, pack:m.pack, src:'CM2 '+pv.m };
  });
  const ch = (rcMeta().nlc||{})[ym] || {};
  Object.keys(ch).forEach(k => { base[k] = Object.assign({}, base[k]||{}, ch[k], { src:'Changed for '+rcLabel(ym) }); });
  return base;
}

// ── Read portal files ─────────────────────────────────
function rcLoadXLSX(){
  if (typeof XLSX!=='undefined') return Promise.resolve();
  return new Promise((res,rej) => { const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; s.onload=res; s.onerror=()=>rej(new Error('Could not load Excel library')); document.head.appendChild(s); });
}
// Each file type is recognised by its own column names
const RC_SIGS = [
  { kind:'blinkit|sales',    need:['item_id','qty_sold','mrp_gmv'] },
  { kind:'zepto|promos',     need:['zeptoskucode','promoclaimamt'] },
  { kind:'zepto|sales',      need:['sku number','gross merchandise value'] },
  { kind:'instamart|promos', need:['item_code','discount_spend'] },
  { kind:'instamart|sales',  need:['item_code','units_sold','gmv'] },
];
function rcDetect(rows){
  for (let i=0; i<Math.min(rows.length,30); i++){
    const h = (rows[i]||[]).map(x => String(x==null?'':x).trim().toLowerCase());
    for (const sg of RC_SIGS) if (sg.need.every(n => h.includes(n))) return { kind:sg.kind, hdr:i, head:h };
  }
  return null;
}
async function rcPick(files){
  files = [...(files||[])]; if (!files.length) return;
  toast('Reading '+files.length+' file'+(files.length>1?'s':'')+'…');
  try { await rcLoadXLSX(); } catch(e){ toast(e.message,'err'); return; }
  const out = [];
  for (const f of files){
    try {
      const buf = await f.arrayBuffer(), isCsv = /\.(csv|txt)$/i.test(f.name);
      const wb = XLSX.read(buf, { type:'array', raw:isCsv, cellDates:false });
      let hit = null, rows = null;
      for (const sn of wb.SheetNames){
        const a = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header:1, raw:true, defval:'', blankrows:false });
        const d = rcDetect(a); if (d){ hit = d; rows = a; break; }
      }
      if (!hit){ out.push({ file:f.name, err:'Not recognised. Expected one of the 5 portal exports.' }); continue; }
      out.push(rcParse(f.name, hit, rows));
    } catch(e){ out.push({ file:f.name, err:String(e.message||e) }); }
  }
  RC_UP = RC_UP && RC_UP.files ? RC_UP : { files:[], newCodes:{}, nlc:{}, adsvis:{} };
  out.forEach(o => { RC_UP.files = RC_UP.files.filter(x => x.file!==o.file); RC_UP.files.push(o); });
  rcFindNewCodes(); render();
}
function rcParse(file, hit, rows){
  const [p,t] = hit.kind.split('|'), H = hit.head, col = n => H.indexOf(n);
  const body = rows.slice(hit.hdr+1).filter(r => r && r.some(c => c!=='' && c!=null));
  const recs = []; let skipped = 0;
  if (hit.kind==='blinkit|sales'){
    const cD=col('date'), cC=col('item_id'), cN=col('product_name'), cQ=col('qty_sold'), cG=col('mrp_gmv'), cP=col('total_brand_fund');
    body.forEach(r => { const d=rcDate(r[cD]); if(!d){skipped++;return;} recs.push([d, String(r[cC]).trim(), String(r[cN]).trim(), rcNum(r[cQ]), rcNum(r[cG]), cP>=0?rcNum(r[cP]):0]); });
  } else if (hit.kind==='zepto|sales'){
    const cD=col('date'), cC=col('sku number'), cN=col('sku name'), cQ=col('sales (qty) - units'), cG=col('gross merchandise value');
    body.forEach(r => { const d=rcDate(r[cD]); if(!d){skipped++;return;} recs.push([d, String(r[cC]).trim(), String(r[cN]).trim(), rcNum(r[cQ]), rcNum(r[cG]), 0]); });
  } else if (hit.kind==='instamart|sales'){
    const cD=col('ordered_date')>=0?col('ordered_date'):col('order_date'), cC=col('item_code'), cN=col('product_name'), cV=col('variant'), cQ=col('units_sold'), cG=col('gmv');
    body.forEach(r => { const d=rcDate(r[cD]); if(!d){skipped++;return;} const v=cV>=0?String(r[cV]).trim():''; recs.push([d, String(Math.round(rcNum(r[cC]))||String(r[cC]).trim()), String(r[cN]).trim()+(/\d/.test(v)?' '+v:''), rcNum(r[cQ]), rcNum(r[cG]), 0]); });
  } else if (hit.kind==='instamart|promos'){
    const cD=col('order_date')>=0?col('order_date'):col('ordered_date'), cC=col('item_code'), cN=col('product_name'), cA=col('discount_spend');
    body.forEach(r => { const d=rcDate(r[cD]); if(!d){skipped++;return;} recs.push([d, String(Math.round(rcNum(r[cC]))||String(r[cC]).trim()), String(r[cN]).trim(), 0, 0, rcNum(r[cA])]); });
  } else if (hit.kind==='zepto|promos'){
    // Claims come per 10-day window. Each row is spread later over the days its promo actually ran inside that window.
    const cGF=col('generatedfrom'), cGT=col('generatedtill'), cS=col('startdate'), cE=col('enddate'), cC=col('zeptoskucode'), cN=col('skuname'), cW=col('weight'), cU=col('unitofmeasure'), cA=col('promoclaimamt');
    body.forEach(r => {
      const gf=rcDate(r[cGF]), gt=rcDate(r[cGT]); if(!gf||!gt){skipped++;return;}
      let s=rcDate(r[cS])||gf, e=rcDate(r[cE])||gt; if (s<gf) s=gf; if (e>gt) e=gt; if (s>e){ s=gf; e=gt; }
      const nm = String(r[cN]).trim()+(cW>=0&&rcNum(r[cW])?' '+rcNum(r[cW])+' '+String(r[cU]||'').toLowerCase().replace('gram','g'):'');
      recs.push([s, e, String(r[cC]).trim(), nm, rcNum(r[cA])]);
    });
  }
  const isRange = hit.kind==='zepto|promos';
  // roll up to one row per day (or promo range) and product code; cities are not needed here
  const agg = {}, names = {};
  recs.forEach(r => {
    if (isRange){ const k = r[0]+'|'+r[1]+'|'+r[2]; names[r[2]] = names[r[2]]||r[3]; const o = agg[k] = agg[k]||[r[0], r[1], r[2], names[r[2]], 0]; o[4] += r[4]; }
    else { const k = r[0]+'|'+r[1]; names[r[1]] = names[r[1]]||r[2]; const o = agg[k] = agg[k]||[r[0], r[1], names[r[1]], 0, 0, 0]; o[3] += r[3]; o[4] += r[4]; o[5] += r[5]; }
  });
  const raw = recs.length; recs.length = 0;
  Object.values(agg).forEach(o => { o.forEach((v,i) => { if (typeof v==='number') o[i] = Math.round(v*100)/100; }); recs.push(o); });
  const dates = recs.map(r => r[0]).concat(isRange ? recs.map(r => r[1]) : []).sort();
  const sum = i => recs.reduce((a,r)=>a+(+r[i]||0),0);
  return { file, kind:hit.kind, p, t, recs, raw, skipped, from:dates[0], to:dates[dates.length-1],
    qty: isRange?0:sum(3), gmv: isRange?0:sum(4), promos: isRange?sum(4):sum(5),
    codes: [...new Set(recs.map(r => isRange ? r[2] : r[1]))] };
}
// Codes never seen and not matched by name need a product + cost before saving
function rcFindNewCodes(){
  if (!RC_UP) return;
  RC_CODE_IX = null;
  const keep = RC_UP.newCodes || {}; RC_UP.newCodes = {};
  const ym = rcUpMonth(); const cost = rcCostIndex(ym);
  RC_UP.files.filter(f => !f.err).forEach(f => {
    const nameOf = {}; f.recs.forEach(r => { const c = f.kind==='zepto|promos' ? r[2] : r[1]; nameOf[c] = f.kind==='zepto|promos' ? r[3] : r[2]; });
    Object.keys(nameOf).forEach(c => {
      const m = rcMasterOf(f.p, c, nameOf[c]);
      const k = f.p+'|'+c;
      const needCost = m && !(cost.byP[f.p]||{})[rcMKey(m)] && !cost.any[rcMKey(m)] && !((rcMeta().codes||{})[k]||{}).cost;
      if (!m || needCost) RC_UP.newCodes[k] = Object.assign({ p:f.p, code:c, name:nameOf[c], master:m?m.master:'', pack:m?m.pack:'', cost:'', nlc:false, price:'' , needMaster:!m }, keep[k]||{});
    });
  });
}
function rcUpMonth(){
  if (!RC_UP || !RC_UP.files.length) return S.rcMonth || rcYm(MONTHS[MONTHS.length-1]);
  const last = RC_UP.files.filter(f=>!f.err&&f.to).map(f=>f.to).sort().pop();
  return last ? last.slice(0,7) : (S.rcMonth||'');
}

// ── Save ──────────────────────────────────────────────
async function rcSave(){
  if (!RC_UP || !RC_UP.files.filter(f=>!f.err).length){ toast('Add the portal files first','err'); return; }
  const miss = Object.values(RC_UP.newCodes||{}).filter(n => !n.master || !(+n.cost>0) || (n.p==='instamart' && n.nlc && !(+n.price>0)));
  if (miss.length){ toast(miss.length+' new product'+(miss.length>1?'s need':' needs')+' details first','err'); return; }
  const btn = document.getElementById('rc-save'); if (btn){ btn.disabled = true; btn.textContent = 'Saving…'; }
  try {
    const touched = {};
    RC_UP.files.filter(f=>!f.err).forEach(f => {
      const isRange = f.kind==='zepto|promos';
      // which months does this file cover, and which dates inside each month
      const byMonth = {};
      f.recs.forEach(r => {
        if (!isRange){ (byMonth[r[0].slice(0,7)] = byMonth[r[0].slice(0,7)]||[]).push(r); return; }
        // a range that crosses months is cut by days
        const days = rcDayList(r[0], r[1]), per = {};
        days.forEach(d => { per[d.slice(0,7)] = (per[d.slice(0,7)]||0)+1; });
        Object.keys(per).forEach(ym => { const ds = days.filter(d=>d.slice(0,7)===ym); (byMonth[ym] = byMonth[ym]||[]).push([ds[0], ds[ds.length-1], r[2], r[3], r[4]*per[ym]/days.length]); });
      });
      Object.keys(byMonth).forEach(ym => {
        const key = 'rc_'+ym+'_'+f.p+'_'+f.t;
        const old = S.data[key] || { ym, p:f.p, t:f.t, rows:[], files:[] };
        const inMonth = (f.from<ym+'-01'?ym+'-01':f.from), toM = (f.to>ym+'-'+rcDays(ym)?ym+'-'+rcDays(ym):f.to);
        // the new file replaces everything already saved for its dates, so nothing is counted twice
        const keepRows = old.rows.filter(r => r[0] < inMonth || r[0] > toM);
        const chunk = { ym, p:f.p, t:f.t, rows: keepRows.concat(byMonth[ym]).sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0),
          files: (old.files||[]).filter(x => x.to < inMonth || x.from > toM).concat([{ file:f.file, from:inMonth, to:toM, at:new Date().toISOString().slice(0,16).replace('T',' ') }]) };
        touched[key] = chunk;
      });
    });
    // meta: new products, NLC changes, Ads + Vis to date
    const meta = JSON.parse(JSON.stringify(rcMeta()));
    meta.codes = meta.codes||{}; meta.nlc = meta.nlc||{}; meta.adsvis = meta.adsvis||{};
    const ym = rcUpMonth();
    Object.values(RC_UP.newCodes||{}).forEach(n => {
      meta.codes[n.p+'|'+n.code] = { master:n.master, pack:n.pack, cost:+n.cost, name:n.name, added:ym };
      if (n.p==='instamart' && n.nlc){ (meta.nlc[ym] = meta.nlc[ym]||{})[rcMKey(n)] = { nlc:true, price:+n.price, master:n.master, pack:n.pack }; }
    });
    Object.keys(RC_UP.nlc||{}).forEach(k => { (meta.nlc[ym] = meta.nlc[ym]||{})[k] = RC_UP.nlc[k]; });
    Object.keys(RC_UP.adsvis||{}).forEach(p => { const v = RC_UP.adsvis[p]; if (v!=='' && v!=null) (meta.adsvis[ym] = meta.adsvis[ym]||{})[p] = { amt:+v, at:new Date().toISOString().slice(0,10) }; });
    touched.rc_meta = meta;
    for (const k of Object.keys(touched)){
      const r = await saveChunk('cm2_chunk_'+k, touched[k]);
      if (!r.ok) throw new Error(r.err||'Save failed');
      S.data[k] = touched[k];
    }
    S.rcMonth = ym; RC_UP = null; S.rcUpOpen = false;
    toast('Saved · Running CM2 updated for '+rcLabel(ym));
  } catch(e){ toast('Not saved: '+e.message,'err'); }
  render();
}
async function rcSaveAdsOnly(){
  const ym = S.rcMonth; const meta = JSON.parse(JSON.stringify(rcMeta())); meta.adsvis = meta.adsvis||{};
  RC_P.forEach(p => { const el = document.getElementById('rc-av-'+p); if (el && el.value!=='') (meta.adsvis[ym] = meta.adsvis[ym]||{})[p] = { amt:+el.value, at:new Date().toISOString().slice(0,10) }; });
  const r = await saveChunk('cm2_chunk_rc_meta', meta);
  if (!r.ok){ toast('Not saved: '+(r.err||''),'err'); return; }
  S.data.rc_meta = meta; toast('Ads + Visibility saved'); render();
}
// Ads + Visibility: projection by default, actual only when someone enters it
function rcAvBar(M, ps){
  return ps.map(p => { const P = M.portals[p]; if (!P.lastDay) return '';
    const dd = d => +d.slice(8,10)+' '+RC_MN[+d.slice(5,7)-1].slice(0,3), till = dd(P.lastDay), n = +P.lastDay.slice(8,10);
    const editing = S.rcAvEdit===p, proj = P.avSrc==='projection';
    let h = '<div class="card mb20" style="padding:14px 18px;border:1.5px solid '+(proj||P.avSrc==='mixed'?'#F5C979':'#9FD3C6')+';background:'+(proj||P.avSrc==='mixed'?'#FFFBF0':'#F3FAF7')+'">'
      + '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div style="font-size:13px">📣 <b>'+pLabel(p)+' Ads + Visibility, 1–'+till+': '+fmtL(P.av)+'</b> · '
      + (P.avSrc==='actual' ? '<span class="rc-tag ok">Actual</span> <span class="rc-sm">entered '+rcEsc(P.avAt||'')+(P.avNote?' · '+rcEsc(P.avNote):'')+'</span>'
        : P.avSrc==='mixed' ? '<span class="rc-tag warn">Part actual, part projection</span> <span class="rc-sm">'+rcEsc(P.avNote)+'</span>'
        : P.avSrc==='projection' ? '<span class="rc-tag warn">Taken from '+(M.proj.label||'')+' projection</span> <span class="rc-sm">no actual entered: '+fmtL(P.snap?+P.snap.ads||0:0)+' for the month × '+n+'/'+M.D+' days</span>'
        : '<span class="rc-tag bad">Not entered, no projection</span>')
      + '</div>'
      + (isAdmin && !editing ? '<div style="display:flex;gap:8px"><button class="btn btn-sm" style="background:var(--green);color:#fff" onclick="S.rcAvEdit=\''+p+'\';render()">✏ '+(P.avEnt?'Edit actual':'Enter actual')+'</button>'+(P.avEnt?'<button class="btn btn-outline btn-sm" onclick="rcAvReset(\''+p+'\')">↺ Use projection</button>':'')+'</div>' : '')
      + '</div>';
    if (isAdmin && editing) h += '<div style="margin-top:12px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><span style="font-size:12.5px">Actual Ads + Visibility spent on '+pLabel(p)+' from <b>1 to '+till+'</b> only (not the full month):</span>'
      + '<input id="rc-av-in" class="rc-in" type="number" min="0" placeholder="₹ spent 1–'+till+'" value="'+(P.avEnt && P.avEnt.upto===P.lastDay ? P.avEnt.amt : '')+'" style="width:160px">'
      + '<button class="btn btn-sm" style="background:var(--green);color:#fff" onclick="rcAvSave(\''+p+'\',\''+P.lastDay+'\')">💾 Save</button><button class="btn btn-outline btn-sm" onclick="S.rcAvEdit=null;render()">Cancel</button>'
      + '<div class="rc-sm" style="width:100%">Projection for these '+n+' days is '+fmtL(P.snap?(+P.snap.ads||0)*n/M.D:0)+'. Leave it if you do not know the actual. When newer files come in, days after '+till+' use the projection until you update this.</div></div>';
    return h + '</div>'; }).join('');
}
async function rcAvSave(p, upto){
  const v = (document.getElementById('rc-av-in')||{}).value;
  if (v==='' || isNaN(+v) || +v<0){ toast('Enter the amount spent','err'); return; }
  const ym = S.rcMonth, meta = JSON.parse(JSON.stringify(rcMeta())); meta.adsvis = meta.adsvis||{};
  (meta.adsvis[ym] = meta.adsvis[ym]||{})[p] = { amt:+v, upto, at:new Date().toISOString().slice(0,10) };
  const r = await saveChunk('cm2_chunk_rc_meta', meta);
  if (!r.ok){ toast('Not saved: '+(r.err||''),'err'); return; }
  S.data.rc_meta = meta; S.rcAvEdit = null; toast(pLabel(p)+' Ads + Vis saved as actual'); render();
}
async function rcAvReset(p){
  if (!confirm('Remove the entered '+pLabel(p)+' Ads + Visibility and use the projection instead?')) return;
  const ym = S.rcMonth, meta = JSON.parse(JSON.stringify(rcMeta()));
  if (meta.adsvis && meta.adsvis[ym]) delete meta.adsvis[ym][p];
  const r = await saveChunk('cm2_chunk_rc_meta', meta);
  if (!r.ok){ toast('Not saved: '+(r.err||''),'err'); return; }
  S.data.rc_meta = meta; toast(pLabel(p)+' Ads + Vis now uses the projection'); render();
}
async function rcClearMonth(ym){
  if (!confirm('Remove all Running CM2 uploads for '+rcLabel(ym)+'? CM2 months, projections and City Sales are not touched.')) return;
  for (const k of Object.keys(S.data).filter(k => k.startsWith('rc_'+ym+'_'))){
    await fetch(SHEET_IMPORT_URL+'?action=deleteChunk&chunkKey='+encodeURIComponent('cm2_chunk_'+k),{cache:'no-store'}).catch(()=>{});
    delete S.data[k];
  }
  toast('Cleared '+rcLabel(ym)); render();
}

// ── Model: day level facts → weeks, month to date, products ──
// Only three scenarios are compared: Base, Best and Worst Case (other saved labels are ignored)
const RC_SCEN = ['Base Case','Best Case','Worst Case'];
function rcScenOf(l){ const x = String(l||'').toLowerCase(); return x.includes('worst') ? 'Worst Case' : x.includes('best') ? 'Best Case' : x.includes('base') ? 'Base Case' : null; }
function rcProjection(ym, label){
  const vers = typeof paVersions==='function' ? paVersions() : {};
  const byLabel = vers[rcLabel(ym)] || {}, scen = {};
  Object.keys(byLabel).forEach(l => { const sc = rcScenOf(l); if (sc && !scen[sc]) scen[sc] = byLabel[l]; });
  const labels = RC_SCEN.filter(sc => scen[sc]);
  const lb = labels.includes(label) ? label : (labels.includes('Base Case') ? 'Base Case' : labels[0] || null);
  const ignored = Object.keys(byLabel).filter(l => !rcScenOf(l));
  return { labels, label:lb, snaps: lb ? scen[lb] : {}, ignored };
}
function rcModel(ym, label){
  const D = rcDays(ym), weeks = rcWeeks(ym), proj = rcProjection(ym, label), cost = rcCostIndex(ym), nlc = rcNlcState(ym);
  const meta = rcMeta(), adsvis = (meta.adsvis||{})[ym] || {};
  const M = { ym, D, weeks, proj, portals:{}, warn:[] };
  RC_P.forEach(p => {
    const pv = rcPrevCM2(p, ym), cfg = (S.data[dKey(p, rcLabel(ym))]||{}).config || (pv && pv.e.config) || S.config[p] || {};
    const comm = (+cfg.commission||0)/100, tax = (+cfg.tax||0)/100;
    const sn = proj.snaps[p];
    // Direct Exp, Labour, Logistics: % used in the projection (estimate), else CM2 settings
    const pctOf = (a,b,def) => (sn && +sn.ns>0) ? (+sn[a]||0)/(+sn.ns) : def/100;
    const rDE = pctOf('de','ns',+cfg.directExp||0), rLab = pctOf('lab','ns',+cfg.labour||0), rLog = pctOf('log','ns',+cfg.logistics||0);
    const sales = rcChunk(ym,p,'sales'), promoD = p==='instamart' ? rcChunk(ym,p,'promos') : null, promoR = p==='zepto' ? rcChunk(ym,p,'promos') : null;
    const day = {}, prod = {}, noCost = {}, noMaster = {};
    const getProd = (code, name) => {
      const m = rcMasterOf(p, code, name);
      const key = m ? rcMKey(m) : 'code|'+code;
      if (!prod[key]){
        const nl = (p==='instamart' && m) ? nlc[key] : null;
        const c = m ? ((cost.byP[p]||{})[key] || cost.any[key] || ((meta.codes||{})[p+'|'+code]||{}).cost || 0) : (((meta.codes||{})[p+'|'+code]||{}).cost||0);
        if (!m) noMaster[code] = name; else if (!c) noCost[key] = m.master+(m.pack?' · '+m.pack:'');
        prod[key] = { key, label: m ? m.master+(m.pack?' · '+m.pack:'') : name, nlc: !!(nl && nl.nlc), price: nl && nl.nlc ? +nl.price||0 : 0, cost:+c||0, days:{} };
      }
      return prod[key];
    };
    const addDay = (pr, d, q, g, promo) => {
      const x = pr.days[d] = pr.days[d] || { qty:0, gmv:0, promos:0 };
      x.qty += q; x.gmv += g; x.promos += promo;
    };
    (sales ? sales.rows : []).forEach(r => { if (r[0].slice(0,7)!==ym) return; addDay(getProd(r[1], r[2]), r[0], +r[3]||0, +r[4]||0, +r[5]||0); });
    (promoD ? promoD.rows : []).forEach(r => { if (r[0].slice(0,7)!==ym) return; addDay(getProd(r[1], r[2]), r[0], 0, 0, +r[5]||0); });
    // Zepto: spread each claim over its promo days by that product's daily units, else evenly
    (promoR ? promoR.rows : []).forEach(r => {
      const pr = getProd(r[2], r[3]), ds = rcDayList(r[0], r[1]).filter(d => d.slice(0,7)===ym); if (!ds.length) return;
      const w = ds.map(d => (pr.days[d]||{}).qty||0), tw = w.reduce((a,v)=>a+v,0);
      ds.forEach((d,i) => addDay(pr, d, 0, 0, (+r[4]||0) * (tw>0 ? w[i]/tw : 1/ds.length)));
    });
    // P&L per product per day
    const covered = new Set((sales?sales.rows:[]).filter(r=>r[0].slice(0,7)===ym).map(r=>r[0]));
    const lastDay = [...covered].sort().pop() || null;
    Object.values(prod).forEach(pr => {
      Object.keys(pr.days).forEach(d => {
        const x = pr.days[d];
        const gross = pr.nlc ? x.qty*pr.price : x.gmv*(1-comm);
        x.ns = gross/(1+tax); x.cogs = x.qty*pr.cost; x.de = x.ns*rDE; x.lab = x.ns*rLab; x.log = x.ns*rLog;
        x.cm1 = x.ns - x.cogs - x.de - x.lab - x.log; x.adsvis = 0;
      });
    });
    // Analysis date: sales and promos must cover the same days. Cut at whichever file ends first.
    const lastSales = lastDay;
    let lastPromo = lastSales, promoMissing = false;
    if (p==='instamart' || p==='zepto'){
      const pc = p==='instamart' ? promoD : promoR;
      const ds = (pc ? pc.rows : []).map(r => p==='zepto' ? r[1] : r[0]).filter(d => d && d.slice(0,7)===ym).sort();
      if (ds.length) lastPromo = ds[ds.length-1]; else { lastPromo = null; promoMissing = !!lastSales; }
    }
    const cutoff = !lastSales ? null : (lastPromo && lastPromo < lastSales ? lastPromo : lastSales);
    if (cutoff) Object.values(prod).forEach(pr => Object.keys(pr.days).forEach(d => { if (d > cutoff) delete pr.days[d]; }));
    [...covered].forEach(d => { if (cutoff && d > cutoff) covered.delete(d); });
    // Ads + Vis for 1..cutoff. Actual if entered, else projection for the same days. Entered till an earlier day: actual + projection for the days after.
    const nCut = cutoff ? +cutoff.slice(8,10) : 0, projAv = sn ? (+sn.ads||0) : null, ent = adsvis[p] ? Object.assign({}, adsvis[p], { upto: adsvis[p].upto || cutoff }) : null; // older entries had no date: read as till the analysis date
    let av = 0, avSrc = 'none', avNote = '';
    if (nCut){
      if (ent){
        const nUp = +ent.upto.slice(8,10);
        if (nUp >= nCut){ av = (+ent.amt||0) * nCut / nUp; avSrc = 'actual'; avNote = nUp>nCut ? 'actual ₹'+fmt(ent.amt)+' till '+(+ent.upto.slice(8))+', scaled to '+nCut+' days' : ''; }
        else { const extra = projAv!=null ? projAv*(nCut-nUp)/D : 0; av = (+ent.amt||0) + extra; avSrc = 'mixed'; avNote = 'actual ₹'+fmt(ent.amt)+' till '+nUp+' + projection ₹'+fmt(extra)+' for '+(nUp+1)+'–'+nCut; }
      } else if (projAv!=null){ av = projAv * nCut / D; avSrc = 'projection'; }
      else M.warn.push(pLabel(p)+': Ads + Visibility not entered and no projection saved, so taken as ₹0. Enter the actual amount.');
    }
    const totNs = Object.values(prod).reduce((a,pr)=>a+Object.values(pr.days).reduce((b,x)=>b+(x.ns||0),0),0);
    Object.values(prod).forEach(pr => Object.values(pr.days).forEach(x => { x.adsvis = totNs>0 ? av*(x.ns||0)/totNs : 0; x.cm2 = x.cm1 - x.promos - x.adsvis; }));
    // No promo file yet: never show promos as ₹0.
    // Promos = projected promos for the same days (actual = target). No projection: last CM2 month's promo % of GMV.
    let promoEst = null;
    if (promoMissing){
      const n = cutoff ? +cutoff.slice(8,10) : 0;
      const gTot = Object.values(prod).reduce((a,pr)=>a+Object.values(pr.days).reduce((b,x)=>b+(x.gmv||0),0),0);
      let amt = 0, src = '', how = '';
      if (sn && +sn.promos>=0 && sn.promos!=null){ amt = (+sn.promos||0) * n / D; src = proj.label+' projection'; how = 'projected promos for 1–'+n; }
      else if (pv){ const t = totals(pv.e.skus, pv.e.nlcSkus, pv.e.config||cfg, pv.e.portalTotals, pv.e.nlcTotals); if (t.gmv>0){ amt = gTot * t.promos/t.gmv; src = pv.m+' actual promo % (no projection saved)'; how = (t.promos/t.gmv*100).toFixed(2)+'% of GMV'; } }
      Object.values(prod).forEach(pr => Object.values(pr.days).forEach(x => { x.promos = gTot>0 ? amt*(x.gmv||0)/gTot : 0; x.cm2 = x.cm1 - x.promos - x.adsvis; }));
      promoEst = { amt, src, how };
      M.warn.push(pLabel(p)+' promos not uploaded for '+rcLabel(ym)+': taken as '+how+' from '+(src||'nothing (no projection or earlier month)')+' = ₹'+fmt(amt)+', so CM2 is not overstated. Replaced by actuals as soon as the promo file is uploaded.');
    }
    M.portals[p] = { cfg, comm, tax, rates:{ de:rDE, lab:rLab, log:rLog }, prod, covered, lastDay: cutoff, lastSales, lastPromo, promoMissing, promoEst, av, avSrc, avNote, avEnt: ent, avAt: ent ? ent.at : '', snap: sn || null,
      noCost, noMaster, files:{ sales: sales?sales.files:[], promos: (promoD||promoR)?(promoD||promoR).files:[] } };
    if (Object.keys(noMaster).length) M.warn.push(pLabel(p)+': '+Object.keys(noMaster).length+' product code(s) not identified');
    if (Object.keys(noCost).length) M.warn.push(pLabel(p)+': no cost for '+Object.values(noCost).join(', '));
  });
  return M;
}
function rcLast(M, ps){ const l = ps.map(p=>M.portals[p].lastDay).filter(Boolean).sort(); return l.length ? l[0] : null; }
const RC_K = ['qty','gmv','ns','cogs','de','lab','log','cm1','promos','adsvis','cm2'];
const rcBlank = () => { const a = {}; RC_K.forEach(k => a[k]=0); return a; };
function rcSum(M, ps, from, to, prodKey){
  const a = rcBlank();
  ps.forEach(p => { const P = M.portals[p]; if (!P) return; Object.values(P.prod).forEach(pr => { if (prodKey && pr.key!==prodKey) return;
    Object.keys(pr.days).forEach(d => { if (d<from || d>to) return; const x = pr.days[d]; RC_K.forEach(k => a[k] += +x[k]||0); }); }); });
  return a;
}
// Projection for a set of days = monthly projection × days ÷ days in month
function rcProjFor(M, ps, days){
  const a = { gmv:0, ns:0, promos:0, adsvis:0, cm1:0, cm2:0, qty:0, has:false };
  ps.forEach(p => { const sn = M.proj.snaps[p]; if (!sn) return; a.has = true; const f = days/M.D;
    a.gmv += (+sn.gmv||0)*f; a.ns += (+sn.ns||0)*f; a.promos += (+sn.promos||0)*f; a.adsvis += (+sn.ads||0)*f; a.cm1 += (+sn.cm1||0)*f; a.cm2 += (+sn.cm2||0)*f;
    a.qty += ((sn.skus||[]).reduce((b,s)=>b+(+s.qty||0),0))*f; });
  return a;
}

// ── View ──────────────────────────────────────────────
function viewRunning(){
  RC_CODE_IX = null;
  if (S.rcSnapView && S.data[S.rcSnapView]) return rcSnapViewer(S.data[S.rcSnapView], S.rcSnapView);
  if (typeof ueLoadMap==='function' && !UE_MAP) ueLoadMap();
  const have = rcMonthsWithData();
  const now = new Date(), cur = now.getFullYear()+'-'+('0'+(now.getMonth()+1)).slice(-2);
  const pv = typeof paVersions==='function' ? paVersions() : {};
  const projM = Object.keys(pv).filter(m => Object.keys(pv[m]).some(rcScenOf)).map(rcYm).filter(Boolean);
  const opts = [...new Set([...have, ...projM, cur])].sort();
  const ym = S.rcMonth && opts.includes(S.rcMonth) ? S.rcMonth : (have.length ? have[have.length-1] : cur);
  S.rcMonth = ym;
  const M = rcModel(ym, S.rcLabel);
  if (!S.rcPortal || !RC_P.includes(S.rcPortal)) S.rcPortal = 'blinkit';
  const ps = [S.rcPortal];
  const pSeg = '<div class="rc-seg">'+RC_P.map(p=>'<button class="'+(S.rcPortal===p?'on':'')+'" onclick="S.rcPortal=\''+p+'\';render()">'+pLabel(p)+'</button>').join('')+'</div>'
    + '<button class="btn btn-outline btn-sm" title="All portals combined is in Proj vs Actual" onclick="S.paMode=\'single\';S.paMonth=rcLabel(S.rcMonth);go(\'pa\')">All portals → Proj vs Actual</button>';
  const mSel = '<select class="msel" onchange="S.rcMonth=this.value;render()">'+opts.map(m=>'<option value="'+m+'"'+(m===ym?' selected':'')+'>'+rcLabel(m)+(have.includes(m)?'':' (No Uploads)')+'</option>').join('')+'</select>';
  const lSel = '<div class="rc-seg" title="Projection to compare against">'+RC_SCEN.map(sc => { const ok = M.proj.labels.includes(sc); return '<button class="'+(sc===M.proj.label?'on':'')+'"'+(ok?' onclick="S.rcLabel=\''+sc+'\';render()"':' disabled style="opacity:.45;cursor:not-allowed" title="'+sc+' not saved for this month"')+'>'+sc.replace(' Case','')+'</button>'; }).join('')+'</div>';
  const upBtn = (isAdmin ? '<button class="btn btn-sm" style="background:var(--green);color:#fff" onclick="S.rcUpOpen=!S.rcUpOpen;render()">⬆ Upload weekly files</button>' : '')
    + '<button class="btn btn-outline btn-sm" onclick="S.rcSnapOpen=!S.rcSnapOpen;render()">📸 Snapshots ('+rcSnapList(ym).length+')</button>';
  let h = rcCss()+'<div class="ph"><div><div class="ph-title">Running CM2 <span class="rc-draft">DRAFT</span></div><div class="ph-sub">'+rcLabel(ym)+' · Weekly Portal Files vs Projection'+(M.proj.label?' · Compared with '+M.proj.label+' projection':' · No Base, Best or Worst Case projection saved yet')+'</div></div><div class="ph-right" style="gap:8px;flex-wrap:wrap">'+pSeg+mSel+lSel+upBtn+'</div></div>';
  if (isAdmin && (S.rcUpOpen || RC_UP)) h += rcUploadCard(ym);
  if (S.rcSnapOpen) h += rcSnapCard(ym, M);
  h += rcCompareBanner(M, ps) + rcStatusCard(M);
  const anyData = RC_P.some(p => M.portals[p].covered.size);
  if (!anyData) return h + '<div class="card empty"><div class="eicon">🏃</div><p>No weekly files uploaded for '+rcLabel(ym)+' yet.'+(isAdmin?'<br>Click <b>⬆ Upload weekly files</b> to start.':'')+'</p></div>';
  const wl = M.warn.filter(w => ps.some(p => w.indexOf(pLabel(p))===0));
  if (wl.length) h += '<div class="ue-map-bar warn" style="margin:0 0 14px">'+wl.map(rcEsc).join(' · ')+'</div>';
  h += rcAvBar(M, ps) + rcScorecard(M, ps) + rcRoom(M, ps) + rcBrief(M, ps) + rcWeekTable(M, ps) + rcProdTable(M, ps) + rcRecon(M);
  return h;
}
function rcCss(){
  return '<style>.rc-draft{font-size:10px;font-weight:700;background:#FFF4D6;color:#9A6B00;border:1px solid #F5D98B;border-radius:10px;padding:2px 8px;vertical-align:middle;margin-left:6px}'
   +'.rc-seg{display:flex;border:1.5px solid var(--border);border-radius:6px;overflow:hidden}.rc-seg button{padding:5px 12px;font-size:11.5px;font-weight:600;border:none;background:#fff;color:var(--tx3);cursor:pointer;font-family:Poppins,sans-serif}.rc-seg button.on{background:var(--green);color:#fff}'
   +'.rc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.rc-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}@media(max-width:1100px){.rc-grid,.rc-grid3{grid-template-columns:repeat(2,minmax(0,1fr))}}'
   +'.rc-k .lbl{font-size:11px;font-weight:700;color:var(--tx3);text-transform:uppercase;letter-spacing:.04em}.rc-k .val{font-size:22px;font-weight:700;margin:4px 0}.rc-k .sub{font-size:12px;color:var(--tx2)}'
   +'.rc-up{color:var(--pos);font-weight:700}.rc-dn{color:var(--neg);font-weight:700}.rc-room .val{font-size:24px}.rc-room.bad{border-color:#F3B4B9;background:#FFF6F7}.rc-room.ok{border-color:#B9E3D6;background:#F4FBF8}'
   +'.rc-brief li{margin:6px 0 6px 18px;font-size:13px;line-height:1.5}.rc-chk td{text-align:center}.rc-chk td:first-child{text-align:left}.rc-ok{color:var(--pos);font-weight:700}.rc-no{color:#C0C8C8}'
   +'.rc-file{font-size:12px}.rc-file td{padding:6px 8px}.rc-in{border:1.5px solid var(--border);border-radius:6px;padding:5px 8px;font-family:Poppins,sans-serif;font-size:12px;width:120px}.rc-in.wide{width:260px}'
   +'.rc-banner{background:#EAF4F2;border:1.5px solid #9FD3C6;color:var(--green);border-radius:10px;padding:12px 16px;margin:0 0 16px;font-size:13.5px;font-weight:600}.rc-banner.warn{background:#FFF7E6;border-color:#F5C979;color:#8A5A00}'
   +'.rc-asof{font-size:15px;margin-top:6px;color:var(--tx)}.rc-dates{margin:6px 0 0 18px;font-size:12px;font-weight:500;color:var(--tx2)}.rc-dates li{margin:2px 0}'
   +'.rc-sm{font-size:11px;color:var(--tx3);font-weight:500}.rc-t{color:#5B7A7A;background:#F7FAFA}.rc-gap{font-weight:700}.rc-cmp th{white-space:nowrap}.rc-grp th{background:#E9F1F0!important;color:var(--green)!important;border-bottom:1px solid var(--border)}'
   +'.rc-tag{display:inline-block;padding:2px 9px;border-radius:10px;font-size:11px;font-weight:700}.rc-tag.warn{background:#FFF0D1;color:#9A5B00;border:1px solid #F5C979}.rc-tag.ok{background:#E6F7F1;color:var(--pos)}.rc-tag.bad{background:#FEE9EB;color:var(--neg)}'
   +'.rc-drop{border:2px dashed var(--border);border-radius:10px;padding:18px;text-align:center;color:var(--tx3);font-size:13px;margin:0 18px 14px}</style>';
}
const rcVar = (act, tgt, cost) => { if (!tgt) return ''; const d = (act-tgt)/Math.abs(tgt)*100; const good = cost ? d<=0 : d>=0; return '<span class="'+(good?'rc-up':'rc-dn')+'">'+(d>=0?'▲ ':'▼ ')+Math.abs(d).toFixed(1)+'%</span>'; };
function rcKpis(M, ps){
  const last = rcLast(M, ps); if (!last) return '';
  const from = M.ym+'-01', n = +last.slice(8,10);
  const A = rcSum(M, ps, from, last), T = rcProjFor(M, ps, n), F = rcProjFor(M, ps, M.D);
  const est = k => A[k]/n*M.D;
  const k = (lb, val, sub) => '<div class="card stat rc-k"><div class="lbl">'+lb+'</div><div class="val">'+val+'</div><div class="sub">'+sub+'</div></div>';
  const cm2p = A.ns>0 ? A.cm2/A.ns*100 : 0, tcm2p = T.ns>0 ? T.cm2/T.ns*100 : 0;
  return '<div class="rc-grid mb20">'
    + k('GMV · 1–'+n+' '+RC_MN[+M.ym.slice(5,7)-1].slice(0,3), fmtL(A.gmv), T.has ? 'Target '+fmtL(T.gmv)+' · '+rcVar(A.gmv,T.gmv) : fmt(A.qty)+' units')
    + k('Net Sales', fmtL(A.ns), T.has ? 'Target '+fmtL(T.ns)+' · '+rcVar(A.ns,T.ns) : fmtPct(A.gmv>0?A.ns/A.gmv*100:0)+' of GMV')
    + k('CM2 so far', '<span class="'+(A.cm2>=0?'rc-up':'rc-dn')+'">'+fmtL(A.cm2)+'</span>', fmtPct(cm2p)+' of NS'+(T.has?' · target '+fmtPct(tcm2p):''))
    + k('Full month at this pace', fmtL(est('gmv'))+' GMV', 'CM2 '+fmtL(est('cm2'))+(F.has?' vs projected '+fmtL(F.cm2):'')+'<br>Needed per day for rest of month: '+(F.has && n<M.D ? fmtL(Math.max(0,(F.gmv-A.gmv)/(M.D-n)))+' GMV' : '—'))
    + '</div>';
}
// How much promo and ads money is left
function rcRoom(M, ps){
  const last = rcLast(M, ps); if (!last) return '';
  const n = +last.slice(8,10), left = M.D-n, A = rcSum(M, ps, M.ym+'-01', last), F = rcProjFor(M, ps, M.D);
  if (!F.has) return '';
  const mon = RC_MN[+M.ym.slice(5,7)-1], day = +last.slice(8,10)+' '+mon.slice(0,3);
  const est = ps.filter(p => M.portals[p].promoMissing).map(pLabel);
  const avProj = ps.filter(p => ['projection','mixed'].includes(M.portals[p].avSrc)).map(pLabel);
  const pace = v => v/n*M.D, perDay = v => left>0 ? fmtL(v/left)+' a day' : '';
  const L = left+' day'+(left===1?'':'s');
  // budgets
  const pLeft = F.promos - A.promos, aLeft = F.adsvis - A.adsvis;
  // CM2: total spend still allowed in the remaining days so the month lands on planned CM2
  const cm1End = pace(A.cm1), room = cm1End - F.cm2 - (A.promos + A.adsvis);
  const paceSpend = (A.promos + A.adsvis)/n*left, cm2End = cm1End - pace(A.promos) - pace(A.adsvis);
  const bar = (used, plan, bad) => { const w = plan>0 ? Math.min(100, used/plan*100) : 0;
    return '<div style="height:8px;background:#EEF2F1;border-radius:6px;margin:10px 0 8px;overflow:hidden"><div style="width:'+w+'%;height:100%;background:'+(bad?'#E06464':'#2E9E7E')+'"></div></div><div class="rc-sm" style="margin-bottom:6px">'+(plan>0?Math.round(used/plan*100):0)+'% of '+mon+' plan used · '+Math.round(n/M.D*100)+'% of month gone</div>'; };
  const line = (k, v) => '<div style="display:flex;justify-content:space-between;font-size:12.5px;padding:2px 0"><span style="color:var(--tx3)">'+k+'</span><b>'+v+'</b></div>';
  const note = t => '<div style="margin-top:8px;font-size:12.5px;font-weight:600;line-height:1.45">'+t+'</div>';
  const provisional = est.length ? '<div style="margin-top:6px;font-size:11.5px;color:#9A5B00">⚠ Includes estimated '+est.join(', ')+' promos. Upload the file for the real number.</div>' : '';
  const budgetCard = (title, plan, used, lft) => {
    const over = lft < 0;
    return '<div class="card stat rc-k rc-room '+(over?'bad':'ok')+'"><div class="lbl">'+title+'</div>'
      + '<div class="val '+(over?'rc-dn':'rc-up')+'">'+(over?'Used up':fmtL(lft)+' left')+'</div>'
      + bar(used, plan, over)
      + line('Plan for '+mon, fmtL(plan)) + line('Spent till '+day, fmtL(used)) + line(over?'Over plan by':'Left in plan', '<span class="'+(over?'rc-dn':'rc-up')+'">'+fmtL(Math.abs(lft))+'</span>')
      + note(over ? '⛔ No '+title.toLowerCase().replace(' budget','')+' budget left for the last '+L+'. Anything more is above plan.' : (left>0 ? '✅ Can spend up to '+perDay(lft)+' for the last '+L+' and stay within plan.' : '✅ Month ended within plan.'))
      + (title.indexOf('Promos')===0 ? provisional : avProj.length ? '<div style="margin-top:6px;font-size:11.5px;color:#9A5B00">⚠ '+avProj.join(', ')+' Ads + Vis taken from the projection. Enter the actual for the real number.</div>' : '') + '</div>';
  };
  const ok = room >= paceSpend;
  const cm2Card = '<div class="card stat rc-k rc-room '+(ok?'ok':'bad')+'"><div class="lbl">CM2 target</div>'
    + '<div class="val '+(ok?'rc-up':'rc-dn')+'">'+(left===0 ? (cm2End>=F.cm2?'Hit':'Missed') : room<=0 ? 'Off track' : ok ? 'On track' : 'At risk')+'</div>'
    + '<div style="height:8px"></div>'
    + line('Planned CM2 for '+mon, fmtL(F.cm2)) + line('CM2 at month end, current pace', fmtL(cm2End)) + line(cm2End>=F.cm2?'Ahead by':'Short by', '<span class="'+(cm2End>=F.cm2?'rc-up':'rc-dn')+'">'+fmtL(Math.abs(cm2End-F.cm2))+'</span>')
    + (left>0 ? line('Max spend left to still hit CM2', fmtL(Math.max(0,room))) + line('Spend left at current pace', fmtL(paceSpend)) : '')
    + note(left===0 ? '' : room<=0 ? '⛔ Even with zero promos and ads from here, CM2 misses plan. Only higher sales can close it.'
        : ok ? '✅ Keep promos + ads under '+perDay(room)+' in total and CM2 lands on plan.'
        : '⚠ Current pace is '+perDay(paceSpend)+'. Bring promos + ads down to '+perDay(room)+' in total to hit CM2.')
    + provisional + '</div>';
  // what to do: stay inside each budget, and inside the CM2 limit
  let todo = '';
  if (left>0){
    const pl = Math.max(0,pLeft), al = Math.max(0,aLeft), cap = Math.max(0,room);
    let p = pl, a = al;
    if (pl+al > cap){ p = pl+al>0 ? cap*pl/(pl+al) : 0; a = pl+al>0 ? cap*al/(pl+al) : 0; }
    const tag = (v, bl) => v>0 ? 'up to <b>'+perDay(v)+'</b>' : '<b>stop</b> ('+(bl<=0?'budget used up':'CM2 already below plan')+')';
    todo = '<div class="rc-banner '+(ok?'':'warn')+'" style="margin:14px 0 0;font-size:13px">👉 <b>For the last '+L+' ('+(n+1)+'–'+M.D+' '+mon.slice(0,3)+'):</b> Promos '+tag(p,pl)+' · Ads + Visibility '+tag(a,al)+'.'
      + ' <span style="font-weight:500">'+(cap<=0 ? 'Every rupee spent now widens the CM2 gap.' : pl+al > cap ? 'Lower than the budget left, because CM2 allows only '+fmtL(cap)+' more spend in total.' : 'This keeps both within plan and CM2 on target.')+'</span></div>';
  }
  return '<div class="card mb20"><div class="thead-row" style="padding:0 0 12px"><div class="thead-title">💰 Spend check · '+L+' left in '+mon+'</div><div class="rc-sm">Figures till '+day+'. "Current pace" = spend so far ÷ '+n+' days, continued to month end.</div></div>'
    + '<div class="rc-grid3">'+budgetCard('Promos budget', F.promos, A.promos, pLeft)+budgetCard('Ads + Visibility budget', F.adsvis, A.adsvis, aLeft)+cm2Card+'</div>'+todo+'</div>';
}
function rcBrief(M, ps){
  const last = rcLast(M, ps); if (!last) return '';
  const n = +last.slice(8,10), pts = [];
  ps.forEach(p => {
    const A = rcSum(M,[p],M.ym+'-01',last), T = rcProjFor(M,[p],n); if (!A.gmv) return;
    const pp = A.gmv>0 ? A.promos/A.gmv*100 : 0, tp = T.gmv>0 ? T.promos/T.gmv*100 : null;
    if (T.has){
      const g = (A.gmv-T.gmv)/T.gmv*100;
      pts.push('<b>'+pLabel(p)+'</b>: GMV '+(g>=0?'ahead of':'behind')+' target by '+Math.abs(g).toFixed(1)+'%. Promos at '+pp.toFixed(1)+'% of GMV vs '+tp.toFixed(1)+'% planned'+(pp>tp+0.5?', trim promos.':pp<tp-0.5?', room to push promos if sales lag.':'.')+' CM2 '+fmtPct(A.ns>0?A.cm2/A.ns*100:0)+' vs '+fmtPct(T.ns>0?T.cm2/T.ns*100:0)+' planned.'+(M.portals[p].promoMissing?' <b style="color:#9A5B00">⚠ Promos and CM2 are provisional: upload '+pLabel(p)+' promos.</b>':''));
    } else pts.push('<b>'+pLabel(p)+'</b>: GMV '+fmtL(A.gmv)+', promos '+pp.toFixed(1)+'% of GMV, CM2 '+fmtPct(A.ns>0?A.cm2/A.ns*100:0)+' of NS.');
  });
  // products losing money and biggest movers
  const prods = {};
  ps.forEach(p => Object.values(M.portals[p].prod).forEach(pr => { const a = rcSum(M,[p],M.ym+'-01',last,pr.key); const o = prods[pr.label] = prods[pr.label]||rcBlank(); RC_K.forEach(k=>o[k]+=a[k]); }));
  const list = Object.entries(prods).filter(([,a])=>a.gmv>0);
  const neg = list.filter(([,a])=>a.cm2<0).sort((a,b)=>a[1].cm2-b[1].cm2).slice(0,2);
  if (neg.length) pts.push('Negative CM2: '+neg.map(([l,a])=>l+' ('+fmtL(a.cm2)+', promos '+(a.gmv>0?(a.promos/a.gmv*100).toFixed(1):0)+'% of GMV)').join('; ')+'.');
  const top = list.sort((a,b)=>b[1].gmv-a[1].gmv)[0];
  if (top) pts.push('Top seller: '+top[0]+' with '+fmtL(top[1].gmv)+' GMV ('+fmtPct(list.reduce((s,[,a])=>s+a.gmv,0)>0?top[1].gmv/list.reduce((s,[,a])=>s+a.gmv,0)*100:0)+' of total).');
  return '<div class="card mb20"><div class="thead-title" style="margin-bottom:6px">🧭 This week\'s brief</div><ul class="rc-brief">'+pts.slice(0,5).map(x=>'<li>'+x+'</li>').join('')+'</ul></div>';
}
// Which projection, analysis date, and how targets are worked out
function rcCompareBanner(M, ps){
  const last = rcLast(M, ps), dd = d => d ? +d.slice(8,10)+' '+RC_MN[+d.slice(5,7)-1].slice(0,3) : '—';
  const n = last ? +last.slice(8,10) : 0;
  // per portal: sales till, promos till, analysed till
  const lines = ps.filter(p => M.portals[p].lastSales).map(p => { const P = M.portals[p];
    const promo = p==='blinkit' ? 'in sales file' : P.promoMissing ? '<b style="color:#9A6B00">not uploaded · taken as '+(P.promoEst?P.promoEst.how+' ('+P.promoEst.src+')':'')+'</b>' : 'till '+dd(P.lastPromo);
    const cut = P.lastSales && P.lastDay && P.lastDay < P.lastSales ? ' → <b>cut to '+dd(P.lastDay)+'</b> so sales and promos match' : '';
    return '<li><b>'+pLabel(p)+'</b>: sales till '+dd(P.lastSales)+' · promos '+promo+cut+'</li>'; }).join('');
  const dates = ps.map(p=>M.portals[p].lastDay).filter(Boolean);
  const allWarn = ps.length>1 ? '<div class="rc-banner warn" style="margin:8px 0 0">⚠ <b>All portals is indicative only.</b> It uses the earliest date common to all three ('+dd(last)+')'+(new Set(dates).size>1?', so later days already uploaded for some portals are left out':'')+(ps.some(p=>M.portals[p].promoMissing)?', and promos for '+ps.filter(p=>M.portals[p].promoMissing).map(pLabel).join(', ')+' are estimated because the file is not uploaded':'')+'. Use the individual portal tabs for decisions.</div>' : '';
  const head = !M.proj.label
    ? '⚠ <b>Nothing to compare against yet.</b> No Base, Best or Worst Case projection is saved for '+rcLabel(M.ym)+'.'+(M.proj.ignored && M.proj.ignored.length ? ' Found a projection saved as <b>"'+M.proj.ignored.map(rcEsc).join('", "')+'"</b>; open Projections and save it again with Scenario = Base Case.' : ' Save one in Projections (Scenario: Base, Best or Worst Case).')
    : '📊 Comparing with <b>'+M.proj.label+'</b> projection for <b>'+rcLabel(M.ym)+'</b>';
  const miss = M.proj.label ? ps.filter(p => !M.proj.snaps[p]).map(pLabel) : [];
  return '<div class="rc-banner'+(M.proj.label?'':' warn')+'">'+head
    + (n ? '<div class="rc-asof">Variance analysed up to <b>'+dd(last)+' '+M.ym.slice(0,4)+'</b> ('+n+' of '+M.D+' days)</div>' : '')
    + (lines ? '<ul class="rc-dates">'+lines+'</ul>' : '')
    + (M.proj.label ? '<div style="font-size:11.5px;font-weight:500;margin-top:3px">Target for any period = monthly projection × days in that period ÷ '+M.D+'.'+(miss.length?' <b style="color:var(--neg)">'+miss.join(', ')+' not in this projection, so no target.</b>':'')+'</div>' : '')
    + '</div>' + allWarn
    + (ps.length===1 && M.portals[ps[0]].promoMissing ? '<div class="rc-banner warn" style="margin:8px 0 0;border-color:#F5C979">⚠ <b>Please upload '+pLabel(ps[0])+' promos.</b> Promos are currently taken from the projection, so Promos and CM2 show <b>no plan status</b> until the actual promo file is uploaded. GMV and Net Sales are actuals.</div>' : '');
}
// Actual vs target, month to date, one line per measure
function rcScorecard(M, ps){
  const last = rcLast(M, ps); if (!last) return '';
  const n = +last.slice(8,10), A = rcSum(M, ps, M.ym+'-01', last), T = rcProjFor(M, ps, n), F = rcProjFor(M, ps, M.D);
  const pctN = (a,b) => b ? a/b*100 : 0;
  const lines = [
    ['GMV', A.gmv, T.gmv, F.gmv, false, 'amt'],
    ['Net Sales', A.ns, T.ns, F.ns, false, 'amt'],
    ['Promos', A.promos, T.promos, F.promos, true, 'amt'],
    ['Promos % of GMV', pctN(A.promos,A.gmv), pctN(T.promos,T.gmv), pctN(F.promos,F.gmv), true, 'pct'],
    ['Ads + Visibility', A.adsvis, T.adsvis, F.adsvis, true, 'amt'],
    ['CM1', A.cm1, T.cm1, F.cm1, false, 'amt'],
    ['CM2', A.cm2, T.cm2, F.cm2, false, 'amt'],
    ['CM2 % of Net Sales', pctN(A.cm2,A.ns), pctN(T.cm2,T.ns), pctN(F.cm2,F.ns), false, 'pct'],
  ];
  const fv = (v,t) => t==='pct' ? fmtPct(v) : '₹'+fmt(v);
  const est = ps.filter(p => M.portals[p].promoMissing);
  const rows = lines.map(([l,a,t,f,cost,ty]) => {
    const avP = ps.filter(p => M.portals[p].avSrc==='projection' || M.portals[p].avSrc==='mixed');
    if (avP.length && /^Ads/.test(l)) l += ' <span class="rc-tag" style="background:#FFF4D6;color:#9A6B00">Projection · '+avP.map(pLabel).join(', ')+'</span>';
    if (est.length && /^Promos/.test(l)) l += ' <span class="rc-tag" style="background:#FFF4D6;color:#9A6B00">Estimated · '+est.map(pLabel).join(', ')+'</span>';
    let gap = '—', st = '<span style="color:var(--tx3)">—</span>';
    const provisional = est.length && /^(Promos|CM2)/.test(l);
    if (T.has && provisional){
      const d = a - t;
      gap = '<span style="color:var(--tx3);font-style:italic">'+(d>=0?'+':'−')+(ty==='pct'?Math.abs(d).toFixed(2)+' pp':'₹'+fmt(Math.abs(d)))+' (provisional)</span>';
      st = '<span class="rc-tag warn">⚠ Upload '+est.map(pLabel).join(', ')+' promos</span>';
    } else if (T.has){
      const d = a - t, good = cost ? d<=0 : d>=0;
      gap = '<span class="'+(good?'rc-up':'rc-dn')+'">'+(d>=0?'+':'−')+(ty==='pct'?Math.abs(d).toFixed(2)+' pp':'₹'+fmt(Math.abs(d)))+'</span>'+(ty==='amt'&&t?' <span class="rc-sm">('+(d>=0?'+':'−')+Math.abs(d/Math.abs(t)*100).toFixed(1)+'%)</span>':'');
      st = good ? '<span class="rc-tag ok">'+(cost?'Within plan':'On / above plan')+'</span>' : '<span class="rc-tag bad">'+(cost?'Over plan':'Below plan')+'</span>';
      if (/^Ads/.test(l) && ps.every(p => M.portals[p].avSrc==='projection')) st = '<span class="rc-tag" style="background:#FFF4D6;color:#9A6B00">= Projection · enter actual</span>';
    }
    return '<tr><td><b>'+l+'</b></td><td class="r">'+(T.has?fv(f,ty):'—')+'</td><td class="r">'+(T.has?fv(t,ty):'—')+'</td><td class="r"><b>'+fv(a,ty)+'</b></td><td class="r">'+gap+'</td><td class="c">'+st+'</td></tr>';
  }).join('');
  return '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Scorecard · '+(ps.length===1?pLabel(ps[0]):'All portals')+' · 1–'+n+' '+rcLabel(M.ym)+'</div><div class="rc-sm">'+(T.has?'vs '+M.proj.label+' projection':'no projection to compare')+'</div></div>'
    + '<div class="twrap"><table class="dash-tbl rc-cmp"><thead><tr><th>Measure</th><th class="r">Projected · full month</th><th class="r">Target · 1–'+n+'</th><th class="r">Actual · 1–'+n+'</th><th class="r">Gap (Actual − Target)</th><th class="c">Status</th></tr></thead><tbody>'+rows+'</tbody></table></div>'
    + '<div class="rc-sm" style="padding:8px 18px">Full month at the current pace: GMV ₹'+fmt(A.gmv/n*M.D)+' · CM2 ₹'+fmt(A.cm2/n*M.D)+(F.has?' (projected ₹'+fmt(F.cm2)+')':'')+(F.has&&n<M.D?' · GMV needed per day for the rest of the month: ₹'+fmt(Math.max(0,(F.gmv-A.gmv)/(M.D-n))):'')+'</div></div>';
}
const rcGapCell = (a, t, cost, has) => {
  if (!has || !t) return '<td class="r rc-gap">—</td>';
  const d = (a-t)/Math.abs(t)*100, good = cost ? d<=0 : d>=0;
  return '<td class="r rc-gap"><span class="'+(good?'rc-up':'rc-dn')+'">'+(d>=0?'+':'−')+Math.abs(d).toFixed(1)+'%</span></td>';
};
function rcWeekTable(M, ps){
  const has = M.proj.label && ps.some(p => M.proj.snaps[p]);
  const lastA = rcLast(M, ps), estW = ps.some(p => M.portals[p].promoMissing);
  const rows = M.weeks.map(w => {
    const to = lastA && lastA < w.to ? lastA : w.to, dn = lastA && lastA >= w.from ? +to.slice(8) - +w.from.slice(8) + 1 : 0;
    const covered = dn > 0 && ps.some(p => [...M.portals[p].covered].some(d => d>=w.from && d<=to));
    const A = rcSum(M, ps, w.from, to), T = rcProjFor(M, ps, covered ? dn : w.days);
    const v = x => covered ? '₹'+fmt(x) : '—', t = x => has ? '₹'+fmt(x) : '—';
    const pc = (a,b) => b>0 ? fmtPct(a/b*100) : '—';
    return '<tr'+(covered?'':' style="color:var(--tx3)"')+'><td><b>W'+w.n+'</b> · '+(+w.from.slice(8))+'–'+(+w.to.slice(8))+' <span class="rc-sm">('+w.days+'d)</span>'+(covered && dn<w.days?'<div class="rc-sm" style="color:#9A6B00">analysed '+(+w.from.slice(8))+'–'+(+to.slice(8))+' only ('+dn+'d)</div>':'')+'</td>'
      + '<td class="r"><b>'+v(A.gmv)+'</b></td><td class="r rc-t">'+t(T.gmv)+'</td>'+(covered?rcGapCell(A.gmv,T.gmv,false,has):'<td class="r rc-gap">—</td>')
      + '<td class="r"><b>'+v(A.promos)+'</b></td><td class="r rc-t">'+t(T.promos)+'</td>'+(covered&&estW?'<td class="r rc-gap" style="color:#9A5B00">⚠ estimated</td>':covered?rcGapCell(A.promos,T.promos,true,has):'<td class="r rc-gap">—</td>')
      + '<td class="r">'+v(A.adsvis)+'</td><td class="r rc-t">'+t(T.adsvis)+'</td>'
      + '<td class="r"><b>'+v(A.cm2)+'</b></td><td class="r rc-t">'+t(T.cm2)+'</td>'
      + '<td class="r">'+(covered&&A.ns>0?'<span class="pill '+(A.cm2>=0?'pos':'neg')+'">'+fmtPct(A.cm2/A.ns*100)+'</span>':'—')+'</td><td class="r rc-t">'+(has?pc(T.cm2,T.ns):'—')+'</td></tr>';
  }).join('');
  return '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Week by week · Actual vs Target'+(has?' ('+M.proj.label+')':'')+'</div><div class="rc-sm">Weeks run Monday–Sunday, cut at month start and end</div></div>'
    + '<div class="twrap"><table class="dash-tbl rc-cmp"><thead>'
    + '<tr class="rc-grp"><th></th><th colspan="3" class="c">GMV</th><th colspan="3" class="c">Promos</th><th colspan="2" class="c">Ads + Vis</th><th colspan="2" class="c">CM2</th><th colspan="2" class="c">CM2 % of NS</th></tr>'
    + '<tr><th>Week</th><th class="r">Actual</th><th class="r">Target</th><th class="r">Gap</th><th class="r">Actual</th><th class="r">Target</th><th class="r">Gap</th><th class="r">Actual</th><th class="r">Target</th><th class="r">Actual</th><th class="r">Target</th><th class="r">Actual</th><th class="r">Target</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>';
}
function rcProdTable(M, ps){
  const last = rcLast(M, ps); if (!last) return '';
  const n = +last.slice(8,10), f = n/M.D, has = !!(M.proj.label && ps.some(p => M.proj.snaps[p]));
  const prods = {};
  const get = l => prods[l] = prods[l] || { a:rcBlank(), t:{ gmv:0, cm2:0, promos:0, ns:0, qty:0 }, nlc:false };
  ps.forEach(p => {
    Object.values(M.portals[p].prod).forEach(pr => { const a = rcSum(M,[p],M.ym+'-01',last,pr.key); const o = get(pr.label); RC_K.forEach(k=>o.a[k]+=a[k]); o.nlc = o.nlc||pr.nlc; });
    const sn = M.proj.snaps[p];
    (sn && sn.skus || []).forEach(sk => {
      const m = (typeof ueMapLookup==='function' && UE_MAP && UE_MAP.exact) ? ueMapLookup(p, sk.name) : null;
      const o = get(m ? m.master+(m.pack?' · '+m.pack:'') : (sk.name||''));
      o.t.gmv += (+sk.gmv||0)*f; o.t.cm2 += (+sk.cm2||0)*f; o.t.promos += (+sk.promos||0)*f; o.t.ns += (+sk.netSales||0)*f; o.t.qty += (+sk.qty||0)*f;
    });
  });
  const t = x => has ? '₹'+fmt(x) : '—';
  const rows = Object.entries(prods).sort((a,b)=>Math.max(b[1].a.gmv,b[1].t.gmv)-Math.max(a[1].a.gmv,a[1].t.gmv)).map(([l,o]) => {
    const a = o.a;
    return '<tr><td title="'+rcEsc(l)+'">'+(o.nlc?(ps.length===1?'<span class="ntag">NLC</span> ':'<span class="ntag" title="NLC on Instamart">IM NLC</span> '):'')+rcEsc(l)+'</td>'
      + '<td class="r">'+fmt(a.qty)+'</td><td class="r rc-t">'+(has?fmt(o.t.qty):'—')+'</td>'
      + '<td class="r"><b>₹'+fmt(a.gmv)+'</b></td><td class="r rc-t">'+t(o.t.gmv)+'</td>'+rcGapCell(a.gmv,o.t.gmv,false,has)
      + '<td class="r">₹'+fmt(a.promos)+'<div class="rc-sm">'+(a.gmv>0?fmtPct(a.promos/a.gmv*100)+' of GMV':'')+'</div></td><td class="r rc-t">'+t(o.t.promos)+(has&&o.t.gmv>0?'<div class="rc-sm">'+fmtPct(o.t.promos/o.t.gmv*100)+' of GMV</div>':'')+'</td>'
      + '<td class="r">₹'+fmt(a.adsvis)+'</td>'
      + '<td class="r"><b class="'+(a.cm2>=0?'rc-up':'rc-dn')+'">₹'+fmt(a.cm2)+'</b></td><td class="r rc-t">'+t(o.t.cm2)+'</td>'
      + '<td class="r">'+(a.ns>0?'<span class="pill '+(a.cm2>=0?'pos':'neg')+'">'+fmtPct(a.cm2/a.ns*100)+'</span>':'—')+'</td><td class="r rc-t">'+(has&&o.t.ns>0?fmtPct(o.t.cm2/o.t.ns*100):'—')+'</td></tr>';
  }).join('');
  return '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Products · 1–'+n+' · Actual vs Target'+(has?' ('+M.proj.label+')':'')+'</div><div class="rc-sm">Same product across portals combined by master SKU</div></div>'
    + '<div class="twrap"><table class="dash-tbl rc-cmp"><thead>'
    + '<tr class="rc-grp"><th></th><th colspan="2" class="c">Qty</th><th colspan="3" class="c">GMV</th><th colspan="2" class="c">Promos</th><th class="c">Ads + Vis</th><th colspan="2" class="c">CM2</th><th colspan="2" class="c">CM2 % of NS</th></tr>'
    + '<tr><th>Product</th><th class="r">Actual</th><th class="r">Target</th><th class="r">Actual</th><th class="r">Target</th><th class="r">Gap</th><th class="r">Actual</th><th class="r">Target</th><th class="r">Actual</th><th class="r">Actual</th><th class="r">Target</th><th class="r">Actual</th><th class="r">Target</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>';
}
// Upload status per week and portal
function rcStatusCard(M){
  const kinds = [['blinkit','sales','Blinkit Sales + Promos'],['zepto','sales','Zepto Sales'],['zepto','promos','Zepto Promos'],['instamart','sales','Instamart Sales'],['instamart','promos','Instamart Promos']];
  const cov = (p,t) => { const c = rcChunk(M.ym,p,t); if (!c) return new Set(); const s = new Set(); c.rows.forEach(r => { if (t==='promos' && p==='zepto') rcDayList(r[0],r[1]).forEach(d=>s.add(d)); else s.add(r[0]); }); return s; };
  const rows = kinds.map(([p,t,l]) => { const s = cov(p,t); return '<tr><td>'+l+'</td>'+M.weeks.map(w => { const ds = rcDayList(w.from,w.to), have = ds.filter(d=>s.has(d)).length; return '<td>'+(have===ds.length?'<span class="rc-ok">✓</span>':have?'<span style="color:#C98A00;font-weight:700">'+have+'/'+ds.length+'</span>':'<span class="rc-no">✗</span>')+'</td>'; }).join('')+'</tr>'; }).join('');
  const av = RC_P.filter(p => M.portals[p].lastDay).map(p => { const P = M.portals[p]; return pLabel(p)+' '+fmtL(P.av)+' <span style="color:var(--tx3)">('+(P.avSrc==='actual'?'actual':P.avSrc==='mixed'?'actual + projection':P.avSrc==='projection'?'projection':'none')+')</span>'; }).join(' · ') || '—';
  return '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Upload Status · '+rcLabel(M.ym)+'</div><div style="font-size:11.5px;color:var(--tx3)">✓ All Days In · ✗ Missing</div></div>'
    +'<div class="twrap"><table class="dash-tbl rc-chk"><thead><tr><th>File</th>'+M.weeks.map(w=>'<th>W'+w.n+' · '+(+w.from.slice(8))+'–'+(+w.to.slice(8))+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table></div>'
    +'<div style="padding:10px 18px;font-size:12px">Ads + Visibility to Date: '+av+(isAdmin&&rcMonthsWithData().includes(M.ym)?' <a href="#" onclick="rcClearMonth(\''+M.ym+'\');return false" style="margin-left:12px;color:var(--neg)">Clear Month</a>':'')+'</div></div>';
}
// Month end: running totals vs the CM2 month once it is saved
function rcRecon(M){
  const label = rcLabel(M.ym);
  const rows = RC_P.filter(p => S.data[dKey(p,label)] && M.portals[p].covered.size).map(p => {
    const e = S.data[dKey(p,label)], t = totals(e.skus, e.nlcSkus, e.config||S.config[p], e.portalTotals, e.nlcTotals);
    const A = rcSum(M,[p],M.ym+'-01',M.ym+'-'+M.D);
    const d = (a,b) => { if (!b) return '<td class="r">—</td>'; const v = (a-b)/b*100; return '<td class="r '+(Math.abs(v)<=1?'pos':'neg')+'">'+(v>=0?'+':'')+v.toFixed(2)+'%</td>'; };
    return '<tr><td>'+pLabel(p)+(M.portals[p].covered.size<M.D?' <span style="color:var(--tx3);font-size:11px">('+M.portals[p].covered.size+'/'+M.D+' days)</span>':'')+'</td><td class="r">'+fmtL(A.gmv)+'</td><td class="r">'+fmtL(t.gmv)+'</td>'+d(A.gmv,t.gmv)
      +'<td class="r">'+fmt(A.qty)+'</td><td class="r">'+fmt(t.qty)+'</td>'+d(A.qty,t.qty)+'<td class="r">'+fmtL(A.promos)+'</td><td class="r">'+fmtL(t.promos)+'</td>'+d(A.promos,t.promos)
      +'<td class="r">'+fmtL(A.ns)+'</td><td class="r">'+fmtL(t.netSales)+'</td>'+d(A.ns,t.netSales)+'</tr>';
  }).join('');
  if (!rows) return '';
  return '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Month end check · Running CM2 vs CM2 dashboard</div><div style="font-size:11.5px;color:var(--tx3)">Green within ±1%</div></div>'
    +'<div class="twrap"><table class="dash-tbl"><thead><tr><th>Portal</th><th class="r">GMV run</th><th class="r">GMV CM2</th><th class="r">Diff</th><th class="r">Qty run</th><th class="r">Qty CM2</th><th class="r">Diff</th><th class="r">Promos run</th><th class="r">Promos CM2</th><th class="r">Diff</th><th class="r">NS run</th><th class="r">NS CM2</th><th class="r">Diff</th></tr></thead><tbody>'+rows+'</tbody></table></div></div>';
}

// ── Upload card ───────────────────────────────────────
function rcUploadCard(ym){
  const U = RC_UP || { files:[], newCodes:{}, nlc:{}, adsvis:{} };
  const upYm = U.files.length ? rcUpMonth() : ym;
  const saved = (rcMeta().adsvis||{})[upYm] || {};
  let h = '<div class="card tcard mb20" style="border:1.5px solid var(--green)"><div class="thead-row"><div class="thead-title">⬆ Upload weekly files</div><div style="font-size:11.5px;color:var(--tx3)">Blinkit (1 file) · Zepto sales + promos · Instamart sales + promos. Re-uploading the same dates replaces them.</div></div>'
    + '<div class="rc-drop">Pick all files together <input type="file" multiple accept=".csv,.xlsx,.xls" onchange="rcPick(this.files)" style="margin-left:10px"></div>';
  if (U.files.length){
    h += '<div class="twrap" style="max-height:none"><table class="dash-tbl rc-file"><thead><tr><th>File</th><th>Found as</th><th>Dates</th><th class="r">Rows</th><th class="r">Qty</th><th class="r">GMV</th><th class="r">Promos</th><th></th></tr></thead><tbody>'
      + U.files.map((f,i) => f.err ? '<tr><td>'+rcEsc(f.file)+'</td><td colspan="6" class="neg">'+rcEsc(f.err)+'</td><td><a href="#" onclick="RC_UP.files.splice('+i+',1);render();return false">remove</a></td></tr>'
        : '<tr><td>'+rcEsc(f.file)+'</td><td><b>'+RC_KINDS[f.kind]+'</b></td><td>'+f.from+' → '+f.to+'</td><td class="r">'+fmt(f.raw||f.recs.length)+'</td><td class="r">'+(f.qty?fmt(f.qty):'—')+'</td><td class="r">'+(f.gmv?fmtL(f.gmv):'—')+'</td><td class="r">'+(f.promos?fmtL(f.promos):'—')+'</td><td><a href="#" onclick="RC_UP.files.splice('+i+',1);rcFindNewCodes();render();return false">remove</a></td></tr>').join('')
      + '</tbody></table></div>';
    const gotKinds = new Set(U.files.filter(f=>!f.err).map(f=>f.kind));
    const missing = Object.keys(RC_KINDS).filter(k=>!gotKinds.has(k)).map(k=>RC_KINDS[k]);
    if (missing.length) h += '<div style="padding:6px 18px;font-size:12px;color:#9A6B00">Not in this upload: '+missing.join(', ')+'. That is fine if they come later.</div>';
  }
  // New products: only when a code was never seen
  const nc = Object.values(U.newCodes||{});
  if (nc.length){
    const masters = rcMasterList();
    h += '<div style="padding:12px 18px"><div class="thead-title" style="color:#9A6B00">🆕 New product'+(nc.length>1?'s':'')+' found · fill before saving</div><table class="dash-tbl rc-file" style="margin-top:8px"><thead><tr><th>Portal</th><th>Name in file</th><th>Master product</th><th>Pack</th><th>Cost / unit ₹</th><th>NLC (Instamart)</th></tr></thead><tbody>'
      + nc.map(n => { const k = n.p+'|'+n.code, id = btoa(unescape(encodeURIComponent(k))).replace(/=/g,'');
        return '<tr><td>'+pLabel(n.p)+'</td><td style="max-width:320px;white-space:normal">'+rcEsc(n.name)+'<div style="font-size:10.5px;color:var(--tx3)">code '+rcEsc(n.code)+'</div></td>'
          + '<td><input class="rc-in wide" list="rc-masters" value="'+rcEsc(n.master)+'" placeholder="Pick or type new" onchange="rcSetNew(\''+id+'\',\'master\',this.value)"></td>'
          + '<td><input class="rc-in" style="width:70px" value="'+rcEsc(n.pack)+'" placeholder="57g" onchange="rcSetNew(\''+id+'\',\'pack\',this.value)"></td>'
          + '<td><input class="rc-in" type="number" step="0.01" value="'+rcEsc(n.cost)+'" onchange="rcSetNew(\''+id+'\',\'cost\',this.value)"></td>'
          + '<td>'+(n.p==='instamart'?'<label><input type="checkbox"'+(n.nlc?' checked':'')+' onchange="rcSetNew(\''+id+'\',\'nlc\',this.checked)"> NLC</label> <input class="rc-in" style="width:80px" type="number" step="0.01" placeholder="Gross ₹" value="'+rcEsc(n.price)+'" onchange="rcSetNew(\''+id+'\',\'price\',this.value)">':'—')+'</td></tr>'; }).join('')
      + '</tbody></table><datalist id="rc-masters">'+masters.map(m=>'<option value="'+rcEsc(m)+'">').join('')+'</datalist></div>';
  }
  // NLC changes for Instamart (collapsed)
  if (U.files.some(f => f.p==='instamart' && !f.err)) h += rcNlcBox(upYm, U);
  h += '<div style="padding:4px 18px 16px;display:flex;gap:10px;align-items:center"><button id="rc-save" class="btn btn-sm" style="background:var(--green);color:#fff;padding:8px 18px"'+(U.files.filter(f=>!f.err).length?'':' disabled')+' onclick="rcSave()">💾 Save upload</button>'
    + '<button class="btn btn-outline btn-sm" onclick="RC_UP=null;S.rcUpOpen=false;render()">Cancel</button></div></div>';
  return h;
}
function rcMasterList(){
  const s = new Set();
  if (UE_MAP && UE_MAP.exact) Object.values(UE_MAP.exact).forEach(v => s.add(v.master));
  Object.values((rcMeta().codes)||{}).forEach(v => v.master && s.add(v.master));
  return [...s].sort();
}
function rcSetNew(id, field, val){
  const k = decodeURIComponent(escape(atob(id + '==='.slice((id.length+3)%4))));
  const n = RC_UP && RC_UP.newCodes[k]; if (!n) return;
  n[field] = val;
  if (field==='master' && val){ const v = rcMasterList().includes(val); if (v && UE_MAP && UE_MAP.exact){ const hit = Object.values(UE_MAP.exact).find(x=>x.master===val); if (hit && !n.pack) n.pack = hit.pack; } }
  if (field==='master' || field==='nlc') render();
}
function rcNlcBox(ym, U){
  const st = rcNlcState(ym);
  const im = U.files.filter(f => f.p==='instamart' && f.t==='sales' && !f.err);
  const prods = {};
  im.forEach(f => f.recs.forEach(r => { const m = rcMasterOf('instamart', r[1], r[2]); if (m) prods[rcMKey(m)] = { m, qty:(prods[rcMKey(m)]||{}).qty+r[3]||r[3] }; }));
  Object.keys(st).forEach(k => { if (!prods[k] && st[k].nlc) prods[k] = { m:{ master:st[k].master, pack:st[k].pack }, qty:0 }; });
  const ch = U.nlc || {};
  const row = (k,o) => {
    const isN = ch[k] ? ch[k].nlc : !!(st[k] && st[k].nlc), was = !!(st[k] && st[k].nlc), changed = !!ch[k];
    return '<tr'+(changed?' style="background:#FFFBEA"':'')+'><td>'+rcEsc(o.m.master+(o.m.pack?' · '+o.m.pack:''))+'</td><td class="r">'+fmt(o.qty||0)+'</td><td>'+(was?'NLC ₹'+(st[k].price||''):'Regular')+'</td>'
      + '<td><label><input type="checkbox"'+(isN?' checked':'')+' onchange="rcNlcSet(\''+encodeURIComponent(k)+'\',this.checked)"> NLC</label>'
      + (isN && !was ? ' <input class="rc-in" style="width:90px" type="number" step="0.01" placeholder="Gross ₹" value="'+((ch[k]&&ch[k].price)||'')+'" onchange="rcNlcPrice(\''+encodeURIComponent(k)+'\',this.value)">' : '')+'</td></tr>';
  };
  const ks = Object.keys(prods).sort((a,b)=>(st[b]&&st[b].nlc?1:0)-(st[a]&&st[a].nlc?1:0) || (prods[b].qty||0)-(prods[a].qty||0));
  return '<div style="padding:4px 18px 8px"><details'+(Object.keys(ch).length?' open':'')+'><summary style="cursor:pointer;font-weight:600;font-size:13px;color:var(--green)">Any NLC change this month on Instamart? ('+Object.values(st).filter(x=>x.nlc).length+' products NLC now)</summary>'
    + '<div style="font-size:11.5px;color:var(--tx3);margin:6px 0">Changes apply from the 1st of '+rcLabel(ym)+'. Moving a product to NLC needs its gross price.</div>'
    + '<table class="dash-tbl rc-file"><thead><tr><th>Product</th><th class="r">Units in file</th><th>Last month</th><th>This month</th></tr></thead><tbody>'+ks.map(k=>row(k,prods[k])).join('')+'</tbody></table></details></div>';
}
function rcNlcSet(ek, on){
  const k = decodeURIComponent(ek), ym = rcUpMonth(), st = rcNlcState(ym)[k] || {};
  RC_UP.nlc = RC_UP.nlc || {};
  if (!!st.nlc === on) delete RC_UP.nlc[k];
  else { const [master, pack] = k.split('|'); RC_UP.nlc[k] = { nlc:on, price: on ? '' : 0, master: (st.master||master), pack:(st.pack||pack) }; }
  render();
}
function rcNlcPrice(ek, v){ const k = decodeURIComponent(ek); if (RC_UP && RC_UP.nlc && RC_UP.nlc[k]) RC_UP.nlc[k].price = +v; }

// ── Snapshots: frozen copy of Actual vs Projection, kept for the record ──
// Stored as rcsnap_<YYYY-MM>_<time> chunks. Uploads or projections changing later never alter a saved snapshot.
function rcSnapList(ym){ return Object.keys(S.data).filter(k => k.indexOf('rcsnap_'+ym+'_')===0 && S.data[k]).sort().reverse(); }
function rcScopeData(M, ps){
  const last = rcLast(M, ps); if (!last) return null;
  const n = +last.slice(8,10), A = rcSum(M, ps, M.ym+'-01', last), T = rcProjFor(M, ps, n), F = rcProjFor(M, ps, M.D);
  const pctN = (a,b) => b ? a/b*100 : 0;
  const est = ps.filter(p => M.portals[p].promoMissing).map(pLabel);
  const score = [
    ['GMV', A.gmv, T.gmv, F.gmv, false, 'amt'], ['Net Sales', A.ns, T.ns, F.ns, false, 'amt'],
    ['Promos', A.promos, T.promos, F.promos, true, 'amt'], ['Promos % of GMV', pctN(A.promos,A.gmv), pctN(T.promos,T.gmv), pctN(F.promos,F.gmv), true, 'pct'],
    ['Ads + Visibility', A.adsvis, T.adsvis, F.adsvis, true, 'amt'], ['CM1', A.cm1, T.cm1, F.cm1, false, 'amt'],
    ['CM2', A.cm2, T.cm2, F.cm2, false, 'amt'], ['CM2 % of Net Sales', pctN(A.cm2,A.ns), pctN(T.cm2,T.ns), pctN(F.cm2,F.ns), false, 'pct'],
  ].map(([l,a,t,f,cost,ty]) => {
    let status = '—';
    if (T.has){ const good = cost ? a<=t : a>=t; status = (est.length && /^(Promos|CM2)/.test(l)) ? 'Provisional: upload '+est.join(', ')+' promos' : good ? (cost?'Within plan':'On / above plan') : (cost?'Over plan':'Below plan'); }
    return { measure:l, projectedMonth:T.has?f:null, target:T.has?t:null, actual:a, gap:T.has?a-t:null, type:ty, status };
  });
  const weeks = M.weeks.map(w => {
    const to = last < w.to ? last : w.to, dn = last >= w.from ? +to.slice(8) - +w.from.slice(8) + 1 : 0;
    const a = dn>0 ? rcSum(M, ps, w.from, to) : rcBlank(), t = rcProjFor(M, ps, dn>0?dn:w.days);
    return { week:'W'+w.n, from:w.from, to:w.to, analysedTo: dn>0?to:null, days:dn, gmvA:a.gmv, gmvT:t.has?t.gmv:null, nsA:a.ns, nsT:t.has?t.ns:null, promoA:a.promos, promoT:t.has?t.promos:null, avA:a.adsvis, avT:t.has?t.adsvis:null, cm1A:a.cm1, cm2A:a.cm2, cm2T:t.has?t.cm2:null };
  });
  const f = n/M.D, prods = {};
  const get = l => prods[l] = prods[l] || { a:rcBlank(), t:{ gmv:0, cm2:0, promos:0, ns:0, qty:0 }, nlc:false };
  ps.forEach(p => {
    Object.values(M.portals[p].prod).forEach(pr => { const a = rcSum(M,[p],M.ym+'-01',last,pr.key); const o = get(pr.label); RC_K.forEach(k=>o.a[k]+=a[k]); o.nlc = o.nlc||pr.nlc; });
    const sn = M.proj.snaps[p];
    (sn && sn.skus || []).forEach(sk => { const m = (typeof ueMapLookup==='function' && UE_MAP && UE_MAP.exact) ? ueMapLookup(p, sk.name) : null;
      const o = get(m ? m.master+(m.pack?' · '+m.pack:'') : (sk.name||'')); o.t.gmv += (+sk.gmv||0)*f; o.t.cm2 += (+sk.cm2||0)*f; o.t.promos += (+sk.promos||0)*f; o.t.ns += (+sk.netSales||0)*f; o.t.qty += (+sk.qty||0)*f; });
  });
  const products = Object.entries(prods).sort((a,b)=>b[1].a.gmv-a[1].a.gmv).map(([l,o]) => ({ product:l, nlc:o.nlc, qtyA:o.a.qty, qtyT:o.t.qty, gmvA:o.a.gmv, gmvT:o.t.gmv, nsA:o.a.ns, nsT:o.t.ns, cogsA:o.a.cogs, promoA:o.a.promos, promoT:o.t.promos, avA:o.a.adsvis, cm1A:o.a.cm1, cm2A:o.a.cm2, cm2T:o.t.cm2 }));
  return { analysedTo:last, days:n, hasTarget:T.has, est, score, weeks, products };
}
async function rcSnapSave(){
  const ym = S.rcMonth, M = rcModel(ym, S.rcLabel);
  const scopes = {};
  RC_P.forEach(p => { if (M.portals[p].lastDay) scopes[p] = rcScopeData(M, [p]); });
  scopes.all = rcScopeData(M, RC_P);
  if (!Object.values(scopes).some(Boolean)){ toast('Nothing uploaded for '+rcLabel(ym)+' to snapshot','err'); return; }
  const note = (document.getElementById('rc-snap-note')||{}).value || '';
  const at = new Date();
  const snap = { ym, at: at.toISOString(), atLabel: at.toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}), note,
    scenario: M.proj.label || null, projection: M.proj.label ? M.proj.snaps : null,
    portals: Object.fromEntries(RC_P.map(p => { const P = M.portals[p]; return [p, { lastSales:P.lastSales, lastPromo:P.lastPromo, analysedTo:P.lastDay, promoMissing:P.promoMissing, promoEst:P.promoEst||null, adsVisToDate:P.av, adsVisSource:P.avSrc, adsVisNote:P.avNote||'', adsVisEnteredOn:P.avAt, rates:P.rates, commission:P.comm, gst:P.tax, files:P.files }]; })),
    warnings: M.warn, scopes };
  const key = 'rcsnap_'+ym+'_'+at.toISOString().replace(/[^0-9]/g,'').slice(0,14);
  const r = await saveChunk('cm2_chunk_'+key, snap);
  if (!r.ok){ toast('Snapshot not saved: '+(r.err||''),'err'); return; }
  S.data[key] = snap; toast('📸 Snapshot saved · '+snap.atLabel); render();
}
async function rcSnapDelete(key){
  if (!confirm('Delete this snapshot? It cannot be recovered.')) return;
  await fetch(SHEET_IMPORT_URL+'?action=deleteChunk&chunkKey='+encodeURIComponent('cm2_chunk_'+key),{cache:'no-store'}).catch(()=>{});
  delete S.data[key]; toast('Snapshot deleted'); render();
}
function rcSnapCard(ym, M){
  const list = rcSnapList(ym);
  const rows = list.map(k => { const sn = S.data[k];
    const dates = RC_P.filter(p => sn.portals[p] && sn.portals[p].analysedTo).map(p => pLabel(p)+' '+(+sn.portals[p].analysedTo.slice(8))).join(' · ');
    return '<tr><td><b>'+rcEsc(sn.atLabel)+'</b></td><td>'+(sn.scenario?rcEsc(sn.scenario):'<span class="rc-sm">no projection</span>')+'</td><td>'+dates+'</td><td style="white-space:normal">'+rcEsc(sn.note||'')+'</td>'
      + '<td class="r" style="white-space:nowrap"><button class="btn btn-outline btn-sm" onclick="S.rcSnapView=\''+k+'\';S.rcSnapScope=\'blinkit\';render()">View</button> <button class="btn btn-outline btn-sm" onclick="rcSnapExcel(\''+k+'\')">⬇ Excel</button>'+(isAdmin?' <button class="btn btn-outline btn-sm" style="color:var(--neg)" onclick="rcSnapDelete(\''+k+'\')">🗑</button>':'')+'</td></tr>'; }).join('');
  return '<div class="card tcard mb20" style="border:1.5px solid #9FD3C6"><div class="thead-row"><div class="thead-title">📸 Snapshots · '+rcLabel(ym)+'</div><div class="rc-sm">A snapshot freezes everything on this page as it is now, for the record. Later uploads or projection changes do not alter it.</div></div>'
    + '<div style="padding:12px 18px;display:flex;gap:10px;align-items:center;flex-wrap:wrap"><input id="rc-snap-note" class="rc-in wide" style="width:380px" placeholder="Note (optional), e.g. Week 4 review with Aditya"><button class="btn btn-sm" style="background:var(--green);color:#fff" onclick="rcSnapSave()">📸 Save snapshot now'+(M.proj.label?' · vs '+M.proj.label:'')+'</button></div>'
    + (rows ? '<div class="twrap" style="max-height:none"><table class="dash-tbl"><thead><tr><th>Saved</th><th>Compared with</th><th>Analysed up to</th><th>Note</th><th></th></tr></thead><tbody>'+rows+'</tbody></table></div>' : '<div class="rc-sm" style="padding:0 18px 14px">No snapshots saved for '+rcLabel(ym)+' yet.</div>')
    + '</div>';
}
function rcSnapViewer(sn, key){
  const sc = S.rcSnapScope && sn.scopes[S.rcSnapScope] ? S.rcSnapScope : (Object.keys(sn.scopes).find(k => sn.scopes[k]) || 'all');
  const d = sn.scopes[sc];
  const seg = '<div class="rc-seg">'+[...RC_P,'all'].filter(k=>sn.scopes[k]).map(k=>'<button class="'+(k===sc?'on':'')+'" onclick="S.rcSnapScope=\''+k+'\';render()">'+(k==='all'?'All ⚠':pLabel(k))+'</button>').join('')+'</div>';
  const fv = (v,t) => v==null ? '—' : t==='pct' ? fmtPct(v) : '₹'+fmt(v);
  const dd = x => x ? +x.slice(8)+' '+RC_MN[+x.slice(5,7)-1].slice(0,3) : '—';
  const pInfo = RC_P.filter(p => sn.portals[p] && sn.portals[p].lastSales).map(p => { const P = sn.portals[p];
    return '<li><b>'+pLabel(p)+'</b>: sales till '+dd(P.lastSales)+' · promos '+(p==='blinkit'?'in sales file':P.promoMissing?'not uploaded (taken as '+(P.promoEst?P.promoEst.how:'')+')':'till '+dd(P.lastPromo))+' · analysed to '+dd(P.analysedTo)+' · Ads + Vis ₹'+fmt(P.adsVisToDate||0)+' ('+(P.adsVisSource==='projection'?'from projection':P.adsVisSource==='mixed'?'actual + projection':'actual')+')</li>'; }).join('');
  let h = rcCss()+'<div class="ph"><div><div class="ph-title">📸 Snapshot · '+rcLabel(sn.ym)+' <span class="rc-draft">FROZEN</span></div><div class="ph-sub">Saved '+rcEsc(sn.atLabel)+' · compared with '+(sn.scenario||'no projection')+(sn.note?' · '+rcEsc(sn.note):'')+'</div></div>'
    + '<div class="ph-right" style="gap:8px">'+seg+'<button class="btn btn-outline btn-sm" onclick="rcSnapExcel(\''+key+'\')">⬇ Excel</button><button class="btn btn-sm" style="background:var(--green);color:#fff" onclick="S.rcSnapView=null;render()">← Back to live view</button></div></div>'
    + '<div class="rc-banner">Variance analysed up to <b>'+dd(d && d.analysedTo)+'</b> ('+(d?d.days:0)+' days)<ul class="rc-dates">'+pInfo+'</ul></div>'
    + ((sn.warnings||[]).length ? '<div class="ue-map-bar warn" style="margin:0 0 14px">'+sn.warnings.map(rcEsc).join(' · ')+'</div>' : '');
  if (!d) return h + '<div class="card empty">No data for this scope in the snapshot.</div>';
  h += '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Scorecard · '+(sc==='all'?'All portals':pLabel(sc))+'</div></div><div class="twrap"><table class="dash-tbl rc-cmp"><thead><tr><th>Measure</th><th class="r">Projected · full month</th><th class="r">Target · to date</th><th class="r">Actual · to date</th><th class="r">Gap</th><th class="c">Status</th></tr></thead><tbody>'
    + d.score.map(x => '<tr><td><b>'+x.measure+'</b></td><td class="r">'+fv(x.projectedMonth,x.type)+'</td><td class="r">'+fv(x.target,x.type)+'</td><td class="r"><b>'+fv(x.actual,x.type)+'</b></td><td class="r">'+(x.gap==null?'—':(x.gap>=0?'+':'−')+(x.type==='pct'?Math.abs(x.gap).toFixed(2)+' pp':'₹'+fmt(Math.abs(x.gap))))+'</td><td class="c">'+rcEsc(x.status)+'</td></tr>').join('')+'</tbody></table></div></div>';
  h += '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Week by week</div></div><div class="twrap"><table class="dash-tbl rc-cmp"><thead><tr><th>Week</th><th class="r">GMV Actual</th><th class="r">GMV Target</th><th class="r">Promos Actual</th><th class="r">Promos Target</th><th class="r">Ads + Vis</th><th class="r">CM2 Actual</th><th class="r">CM2 Target</th></tr></thead><tbody>'
    + d.weeks.map(w => '<tr><td><b>'+w.week+'</b> · '+(+w.from.slice(8))+'–'+(+w.to.slice(8))+(w.days&&w.analysedTo&&w.analysedTo<w.to?' <span class="rc-sm">(to '+(+w.analysedTo.slice(8))+')</span>':'')+'</td><td class="r">'+(w.days?fv(w.gmvA):'—')+'</td><td class="r rc-t">'+fv(w.gmvT)+'</td><td class="r">'+(w.days?fv(w.promoA):'—')+'</td><td class="r rc-t">'+fv(w.promoT)+'</td><td class="r">'+(w.days?fv(w.avA):'—')+'</td><td class="r">'+(w.days?fv(w.cm2A):'—')+'</td><td class="r rc-t">'+fv(w.cm2T)+'</td></tr>').join('')+'</tbody></table></div></div>';
  h += '<div class="card tcard mb20"><div class="thead-row"><div class="thead-title">Products · to date</div></div><div class="twrap"><table class="dash-tbl rc-cmp"><thead><tr><th>Product</th><th class="r">Qty</th><th class="r">GMV Actual</th><th class="r">GMV Target</th><th class="r">Promos</th><th class="r">Ads + Vis</th><th class="r">CM2 Actual</th><th class="r">CM2 Target</th></tr></thead><tbody>'
    + d.products.map(x => '<tr><td>'+(x.nlc?'<span class="ntag">NLC</span> ':'')+rcEsc(x.product)+'</td><td class="r">'+fmt(x.qtyA)+'</td><td class="r">'+fv(x.gmvA)+'</td><td class="r rc-t">'+(d.hasTarget?fv(x.gmvT):'—')+'</td><td class="r">'+fv(x.promoA)+'</td><td class="r">'+fv(x.avA)+'</td><td class="r">'+fv(x.cm2A)+'</td><td class="r rc-t">'+(d.hasTarget?fv(x.cm2T):'—')+'</td></tr>').join('')+'</tbody></table></div></div>';
  return h;
}
// Excel of a snapshot: one sheet per view, plus details of files, dates and assumptions
function rcSnapExcel(key){
  const sn = S.data[key]; if (!sn) return;
  rcLoadXLSX().then(() => {
    const wb = XLSX.utils.book_new(), r2 = v => v==null ? '' : Math.round(v*100)/100;
    const info = [['Running CM2 snapshot', rcLabel(sn.ym)], ['Saved', sn.atLabel], ['Compared with', sn.scenario||'No projection'], ['Note', sn.note||''], [],
      ['Portal','Sales till','Promos till','Analysed up to','Promos missing?','Promos taken as','Ads + Vis to date (₹)','Ads + Vis source','Entered on','Commission %','GST %','Direct Exp % NS','Labour % NS','Logistics % NS','Sales files','Promo files']];
    RC_P.forEach(p => { const P = sn.portals[p]; if (!P) return;
      info.push([pLabel(p), P.lastSales||'', p==='blinkit'?'in sales file':(P.lastPromo||''), P.analysedTo||'', P.promoMissing?'Yes':'No', P.promoEst?P.promoEst.how+' ('+P.promoEst.src+') = ₹'+fmt(P.promoEst.amt):'', P.adsVisToDate||0, (P.adsVisSource||'actual')+(P.adsVisNote?' · '+P.adsVisNote:''), P.adsVisEnteredOn||'',
        r2((P.commission||0)*100), r2((P.gst||0)*100), r2((P.rates||{}).de*100), r2((P.rates||{}).lab*100), r2((P.rates||{}).log*100),
        ((P.files||{}).sales||[]).map(f=>f.file+' ('+f.from+' to '+f.to+')').join('; '), ((P.files||{}).promos||[]).map(f=>f.file+' ('+f.from+' to '+f.to+')').join('; ')]); });
    if ((sn.warnings||[]).length){ info.push([]); info.push(['Warnings']); sn.warnings.forEach(w => info.push([w])); }
    XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(info), 'Details');
    [...RC_P,'all'].forEach(sc => { const d = sn.scopes[sc]; if (!d) return; const nm = sc==='all' ? 'All portals' : pLabel(sc);
      const a = [[nm+' · analysed up to '+d.analysedTo+' ('+d.days+' days)'+(sc==='all'?' · indicative only':'')], [], ['Measure','Projected full month','Target to date','Actual to date','Gap (Actual − Target)','Status']];
      d.score.forEach(x => a.push([x.measure, r2(x.projectedMonth), r2(x.target), r2(x.actual), r2(x.gap), x.status]));
      a.push([], ['Week','From','To','Analysed to','Days','GMV Actual','GMV Target','Net Sales Actual','Net Sales Target','Promos Actual','Promos Target','Ads + Vis Actual','Ads + Vis Target','CM1 Actual','CM2 Actual','CM2 Target']);
      d.weeks.forEach(w => a.push([w.week, w.from, w.to, w.analysedTo||'', w.days, r2(w.gmvA), r2(w.gmvT), r2(w.nsA), r2(w.nsT), r2(w.promoA), r2(w.promoT), r2(w.avA), r2(w.avT), r2(w.cm1A), r2(w.cm2A), r2(w.cm2T)]));
      a.push([], ['Product','NLC','Qty Actual','Qty Target','GMV Actual','GMV Target','Net Sales Actual','Net Sales Target','COGS Actual','Promos Actual','Promos Target','Ads + Vis Actual','CM1 Actual','CM2 Actual','CM2 Target']);
      d.products.forEach(x => a.push([x.product, x.nlc?'Yes':'', r2(x.qtyA), r2(x.qtyT), r2(x.gmvA), r2(x.gmvT), r2(x.nsA), r2(x.nsT), r2(x.cogsA), r2(x.promoA), r2(x.promoT), r2(x.avA), r2(x.cm1A), r2(x.cm2A), r2(x.cm2T)]));
      const ws = XLSX.utils.aoa_to_sheet(a); ws['!cols'] = [{wch:46}].concat(Array(15).fill({wch:16})); XLSX.utils.book_append_sheet(wb, ws, nm); });
    XLSX.writeFile(wb, 'Running_CM2_'+rcLabel(sn.ym).replace(' ','_')+'_snapshot_'+sn.at.slice(0,16).replace(/[^0-9]/g,'')+'.xlsx');
  }).catch(e => toast(e.message,'err'));
}

// ── Enter Data hint: product tagged NLC by the ecom team but entered as regular (or the reverse) ──
function rcNlcWarn(monthLabel){
  RC_CODE_IX = null;
  const ym = rcYm(monthLabel); if (!ym) return '';
  const ch = (rcMeta().nlc||{})[ym]; if (!ch || !Object.keys(ch).length) return '';
  if (typeof ueMapLookup!=='function' || !UE_MAP || !UE_MAP.exact){ if (typeof ueLoadMap==='function') ueLoadMap(); return ''; }
  const keyOf = s => { const m = ueMapLookup('instamart', s.name); return m ? rcMKey(m) : null; };
  const msgs = [];
  (ES.skus||[]).forEach(s => { const k = keyOf(s); if (k && ch[k] && ch[k].nlc) msgs.push('<b>'+rcEsc(shortN(s.name))+'</b> is tagged <b>NLC</b> (gross ₹'+ch[k].price+') for '+monthLabel+' but is entered under regular SKUs.'); });
  (ES.nlcSkus||[]).forEach(s => { const k = keyOf(s); if (k && ch[k] && ch[k].nlc===false) msgs.push('<b>'+rcEsc(shortN(s.name))+'</b> was moved back to <b>regular</b> for '+monthLabel+' but is entered under NLC SKUs.'); });
  return msgs.length ? '<div class="ue-map-bar warn" style="margin:0 0 14px">⚠ NLC check from Running CM2 uploads: '+msgs.join(' ')+'</div>' : '';
}

// ── Render ────────────────────────────────────────────
function render(){
  let body='';
  if(S.view==='dashboard') body=viewDashboard();
  else if(S.view==='entry')     body=viewEntry();
  else if(S.view==='combined')  body=viewCombined();
  else if(S.view==='trends')    body=viewTrends();
  else if(S.view==='insights')  body=viewInsights();
  else if(S.view==='unit')      body=viewUnitEconomics();
  else if(S.view==='pa')        body=viewProjVsActual();
  else if(S.view==='running')   body=viewRunning();
  document.getElementById('app').innerHTML='<div class="shell">'+sidebar()+'<main class="main">'+body+'</main></div>';
  document.querySelectorAll('main script').forEach(function(s){var el=document.createElement('script');el.textContent=s.textContent;document.body.appendChild(el);});
  syncSidebarOffset();
}

// Show loading screen while fetching server data
document.getElementById('app').innerHTML = '<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;font-family:Poppins,sans-serif;gap:16px"><div style="width:40px;height:40px;border:4px solid #e5e7eb;border-top-color:#2D6A4F;border-radius:50%;animation:spin 0.8s linear infinite"></div><div style="color:#6B7280;font-size:14px">Loading your data...</div></div><style>@keyframes spin{to{transform:rotate(360deg)}}</style>';
load().then(() => render());
