// Concept projects. Each record builds a card on the landing page and its own page at #projects/<id>.
// Block types: image {src, caption, tall}, models {prints:[[design, look]], caption}, swatches {prints, caption}, spec {title, rows, note}.
const projects = [
  {
    id: 'river', title: 'Across the River', kind: 'Streetwear capsule', year: '2026', cover: 'river-bandana', coverInBlocks: true, ground: '#D9C3A0',
    lead: 'A capsule about one meeting: Alexander reaches the Hydaspes river in 326 BC and finds King Porus and his war elephants on the far bank.',
    facts: [['Pieces', 'Bandana, hoodie, two tees, tracksuit'], ['Artwork', 'Placement prints, badge, border tape, all-over'], ['Colours', 'Six, shared by every piece']],
    colors: [['Night', '#161B2B'], ['Lapis', '#24406E'], ['Madder', '#8C2F2A'], ['Saffron', '#C9902F'], ['Sand', '#D9C3A0'], ['Chalk', '#F1EBDD']],
    blocks: [
      {type: 'image', src: 'river-bandana', caption: 'Bandana, 64 × 64 cm. The border turns the corner on a rosette.', tall: true},
      {type: 'image', src: 'river-artwork', caption: 'Back print 30 × 38 cm, chest badge 9 cm, lettering 28 cm.'},
      {type: 'image', src: 'river-worn', caption: 'Back print on the hoodie, lettering on the tee.', tall: true},
      {type: 'image', src: 'river-streetwear', caption: 'Flats: hoodie front and back, badge tee and lettering tee.'},
      {type: 'swatches', prints: ['rivermarch', 'rivernight', 'riversand'], caption: 'All-over print, 32 cm repeat, three grounds.'},
      {type: 'models', prints: [['rivermarch', 'resort'], ['rivernight', 'jacket'], ['riversand', 'wrap']], caption: 'The all-over on a camp shirt, a bomber jacket and a wrap dress.'},
      {type: 'image', src: 'river-tape', caption: 'Border tape, in 6 cm and 3 cm widths.'},
      {type: 'image', src: 'river-tracksuit', caption: 'Tracksuit. The 3 cm tape runs down the sleeves and trousers and edges the back yoke.'},
      {type: 'spec', title: 'Jacket spec', note: 'Proposed size M, in cm. To be confirmed on a first fit sample.', rows: [['Half chest', '58'], ['Length from high point shoulder', '70'], ['Shoulder', '49'], ['Sleeve', '65'], ['Collar height', '6'], ['Rib', '6, 1×1 rib'], ['Tape', 'Twin-needle stitched on both edges'], ['Badge', 'Woven patch, merrowed edge']]}
    ]
  },
  {
    id: 'forest-walk', title: 'Forest Walk', kind: 'Knitted socks', year: 'Autumn/Winter 2027', cover: 'socks-hero', ground: '#E7DECF',
    lead: 'One forest story for the whole family. Characters for baby and kids, small motifs, firs and stripes for adults.',
    facts: [['Range', 'Four 3-packs: baby, kids, women, men'], ['Artwork', 'Seven motifs, charted stitch by stitch'], ['Colours', 'Ten yarn colours across the range']],
    colors: [['Cream', '#EEE5D2'], ['Oat', '#C8B291'], ['Rust', '#B25832'], ['Berry', '#88364A'], ['Moss', '#5E6C48'], ['Mustard', '#CF9836'], ['Bark', '#624230'], ['Navy', '#262E46'], ['Charcoal', '#42444A'], ['Black', '#22242C']],
    blocks: [
      {type: 'image', src: 'socks-charts', caption: 'Knit charts, 52 stitches × 48 courses. One square is one stitch.'},
      {type: 'pair', items: [['socks-baby', 'Baby. The motif sits below the turn-up cuff.'], ['socks-kids', 'Kids. All-over, band and placed motif.']]},
      {type: 'pair', items: [['socks-women', 'Women. Leaf sprig, small mushroom, autumn stripe.'], ['socks-men', 'Men. Fir, fine stripe and a dachshund.']]},
      {type: 'spec', title: 'Women’s sock spec', note: 'Proposed size 39/42, in cm, measured flat. To be confirmed on a first sample.', rows: [['Foot length', '23'], ['Leg height from heel', '18'], ['Cuff height', '3.5'], ['Cuff width, relaxed / stretched', '8.5 / 16'], ['Yarn', '75% cotton, 23% polyamide, 2% elastane'], ['Machine', '168 needle'], ['Artwork', 'Jacquard, repeat 42 stitches × 80 courses'], ['Toe', 'Flat linked seam']]}
    ]
  },
  {
    id: 'soft-hours', title: 'Soft Hours', kind: 'Womenswear prints', year: '2026', cover: 'soft-hero', ground: '#D8DFE6',
    lead: 'A small print story for everyday blouses, tops and sweatshirts. Calm colours that sit well with plain denim.',
    facts: [['Artwork', 'Two all-overs, three stripes, one placement graphic'], ['Repeat', '32 × 32 cm'], ['Colours', 'No more than three in any design']],
    colors: [['Cocoa', '#3E2C26'], ['Ice blue', '#BFD4E6'], ['Chalk', '#F2EFE8'], ['Rosewood', '#7A2E38'], ['Olive', '#6F6B3F'], ['Denim', '#3F6291']],
    blocks: [
      {type: 'swatches', prints: ['sprig', 'sprigrose', 'sprigice'], caption: 'Scatter Sprig. One sprig, one leaf, one dot.'},
      {type: 'swatches', prints: ['wave', 'wavedenim', 'waveolive'], caption: 'Slow Wave. One wide and one thin line.'},
      {type: 'models', prints: [['sprigrose', 'maxi'], ['wavedenim', 'skirt'], ['sprig', 'set']], caption: 'On a maxi dress, a pleated skirt and a shirt with matching trousers.'},
      {type: 'image', src: 'soft-stripes', caption: 'Fine breton 1.8 cm, mixed rhythm 4.5 cm and shirting 2.4 cm.'},
      {type: 'image', src: 'soft-graphic', caption: 'Chest graphic, about 18 cm wide, on three grounds.'},
      {type: 'image', src: 'soft-garments', caption: 'Flats to check scale and placement.'}
    ]
  }
];
projects.unshift(...added.projects); // newest first
const projectImage = (src, alt, lazy = true) => `<button class="zoom" aria-label="Enlarge: ${esc(alt)}"><img ${lazy ? 'loading="lazy"' : ''} src="${resource(src + '.webp')}" alt="${esc(alt)}"></button>`;
const projectCards = (limit = projects.length) => `<div class="projectcards">${projects.slice(0, limit).map(p => `<a href="#projects/${p.id}"><div style="--ground:${p.ground}"><img loading="lazy" src="${resource(p.cover + '.webp')}" alt=""></div><section><h3>${esc(p.title)}</h3><span>${esc(p.kind)} ${arrow('ne')}</span></section></a>`).join('')}</div>`;

function projectBlock(b) {
  const caption = b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : '';
  if (b.type === 'image') return `<figure class="${b.tall ? 'tall' : ''}">${projectImage(b.src, b.alt || b.caption || 'Project picture')}${caption}</figure>`;
  if (b.type === 'pair') return `<div class="pairfig">${b.items.map(([src, text]) => `<figure>${projectImage(src, text || 'Project picture')}${text ? `<figcaption>${esc(text)}</figcaption>` : ''}</figure>`).join('')}</div>`;
  if (b.type === 'swatches') return `<figure><div class="triple">${b.prints.map(id => { const d = findDesign(id); return `<a class="clothswatch" href="#print/${id}" aria-label="Try ${esc(d.title)} on a model" style="background-image:url(${art(d)})${d.repeat ? '' : ';background-size:cover'}"><span>${esc(d.title)} ${arrow('ne')}</span></a>` }).join('')}</div>${caption}</figure>`;
  if (b.type === 'models') return `<figure><div class="triple">${b.prints.map(([id, look]) => { const d = findDesign(id); return `<a class="on-model" data-id="${id}" data-key="${look}" href="#print/${id}/${look}" aria-label="Open ${esc(d.title)} in the fitting room" style="--ground:${d.colors[0]}"></a>` }).join('')}</div>${caption}</figure>`;
  return `<div class="specsheet"><div><h2>${esc(b.title)}</h2><p>${esc(b.note)}</p></div><dl>${b.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div>`;
}
function projectPage(id) {
  const p = projects.find(a => a.id === id);
  if (!p) {
    main.innerHTML = `<section class="page projectindex"><h1>Projects</h1><p>Small collections built around one idea, from the first artwork to the spec. Projects marked concept are self-initiated.</p>${projectCards()}</section>${footer()}`;
    return 'Projects';
  }
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  main.innerHTML = `<article class="project" style="--ground:${p.ground}">
   <section class="projecthead"><div class="crumb"><a href="#projects">${arrow('back')} All projects</a></div>
    <div class="projectintro"><h1>${esc(p.title)}</h1><div><p>${esc(p.lead)}</p>
    <dl>${[['Type', p.kind + (p.client ? '' : ', concept')], [/^\d+$/.test(p.year) ? 'Year' : 'Season', p.year], ...p.facts].map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div></div>
    <div class="colourcard" style="--cols:${p.colors.length > 6 ? 5 : 3}">${p.colors.map(([n, c]) => `<span><i style="background:${c}"></i>${n ? esc(n) + '<br>' : ''}${c}</span>`).join('')}</div></section>
   <div class="projectbody">${(p.coverInBlocks ? '' : projectBlock({type: 'image', src: p.cover, caption: '', alt: p.title})) + p.blocks.map(projectBlock).join('')}</div>
   <a class="nextproject" href="#projects/${next.id}"><span>Next project</span><strong>${esc(next.title)} ${arrow()}</strong></a>
  </article>${footer()}`;
  document.querySelectorAll('.project .zoom').forEach(b => b.onclick = () => enlarge(b.firstChild.src, b.firstChild.alt));
  document.querySelectorAll('.project .on-model').forEach(box => cardObserver.observe(box));
  return p.title;
}
