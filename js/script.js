const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

$('#cord').onclick = () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'light' : 'dark';
};

const roles = ['Full Stack Developer', 'Frontend Developer', 'Technical Mentor', '3D Site Builder'];
let n = 0;
// Desk diary: the old page lifts, curls over the rings and reveals the next title
const pad = $('#role');
pad.innerHTML = '<span class="sheet"></span><span class="sheet top" aria-hidden="true"></span>';
const under = pad.firstChild, page = pad.lastChild;
under.textContent = page.textContent = roles[0];
if (!still) setInterval(() => {
  page.textContent = roles[n % roles.length];
  under.textContent = roles[++n % roles.length];
  page.animate([
    {transform: 'rotateX(0deg)', filter: 'brightness(1)', opacity: 1},
    {transform: 'rotateX(35deg) skewX(-3deg)', filter: 'brightness(.93)', opacity: 1, offset: .25},
    {transform: 'rotateX(100deg) skewX(2deg)', filter: 'brightness(.7)', opacity: 1, offset: .6},
    {transform: 'rotateX(175deg)', filter: 'brightness(.85)', opacity: 0}
  ], {duration: 1100, easing: 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards'});
}, 2800);

addEventListener('pointermove', e => {
  if (!still) $('#face').style.transform = `perspective(700px) rotateY(${(e.clientX/innerWidth-.5)*24}deg) rotateX(${(.5-e.clientY/innerHeight)*12}deg)`;
});

const about = $('.card3d');
about.onpointermove = e => {
  if (still) return;
  const r = about.getBoundingClientRect();
  about.firstElementChild.style.transform = `rotateY(${((e.clientX-r.left)/r.width-.5)*20}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*16}deg)`;
};
about.onpointerleave = () => about.firstElementChild.style.transform = '';

const info = {
  three: ['3D Websites', 'Aura One headphone website', '360° product view', 'Layer-by-layer breakdown', 'Motion video and frequency lab'],
  glass: ['Glass Effects', 'Frosted glass interface', 'Click to crack and shatter', 'Breaking sound', 'Cards that rebuild'],
  design: ['Web Design', 'Landing pages', 'Product showcases', 'Responsive layouts'],
  tools: ['Toolkit', 'HTML, CSS and JavaScript', 'Three.js', 'MongoDB, Express.js and SQL', 'React and Node.js']
};
const wall = $('.doors'), box = document.createElement('div');
box.className = 'peekbox'; box.hidden = true; wall.append(box);
const hide = () => { box.hidden = true; wall.classList.remove('peek'); all('.door').forEach(d => d.classList.remove('on')); };
const show = d => {
  hide();
  const [title, ...items] = info[d.dataset.r];
  box.innerHTML = `<h3>${title}</h3><ul>${items.map(i => `<li>${i}</li>`).join('')}</ul><small>Click the door to step inside</small>`;
  box.hidden = false; wall.classList.add('peek'); d.classList.add('on');
  const right = d.offsetLeft + d.offsetWidth + 16, left = d.offsetLeft - 296;
  const side = right + 280 <= wall.clientWidth ? right : left >= 0 ? left : null;
  box.style.position = side === null ? 'static' : 'absolute';
  box.style.gridColumn = side === null ? '1 / -1' : '';
  box.style.left = side + 'px'; box.style.top = d.offsetTop + 40 + 'px';
};
all('.door').forEach(d => {
  d.onpointerenter = e => { if (e.pointerType === 'mouse') show(d); };
  d.onpointerleave = hide;
  d.onfocus = () => { if (d.matches(':focus-visible')) show(d); };
  d.onblur = hide;
});

const skills = [['HTML','Page structure'],['CSS','Layouts and 3D effects'],['JavaScript','Interaction and animation'],['Three.js','3D scenes on the web'],['MongoDB','Database'],['SQL','Relational database queries'],['Express.js','Server and APIs'],['React','User interfaces'],['Node.js','JavaScript on the server'],['REST APIs','Connecting apps and services'],['ASP.NET','Web applications'],['WordPress','Content managed sites'],['Shopify','Online storefronts'],['BigCommerce','eCommerce customization'],['Wix','Website building'],['AI tools','Antigravity, Claude and Cursor'],['Gen AI','Prompt engineering']];
const stage = $('.stage'), slider = $('.slider'), total = skills.length;
let now = 0, held = false;
const slides = skills.map(([name, note], i) => {
  const c = document.createElement('button');
  c.type = 'button'; c.className = 'slide art' + i % 4;
  c.innerHTML = `<small>● ${String(i + 1).padStart(2, '0')} // SKILL</small><b>${name}</b><span>${note}</span>`;
  c.onclick = () => go(i); stage.append(c);
  const dot = document.createElement('button');
  dot.type = 'button'; dot.setAttribute('aria-label', name); dot.onclick = () => go(i); $('.dots').append(dot);
  return c;
});
function go(n) {
  now = (n + total) % total;
  slides.forEach((c, i) => {
    let d = i - now;
    if (d > total / 2) d -= total; if (d < -total / 2) d += total;
    const far = Math.abs(d);
    c.style.transform = `translateX(${d * 52}%) translateZ(${-far * 140}px) rotateY(${Math.sign(d) * 24}deg)`;
    c.style.opacity = far > 2 ? 0 : 1 - far * .2;
    c.style.zIndex = 10 - far;
    c.style.visibility = far > 3 ? 'hidden' : 'visible';
    c.style.pointerEvents = far > 2 ? 'none' : '';
    c.tabIndex = d ? -1 : 0;
  });
  [...$('.dots').children].forEach((x, i) => x.classList.toggle('on', i === now));
}
$('.prev').onclick = () => go(now - 1);
$('.next').onclick = () => go(now + 1);
slider.onkeydown = e => { if (e.key === 'ArrowLeft') go(now - 1); if (e.key === 'ArrowRight') go(now + 1); };
let startX = null;
stage.onpointerdown = e => startX = e.clientX;
stage.onpointerup = e => { if (startX !== null && Math.abs(e.clientX - startX) > 40) go(now + (e.clientX < startX ? 1 : -1)); startX = null; };
slider.onpointerenter = slider.onfocusin = () => held = true;
slider.onpointerleave = slider.onfocusout = () => held = false;
if (!still) setInterval(() => { if (!held) go(now + 1); }, 2800);
go(0);
// How I work: cards start as one stacked deck, then deal out into place
if (!still) {
  const deck = $('.steps'), cards = [...all('.pstep')];
  const d = deck.getBoundingClientRect(), mid = d.left + d.width / 2;
  const spots = cards.map(c => c.getBoundingClientRect());
  cards.forEach((c, i) => {
    c.style.setProperty('--dx', mid - (spots[i].left + spots[i].width / 2) + 'px');
    c.style.setProperty('--dy', spots[0].top - spots[i].top + 'px');
    c.style.setProperty('--r', (i - 1.5) * 9 + 'deg');
    c.classList.add('wait');
  });
  const deal = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return;
    cards.forEach((c, i) => {
      c.style.transitionDelay = .3 + i * .22 + 's'; c.classList.remove('wait');
      setTimeout(() => c.style.transitionDelay = '', 2200);
    });
    deal.disconnect();
  }, {threshold: .25});
  deal.observe(deck);
}
$('#send').onclick = () => {
  if (!$('.cform').reportValidity()) return;
  const a = document.createElement('a');
  a.href = `https://wa.me/919521615117?text=${encodeURIComponent('Hi Garima, I am ' + $('#fn').value + '.\n' + $('#fm').value + ($('#fe').value ? '\nEmail: ' + $('#fe').value : ''))}`;
  a.target = '_blank'; a.rel = 'noopener'; a.click();
};

const up = $('#up');
const showUp = () => up.classList.toggle('gone', scrollY < 400);
addEventListener('scroll', showUp, {passive: true}); showUp();
up.onclick = () => scrollTo({top: 0, behavior: still ? 'auto' : 'smooth'});

// Résumé download
all('.resume').forEach(b => b.onclick = () => {
  const a = document.createElement('a');
  a.href = 'assets/Garima_Chouhan_Resume.pdf'; a.download = 'Garima_Chouhan_Resume.pdf'; a.click();
});

const about_course = {
  'Prompt Engineering': 'Writing clear instructions that help AI tools give useful results.',
  'Introduction to Generative AI': 'The basics of AI that creates text, images and code.',
  'MERN Stack Web Development': 'Building web apps with MongoDB, Express.js, React and Node.js.'
};
all('.pcard').forEach(card => {
  const title = card.querySelector('h3').textContent, by = card.querySelector('p').textContent;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'pcard';
  b.innerHTML = `<span class="flipper"><span class="face"><b>${title}</b><span>${by}</span><small>Hover or tap to flip</small></span><span class="face rear"><b>${by}</b><span>${about_course[title]}</span></span></span>`;
  b.setAttribute('aria-label', `${title}, ${by}. ${about_course[title]}`);
  b.onclick = () => b.classList.toggle('flipped');
  card.replaceWith(b);
});

// Projects as photos hanging on two strings of fairy lights, moving in opposite directions
{
  const list = $('.chips'), links = [...list.querySelectorAll('a')], half = Math.ceil(links.length / 2);
  const STEP = 170, PER = 8, sag = t => 16 + 180 * t * (1 - t);
  [links.slice(0, half), links.slice(half)].forEach((group, row) => {
    const wire = document.createElement('div'); wire.className = 'wire' + (row ? '' : ' ltr');
    const track = document.createElement('div'); track.className = 'track';
    const count = group.length * 2, width = count * STEP, span = PER * STEP;
    let d = 'M0 16', bulbs = '';
    for (let x = 0; x < width; x += span) d += ` Q${x + span / 2} 106 ${x + span} 16`;
    for (let x = 0, k = 0; x < width; x += STEP / 2, k++) if (k % 2 === 0) bulbs += `<circle class="bulb" cx="${x}" cy="${sag(x % span / span) + 6}" r="5" style="animation-delay:-${k % 5 * .5}s"/>`;
    track.innerHTML = `<svg width="${width}" height="130" aria-hidden="true"><path d="${d}" fill="none" stroke="#b8901f" stroke-width="2"/>${bulbs}</svg>`;
    for (let i = 0; i < count; i++) {
      const src = group[i % group.length], name = src.textContent.replace('↗', '').trim();
      const slot = document.createElement('div'), a = src.cloneNode(false);
      slot.className = 'hang'; a.className = 'snap';
      a.style.setProperty('--y', sag((i % PER + .5) / PER) + 'px');
      a.style.setProperty('--d', -(i % 7) * .6 + 's');
      a.innerHTML = '<i></i><b></b>';
      a.querySelector('i').textContent = name.split(' ').slice(0, 2).map(w => w[0]).join('');
      a.querySelector('b').textContent = name;
      if (i >= group.length) { a.tabIndex = -1; slot.setAttribute('aria-hidden', 'true'); }
      slot.append(a); track.append(slot);
    }
    wire.append(track); list.before(wire);
  });
  list.remove();
}

$('#yr').textContent = new Date().getFullYear();

let last, anim, busy = false;
// Walk through the doorway: zoom the page into the door, and reverse on the way out
const walk = out => {
  const frames = [{transform: 'none', opacity: 1}, {transform: 'scale(1.6)', opacity: 1, offset: .4}, {transform: 'scale(7)', opacity: 0}];
  return $('#page').animate(out ? frames.reverse().map(f => ({...f, offset: f.offset && 1 - f.offset})) : frames,
    {duration: still ? 1 : 900, easing: 'ease-in-out', fill: out ? 'none' : 'forwards'});
};
const close = () => {
  if (busy) return; busy = true;
  const fade = $('#room').animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'scale(.85)'}], {duration: still ? 1 : 350, fill: 'forwards'});
  fade.onfinish = () => {
    $('#room').hidden = true; fade.cancel(); anim.cancel();
    walk(true).onfinish = () => {
      last.classList.remove('open');
      setTimeout(() => { $('#page').inert = false; document.body.style.overflow = ''; busy = false; last.focus({preventScroll: true}); }, still ? 0 : 700);
    };
  };
};
all('.door').forEach(d => d.onclick = () => {
  broken = spread = false; last = d; hide(); d.classList.add('open'); $('#page').inert = true; busy = true; document.body.style.overflow = 'hidden';
  const box = d.getBoundingClientRect(), page = $('#page').getBoundingClientRect();
  $('#page').style.transformOrigin = `${box.left + box.width/2 - page.left}px ${box.top + box.height*.6 - page.top}px`;
  const enter = () => {
    busy = false;
    $('#content').replaceChildren($('#' + d.dataset.r).content.cloneNode(true));
    $('#room').hidden = false; $('#room').scrollTop = 0; document.body.style.overflow = 'hidden'; $('#back').focus();
    const pane = $('#content .pane');
    if (pane) for (let i = 0; i < 24; i++) {
      const s = document.createElement('i'), x = i % 4 * 25, y = Math.floor(i/8) * 100/3, h = 100/3;
      s.className = 'shard';
      s.style.clipPath = i % 8 < 4 ? `polygon(${x}% ${y}%,${x+25}% ${y}%,${x}% ${y+h}%)` : `polygon(${x+25}% ${y}%,${x+25}% ${y+h}%,${x}% ${y+h}%)`;
      pane.append(s);
    }
  };
  setTimeout(() => { anim = walk(false); anim.onfinish = enter; }, still ? 0 : 600);
});
$('#back').onclick = close;
all('[data-open]').forEach(a => a.onclick = e => { e.preventDefault(); $('[data-r=' + a.dataset.open + ']').click(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#room').hidden) close(); });

let broken = false, spread = false;
$('#content').onclick = e => {
  const act = e.target.dataset.act;
  if (act === 'layers') { spread = !spread; all('.rings i').forEach(r => r.style.setProperty('--g', spread ? '32px' : '12px')); }
  if (act === 'smash') {
    broken = !broken;
    all('.shard').forEach(s => {
      s.style.transform = broken ? `translate(${Math.random()*160-80}px,${Math.random()*220}px) rotate(${Math.random()*200-100}deg)` : '';
      s.style.opacity = broken ? 0 : 1;
    });
  }
};

let turning;
const seen = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  all('.step').forEach(s => s.classList.toggle('on', s === e.target));
  const when = $('#when');
  clearTimeout(turning); when.classList.add('fade');
  turning = setTimeout(() => { when.textContent = e.target.dataset.w; when.classList.remove('fade'); }, still ? 0 : 400);
}), {rootMargin: '-35% 0px -55% 0px'});
all('.step').forEach(s => seen.observe(s));
