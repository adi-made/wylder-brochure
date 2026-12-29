/* All brochure content lives here. Base text is Adi's, from "The-Wylder short ver-29 oct 26.pdf".
   Sources for everything added on top, and for every figure, are in ../BUILD-LOG.md.
   type "spread" = one image across two pages (a single page on phones).
   type "wide"   = one image across the top of two pages, with text under it on each (img2 = the second page's image on phones). */
var IMP = '<div class="imp">Artist impression</div>';
var IMPS = '<div class="imp">Artist impressions</div>';
var FOOT = '<div class="run">The Wylder &nbsp;·&nbsp; Canggu Bali</div>';
/* pos = which part of the photo shows, from 0% (left) to 100% (right) */
function fig(img, name, text, pos) { return '<figure><div class="ph"><img src="media/' + img + '.webp" alt="' + name + '"' + (pos ? ' style="object-position:' + pos + ' center"' : '') + '></div><figcaption>' + name + '</figcaption>' + (text ? '<p>' + text + '</p>' : '') + '</figure>'; }
function logo(name, w) { return '<img src="media/logo-' + name + '.png" alt="" style="width:' + w + '%">'; }
/* supplied as black artwork, shown in the page's cream the way wylderbali.com shows them */
function mask(name, w, ratio) { return '<div class="mask" style="width:' + w + '%;aspect-ratio:' + ratio + ';-webkit-mask-image:url(media/logo-' + name + '.png);mask-image:url(media/logo-' + name + '.png)"></div>'; }
function partner(mark, role, text) { return '<div class="partner">' + mark + '<div class="label">' + role + '</div><p>' + text + '</p></div>'; }
function fact(l, v) { return '<div class="fact"><div class="label">' + l + '</div><div class="v">' + v + '</div></div>'; }
/* a price: written in Australian dollars, converted on screen when the reader picks another currency */
function aud(n) { return '<span class="money" data-aud="' + n + '">A$' + n.toLocaleString('en-AU') + '</span>'; }
function row(l, v, note) { return '<div class="row"><div>' + l + (note ? '<small>' + note + '</small>' : '') + '</div><b>' + v + '</b></div>'; }
function stage(when, what, text) { return '<div class="stagebox"><div class="label red">' + when + '</div><h3>' + what + '</h3><p>' + text + '</p></div>'; }
function qa(q, a) { return '<div class="qa"><h3>' + q + '</h3><p>' + a + '</p></div>'; }
var CUR = '<div class="cur" role="group" aria-label="Show prices in"></div>';
var RATE = '<p class="small rate"></p>';

var COVER = '<div class="cv"><img class="m" src="media/wylder-logomark-red.svg" alt=""><img class="t" src="media/wylder-logotype-red.svg" alt="The Wylder"><div class="line"></div><div class="label">Canggu &nbsp;·&nbsp; Bali</div><div class="art"></div><div class="label foot">A new icon in Canggu’s luxury landscape</div></div>';

/* ===== STILL BEING CONFIRMED BY ALDI: change these here and every page follows ===== */
var PRICE = 48875;            /* one Standard Room share, A$ */
var REBATE_PCT = 8;           /* rebate and minimum lease income, % a year */
var FACILITIES_PCT = 75;      /* share of facilities profit, % */
var FOOTPRINT = '2,521 sqm';
/* To take a partner out, put // in front of its line. The rest close up by themselves. */
var PARTNERS = [
  partner(logo('inspiral', 62), 'Architecture', 'Bali-based multidisciplinary studio founded in 2005. Four Seasons Residences Bali, Mandapa Reserve by Ritz-Carlton Ubud, The Yoga Barn Ubud.'),
  partner(logo('mitchell', 74), 'Interior design', 'Melbourne and Dubai interior architecture studio. Six Senses Fort Barwara, Six Senses The Palm Dubai, Sofitel Noosa Pacific Resort.'),
  partner(logo('ttw', 50), 'Structural engineering', 'One of Australia’s largest private structural and civil consultancies, established 1958. Gama Tower and The Westin Jakarta, NiHi Sumba Resort.'),
  partner(logo('arnan', 24), 'Mechanical &amp; electrical', 'Indonesia’s leading M&amp;E consultancy, founded 1975, with more than 3,500 projects. Ritz-Carlton Bali, St. Regis Bali, Bvlgari Resorts Bali.'),
  partner(mask('colliers', 58, '991/240'), 'Project management', 'More than 250 projects across Indonesia. Sofitel Bali Nusa Dua, Ascott Jakarta, Hotel Pullman Mandalika.'),
  partner(mask('locavore', 62, '616/139'), 'Rooftop restaurant &amp; speakeasy', 'The Bali restaurant group behind Locavore NXT, No.44 on Asia’s 50 Best Restaurants 2026.'),
  partner(logo('bali', 62), 'Landscape', 'Award-winning Canggu-based landscape design and build studio. Mandapa Reserve Ritz-Carlton Ubud, The Legian Seminyak, COMO Uma Canggu.'),
  partner(logo('cinema', 50), 'Cinema', 'Operator of The Wylder’s private cinema, bringing a Gold Class-style experience in premium screening technology and seating.'),
];
/* ================================================================================== */
var HALF = Math.ceil(PARTNERS.length / 2);
var REBATE = PRICE * REBATE_PCT / 100, REBATES = REBATE * 3;   /* 36 months */

var PAGES = [
  { type: 'page', cls: 'black', html: COVER, cover: 1 },

  { type: 'page', cls: 'art', html: '<img class="full" src="media/couple.webp" alt="" style="object-position:40% center"><div class="shade"></div><div class="copy"><h2>Awaken the <em>wyld</em> within.</h2></div>' },
  { type: 'page', cls: 'black', html: '<div class="pad toc"><div class="label red">Contents</div><nav id="toc"></nav></div>', id: 'contents' },

  { type: 'page', cls: 'maroon', id: 'intro', toc: 'Introducing The Wylder', html: '<div class="pad"><div class="label">Introducing</div><h2>A new icon in Canggu’s luxury landscape.</h2><p>In the bustling heart of Berawa, Canggu, a new 5-star resort is taking shape, blending modern elegance with vibrant lifestyle amenities. Featuring spacious suites, lofts and penthouses, this resort redefines luxury with a lagoon pool, serene spa, boutique retail spaces, and exceptional dining options. Designed to be more than just a stay, it’s a destination for discerning travellers and families seeking the perfect blend of comfort, style, and sophistication.</p><p>Developed by Geonet Developments International and crafted by award-winning Inspiral Architects, the resort is managed by SONO Hotels &amp; Resorts. Perfectly located in Berawa, Bali’s most dynamic and sought-after area, this resort is poised to set a new standard for luxury accommodations in the region.</p>' + FOOT + '</div>' },
  { type: 'page', cls: 'maroon', id: 'story', html: '<div class="pad mid"><img class="bigmark" src="media/wylder-logomark-red.svg" alt=""><div class="label">The story</div><p class="lead">A story of awakening, The Wylder is a reminder of the wild within each of us. Embodying the spirit of the untamed, it evokes nature’s raw beauty: wild, organic, and ever-growing.</p><p class="lead">A design that flows in intricate, natural patterns, inviting you to wander and explore at will, to find your sanctuary. A place where you are fully embraced by the wild.</p>' + FOOT + '</div>' },

  { type: 'spread', id: 'resort', img: 'resort', pos: '72%', label: 'The resort', title: 'Untamed at heart.', imp: 1 },

  { type: 'page', cls: 'art', id: 'design', toc: 'The architecture', html: '<img class="full" src="media/lobby-day.webp" alt="The open-air lobby, with fluted timber columns opening out like trees" style="object-position:32% center">' + IMP },
  { type: 'page', cls: 'black', html: '<div class="pad"><div class="label red">The architecture</div><h2>Drawn from the way a tree branches and shades.</h2><p>Inspiral Architects shaped The Wylder on the way the tree branches and shades: roofs that rise and fall like a canopy, colonnades of fluted columns, and courtyards open to the sky.</p><p>Past the street front, the building opens onto gardens and a lagoon pool.</p><blockquote>“The way the sun moves over the building, the way shading, wind flows. We look at all these aspects.”<cite class="label">Inspiral Architects</cite></blockquote></div>' },

  { type: 'site', id: 'location', toc: 'Berawa, Canggu' },

  { type: 'page', cls: 'black', id: 'details', toc: 'Details and facilities', html: '<div class="pad"><div class="label red">The details</div><div class="facts">' +
      fact('Location', 'Berawa, Canggu') + fact('Operator', 'SONO Hotels &amp; Resorts') + fact('Architects', 'Inspiral Architects') + fact('Lease term', '50 years') + fact('Rooms', '94 rooms') + fact('Category', '5 Star') + fact('Land size', '5,140 sqm') + fact('Footprint', FOOTPRINT) + '</div></div>' },
  { type: 'page', cls: 'black', html: '<div class="pad"><div class="label red">Facilities</div><ul class="fac"><li>75 m lagoon pool</li><li>Rooftop bar &amp; restaurant</li><li>Speakeasy lounge</li><li>Gold-class cinema</li><li>State-of-the-art gym</li><li>Recovery centre, sauna &amp; ice baths</li><li>Wellness &amp; spa</li><li>Beauty clinic &amp; salon</li><li>Cafe &amp; coworking spaces</li><li>Garden courtyard</li><li>Kids’ club, games room</li><li>Concierge, tour &amp; transport services</li><li>Underground parking</li><li>Commercial shopfront spaces</li></ul></div>' },

  { type: 'page', cls: 'black', id: 'rooms', toc: 'The rooms', html: '<div class="pad rooms"><div class="label red">The rooms</div><h2>A different kind of stay.</h2>' +
      fig('room-standard', 'Standard Room', 'The contemporary hotel room, designed for solo travellers and couples.') +
      fig('room-premium', 'Premium Room', 'More room to lounge and settle in, with natural light, layered textures and more privacy.') + IMPS + '</div>' },
  { type: 'page', cls: 'black', html: '<div class="pad rooms"><div class="pair">' +
      fig('room-loft', 'Loft', 'A double-height living space with a private mezzanine bedroom above.', '18%') +
      fig('room-suite', '1 Bedroom Suite', 'A separate bedroom with generous living and dining spaces, made for longer stays.') + '</div>' +
      fig('room-penthouse', '2 Bedroom Penthouse', 'Two private bedrooms, expansive living, dining and kitchen spaces, and a private outdoor area and pool.') + IMPS + '</div>' },

  { type: 'page', cls: 'black', id: 'more', toc: 'Amenities', html: '<div class="pad three"><div class="label red">Amenities</div><h2>More reasons to stay.</h2>' + fig('am-pool', '75 m lagoon pool') + fig('am-cinema', 'Gold-class cinema') + IMPS + '</div>' },
  { type: 'page', cls: 'black', html: '<div class="pad three">' + fig('am-gym', 'Gym &amp; recovery centre') + '<div class="pair">' + fig('am-cafe', 'Café &amp; coworking') + fig('am-kids', 'Kids’ club &amp; games room') + '</div>' + IMPS + '</div>' },

  { type: 'page', cls: 'art', id: 'food', toc: 'Food and drink', html: '<img class="full" src="media/restaurant.webp" alt="The restaurant, with timber tables under a curved ceiling" style="object-position:30% center">' + IMP },
  { type: 'page', cls: 'maroon', html: '<div class="pad"><div class="label">Food and drink</div><h2>Locavore takes the rooftop and the speakeasy.</h2><p>Locavore is known for cooking with what grows nearby. At The Wylder it will run the rooftop restaurant and the speakeasy bar, bringing its Nusantara and Night Rooster concepts.</p><p>Its flagship, Locavore NXT, is No.44 on Asia’s 50 Best Restaurants 2026.</p><p>On the ground floor, a California-Mexican restaurant will be run by the hotel.</p><div class="ph inset"><img src="media/am-speakeasy.webp" alt="A guest reading the menu in the speakeasy lounge" style="object-position:center 40%">' + IMP + '</div>' + FOOT + '</div>' },

  { type: 'page', cls: 'black', html: '<div class="collage a">' + fig('g-arrival', 'The arrival') + fig('g-garden', 'The garden courtyard') + '</div>' + IMPS },
  { type: 'page', cls: 'black', html: '<div class="collage b">' + fig('street-corner', 'The street front') + fig('g-family', 'The lagoon pool') + '</div>' + IMPS },

  { type: 'page', cls: 'maroon', id: 'bali', toc: 'Why Bali', html: '<div class="pad"><div class="label">Why Bali</div><h2>Close to seven million arrivals in a year.</h2><div class="stats">' +
      '<div><b>6,948,754</b><p>direct international arrivals in 2025, up 9.72% on 2024.</p></div>' +
      '<div><b>23.44%</b><p>came from Australia, the island’s largest source market.</p></div>' +
      '<div><b>US$172.40</b><p>spent per person per day, on average.</p></div></div><p class="small">Source: Bali Government Tourism Office, 2025.</p>' + FOOT + '</div>' },
  { type: 'page', cls: 'black', html: '<div class="pad"><div class="label red">Why a lifestyle hotel</div><h2>Guests pay more for a hotel with a life of its own.</h2><p>Lifestyle hotels are built around design, food, wellness and a local scene, so guests spend time and money in the building as well as in the room.</p><div class="stats">' +
      '<div><b>Four times</b><p>as many lifestyle hotels in Asia-Pacific over the decade to 2024.</p></div>' +
      '<div><b>10 to 11%</b><p>higher average daily room rate than the broader market.</p></div>' +
      '<div><b>About 30%</b><p>more food and beverage revenue per occupied room.</p></div></div><p class="small">Source: JLL.</p></div>' },

  { type: 'wide', id: 'team', toc: 'The operator and developer', img: 'g-dusk', img2: 'lobby', y: '58%', imp: 1,
    a: '<div class="label">The operator</div>' + logo('sono', 34) + '<p>SONO Hotels &amp; Resorts will manage The Wylder. SONO has more than 70 hotels worldwide, including those in development, and hosts 10 million travellers a year.</p><p>In Indonesia its portfolio is 17 hotels, with six operating and the rest being built.</p>',
    b: '<div class="label">The developer</div>' + logo('geonet', 40) + '<p>Geonet is an Australian-owned property, investment and hospitality group working across Bali, Australia and the wider Asia-Pacific.</p><p>Founded in 2012, it has more than 500 investor clients and more than A$200 million in property sales.</p>' },

  { type: 'page', cls: 'maroon', id: 'partners', toc: 'Our partners', html: '<div class="pad"><div class="label">Our partners</div><p class="intro">The Wylder is delivered by an international team with proven experience across luxury hospitality in Bali, Indonesia and the wider Asia-Pacific.</p><div class="partners">' + PARTNERS.slice(0, HALF).join('') + '</div>' + FOOT + '</div>' },
  { type: 'page', cls: 'maroon', html: '<div class="pad"><div class="partners solo">' + PARTNERS.slice(HALF).join('') + '</div>' + FOOT + '</div>' },

  { type: 'spread', id: 'escape', img: 'escape', pos: '62%', big: 1, imp: 1 },

  /* ---------- investing ---------- */
  { type: 'page', cls: 'art', id: 'invest', toc: 'Investing in The Wylder', group: 'Investing', html: '<img class="full" src="media/penthouse-day.webp" alt="The living room of a 2 Bedroom Penthouse, opening to its pool" style="object-position:62% center"><div class="shade"></div><div class="copy"><div class="label">Investing</div><h2>Take a share in the <em>wyld</em>.</h2><p>From ' + aud(PRICE) + ' for one of 20 shares in a Standard Room.</p></div>' + IMP },
  { type: 'page', cls: 'black', html: '<div class="pad"><div class="label red">What you acquire</div><h2>A leasehold interest in a share of a suite.</h2><p>You receive that share of the suite’s rental income, which depends on occupancy. SONO runs the hotel and manages the bookings.</p><div class="rows">' +
      row('Lease term', '50 years') + row('Rooms in the hotel', '94') + row('Shares in each room', '20') + row('Shares in total', '1,880') + row('Entry price per share', aud(PRICE)) + '</div><p>Investors also receive complimentary stays and guest benefits through the lease term, subject to terms.</p></div>' },

  { type: 'page', cls: 'black', id: 'prices', toc: 'Prices by room type', html: '<div class="pad"><div class="label red">Prices</div><h2>One share, by room type.</h2><div class="pricing">' + CUR + '<div class="rows prices">' +
      row('Standard Room', aud(PRICE), '65 rooms') + row('Premium Room', aud(63250), '4 rooms') + row('Loft', aud(86250), '17 rooms') + row('1 Bedroom Suite', aud(92000), '4 rooms') + row('2 Bedroom Penthouse', aud(169625), '4 rooms') + '</div></div>' + RATE + '<p class="small">Each room is divided into 20 shares. Sizes and prices are confirmed in each sale contract. Transactions in Indonesia are made in rupiah.</p></div>' },
  { type: 'page', cls: 'maroon', id: 'earn', toc: 'How you earn', html: '<div class="pad"><div class="label">How you earn</div><h2>Three stages, from build to operation.</h2><div class="stages">' +
      stage('While it is being built', REBATE_PCT + '% a year cash rebate', 'Paid on your purchase price for 36 months during construction.') +
      stage('First two operating years', REBATE_PCT + '% a year minimum lease income', 'You receive the minimum or your actual share of income, whichever is higher.') +
      stage('From year three', 'Your share of what the hotel earns', 'It rises and falls with trading, for the rest of the lease.') + '</div><p class="small">The rebate and the minimum lease income are two separate things, paid at different times. Returns are not guaranteed.</p></div>' },

  { type: 'page', cls: 'black', id: 'example', toc: 'A worked example', html: '<div class="pad"><div class="label red">A worked example</div><h2>One Standard Room share.</h2><div class="pricing">' + CUR + '<div class="rows">' +
      row('Price of the share', aud(PRICE)) + row('Rebate each year', aud(REBATE), REBATE_PCT + '% of the price') + row('Rebates in total', aud(REBATES), 'Over 36 months') + row('Price after rebates', aud(PRICE - REBATES)) + row('Minimum lease income', aud(REBATE), 'In each of the first two operating years') + '</div></div>' + RATE + '<p class="small">From year three, income depends on what the hotel earns. Returns are not guaranteed.</p></div>' },
  { type: 'page', cls: 'maroon', id: 'income', toc: 'Where the income comes from', html: '<div class="pad"><div class="label">Where the income comes from</div><h2>Rooms and facilities both count.</h2><div class="stats big">' +
      '<div><b>45%</b><p>of net room income, after a 5% sinking fund.</p></div>' +
      '<div><b>' + FACILITIES_PCT + '%</b><p>of net profit before tax from the hotel’s facilities, after a 2% reserve for capital works, furniture and equipment.</p></div></div>' +
      '<p>The two amounts are added together and shared across all 1,880 shares in line with their price. A larger share receives a larger amount, at the same rate.</p><p class="small">Income depends on occupancy, room rates and how the facilities trade. Returns are not guaranteed.</p></div>' },

  { type: 'page', cls: 'black', id: 'questions', toc: 'Questions investors ask', html: '<div class="pad"><div class="label red">Questions investors ask</div><div class="qas">' +
      qa('Is this the same as timeshare?', 'No. A timeshare usually gives you use of a property for a set period each year. A fraction gives you a leasehold interest in a share of a suite, and that share of its rental income, which depends on occupancy.') +
      qa('How does leasehold work?', 'It gives you rights to a property for a set term. You do not own the land outright. The value of a leasehold interest also depends on the time left on the lease. It is a common route for foreign investors.') +
      qa('Who looks after the suite?', 'SONO. Income comes through the hotel operator’s management of bookings, as room revenue.') +
      qa('Which suites are still available?', 'Pricing varies with the suite and the market at the time, so our team will tell you what is open right now.') + '</div></div>' },
  { type: 'page', cls: 'black', html: '<div class="pad"><div class="label red">How it works</div><h2>From first call to settlement.</h2><ol class="steps">' +
      '<li><h3>Register interest</h3><p>Leave your details and our team gets in touch.</p></li><li><h3>Talk it through</h3><p>The suites, what is open now and how investing works.</p></li><li><h3>See the site</h3><p>Visit Berawa, and tour Geonet’s operating hotels.</p></li><li><h3>Sign</h3><p>You sign the sale contract for your share of a suite, and the same team stays with you to settlement.</p></li></ol></div>' },

  { type: 'page', cls: 'art', html: '<img class="full" src="media/night.webp" alt="The Wylder at night, lit from inside" style="object-position:42% center"><div class="copy top"><h2>The <em>wyld</em> is calling.</h2></div>' + IMP },
  { type: 'page', cls: 'black', id: 'enquire', toc: 'Talk to the team', html: '<div class="pad"><div class="label red">Talk to the team</div><h2>Ask us anything.</h2><form id="ask" novalidate>' +
      '<label>Name<input name="name" autocomplete="name" required></label><label>Email<input name="email" type="email" autocomplete="email" required></label><label>Country<input name="country" autocomplete="country-name"></label>' +
      '<label>Room of interest<select name="room"><option>Not sure yet</option><option>Standard Room</option><option>Premium Room</option><option>Loft</option><option>1 Bedroom Suite</option><option>2 Bedroom Penthouse</option></select></label>' +
      '<p class="err" role="alert"></p><button class="pill" type="submit">Send on WhatsApp</button></form><p class="call">Prefer to call? <a href="tel:+61483941154">+61 483 941 154</a> or <a href="tel:1800951331">1800 951 331</a> <span style="white-space:nowrap">(free call within Australia)</span></p><p class="small">This opens WhatsApp with your message ready to send.</p></div>' },

  { type: 'page', cls: 'black', html: '<div class="pad back"><div><img class="m" src="media/wylder-logomark-red.svg" alt=""><img class="t" src="media/wylder-logotype-red.svg" alt="The Wylder"></div><div class="soon">Awakening soon<span>Opening 2029</span></div><div><div class="label red">Brought to you by:</div><div class="geo" role="img" aria-label="Geonet"></div><p class="addr">Jl. Raya Kerobokan No.86, Kuta Utara, Bali 80361</p><p class="tel"><a href="tel:+61483941154">+61 483 941 154</a><a href="tel:1800951331">1800 951 331</a></p></div></div>' }
];
