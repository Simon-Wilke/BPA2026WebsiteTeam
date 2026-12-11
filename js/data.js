/* Marlowby content data: cities, makers, items and plans. */
(function (global) {
  "use strict";

  var PHOTOS = {
    "nyc-skyline": { w: 1600, h: 853, alt: "Lower Manhattan skyline seen across the water from the harbor" },
    "nyc-taxi": { w: 1100, h: 825, alt: "Front of a yellow New York City taxi parked on a city street" },
    "nyc-bagel": { w: 1000, h: 750, alt: "Open bagel sandwich with smoked salmon, cream cheese, red onion and tomato on a checkered tablecloth" },
    "chicago-cloud-gate": { w: 1400, h: 756, alt: "Chicago skyscrapers seen from beneath the mirrored Cloud Gate sculpture" },
    "new-orleans-balcony": { w: 1400, h: 1050, alt: "French Quarter building at dusk with a cast-iron balcony and shutters" },
    "new-orleans-beignets": { w: 1000, h: 667, alt: "Trays of powdered-sugar beignets with two cups of coffee" },
    "san-francisco-painted-ladies": { w: 1400, h: 1008, alt: "Row of colorful Victorian houses known as the Painted Ladies in San Francisco" },
    "nashville-broadway": { w: 1400, h: 933, alt: "Neon signs and storefronts along Broadway in Nashville" },
    "austin-skyline": { w: 1400, h: 788, alt: "Downtown Austin skyline beside the river with a bridge in the foreground" },
    "seattle-space-needle": { w: 1000, h: 934, alt: "Top of the Space Needle against a blue sky in Seattle" },
    "philadelphia-skyline": { w: 1280, h: 960, alt: "Philadelphia skyline in the distance at sunset beyond a river and railway tracks" }
  };

  var CITIES = [
    {
      id: "nyc",
      marlo: "taxi! …wait, i'm in the taxi.",
      name: "New York City",
      state: "New York",
      stateCode: "NY",
      region: "Northeast",
      status: "launch",
      photo: "nyc-skyline",
      tagline: "Bagels, brownstones and a thousand tiny shops.",
      description: "A city of small, specific worlds. Edition 01 starts with the details: a boiled-and-baked snack, a subway-line notebook and a candle that smells like a summer fire escape.",
      keywords: ["bagel", "subway", "taxi", "brooklyn", "manhattan", "queens", "bronx", "borough", "stoop", "big apple"],
      guide: [
        { label: "Eat", text: "Start the morning at a neighborhood bagel counter and order whatever the person in front of you ordered." },
        { label: "Walk", text: "Cross the Brooklyn Bridge on foot, then keep going and see which borough you end up in." },
        { label: "Ride", text: "Take the Staten Island Ferry. It is free and the skyline view is the whole point." },
        { label: "Browse", text: "Pick one small shop on a side street and go in without a plan." }
      ]
    },
    {
      id: "chicago",
      marlo: "i'm in the bean now. long story.",
      name: "Chicago",
      state: "Illinois",
      stateCode: "IL",
      region: "Midwest",
      status: "launch",
      photo: "chicago-cloud-gate",
      tagline: "Lakefront light, deep-dish debates and tall ideas.",
      description: "Chicago pairs big-shouldered architecture with neighborhood corners that feel like small towns. The box leans into lake-blue colors, spice and print design.",
      keywords: ["lake michigan", "deep dish", "architecture", "the bean", "cloud gate", "jazz", "blues", "loop", "windy city"],
      preview: [
        { name: "Deep-Dish Spice Rub", category: "Pantry", maker: "Lakeshore Spice Works", note: "A savory blend built for the pan, not just the pizza." },
        { name: "Lakefront Enamel Mug", category: "Home", maker: "Pilsen Enamelware", note: "Lake-blue enamel for early walks along the water." },
        { name: "Skyline Print Set", category: "Art", maker: "Loop Letterpress", note: "Three small prints of buildings you can name by their shape." }
      ]
    },
    {
      id: "new-orleans",
      marlo: "caught these beads. no idea how.",
      name: "New Orleans",
      state: "Louisiana",
      stateCode: "LA",
      region: "South",
      status: "launch",
      photo: "new-orleans-balcony",
      tagline: "Iron balconies, brass bands and powdered sugar.",
      description: "New Orleans runs on music, food and a deep sense of place. Expect warm colors, small-batch pantry items and a guide that sends you to the neighborhoods, not just the main streets.",
      keywords: ["jazz", "beignet", "mardi gras", "french quarter", "creole", "cajun", "second line", "bayou", "nola"],
      preview: [
        { name: "Chicory Coffee Blend", category: "Pantry", maker: "Marigny Roasters", note: "A dark roast with the chicory edge locals grew up on." },
        { name: "Second-Line Hot Sauce", category: "Pantry", maker: "Bywater Pepper Co.", note: "A bright, vinegary sauce for eggs, gumbo and everything else." },
        { name: "Brass Band Postcards", category: "Collectible", maker: "Frenchmen Print Shop", note: "Four illustrated postcards of street-corner music." }
      ]
    },
    {
      id: "san-francisco",
      marlo: "going up a hill. sideways. send help.",
      name: "San Francisco",
      state: "California",
      stateCode: "CA",
      region: "West",
      status: "launch",
      photo: "san-francisco-painted-ladies",
      tagline: "Fog, hills and sourdough with a tangy streak.",
      description: "San Francisco is steep, foggy and endlessly inventive. This edition imagines a box for cool mornings: tea, bread culture and a linocut of a cable car on its way up a hill.",
      keywords: ["fog", "golden gate", "sourdough", "cable car", "painted ladies", "bay area", "hills", "mission"],
      preview: [
        { name: "Fog-Season Tea Blend", category: "Pantry", maker: "Sunset District Tea Room", note: "A smoky black tea made for a gray, windy morning." },
        { name: "Sourdough Baking Kit", category: "Pantry", maker: "Mission Loaf Lab", note: "Everything for a first loaf, with a note on why the tang matters." },
        { name: "Cable Car Linocut", category: "Art", maker: "Hayes Valley Press", note: "A hand-pulled style print of a car cresting a hill." }
      ]
    },
    {
      id: "nashville",
      marlo: "i know four chords. all wrong.",
      name: "Nashville",
      state: "Tennessee",
      stateCode: "TN",
      region: "South",
      status: "launch",
      photo: "nashville-broadway",
      tagline: "Neon signs, songwriters and serious heat.",
      description: "Music City is a place where a stranger might be the next great songwriter. This edition mixes spice, sound and design: a hot chicken seasoning, a guitar-pick tin and a night-out poster.",
      keywords: ["country", "music", "honky tonk", "hot chicken", "guitar", "broadway", "music city", "songwriter"],
      preview: [
        { name: "Hot Chicken Seasoning", category: "Pantry", maker: "East Bank Heat Co.", note: "A slow-building cayenne blend with a sweet finish." },
        { name: "Guitar-Pick Tin", category: "Keepsake", maker: "Music Row Metalworks", note: "A small tin of picks in colors pulled from neon signs." },
        { name: "Honky-Tonk Night Poster", category: "Art", maker: "Gulch Screen Print", note: "A two-color screen print of a neon-lit block." }
      ]
    },
    {
      id: "austin",
      marlo: "yeehaw. (i read it somewhere.)",
      name: "Austin",
      state: "Texas",
      stateCode: "TX",
      region: "South",
      status: "soon",
      photo: "austin-skyline",
      tagline: "Live music, lakeside mornings and tacos at midnight.",
      description: "A future edition built around a city that treats live music like a utility. Planned themes include breakfast tacos, hand-lettered signs and outdoor swim culture.",
      keywords: ["live music", "tacos", "lady bird lake", "bats", "congress avenue", "texas", "keep austin weird"],
      theme: "Live music, tacos and lakeside mornings"
    },
    {
      id: "seattle",
      marlo: "windy up here. also i hate heights.",
      name: "Seattle",
      state: "Washington",
      stateCode: "WA",
      region: "West",
      status: "soon",
      photo: "seattle-space-needle",
      tagline: "Coffee steam, ferry horns and rain-ready design.",
      description: "A future edition for a port city of coffee roasters, bookstores and rain-friendly design. Planned themes include small-batch roasts, waterproof gear and ferry-ride keepsakes.",
      keywords: ["coffee", "space needle", "rain", "ferry", "pacific northwest", "pike place", "washington"],
      theme: "Coffee, rain and ferry-ride keepsakes"
    },
    {
      id: "philadelphia",
      marlo: "i'm stuck in the bell. it's fine.",
      name: "Philadelphia",
      state: "Pennsylvania",
      stateCode: "PA",
      region: "Northeast",
      status: "soon",
      photo: "philadelphia-skyline",
      tagline: "Rowhouses, murals and history you can walk through.",
      description: "A future edition for a city of rowhouses, murals and sandwich loyalty. Planned themes include hoagie-shop pantry items, mural-inspired prints and a walkable history guide.",
      keywords: ["cheesesteak", "liberty bell", "murals", "rowhouse", "history", "pennsylvania", "philly"],
      theme: "Murals, rowhouses and a walkable history guide"
    }
  ];

  var MAKERS = [
    {
      id: "second-avenue-crisp",
      name: "Second Avenue Crisp Co.",
      location: "Lower East Side, Manhattan",
      type: "Snack maker",
      story: "Second Avenue Crisp Co. began as a Sunday experiment between two former line cooks: slice day-old bagels paper-thin, bake them until they snap, then season them the way a good bagel shop seasons a roll. The team still bakes in small trays so every batch gets a taste test.",
      why: "The chips capture a New York habit: nothing edible goes to waste, and everything gets a seasoning blend.",
      values: "Day-old bread, small batches, one oven."
    },
    {
      id: "grand-concourse-paper",
      name: "Grand Concourse Paper Works",
      location: "The Bronx",
      type: "Stationery studio",
      story: "This studio designs notebooks for people who think on trains. Each cover is printed in flat color blocks, and the inside pages are lined with colored route stripes that make an ordinary to-do list look like a transit map.",
      why: "A notebook is the perfect souvenir for a city that people experience on the move.",
      values: "Flat-color printing, recycled paper, pocket-sized pages."
    },
    {
      id: "gowanus-wick",
      name: "Gowanus Wick & Co.",
      location: "Gowanus, Brooklyn",
      type: "Candle maker",
      story: "Gowanus Wick & Co. pours candles in a converted warehouse bay. Their scents are written like short stories: warm brick after rain, cut basil on a windowsill, or the cool metal of a fire escape in July.",
      why: "The scent turns a small apartment into a New York summer evening, wherever the subscriber lives.",
      values: "Small pours, reusable jars, scents with a story."
    },
    {
      id: "queensbridge-print",
      name: "Queensbridge Print Club",
      location: "Long Island City, Queens",
      type: "Illustration collective",
      story: "A collective of illustrators who share a risograph machine and a deadline problem. They draw the five boroughs as characters and print everything in two or three colors so the paper itself feels playful.",
      why: "Collectible paper keepsakes let a subscriber remember the whole edition at a glance.",
      values: "Risograph ink, shared studio, bold two-color palettes."
    },
    {
      id: "red-hook-enamel",
      name: "Red Hook Enamel Studio",
      location: "Red Hook, Brooklyn",
      type: "Enamel pin studio",
      story: "Red Hook Enamel Studio makes small, shiny objects with a lot of personality. Each design starts as a sketch on a napkin, gets reshaped in metal and is finished by hand with bold colors.",
      why: "A pin is a pocket-sized way to wear a city, and the cab design is the bright yellow jolt every box needs.",
      values: "Hand-filled color, tiny runs, cheerful details."
    }
  ];

  var ITEMS = [
    {
      id: "everything-bagel-chips",
      name: "Everything-Bagel Chips",
      category: "Snack",
      maker: "second-avenue-crisp",
      art: "chips",
      artBg: "#e0a526",
      what: "A crunchy bag of thinly sliced, oven-baked bagel chips dusted with sesame, poppy seed, garlic and onion.",
      why: "New York bagel culture, turned into something you can carry on a train or share on a couch."
    },
    {
      id: "five-line-notebook",
      name: "Five-Line Pocket Notebook",
      category: "Stationery",
      maker: "grand-concourse-paper",
      art: "notebook",
      artBg: "#a9c0d6",
      what: "A pocket notebook with color-striped pages and a cover printed in flat color blocks.",
      why: "It captures the feeling of planning a day around a map. Subscribers use it to log their own discoveries."
    },
    {
      id: "fire-escape-candle",
      name: "Fire Escape Candle",
      category: "Home",
      maker: "gowanus-wick",
      art: "candle",
      artBg: "#e8967a",
      what: "A small-batch soy candle in a reusable jar, scented with warm metal, rain on brick and a hint of basil.",
      why: "A fire escape is a New York living room. This candle brings that evening-air feeling home."
    },
    {
      id: "five-borough-stickers",
      name: "Five-Borough Sticker & Postcard Set",
      category: "Collectible",
      maker: "queensbridge-print",
      art: "stickers",
      artBg: "#a9b8a0",
      what: "A sheet of stickers and a postcard, one illustration for each of the five boroughs.",
      why: "Collectible paper is a simple way to keep the city on a laptop, a fridge or a wall."
    },
    {
      id: "yellow-cab-pin",
      name: "Yellow Cab Enamel Pin",
      category: "Surprise",
      maker: "red-hook-enamel",
      art: "pin",
      artBg: "#cdbfd8",
      what: "A hard-enamel pin shaped like a classic yellow cab, with a rubber clutch back.",
      why: "A small surprise with a bright color that anyone can spot on a jacket or bag."
    },
    {
      id: "pocket-city-guide",
      name: "The Marlowby NYC Pocket Guide",
      category: "City guide",
      maker: null,
      makerLabel: "Written by the Marlowby editors",
      art: "guide",
      artBg: "#e7b7b0",
      what: "A folded printed guide with eat, walk, ride and browse prompts for exploring the featured city.",
      why: "Every edition ends with a guide so the box becomes a reason to explore, not just a delivery."
    }
  ];

  var PLANS = [
    { id: "monthly", name: "Monthly", total: 30, months: 1, perMonth: 30, blurb: "One edition at a time, billed monthly.", highlight: "" },
    { id: "three-month", name: "3-Month", total: 84, months: 3, perMonth: 28, blurb: "Three editions in a row, paid up front. Saves $6 over monthly.", highlight: "" },
    { id: "six-month", name: "6-Month", total: 162, months: 6, perMonth: 27, blurb: "Six editions in a row, paid up front. Saves $18 over monthly.", highlight: "Lowest price per box" }
  ];

  // Promo codes the checkout accepts. Codes are matched case-insensitively.
  // LLAMADRAMA is what Marlo hands over on the homepage when you poke him too much.
  var PROMOS = [
    { code: "LLAMADRAMA", percent: 15, label: "15% off your first payment", source: "Marlo, after one poke too many" }
  ];
  var EDITION = {
    label: "Edition 01",
    cityId: "nyc",
    title: "New York City",
    blurb: "Six pieces, one shared city story. Every subscriber receives the same featured city each month."
  };

  function byId(list, id) {
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) { return list[i]; }
    }
    return null;
  }

  global.Marlowby = global.Marlowby || {};
  global.Marlowby.data = {
    photos: PHOTOS,
    cities: CITIES,
    makers: MAKERS,
    items: ITEMS,
    plans: PLANS,
    promos: PROMOS,
    edition: EDITION,
    city: function (id) { return byId(CITIES, id); },
    maker: function (id) { return byId(MAKERS, id); },
    plan: function (id) { return byId(PLANS, id); },
    promo: function (code) {
      var c = String(code || "").trim().toUpperCase();
      for (var i = 0; i < PROMOS.length; i++) { if (PROMOS[i].code === c) { return PROMOS[i]; } }
      return null;
    }
  };
})(window);
