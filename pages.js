/* All brochure content lives here. Text is from "The-Wylder short ver-29 oct 26.pdf".
   type "spread" = one image across two pages (a single page on phones). */
var IMP = '<div class="imp">Artist impression</div>';
var FOOT = '<div class="run">The Wylder &nbsp;·&nbsp; Canggu Bali</div>';
function fig(img, name) { return '<figure><div class="ph"><img src="media/' + img + '.webp" alt="' + name + '"></div><figcaption>' + name + '</figcaption></figure>'; }
function partner(logo, role, text, w) { return '<div class="partner"><img src="media/logo-' + logo + '.png" alt="" style="width:' + w + '%"><div class="label">' + role + '</div><p>' + text + '</p></div>'; }
function fact(l, v) { return '<div class="fact"><div class="label">' + l + '</div><div class="v">' + v + '</div></div>'; }

var COVER = '<div class="cv"><img class="m" src="media/wylder-logomark-red.svg" alt=""><img class="t" src="media/wylder-logotype-red.svg" alt="The Wylder"><div class="line"></div><div class="label">Canggu &nbsp;·&nbsp; Bali</div><div class="art"></div><div class="label foot">A new icon in Canggu’s luxury landscape</div></div>';

var PAGES = [
  { type: 'page', cls: 'black', html: COVER, cover: 1 },

  { type: 'page', cls: 'art', html: '<img class="full" src="media/couple.webp" alt="" style="object-position:40% center"><div class="shade"></div><div class="copy"><h2>Awaken the <em>wyld</em> within.</h2></div>' },
  { type: 'page', cls: 'black', html: '<div class="pad toc"><div class="label red">Contents</div><nav id="toc"></nav></div>', id: 'contents' },

  { type: 'page', cls: 'maroon', id: 'intro', toc: 'Introducing The Wylder', html: '<div class="pad"><div class="label">Introducing</div><h2>A new icon in Canggu’s luxury landscape.</h2><p>In the bustling heart of Berawa, Canggu, a new 5-star resort is taking shape, blending modern elegance with vibrant lifestyle amenities. Featuring spacious suites of 60+ square metres, this resort redefines luxury with a lagoon pool, serene spa, boutique retail spaces, and exceptional dining options. Designed to be more than just a stay, it’s a destination for discerning travellers and families seeking the perfect blend of comfort, style, and sophistication.</p><p>Developed by Geonet Developments International and crafted by award-winning Inspiral Architects, the resort is managed by SONO Hotels &amp; Resorts. Perfectly located in Berawa, Bali’s most dynamic and sought-after area, this resort is poised to set a new standard for luxury accommodations in the region.</p>' + FOOT + '</div>' },
  { type: 'page', cls: 'maroon', id: 'story', toc: 'The story', html: '<div class="pad mid"><img class="bigmark" src="media/wylder-logomark-red.svg" alt=""><div class="label">The story</div><p class="lead">A story of awakening, The Wylder is a reminder of the wild within each of us. Embodying the spirit of the untamed, it evokes nature’s raw beauty — wild, organic, and ever-growing.</p><p class="lead">A design that flows in intricate, natural patterns, inviting you to wander and explore at will, to find your sanctuary. A place where you are fully embraced by the wild.</p>' + FOOT + '</div>' },

  { type: 'spread', id: 'resort', toc: 'The resort', img: 'resort', pos: '72%', label: 'The resort', title: 'Untamed at heart.', imp: 1 },

  { type: 'site', id: 'location', toc: 'The location' },

  { type: 'page', cls: 'black', id: 'details', toc: 'The details', html: '<div class="pad"><div class="label red">The details</div><div class="facts">' +
      fact('Location', 'Berawa, Canggu') + fact('Operator', 'SONO Hotels &amp; Resorts') + fact('Architects', 'Inspiral Architects') + fact('Lease term', '50 years') + fact('Rooms', '94 rooms') + fact('Category', '5 Star') + fact('Land size', '5,140 m²') + fact('Foot print', '2,521 m²') + '</div></div>' },
  { type: 'page', cls: 'black', html: '<div class="pad"><div class="label red">Facilities</div><ul class="fac"><li>75 m lagoon pool</li><li>Rooftop bar &amp; restaurant</li><li>Speakeasy lounge</li><li>State-of-the-art gym</li><li>Recovery centre, sauna &amp; ice baths</li><li>Wellness &amp; spa</li><li>Beauty clinic &amp; salon</li><li>Cafe &amp; coworking spaces</li><li>Garden courtyard</li><li>Kids’ club, games room</li><li>Concierge, tour &amp; transport services</li><li>Underground parking</li><li>Commercial shopfront spaces</li></ul><div class="fact"><div class="label">Room size</div><div class="v">Studios, 1 &amp; 2 bedroom lofts, penthouses</div></div></div>' },

  { type: 'spread', id: 'stay', toc: 'Accommodation', img: 'stay', pos: '78%', label: 'Accommodation', title: 'A different kind of stay.', text: 'Studios, lofts and penthouses shaped by bold design and refined detail.', imp: 1 },

  { type: 'page', cls: 'black', id: 'rooms', toc: 'The rooms', html: '<div class="pad"><div class="label red">The rooms</div><p class="intro">Five configurations across the resort, from studios to one and two bedroom lofts and penthouses.</p>' + fig('room-standard', 'Standard room') + fig('room-premium', 'Premium room') + '<div class="keys"><div class="label">Keys</div><div class="n">94 <span>rooms</span></div></div><div class="imp">Artist impressions</div></div>' },
  { type: 'page', cls: 'black', html: '<div class="pad three">' + fig('room-loft', '1-bedroom loft') + fig('room-suite', '1-bedroom suite') + fig('room-penthouse', 'Penthouse') + '<div class="imp">Artist impressions</div></div>' },

  { type: 'spread', id: 'more', toc: 'Amenities', img: 'lobby', pos: '46%', label: 'Amenities', title: 'More reasons to stay.', text: 'Dining, wellness, entertainment and leisure experiences brought together in one destination.', imp: 1 },

  { type: 'page', cls: 'black', html: '<div class="pad three"><div class="label red">The amenities</div><p class="intro">Also on site: Rooftop Bar &amp; Restaurant · Wellness &amp; Spa · Recovery Centre, Sauna &amp; Ice Baths · Beauty Clinic &amp; Salon · Garden Courtyard · Concierge, Tour &amp; Transport services · Underground parking · Commercial Shopfront Spaces.</p>' + fig('am-pool', '75 m lagoon pool') + fig('am-cinema', 'Gold-class cinema') + fig('am-speakeasy', 'Speakeasy lounge') + '<div class="imp">Artist impressions</div></div>' },
  { type: 'page', cls: 'black', html: '<div class="pad three">' + fig('am-gym', 'Gym &amp; recovery centre') + fig('am-cafe', 'Café &amp; coworking') + fig('am-kids', 'Kids’ club &amp; games room') + '<div class="imp">Artist impressions</div></div>' },

  { type: 'page', cls: 'maroon', id: 'partners', toc: 'Our partners', html: '<div class="pad"><div class="label">Our partners</div><p class="intro">The Wylder is delivered by an international team with proven experience across luxury hospitality in Bali, Indonesia and the wider Asia-Pacific.</p><div class="partners">' +
      partner('sono', 'Operator', 'Global hotel management arm of SONO International, with a portfolio of more than 13,000 operating rooms worldwide and 16 hotels across Thailand and Indonesia.', 46) +
      partner('inspiral', 'Architecture', 'Bali-based multidisciplinary studio founded in 2005. Four Seasons Residences Bali, Mandapa Reserve by Ritz-Carlton Ubud, The Yoga Barn Ubud.', 62) +
      partner('arnan', 'Mechanical &amp; electrical', 'Indonesia’s leading M&amp;E consultancy, founded 1975, with more than 3,500 projects. Ritz-Carlton Bali, St. Regis Bali, Bvlgari Resorts Bali.', 24) +
      partner('bali', 'Landscape', 'Award-winning Canggu-based landscape design and build studio. Mandapa Reserve Ritz-Carlton Ubud, The Legian Seminyak, COMO Uma Canggu.', 62) + '</div>' + FOOT + '</div>' },
  { type: 'page', cls: 'maroon', html: '<div class="pad"><div class="partners solo">' +
      partner('mitchell', 'Interior design', 'Melbourne and Dubai interior architecture studio. Six Senses Fort Barwara, Six Senses The Palm Dubai, Sofitel Noosa Pacific Resort.', 74) +
      partner('ttw', 'Structural engineering', 'One of Australia’s largest private structural and civil consultancies, established 1958. Gama Tower and The Westin Jakarta, NiHi Sumba Resort.', 50) +
      partner('cinema', 'Cinema', 'Operator of The Wylder’s private cinema, bringing a Gold Class-style experience in premium screening technology and seating.', 50) +
      partner('geonet', 'Developer', 'Geonet Developments International. Developer of The Wylder, Berawa, Canggu.', 66) + '</div>' + FOOT + '</div>' },

  { type: 'spread', id: 'escape', toc: 'Escape into the wyld', img: 'escape', pos: '62%', big: 1 },
  { type: 'spread', id: 'gallery', toc: 'Gallery', img: 'g-family', pos: '42%', imp: 1 },
  { type: 'spread', img: 'g-arrival', pos: '38%', imp: 1 },
  { type: 'spread', img: 'facade', pos: '28%', imp: 1 },
  { type: 'spread', img: 'g-pool', pos: '66%', imp: 1 },
  { type: 'spread', img: 'g-dusk', pos: '36%', imp: 1 },
  { type: 'spread', img: 'g-garden', pos: '82%', imp: 1 },

  { type: 'page', cls: 'black', html: '<div class="pad back"><div><img class="m" src="media/wylder-logomark-red.svg" alt=""><img class="t" src="media/wylder-logotype-red.svg" alt="The Wylder"></div><div class="soon">Awakening soon</div><div><div class="label red">Brought to you by:</div><div class="geo" role="img" aria-label="Geonet"></div></div></div>' }
];
