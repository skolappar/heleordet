/* app.js – Hela ordet.
   Sammansatta ord och särskrivning, svenska åk 4–6 (Lgr22 SV.4-6.1.7).
   Allt ritas i kod, ingen bildfil, ingen talsyntes – bara förinspelade mp3 via __rost. */
(function () {
'use strict';
const D = window.HO;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, ljud: true, fas: 'vila',
  klara: {}, stjarnor: {}, forsok: 0, maxNiva: 3, ordning: []
};

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return '<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">' +
    '<ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>' +
    '<ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>' +
    '<path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>' +
    '<path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>' +
    '<circle cx="60" cy="86" r="20" fill="#8A5A33"/>' +
    '<circle cx="60" cy="84" r="16" fill="#A97245"/>' +
    '<g transform="' + blick + '">' +
    '<circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>' +
    '<circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>' +
    '</g>' +
    '<circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
    '<circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
    '<path d="' + mun + '" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>' +
    '</svg>';
}

/* ---------- ljud (WebAudio, skapas vid första tryck) ---------- */
let AC = null;
function pip(frek, dur, typ) {
  if (!S.ljud) return;
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = typ || 'sine';
    o.frequency.value = frek;
    g.gain.value = 0.06;
    o.connect(g); g.connect(AC.destination);
    const n = AC.currentTime;
    o.start(n);
    g.gain.exponentialRampToValueAtTime(0.0008, n + dur);
    o.stop(n + dur + 0.02);
  } catch (e) {}
}

/* ---------- slumpa kortens ordning ---------- */
function blanda(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = b[i]; b[i] = b[j]; b[j] = t;
  }
  return b;
}

/* ---------- uppgiftsflödet ---------- */
let timer = null;
function setKotte(uttryck, text) {
  $('#kotteRuta').innerHTML = kotten(uttryck);
  if (text !== undefined) $('#fbText').textContent = text;
}

function uppgifterFor(niva) {
  return D.rundor.filter(function (r) { return r.niva === niva + 1; });
}
function nivaKlar(niva) {
  return uppgifterFor(niva).every(function (r, k) { return S.klara[niva + ':' + k]; });
}
function alltKlart() {
  for (let n = 0; n < S.maxNiva; n += 1) {
    for (let k = 0; k < 5; k += 1) if (!S.klara[n + ':' + k]) return false;
  }
  return true;
}
function antalStjarnor() { return Object.keys(S.stjarnor).length; }

function uppdateraHud() {
  $('#stjarnText').textContent = String(antalStjarnor());
  $('#nivaKnapp').textContent = String(S.niva + 1);
}

function nastaUppgift() {
  let n = S.niva, i = S.i + 1;
  while (n < S.maxNiva && i >= 5) { n += 1; i = 0; }
  if (n < S.maxNiva && i < 5 && nivaKlar(n)) { n += 1; i = 0; while (n < S.maxNiva && nivaKlar(n)) { n += 1; i = 0; } }
  if (n >= S.maxNiva || i >= 5) {
    if (alltKlart()) { avsluta(); } else { S.niva = 0; S.i = 0; visaUppgift(true); }
    return;
  }
  S.niva = n; S.i = i;
  visaUppgift(n === 0 && i === 0);
}

function visaUppgift(forsta) {
  clearTimeout(timer);
  const r = uppgifterFor(S.niva)[S.i];
  S.fas = 'fraga'; S.forsok = 0; S.uppg = r;
  const nyNiva = S.i === 0 || forsta;
  $('#tema').textContent = 'Nivå ' + (S.niva + 1) + ' · ' + D.nivaer[S.niva].namn;
  $('#fbText').textContent = '';
  $('#nastarad').hidden = true;
  setKotte(nyNiva ? 'hejar' : 'nyfiken', '');

  if (r.typ === 'bygg') {
    $('#fraga').textContent = 'Vilka två bitar bildar ett ord?';
    $('#yta').innerHTML = '<div class="byggrad">' +
      '<span class="tegel">' + r.brickor[0] + '</span>' +
      '<span class="plus" aria-hidden="true">+</span>' +
      '<span class="tegel">' + r.brickor[1] + '</span></div>';
  } else {
    $('#fraga').textContent = r.typ === 'valj' ? 'Vilket ord passar i meningen?' : 'Vilken skrivning är rätt?';
    $('#yta').innerHTML = '<p class="mening">' +
      r.mening.replace('___', '<span class="lucka" aria-label="lucka">___</span>') + '</p>';
  }

  S.ordning = blanda(r.kort);
  $('#svar').innerHTML = S.ordning.map(function (k, ix) {
    return '<button class="kort" data-k="' + ix + '" type="button">' + k + '</button>';
  }).join('');

  uppdateraHud();
  skicka('round_start');
  if (nyNiva) skicka('level', S.niva + 1);
  const nivaLinje = nyNiva ? D.nivaer[S.niva].tala : null;
  if (nivaLinje) tala(nivaLinje);
  timer = setTimeout(function () { tala(r.talaFraga); }, nivaLinje ? 3200 : 900);
}

function visaPuls() {
  const r = S.uppg;
  document.querySelectorAll('#svar .kort').forEach(function (el) {
    if (el.textContent === r.ratt) el.classList.add('puls');
  });
}

function svar(text, knapp) {
  if (S.fas !== 'fraga') return;
  const r = S.uppg;
  const nyckel = S.niva + ':' + S.i;
  if (text === r.ratt) {
    S.fas = 'klar';
    S.klara[nyckel] = true;
    if (S.forsok === 0 && !S.stjarnor[nyckel]) S.stjarnor[nyckel] = true;
    if (knapp) knapp.classList.add('ratt');
    setKotte('firar', r.rattText);
    pip(660, 0.12); setTimeout(function () { pip(880, 0.18); }, 110);
    tala(r.rattText);
    uppdateraHud();
    skicka('round_done', Math.round(100 * Object.keys(S.klara).length / 15));
    visaNasta();
  } else {
    S.forsok += 1;
    pip(220, 0.16, 'triangle');
    if (S.forsok === 1) {
      setKotte('tanker', D.FEL1);
      tala(D.FEL1);
    } else {
      setKotte('nyfiken', r.hint);
      tala(r.hint);
      skicka('hint');
      visaPuls();
    }
    S.fas = 'fraga';
  }
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function nasta() {
  if (S.fas !== 'klar') return;
  $('#nastarad').hidden = true;
  if (alltKlart()) avsluta(); else nastaUppgift();
}

function avsluta() {
  clearTimeout(timer);
  S.fas = 'slut';
  const n = antalStjarnor();
  $('#rutaKotte').innerHTML = kotten('firar');
  $('#rutaText').textContent = 'Alla nivåer klara!';
  $('#rutaStjarn').textContent = '★ ' + n + ' av 15';
  $('#ruta').hidden = false;
  tala(D.SLUT);
  pip(523, 0.14); setTimeout(function () { pip(659, 0.14); }, 140); setTimeout(function () { pip(784, 0.22); }, 280);
}

/* ---------- händelser ---------- */
function bind() {
  $('#spela').addEventListener('click', function () {
    $('#startskarm').hidden = true;
    $('#hud').hidden = false;
    $('#spel').hidden = false;
    S.niva = 0; S.i = 0;
    visaUppgift(true);
  });
  $('#nivaKnapp').addEventListener('click', function () {
    if (S.fas === 'slut') return;
    let n = (S.niva + 1) % S.maxNiva;
    let i = 0;
    while (nivaKlar(n) && n !== S.niva) { n = (n + 1) % S.maxNiva; }
    S.niva = n; S.i = i;
    visaUppgift(true);
  });
  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    $('#ljud').textContent = S.ljud ? '🔊' : '🔇';
    $('#ljud').setAttribute('aria-pressed', String(S.ljud));
    $('#ljud').setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });
  document.addEventListener('click', function (ev) {
    const k = ev.target.closest('#svar .kort');
    if (k) svar(k.textContent, k);
  }, true);
  $('#nasta').addEventListener('click', nasta);
  $('#rutaKnapp').addEventListener('click', function () {
    $('#ruta').hidden = true;
    S.klara = {}; S.stjarnor = {}; S.niva = 0; S.i = 0;
    visaUppgift(true);
  });
}

function starta() {
  $('#startkotte').innerHTML = kotten('glad');
  setKotte('nyfiken', '');
  bind();
  uppdateraHud();
}

starta();
/* testkrok (beprövad mall): exponera tillståndet för speltester */
window.__HO_test = { S: S, visa: visaUppgift, nasta: nastaUppgift, svar: svar };
})();
