// Landing page: one drawing followed from motif to spec, then the other techniques and the production facts.
const processInks = [['night', 'Night', '#161B2B'], ['lapis', 'Lapis', '#24406E'], ['madder', 'Madder', '#8C2F2A'], ['saffron', 'Saffron', '#C9902F'], ['paper', 'Chalk', '#F1EBDD'], ['skin', 'Sand', '#D9C3A0']];
const processWays = ['rivermarch', 'rivernight', 'riversand'], processLooks = [['resort', 'Camp shirt'], ['jacket', 'Bomber jacket'], ['wrap', 'Wrap dress']];
const measure = (x1, y1, x2, y2, label, lx, ly, dark, anchor = 'middle') => `<g stroke="${dark ? '#172136' : '#F1EBDD'}" fill="none" stroke-width="1.6"><path d="M${x1} ${y1}L${x2} ${y2}" marker-start="url(#tick${dark ? 'D' : 'L'})" marker-end="url(#tick${dark ? 'D' : 'L'})"/></g><text x="${lx}" y="${ly}" fill="${dark ? '#172136' : '#F1EBDD'}" text-anchor="${anchor}">${label}</text>`;
const tick = (id, c) => `<marker id="${id}" viewBox="0 0 4 14" refX="2" refY="7" markerWidth="4" markerHeight="14" orient="auto" markerUnits="userSpaceOnUse"><path d="M2 0V14" stroke="${c}" stroke-width="1.6"/></marker>`;

const processSteps = [
  {title: 'Motif', text: 'It starts with one drawing. This is a war elephant, for a story set on the Hydaspes river in 326 BC.',
    layer: () => `<img class="contain" src="${resource('process-motif.webp')}" alt="War elephant with a rider and an umbrella">`},
  {title: 'Repeat', text: 'The drawing becomes a 32 cm tile. The second row moves half a tile, so the join stays hidden.',
    controls: `<label class="ctl-check"><input type="checkbox" id="tileLines"> Show the tile</label><label class="ctl-range">Scale <input type="range" id="tileScale" min="26" max="90" value="48"></label>`,
    layer: () => `<div class="cloth" id="tileCloth" style="background-image:url(${resource('rivermarch.webp')})"><i></i></div>`},
  {title: 'Colourways', text: 'Same artwork, new mood. Each ground needs its own line colours, and the navy one needs a light outline.',
    controls: () => `<div class="ctl-row" id="wayPick">${processWays.map((id, i) => { const d = findDesign(id); return `<button aria-pressed="${!i}" data-way="${id}"><i style="background:${d.colors[0]}"></i>${['Chalk', 'Night', 'Sand'][i]}</button>` }).join('')}</div>`,
    layer: () => processWays.map((id, i) => `<div class="cloth way${i ? '' : ' on'}" data-way="${id}" style="background-image:url(${resource(id + '.webp')})"></div>`).join('')},
  {title: 'Colour separation', text: 'For screen printing, each ink gets its own plate. Turn the plates on and off to see how they build the picture.',
    controls: `<div class="ctl-row" id="platePick">${processInks.map(([id, name, hex]) => `<button aria-pressed="true" data-plate="${id}"><i style="background:${hex}"></i>${name}</button>`).join('')}</div>`,
    layer: () => `<div class="plates">${processInks.map(([id, name]) => `<img data-plate="${id}" src="${resource('plate-' + id + '.webp')}" alt="${name} plate">`).join('')}</div>`},
  {title: 'Placement', text: 'The same art is redrawn as a 9 cm chest badge and a 30 × 38 cm back print, sized to clear the pocket and the hood.',
    layer: () => `<img class="cover-img" src="${resource('process-placement.webp')}" alt="Navy hoodie with a chest badge and an arched back print">`},
  {title: 'On the garment', text: 'The print goes on a body before anything is sampled. Problems with scale and flow show up here first.',
    controls: `<div class="ctl-row" id="lookPick">${processLooks.map(([id, name], i) => `<button aria-pressed="${!i}" data-wear="${id}">${name}</button>`).join('')}</div>`,
    layer: () => '<div class="wearing" id="processWear"></div>'},
  {title: 'Spec', text: 'Then the numbers a factory needs: measurements, placements and how each part is made. These are proposed sizes in cm, before a first sample.',
    controls: () => `<a class="textlink" href="#projects/river">See the full project ${arrow('ne')}</a>`,
    layer: () => `<svg class="contain specdraw" viewBox="-45 0 860 610" role="img" aria-label="Jacket flat with measurements: half chest 58, length 70, sleeve 65, badge 9"><defs>${tick('tickD', '#172136')}${tick('tickL', '#F1EBDD')}</defs><image href="${resource('process-spec.webp')}" width="770" height="610"/>
     ${measure(207, 262, 560, 262, 'Half chest 58', 470, 252, false)}${measure(262, 92, 262, 572, 'Length 70', 274, 420, false, 'start')}${measure(577, 104, 748, 492, 'Sleeve 65', 690, 270, true, 'start')}<path d="M490 206L520 168L640 60" stroke="#172136" stroke-width="1.6" fill="none"/><text x="600" y="50" fill="#172136">Badge 9</text></svg>`}
];

function processSection() {
  return `<section id="process" class="process"><div class="processhead"><h2>One drawing, <em>start to finish</em></h2><p>Every print goes through the same steps. Follow this one down the page.</p></div>
  <div class="processbody"><div class="stagewrap"><div class="processstage">${processSteps.map((s, i) => `<div class="layer${i ? '' : ' on'}" data-step="${i}" ${i ? 'inert' : ''}>${s.layer()}</div>`).join('')}</div>
   <div class="processdots" aria-hidden="true">${processSteps.map((s, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div></div>
  <ol class="steps">${processSteps.map((s, i) => `<li data-step="${i}" class="${i ? '' : 'on'}"><h3>${s.title}</h3><p>${s.text}</p>${s.controls ? `<div class="controls">${typeof s.controls === 'function' ? s.controls() : s.controls}</div>` : ''}</li>`).join('')}</ol></div></section>`;
}
function bindProcess() {
  const root = $('#process'), layers = root.querySelectorAll('.layer'), items = root.querySelectorAll('.steps li'), dots = root.querySelectorAll('.processdots i');
  const show = n => { layers.forEach((l, i) => { l.classList.toggle('on', i === n); l.inert = i !== n }); items.forEach((l, i) => l.classList.toggle('on', i === n)); dots.forEach((l, i) => l.classList.toggle('on', i === n)) };
  const stacked = matchMedia('(max-width:750px),(max-aspect-ratio:4/5)').matches;
  const steps = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) show(+e.target.dataset.step) }), {rootMargin: stacked ? '-76% 0px -23% 0px' : '-50% 0px -49% 0px'});
  items.forEach(li => steps.observe(li));
  const cloth = $('#tileCloth');
  $('#tileLines').onchange = e => cloth.classList.toggle('lines', e.target.checked);
  $('#tileScale').oninput = e => cloth.style.setProperty('--tile', e.target.value + 'cqw');
  const pick = (box, attr, done) => $(box).onclick = e => { const b = e.target.closest('button'); if (b) done(b, b.dataset[attr]) };
  const press = (box, b) => $(box).querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  pick('#wayPick', 'way', (b, id) => { press('#wayPick', b); root.querySelectorAll('.way').forEach(w => w.classList.toggle('on', w.dataset.way === id)) });
  pick('#platePick', 'plate', (b, id) => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); root.querySelector(`.plates [data-plate="${id}"]`).classList.toggle('off', !on) });
  const wearBox = $('#processWear'), worn = new Map();
  const wear = key => {
    const i = processLooks.findIndex(l => l[0] === key), d = findDesign(processWays[i]);
    wearBox.dataset.key = key; wearBox.style.setProperty('--ground', d.colors[0]);
    if (!worn.has(key)) worn.set(key, onModel(d, key, wearBox, 900));
    worn.get(key).then(c => { if (!c) { worn.delete(key); return } if (wearBox.dataset.key === key) wearBox.replaceChildren(c) });
  };
  pick('#lookPick', 'wear', (b, id) => { press('#lookPick', b); wear(id) });
  const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) { near.disconnect(); wear('resort') } }, {rootMargin: '300px'});
  near.observe(root);
}

const craft = [
  {cls: 'wide', href: '#print/monsoon/gown', title: 'Painted florals', text: 'Loose watercolour washes with drawn flowers on top.', pic: () => `<div class="split"><div style="background-image:url(${resource('monsoon.webp')})"></div><div class="on-model" data-id="monsoon" data-key="gown" style="--ground:#F2DEBD"></div></div>`},
  {cls: 'narrow', href: '#print/saffron/kurung', title: 'Border prints', text: 'The border sits at the hem and the cuffs, the field thins out above it.', pic: () => `<div class="on-model" data-id="saffron" data-key="kurung" style="--ground:#ED8C67"></div>`},
  {cls: 'narrow', href: '#panels/mulberry', title: 'Engineered panels', text: 'Four flat pieces, placed so the print meets at the seams.', pic: () => `<img class="whole" loading="lazy" src="${resource('craft-panels.webp')}" alt="Flat dress panels and the assembled dress">`},
  {cls: 'wide', href: '#projects/forest-walk', title: 'Knit charts', text: 'One square is one stitch, from the chart to the sock.', pic: () => `<img loading="lazy" src="${resource('craft-knit.webp')}" alt="Fox knit chart next to the finished sock">`},
  {cls: 'wide', href: '#projects/soft-hours', title: 'Stripes and geometrics', text: 'Coordinates that sit next to a print without fighting it.', pic: () => `<div class="split three"><div style="background-image:url(${resource('wave.webp')});background-size:70%"></div><div style="background-image:url(${resource('sprigrose.webp')});background-size:80%"></div><div style="background-image:url(${resource('wavedenim.webp')});background-size:70%"></div></div>`},
  {cls: 'narrow', href: '#mockups/peony/pillow', title: 'Home textiles', text: 'Cushions and totes, with the print scaled to the product.', pic: () => '<div class="mocked" id="craftMock" style="--ground:#C3D2DF"></div>'}
];
function craftSection() {
  return `<section id="craft" class="page craft"><div class="sectionhead"><h2>Other <em>techniques</em></h2><a href="#work">Open the fitting room ${arrow('ne')}</a></div>
  <div class="craftgrid">${craft.map(c => `<a class="${c.cls}" href="${c.href}"><div class="pic">${c.pic()}</div><h3>${c.title}</h3><p>${c.text}</p></a>`).join('')}</div></section>`;
}
function bindCraft() {
  document.querySelectorAll('.craft .on-model').forEach(box => cardObserver.observe(box));
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); mock($('#craftMock'), findDesign('peony'), 'pillow', 100) } }, {rootMargin: '300px'});
  seen.observe($('#craftMock'));
}
const production = [
  ['Production artwork', 'Repeats, colour separations and placements for screen printing, embroidery and sublimation.'],
  ['On the machines', 'Colour matching, and hands-on work with large-format sublimation printers.'],
  ['Range', 'Womenswear, menswear, casual wear and home textiles, built as full collections with colourways.'],
  ['Tools', 'Photoshop, Illustrator, InDesign and Procreate. Blender for 3D cloth simulation. AI-assisted print generation.']
];
const productionSection = () => `<section id="production" class="production"><p class="claim">${esc(profile.commercial)}</p><dl>${production.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl><a class="pill light" href="${esc(emailUrl())}">Get in touch ${arrow('ne')}</a></section>`;
