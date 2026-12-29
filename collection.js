// Edit this section to change the About and Contact pages. The public email is used for all portfolio enquiries.
const profile = {
  name: 'Saksham Swami',
  role: 'Textile & Print Designer',
  bio: 'I design prints for clothing and interiors. My work moves between loose watercolour florals, intricate borders and geometric repeats.',
  commercial: 'Our prints sell commercially, and some have led the market nationwide. We set trends early. By the time others catch up, we’re already drawing the next collection.',
  linkedin: 'https://www.linkedin.com/in/saksham-swami-98348b237/',
  email: 'saksham44swami@gmail.com',
  experience: [] // Each entry takes the form {dates: '2023–2025', role: 'Designer', studio: 'Studio name'}
};
// The first five entries appear on the cover. Each id points to assets/<id>.webp.
const collection = [
  {"id": "indigo", "title": "Indigo Garden", "category": "Botanical", "colors": ["#142B56", "#F1856A", "#E0AF55", "#994E45", "#F0D2A4"], "note": "Golden stems and coral blooms alternate across an indigo ground. A lace border frames the arrangement."},
  {"id": "monsoon", "title": "Monsoon Gold", "category": "Watercolour", "colors": ["#F2DEBD", "#274D73", "#DF9C56", "#93ABC5", "#7E624B"], "note": "Inky blue washes gather around sprays of ochre leaves and tiny white blossoms."},
  {"id": "wine", "title": "Claret Court", "category": "Ornamental", "colors": ["#875343", "#4D1E1F", "#D4A064", "#E77C60", "#DCA69C"], "note": "A narrow burgundy border meets a field of interlocking diamonds. The large blooms interrupt the grid."},
  {"id": "peony", "title": "Peony Sky", "category": "Watercolour", "colors": ["#C3D2DF", "#7B2134", "#CE7E8B", "#F1DCD9", "#8D919A"], "note": "Crimson petals fan out over a wash of pale blue, with smaller flowers tucked between them."},
  {"id": "aqua", "title": "Sea Glass", "category": "Ornamental", "colors": ["#B8F0E8", "#9D8355", "#803D30", "#E4C985", "#CDF4EE"], "note": "A scrolling border runs down one side of a mint panel dotted with small gold motifs."},
  {"id": "mulberry", "title": "Mulberry Haze", "category": "Watercolour", "colors": ["#E6D8BF", "#702035", "#9B9C77", "#CD9296", "#493728"], "note": "Mulberry and sage overlap in soft pools of colour around sharply drawn flowers."},
  {"id": "saffron", "title": "Saffron Sprig", "category": "Botanical", "colors": ["#F9ECDE", "#ED8C67", "#AF9144", "#A83E36", "#D6B46F"], "note": "A cluster of coral blossoms breaks into single sprigs across a warm ivory ground."},
  {"id": "mist", "title": "Rose Mist", "category": "Ornamental", "colors": ["#9EACBF", "#CDA4B2", "#B6C5D0", "#A48A91", "#B8B9C6"], "note": "Fine woven bands frame a staggered field of pink roses on powder blue."},
  {"id": "lilac", "title": "Lilac Air", "category": "Watercolour", "colors": ["#EBD6ED", "#F6B5C8", "#E39F45", "#8E737A", "#FAE9DC"], "note": "Small amber centres anchor translucent sweeps of lilac and blush."},
  {"id": "damask", "title": "Opal Damask", "category": "Ornamental", "colors": ["#EDDFE2", "#DAB364", "#99B5C2", "#E4B9D0", "#A5C5AE"], "note": "Pastel stripes cross the length of the cloth between twin bands of gold ornament."},
  {"id": "rivermarch", "title": "River March", "category": "Ornamental", "colors": ["#F1EBDD", "#24406E", "#C9902F", "#8C2F2A", "#161B2B"], "note": "War elephants walk along the river, with rosettes set between them.", "repeat": 520, "look": "resort"},
  {"id": "sprig", "title": "Scatter Sprig", "category": "Botanical", "colors": ["#F2EFE8", "#3E2C26", "#7A2E38"], "note": "One sprig, one leaf and one dot, scattered so no line shows in the repeat.", "repeat": 400, "look": "wrap"},
  {"id": "wave", "title": "Slow Wave", "category": "Geometric", "colors": ["#F2EFE8", "#3E2C26", "#BFD4E6"], "note": "A wide line and a thin line move across the cloth at the same slow pace.", "repeat": 400, "look": "qipao"},
  {"id": "study0", "title": "Tulip Tide", "category": "Botanical", "colors": ["#A3D3C0", "#EFB7BE", "#EDDECD", "#34504B", "#8E7872"], "note": "Long, curling leaves wrap around pale pink tulips.", "study": true},
  {"id": "study27", "title": "Sirocco", "category": "Geometric", "colors": ["#EEE4CA", "#9B1C15", "#273953", "#C38111", "#B79A88"], "note": "Sweeping curves of rust, mustard and navy fold into one another.", "study": true},
  {"id": "study2", "title": "Madder Field", "category": "Botanical", "colors": ["#511621", "#B26D55", "#D5BEBF", "#864146", "#D99B67"], "note": "Small rosettes in warm reds and cool greys crowd a dark red ground.", "study": true},
  {"id": "study13", "title": "Indigo Arcade", "category": "Ornamental", "colors": ["#1C2444", "#9A868F", "#130E20", "#D1C7B1", "#4A4360"], "note": "A row of pointed arches closes a field of tiny pale motifs.", "study": true},
  {"id": "study6", "title": "Olive Branch", "category": "Botanical", "colors": ["#B7BAA5", "#DD9D90", "#535545", "#E9D4C4", "#90644E"], "note": "Dusty rose sprigs drift in horizontal rows across muted olive.", "study": true},
  {"id": "study8", "title": "Sandstone", "category": "Geometric", "colors": ["#CAA696", "#7D5E4D", "#F6E7D1", "#8B6053", "#B17C72"], "note": "An offset lattice brings a small shift of light to every row.", "study": true},
  {"id": "study18", "title": "Vine Study", "category": "Botanical", "colors": ["#452237", "#B4889D", "#DABEC5", "#784960", "#341627"], "note": "Clusters of pale leaves curve across deep plum.", "study": true},
  {"id": "study16", "title": "Rosewood", "category": "Ornamental", "colors": ["#904E50", "#C59C8E", "#75423C", "#AD726F", "#D5ACA1"], "note": "A broad scrolling stripe sits beside a repeat of diamond ornaments.", "study": true},
  {"id": "study35", "title": "Highland Check", "category": "Geometric", "colors": ["#72767E", "#2A3C48", "#907475", "#AA9097", "#4A5566"], "note": "Bands of muted rose and slate blue intersect in a compact check.", "study": true},
  {"id": "study31", "title": "Wild Carnation", "category": "Botanical", "colors": ["#F5EEE3", "#BB4B36", "#606558", "#D69E88", "#948370"], "note": "Loose clusters of red flowers and charcoal foliage sit on cream.", "study": true},
  {"id": "study3", "title": "After Dark", "category": "Botanical", "colors": ["#070508", "#744B67", "#452939", "#8E6177", "#2B1828"], "note": "Oversized mauve leaves emerge from a near-black background.", "study": true},
  {"id": "study14", "title": "Chai Check", "category": "Geometric", "colors": ["#CEB3A1", "#664E38", "#93836B", "#DBC4AE", "#8E7B64"], "note": "Paired brown lines trace a large square grid on warm sand.", "study": true},
  {"id": "study20", "title": "Aubergine", "category": "Botanical", "colors": ["#472039", "#DBD0DD", "#9E8B9F", "#66455A", "#2F192E"], "note": "Light flower heads and silver leaves form a dense two-tone garden.", "study": true},
  {"id": "study34", "title": "Heather", "category": "Botanical", "colors": ["#BDA4C1", "#715A76", "#98849B", "#58445D", "#DCC6E7"], "note": "Small violet silhouettes shift direction in a scattered repeat.", "study": true},
  {"id": "study42", "title": "Brickwork", "category": "Geometric", "colors": ["#944B5D", "#E0B6AD", "#F6EAD3", "#743B4C", "#C98E8B"], "note": "Cream diamonds lock together within a fine red lattice.", "study": true}
];
