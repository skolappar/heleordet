#!/usr/bin/env node
/* verify.cjs – Hela ordet. Kör: node verify.cjs
   Kontrollerar uppgiftsdata, svarslogik (3 000 blandningar per nivå),
   rösttäckning (mp3 för varje replik), ordagrant Lgr22-citat och att
   ingen talsyntes finns i koden. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const PUB = path.join(__dirname, 'public');
let fel = 0, ok = 0;
function check(namn, villkor, detalj) {
  if (villkor) { ok += 1; return; }
  fel += 1;
  console.log('FEL: ' + namn + (detalj ? ' — ' + detalj : ''));
}

function lasGlobal(fil) {
  const v = path.join(PUB, fil);
  if (!fs.existsSync(v)) { check('filen finns: ' + fil, false); return { window: {} }; }
  const kod = fs.readFileSync(v, 'utf8');
  const sandbox = { window: {} };
  vm.runInNewContext(kod, sandbox, { filename: fil });
  return sandbox.window;
}

const W = lasGlobal('data.js');
const D = W.HO;
const index = fs.readFileSync(path.join(PUB, 'index.html'), 'utf8');
const appjs = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8');
const css = fs.readFileSync(path.join(PUB, 'styles.css'), 'utf8');
const rosten = fs.readFileSync(path.join(PUB, 'ljud/rosten.js'), 'utf8');

/* ---------- 1. struktur ---------- */
check('data finns', !!D);
check('tre nivåer', D.nivaer.length === 3, String(D.nivaer.length));
check('15 uppgifter', D.rundor.length === 15, String(D.rundor.length));
[1, 2, 3].forEach(function (n) {
  check('nivå ' + n + ' har fem uppgifter',
    D.rundor.filter(function (r) { return r.niva === n; }).length === 5);
});

/* ---------- 2. en rätt per uppgift, inga dubbletter ---------- */
D.rundor.forEach(function (r, ix) {
  const id = 'uppgift ' + (ix + 1);
  check(id + ': tre kort', r.kort.length === 3, String(r.kort.length));
  check(id + ': unika kort', new Set(r.kort).size === r.kort.length, r.kort.join(' | '));
  check(id + ': exakt ett rätt', r.kort.filter(function (k) { return k === r.ratt; }).length === 1, r.ratt);
  check(id + ': rätt är ett av korten', r.kort.indexOf(r.ratt) >= 0);
  check(id + ': alla kort ifyllda', r.kort.every(function (k) { return typeof k === 'string' && k.trim().length > 1; }));
  check(id + ': frågan sägs', typeof r.talaFraga === 'string' && r.talaFraga.length > 10);
  check(id + ': rätt-replik finns', typeof r.rattText === 'string' && r.rattText.toLowerCase().indexOf(r.ratt.toLowerCase()) >= 0, r.rattText);
  check(id + ': hint finns', typeof r.hint === 'string' && r.hint.length > 10);
});

/* ---------- 3. nivåernas egna regler ---------- */
D.rundor.filter(function (r) { return r.niva === 1; }).forEach(function (r, ix) {
  const id = 'nivå 1 uppgift ' + (ix + 1);
  check(id + ': meningen har en lucka', (r.mening.match(/___/g) || []).length === 1);
  check(id + ': rätt = delarna ihopsatta', r.delar[0] + r.delar[1] === r.ratt, r.delar.join('+') + '=' + r.ratt);
  const delad = r.delar[0] + ' ' + r.delar[1];
  check(id + ': särskrivningen finns som kort', r.kort.indexOf(delad) >= 0, delad);
  const tredje = r.kort.filter(function (k) { return k !== r.ratt && k !== delad; })[0];
  check(id + ': tredje kortet är ett annat ord', !!tredje && tredje.indexOf(' ') < 0 && tredje !== r.ratt, tredje);
  check(id + ': tredje kortet är inte rätt ord', tredje !== r.ratt);
});
D.rundor.filter(function (r) { return r.niva === 2; }).forEach(function (r, ix) {
  const id = 'nivå 2 uppgift ' + (ix + 1);
  check(id + ': meningen har en lucka', (r.mening.match(/___/g) || []).length === 1);
  check(id + ': rätt svar är flera ord eller ett', r.ratt.length > 0);
  const medMellanslag = r.kort.filter(function (k) { return k.indexOf(' ') > 0; });
  const utanMellanslag = r.kort.filter(function (k) { return k.indexOf(' ') < 0; });
  check(id + ': både ihop och isär förekommer bland korten', medMellanslag.length >= 1 && utanMellanslag.length >= 1);
});
D.rundor.filter(function (r) { return r.niva === 3; }).forEach(function (r, ix) {
  const id = 'nivå 3 uppgift ' + (ix + 1);
  check(id + ': två byggbitar', Array.isArray(r.brickor) && r.brickor.length === 2);
  check(id + ': rätt = bitarna ihopsatta', r.brickor[0] + r.brickor[1] === r.ratt, r.brickor.join('+') + '=' + r.ratt);
  check(id + ': rätt börjar med första biten', r.ratt.indexOf(r.brickor[0]) === 0);
  check(id + ': rätt slutar med andra biten', r.ratt.slice(-r.brickor[1].length) === r.brickor[1]);
  check(id + ': särskrivningen finns som kort', r.kort.indexOf(r.brickor[0] + ' ' + r.brickor[1]) >= 0);
  const tredje = r.kort.filter(function (k) { return k !== r.ratt && k.indexOf(' ') < 0; })[0];
  check(id + ': tredje kortet är ett annat ord', !!tredje && tredje !== r.ratt, tredje);
});

/* ---------- 4. unika meningar och frågor ---------- */
const meningar = D.rundor.filter(function (r) { return r.mening; }).map(function (r) { return r.mening; });
check('unika meningar', new Set(meningar).size === meningar.length);
const fragor = D.rundor.map(function (r) { return r.talaFraga; });
check('unika frågor', new Set(fragor).size === fragor.length);
const par = D.rundor.filter(function (r) { return r.brickor; }).map(function (r) { return r.brickor.join('+'); });
check('unika byggpar', new Set(par).size === par.length);

/* ---------- 5. 3 000 blandningar per nivå: alltid exakt ett rätt ---------- */
function blanda(a, rnd) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    const t = b[i]; b[i] = b[j]; b[j] = t;
  }
  return b;
}
let seed = 1234567;
function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
[1, 2, 3].forEach(function (n) {
  const uppg = D.rundor.filter(function (r) { return r.niva === n; });
  let felRunda = null;
  for (let runda = 0; runda < 3000 && !felRunda; runda += 1) {
    uppg.forEach(function (r) {
      const ordning = blanda(r.kort, rnd);
      const ratt = ordning.filter(function (k) { return k === r.ratt; }).length;
      if (ratt !== 1) felRunda = runda + ':' + ordning.join('|');
    });
  }
  check('nivå ' + n + ': 3 000 blandningar ger exakt ett rätt', felRunda === null, felRunda || '');
});

/* ---------- 6. rösttäckning ---------- */
const ROST = lasGlobal('ljud/lines.js').__ROST || {};
const talade = [];
D.nivaer.forEach(function (n) { talade.push(n.tala); });
D.rundor.forEach(function (r) { talade.push(r.talaFraga, r.rattText, r.hint); });
talade.push(D.FEL1, D.SLUT);
check('50 repliker i datatabellen', talade.length === 50, String(talade.length));
check('unika repliker', new Set(talade).size === talade.length, String(new Set(talade).size));
talade.forEach(function (t) {
  check('röst finns: ' + t.slice(0, 42), !!ROST[t], 'saknar nyckel i lines.js');
  if (ROST[t]) {
    check('mp3 finns: ' + ROST[t], fs.existsSync(path.join(PUB, 'ljud', ROST[t] + '.mp3')));
  }
});
Object.keys(ROST).forEach(function (t) {
  check('mp3-fil för nyckeln ' + ROST[t], fs.existsSync(path.join(PUB, 'ljud', ROST[t] + '.mp3')));
  check('nyckeln används av appen: ' + t.slice(0, 30), talade.indexOf(t) >= 0, t);
});

/* ---------- 7. ingen talsyntes någonstans ---------- */
['app.js', 'data.js', 'index.html', 'ljud/rosten.js', 'ljud/lines.js'].forEach(function (f) {
  const p = path.join(PUB, f);
  if (!fs.existsSync(p)) return;
  const txt = fs.readFileSync(p, 'utf8');
  check('ingen speechSynthesis i ' + f, txt.indexOf('speechSynthesis') < 0);
});
check('rosten.js anropar Audio', rosten.indexOf('new Audio(') >= 0);
check('rosten.js stoppar en röst i taget', rosten.indexOf('stopp()') >= 0);

/* ---------- 8. ordagrant Lgr22-citat ---------- */
const CITAT = 'Språkliga strukturer och normer. Meningsbyggnad, med huvudsatser, bisatser och skiljetecken samt textbindning med hjälp av sambandsord. Stavning, ords böjningsformer och ordklasser.';
check('Lgr22-citatet står ordagrant i index.html', index.indexOf(CITAT) >= 0);
check('Lgr22-koden SV.4-6.1.7 står i index.html', index.indexOf('SV.4-6.1.7') >= 0);

/* ---------- 9. sidan och skripten ---------- */
check('lang="sv"', index.indexOf('<html lang="sv">') >= 0);
check('viewport med viewport-fit', index.indexOf('viewport-fit=cover') >= 0);
check('manifest', index.indexOf('site.webmanifest') >= 0);
check('favicon', index.indexOf('favicon.svg') >= 0);
check('apple-touch-icon', index.indexOf('apple-touch-icon') >= 0);
check('kotten.js med defer', /kotten\.js[^>]*defer/.test(index));
const ordning = ['ljud/lines.js', 'ljud/rosten.js', 'data.js', 'app.js'].map(function (s) { return index.indexOf('src="' + s + '"'); });
check('skriptordning lines → rosten → data → app', ordning.every(function (p, i) { return p >= 0 && (i === 0 || p > ordning[i - 1]); }), ordning.join(','));
const externa = (index.match(/(?:src|href)="(https?:\/\/[^"]+)"/g) || []);
/* länkar (href) till appens egen adress och katalogsida på skolappar.org är tillåtna; inget annat externt laddas */
check('endast kotten.js är extern', externa.every(function (u) { return u.indexOf('skolappar.org/kotten.js') >= 0 || /^href="https:\/\/[a-z0-9.-]*skolappar\.org\//.test(u); }), externa.join(' '));
check('round_start skickas', appjs.indexOf("skicka('round_start')") >= 0);
check('round_done med procent skickas', appjs.indexOf("skicka('round_done'") >= 0);
check('level skickas', appjs.indexOf("skicka('level'") >= 0);
check('hint skickas', appjs.indexOf("skicka('hint')") >= 0);
check('sound_off skickas', appjs.indexOf("skicka('sound_off')") >= 0);
check('stjärna bara på första försöket', appjs.indexOf('S.forsok === 0') >= 0);
check('fel 2 pulsar rätt kort', appjs.indexOf('visaPuls()') >= 0);
check('appen säger aldrig något utan mp3 (varnar)', appjs.indexOf("console.warn('saknar mp3:'") >= 0);
check('kort minst 56 px', /\.kort\s*\{[^}]*min-height:\s*(5[6-9]|[6-9]\d|\d{3,})px/.test(css));
check('ingen sidscroll i layouten', /overflow:\s*hidden/.test(css));
check('prefers-reduced-motion respekteras', css.indexOf('prefers-reduced-motion') >= 0);
check('luckan markeras', css.indexOf('.lucka') >= 0);
check('byggbitar har egen stil', css.indexOf('.tegel') >= 0);
check('slutrutan är ogenomskinlig och över allt', /#ruta\s*\{[^}]*position:\s*fixed[^}]*inset:\s*0[^}]*background:\s*var\(--papper\)/.test(css));

console.log('\n' + ok + ' kontroller ok, ' + fel + ' fel.');
process.exit(fel ? 1 : 0);
