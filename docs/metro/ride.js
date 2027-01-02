'use strict';

// Public calendar snapshots from the profile repository. The first one begins
// in October. Do not treat the uncovered months as months with zero activity.
const calendarURL = 'https://github.com/Sukumar-Elley/Sukumar-Elley/blob/';
const archive = [
  {year: 2025, first: '2025-10-11', last: '2025-12-31',
   months: [null,null,null,null,null,null,null,null,null,9,0,0],
   revision: 'bb018f539a4aaad7e71ba1c92e79871613318494'},
  {year: 2026, first: '2026-01-01', last: '2026-12-31',
   months: [0,0,0,0,29,0,0,0,35,145,0,12],
   revision: '44611498a70409bdbc8619e9ca3f468370cf1d0d'}
];
const fallback = [
  {date:'2027-01-01', count:0}, {date:'2027-01-02', count:7}
];
const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const get = id => document.getElementById(id);
const number = n => n.toLocaleString('en-US');
const tripTime = 8000; // milliseconds between stations
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

function calendarYears(rows) {
  const years = new Map(archive.map(y => [y.year, y]));
  // The daily feed also contains part of the archived year. Count each date once.
  const daily = new Map();
  for (const row of rows) {
    if (!/^\d{4}-(0[1-9]|1[0-2])-\d{2}$/.test(row.date) ||
        row.date < '2027-01-01' || !Number.isSafeInteger(row.count) || row.count < 0) continue;
    daily.set(row.date, row.count);
  }
  for (const date of [...daily.keys()].sort()) {
    const year = Number(date.slice(0,4));
    const m = Number(date.slice(5,7)) - 1;
    if (!years.has(year)) {
      years.set(year, {year, first:date, last:date, months:Array(12).fill(null),
        revision:rows === fallback ? 'c24cca93d97995d4ccf4431fc5cd4ba92ae54e8d' : 'main'});
    }
    const record = years.get(year);
    record.months[m] = (record.months[m] || 0) + daily.get(date);
    record.last = date;
  }
  return [...years.values()].map(year => ({
    ...year, total:year.months.reduce((n,v) => n + (v || 0), 0)
  }));
}

// At each whole station the train is centred. The outgoing train leaves
// the right edge before the next year and its train enter from the left.
function frame(position, lowMotion) {
  const index = Math.round(position);
  const local = 2 * (position - index);
  const q = Math.abs(local);
  const travel = lowMotion ? 0 : .26*q + .74*q*q;
  return {
    index, x:154 + (local < 0 ? -1034 : 1072) * travel,
    lit:local < 0 ? 1-travel : 1
  };
}

function buildCity(svg) {
  svg.setAttribute('viewBox','0 0 1200 321');
  svg.setAttribute('height', '321');
  svg.removeAttribute('aria-labelledby');
  svg.querySelector('title').remove();
  svg.querySelectorAll('.caption, .gleam, #playSign').forEach(n => n.remove());
  const train = svg.querySelector('#train');
  const lamps = [...svg.querySelectorAll('.lamp')].map((node, i) => ({
    node, x:Number(node.getAttribute('x')), original:node.hasAttribute('data-lit'),
    color:node.hasAttribute('data-lit') ? node.getAttribute('fill') :
      ['#ffbc50','#ffdb89','#ff9e43'][i%3],
    rank:(i * 193 + 47) % 587
  }));
  // Preserve the exact windows used for the 2026 station. Other years
  // use an even, deterministic distribution across the four districts.
  lamps.sort((a,b) => a.rank - b.rank);
  const ranks = [...lamps].sort((a,b) => Number(b.original) - Number(a.original));
  const defs = svg.querySelector('defs');
  const ns = svg.namespaceURI;
  function add(parent, tag, attributes) {
    const el = document.createElementNS(ns,tag);
    for (const [key,value] of Object.entries(attributes)) el.setAttribute(key,value);
    parent.append(el);
    return el;
  }
  for (const color of new Set(lamps.map(l => l.color))) {
    const grad = add(defs,'linearGradient',{id:'lamp'+color.slice(1),x1:0,y1:0,x2:0,y2:1});
    add(grad,'stop',{offset:'.23','stop-color':'#fff2bd'});
    add(grad,'stop',{offset:'.26','stop-color':color});
  }
  const beam = add(defs,'linearGradient',{id:'beam'});
  add(beam,'stop',{'stop-color':'#fff2b8','stop-opacity':'.48'});
  add(beam,'stop',{offset:1,'stop-color':'#ffdb83','stop-opacity':0});
  add(train,'path',{d:'M852 292 L940 276 V310 L852 299 Z', fill:'url(#beam)'});
  get('scene').replaceChildren(svg);

  let order = [], on = 0;
  function setLights(n) {
    while (on > n) order[--on].node.setAttribute('fill','#29395c');
    while (on < n) {
      const lamp = order[on++];
      lamp.node.setAttribute('fill','url(#lamp'+lamp.color.slice(1)+')');
    }
  }
  function prepare(year) {
    lamps.forEach(l => l.node.setAttribute('fill','#29395c'));
    const pool = year.year === 2026 ? ranks : lamps;
    order = pool.slice(0,year.total).sort((a,b) => a.x-b.x);
    on = 0;
    get('legend').textContent = year.total > lamps.length ?
      'Windows show a sample of '+lamps.length : '1 window = 1 contribution';
  }
  function paint(state) {
    train.setAttribute('transform', 'translate('+state.x.toFixed(2)+' 0)');
    setLights(Math.round(order.length * state.lit));
  }
  return {prepare,paint};
}

function shortDate(iso) {
  return Number(iso.slice(8)) + ' ' + monthNames[Number(iso.slice(5,7))-1];
}

function displayCalendar(record) {
  const {year,total,months,first,last,revision} = record;
  get('year').textContent = year;
  get('total').textContent = number(total);
  get('units').textContent = total === 1 ? 'contribution' : 'contributions';
  const visible = months.map((value,i) => ({value,i})).filter(m =>
    m.value !== null && (m.value > 0 || total === 0));
  const list = get('months');
  list.replaceChildren();
  list.style.setProperty('--cols',Math.min(visible.length,4));
  list.setAttribute('aria-label','Contributions by month in '+year);
  for (const {i,value} of visible) {
    const item = document.createElement('li');
    const count = document.createElement('b');
    count.textContent = number(value);
    item.append(monthNames[i].toUpperCase()+' ',count);
    list.append(item);
  }
  const source = get('calendar');
  source.textContent = shortDate(first)+' – '+shortDate(last)+' '+year+' · Source ↗';
  source.href = calendarURL + revision + '/docs/contributions.json';
  source.title = 'View this GitHub contribution snapshot';
}

function player(city, years) {
  const last = years.length-1;
  const root = get('player');
  const moon = get('moon');
  const toggle = get('toggle');
  const restart = get('restart');
  let position = 0, selected = -1, running = false, tickId = 0, previous = 0;
  const stops = years.map(({year,total},i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = year;
    button.title = year+' · '+number(total)+' contributions';
    button.setAttribute('aria-label','Show '+button.title);
    button.addEventListener('click', () => seek(i));
    get('stops').append(button);
    return button;
  });

  function render() {
    const state = frame(position,reduced.matches);
    if (selected !== state.index) {
      selected = state.index;
      city.prepare(years[selected]);
      displayCalendar(years[selected]);
      stops.forEach((b,i) => {
        b.setAttribute('aria-pressed',String(i === selected));
        b.classList.toggle('past',i < selected);
      });
    }
    const fraction = (reduced.matches ? selected : position) / last;
    get('progress').style.transform = 'scaleX('+fraction+')';
    city.paint(state);
  }

  function controls() {
    const ended = position >= last;
    const action = running ? 'Pause' : ended ? 'Replay' : position ? 'Resume' : 'Play';
    root.classList.toggle('playing',running);
    root.classList.toggle('ended',ended);
    moon.setAttribute('aria-label',action+' train');
    moon.title = action+' train';
    get('action').textContent = action;
    get('hint').textContent = running ? 'Click the moon to pause or select a year to stop there.' :
      ended ? 'Click the moon to ride again.' :
      position ? 'Click the moon to resume.' : 'Click the moon to start the train.';
  }

  function tick(now) {
    if (!running) return;
    // Keep playback tied to elapsed time on low-refresh displays.
    // visibilitychange resets the timestamp while the tab is hidden.
    if (previous) position = Math.min(last, position + Math.max(0,now-previous)/tripTime);
    previous = now;
    render();
    if (position >= last) { running = false; controls(); }
    else tickId = requestAnimationFrame(tick);
  }
  function play() {
    if (running) return;
    if (position >= last) position = 0;
    previous = 0; running = true;
    render(); controls();
    tickId = requestAnimationFrame(tick);
  }
  function seek(to) {
    running = false;
    cancelAnimationFrame(tickId);
    position = Math.min(last,Math.max(0,to));
    render(); controls();
  }
  function switchPlay() {
    if (running) seek(position); else play();
  }
  for (const button of [toggle,moon,restart]) button.disabled = false;
  toggle.addEventListener('click',switchPlay);
  moon.addEventListener('click',switchPlay);
  restart.addEventListener('click',() => {seek(0);play();});
  document.addEventListener('visibilitychange',()=>{previous = 0;});
  document.addEventListener('keydown',e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      seek(selected + (e.key === 'ArrowRight' ? 1 : -1));
    } else if (e.code === 'Space' && e.target === document.body) {
      e.preventDefault(); switchPlay();
    }
  });
  seek(0);
  if (location.hash === '#ride') play();
}

async function recentActivity() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch('../contributions.json',{cache:'no-cache',signal:controller.signal});
    if (!response.ok) return fallback;
    const {contributions} = await response.json();
    return Array.isArray(contributions) && contributions.some(d => d.date >= '2027-01-01') ?
      contributions : fallback;
  } catch { return fallback; }
  finally { clearTimeout(timeout); }
}

async function start() {
  const [scene,rows] = await Promise.all([fetch('./city.svg'), recentActivity()]);
  if (!scene.ok) throw Error('Scene unavailable');
  const doc = new DOMParser().parseFromString(await scene.text(),'image/svg+xml');
  const svg = document.importNode(doc.documentElement,true);
  if (svg.localName !== 'svg' || !svg.querySelector('#train')) throw Error('Invalid scene');
  player(buildCity(svg),calendarYears(rows));
}
start().catch(() => {
  get('hint').textContent = 'The ride could not load. Reload the page to retry.';
  get('calendar').textContent = 'Open the contribution calendar ↗';
  get('calendar').href = '../';
});
