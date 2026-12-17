/* =====================================================================
   WINJO DIGITAL — INDEPENDENT RESTAURANT & GASTROPUB TEMPLATE
   site-config.js  ·  THE ONLY FILE YOU NEED TO EDIT FOR A NEW CLIENT
   ---------------------------------------------------------------------
   Change the values below, save, and refresh the page.
   Colours are applied as CSS variables automatically.
   Set any feature flag to false to hide that section.
   NOTE: everything here is EXAMPLE / TEMPLATE data.
   ===================================================================== */

window.SITE_CONFIG = {
  /* ---------- Template notice ---------- */
  templateNotice: {
    show: true,
    text: "WINJO Digital Template Preview — all business details, menus, prices and reviews on this page are example data."
  },

  /* ---------- Business details ---------- */
  business: {
    name: "The Harbour Kitchen & Grill",
    shortName: "Harbour Kitchen",
    tagline: "Seasonal British cooking, wood-fired grills and a proper Sunday roast on the Lytham seafront.",
    legalName: "The Harbour Kitchen & Grill (Example)",
    category: "Independent Restaurant & Gastropub",
    cuisine: ["British", "Gastropub", "Seafood"],
    priceRange: "££",
    region: "Lytham & Fylde Coast",
    street: "1 Example Quay",
    locality: "Lytham St Annes",
    county: "Lancashire",
    postcode: "FY8 1AA",
    phone: "01253 496010",          // display format
    phoneDial: "+441253496010",    // tel: link format
    whatsapp: "07700 900110",      // display format
    whatsappIntl: "447700900110",  // wa.me format (44 + number without leading 0)
    email: "hello@example.com",
    instagram: "https://www.instagram.com/",
    facebook: "https://www.facebook.com/",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lytham+St+Annes+seafront",
    siteUrl: "https://template-restaurant-nu.vercel.app"
  },

  /* ---------- Brand colours & fonts (applied as CSS variables) ---------- */
  theme: {
    ink: "#1E1210",        // warm bistro burgundy-espresso
    cream: "#FAF6F0",      // aged parchment cream
    copper: "#B85D3B",     // burnished copper
    fontHeading: "'Playfair Display', Georgia, 'Times New Roman', serif",
    fontBody: "'DM Sans', system-ui, -apple-system, 'Segoe UI', sans-serif"
  },

  /* ---------- Feature switches ---------- */
  features: {
    menu: true,
    booking: true,
    whatsappBooking: true,
    highlights: true,       // Private dining & Sunday roast
    hoursLocation: true,
    reviews: true,
    faq: true,
    stickyMobileBar: true
  },

  /* ---------- Opening hours ----------
     24h "HH:MM". Use null for a closed day.
     day index: 0 = Sunday ... 6 = Saturday                                */
  hours: [
    { day: "Sunday",    open: "12:00", close: "20:00", kitchen: "Kitchen 12:00–19:00" },
    { day: "Monday",    open: null,   close: null,     kitchen: "Closed" },
    { day: "Tuesday",   open: "12:00", close: "21:30", kitchen: "Kitchen 12:00–15:00 & 17:30–21:00" },
    { day: "Wednesday", open: "12:00", close: "21:30", kitchen: "Kitchen 12:00–15:00 & 17:30–21:00" },
    { day: "Thursday",  open: "12:00", close: "22:00", kitchen: "Kitchen 12:00–15:00 & 17:30–21:30" },
    { day: "Friday",    open: "12:00", close: "23:00", kitchen: "Kitchen 12:00–15:00 & 17:30–21:30" },
    { day: "Saturday",  open: "11:00", close: "23:00", kitchen: "Kitchen 12:00–21:30" }
  ],

  /* ---------- Hero ---------- */
  hero: {
    eyebrow: "Independent kitchen & gastropub · Lytham seafront",
    headline: "Beautiful flaws,",          // optional — leave blank if not used
    headlineMain: "Properly cooked.",
    headlineAlt: false,
    title: "Seasonal plates, open fire, and a table by the harbour.",
    subtitle: "Locally landed fish, dry-aged steaks from the grill and a Sunday roast worth planning your week around. Walk-ins welcome at the bar; tables book up fast at weekends.",
    primaryCta: "Book a Table",
    secondaryCta: "View Menu",
    image: { src: "/assets/images/plated-dish.jpg", alt: "A plated starter with wine glasses on a candlelit restaurant table" },
    stats: [
      { value: "4.8★", label: "Example guest rating" },
      { value: "Daily", label: "Changing specials board" },
      { value: "Local", label: "Fylde & Lancashire produce" }
    ]
  },

  /* ---------- Menu ---------- */
  menu: {
    heading: "Our Menu",
    intro: "Menus change with the seasons and the catch. Please tell us about any allergies when you book or order — our team will happily guide you.",
    dietaryFilters: [
      { id: "all", label: "All" },
      { id: "V",   label: "Vegetarian", short: "V" },
      { id: "VG",  label: "Vegan", short: "VG" },
      { id: "GF",  label: "Gluten-Free", short: "GF" }
    ],
    categories: [
      {
        id: "starters", label: "Starters",
        items: [
          { name: "Lytham Bay prawns", desc: "Chilli, garlic, lemon butter, grilled sourdough", price: "£9.50", tags: [] },
          { name: "Heritage beetroot & goat's cheese", desc: "Candied walnuts, honey, watercress", price: "£8.00", tags: ["V", "GF"] },
          { name: "Crispy salt & pepper squid", desc: "Lime & coriander mayo", price: "£8.50", tags: [] },
          { name: "Wild mushroom arancini", desc: "Truffle aioli, aged parmesan", price: "£7.50", tags: ["V"] },
          { name: "Smoked carrot & harissa hummus", desc: "Seeded crackers, pickled shallots, herb oil", price: "£7.00", tags: ["VG"] },
          { name: "Chicken liver parfait", desc: "Red onion chutney, toasted brioche", price: "£8.50", tags: [] }
        ]
      },
      {
        id: "mains", label: "Mains",
        items: [
          { name: "Dry-aged ribeye 10oz", desc: "Bone marrow butter, triple-cooked chips, watercress", price: "£29.00", tags: ["GF"] },
          { name: "Whole grilled sea bream", desc: "Samphire, new potatoes, salsa verde", price: "£22.50", tags: ["GF"] },
          { name: "Harbour fish & chips", desc: "Beer-battered haddock, mushy peas, tartare sauce", price: "£17.50", tags: [] },
          { name: "Slow-braised lamb shoulder", desc: "Fondant potato, rosemary jus, seasonal greens", price: "£21.00", tags: ["GF"] },
          { name: "Roasted cauliflower steak", desc: "Chickpea & tahini purée, pomegranate, toasted almonds", price: "£16.00", tags: ["VG", "GF"] },
          { name: "Wild mushroom & spinach risotto", desc: "Aged parmesan, crispy sage", price: "£15.50", tags: ["V", "GF"] },
          { name: "Harbour burger", desc: "Dry-aged beef, smoked cheddar, bacon jam, skin-on fries", price: "£16.50", tags: [] },
          { name: "Pan-fried chicken supreme", desc: "Crushed Charlotte potatoes, tarragon cream", price: "£18.50", tags: ["GF"] }
        ]
      },
      {
        id: "sunday", label: "Sunday Roast",
        note: "Served Sundays 12:00–19:00. Booking recommended.",
        items: [
          { name: "Roast sirloin of beef", desc: "Yorkshire pudding, roast potatoes, seasonal veg, rich gravy", price: "£19.50", tags: [] },
          { name: "Roast leg of lamb", desc: "Mint sauce, Yorkshire pudding, all the trimmings", price: "£19.00", tags: [] },
          { name: "Herb-roast chicken", desc: "Sage & onion stuffing, pigs in blankets", price: "£17.50", tags: [] },
          { name: "Nut roast Wellington", desc: "Chestnut & mushroom filling, vegan gravy, roast veg", price: "£16.00", tags: ["VG"] },
          { name: "Sharing roast board for two", desc: "Beef, lamb and chicken with all the trimmings", price: "£39.00", tags: [] }
        ]
      },
      {
        id: "desserts", label: "Desserts",
        items: [
          { name: "Sticky toffee pudding", desc: "Butterscotch sauce, clotted cream", price: "£7.50", tags: ["V"] },
          { name: "Dark chocolate & salted caramel tart", desc: "Cocoa nib, crème fraîche", price: "£7.50", tags: ["V"] },
          { name: "Lemon posset", desc: "Shortbread crumb, fresh raspberries", price: "£7.00", tags: ["V", "GF"] },
          { name: "Roasted plum & almond crumble", desc: "Oat crumble, coconut ice cream", price: "£7.00", tags: ["VG"] },
          { name: "British cheese board", desc: "Lancashire, mature cheddar, quince, oatcakes", price: "£10.50", tags: ["V"] }
        ]
      },
      {
        id: "drinks", label: "Drinks",
        items: [
          { name: "House red, white or rosé", desc: "175ml glass · bottle £24", price: "£6.50", tags: ["VG", "GF"] },
          { name: "Fylde Coast craft pale ale", desc: "Locally brewed, pint", price: "£5.80", tags: ["VG"] },
          { name: "Harbour gin & tonic", desc: "House gin, Fever-Tree tonic, botanicals", price: "£8.50", tags: ["VG", "GF"] },
          { name: "Espresso martini", desc: "Vodka, coffee liqueur, fresh espresso", price: "£9.50", tags: ["VG", "GF"] },
          { name: "Seedlip Garden & tonic", desc: "Alcohol-free spirit, cucumber", price: "£6.50", tags: ["VG", "GF"] },
          { name: "Freshly squeezed juices & sodas", desc: "Orange, apple, elderflower", price: "£3.80", tags: ["VG", "GF"] }
        ]
      }
    ]
  },

  /* ---------- Table reservation widget ---------- */
  booking: {
    heading: "Book a Table",
    intro: "Tell us about your visit and we'll confirm your table. This demo shows a confirmation on screen — nothing is sent anywhere.",
    minGuests: 1,
    maxGuests: 12,
    largeGroupNote: "For parties larger than 12, please call us or ask about private dining.",
    maxDaysAhead: 90,
    sittings: [
      { id: "lunch", label: "Lunch", times: ["12:00", "12:30", "13:00", "13:30", "14:00"] },
      { id: "early", label: "Early Evening", times: ["17:00", "17:30", "18:00"] },
      { id: "dinner", label: "Dinner", times: ["18:30", "19:00", "19:30", "20:00", "20:30"] }
    ],
    occasions: ["No special occasion", "Birthday", "Anniversary", "Date night", "Celebration", "Business meal", "Sunday roast"]
  },

  /* ---------- Highlights: private dining & Sunday roast ---------- */
  highlights: [
    {
      id: "sunday-roast",
      eyebrow: "Every Sunday",
      title: "The Sunday Roast",
      text: "Slow-roasted joints carved to order, towering Yorkshires and gravy made the old-fashioned way. Families, friends and dogs by the fire — book ahead for the best tables.",
      points: ["Served 12:00–19:00", "Vegan Wellington available", "Kids' roast portions"],
      cta: "Book Sunday Lunch",
      ctaTarget: "#book",
      image: { src: "/assets/images/sunday-roast.jpg", alt: "Sunday roast beef with Yorkshire pudding, roast potatoes, parsnips and gravy" }
    },
    {
      id: "private-dining",
      eyebrow: "Celebrations & groups",
      title: "Private Dining",
      text: "Our upstairs Harbour Room seats up to 30 guests for birthdays, wakes, work dinners and festive parties, with set menus and a dedicated host.",
      points: ["Up to 30 guests", "Bespoke set menus", "Own sound system & screen"],
      cta: "Enquire About Private Dining",
      ctaTarget: "#book",
      image: { src: "/assets/images/dining-room.jpg", alt: "Warmly lit restaurant dining room with laid tables" }
    }
  ],

  /* ---------- Location card extras ---------- */
  location: {
    heading: "Opening Hours & Find Us",
    image: { src: "/assets/images/cocktails.jpg", alt: "Three colourful cocktails lined up on a wooden bar" },
    parking: "Pay & display car park a short walk away; free on-street parking after 6pm (example).",
    access: "Step-free entrance, accessible WC and a dog-friendly bar area (example)."
  },

  /* ---------- Reviews (example data) ---------- */
  reviews: {
    heading: "What Our Guests Say",
    sourceNote: "Example reviews for template purposes only.",
    items: [
      { name: "Sarah M.", town: "Lytham", rating: 5, text: "Best Sunday roast on the Fylde. The beef was perfectly pink and the Yorkshires were huge. Booking online took seconds." },
      { name: "James & Priya", town: "St Annes", rating: 5, text: "Celebrated our anniversary in the Harbour Room. Beautiful food, attentive staff and they handled my gluten-free menu brilliantly." },
      { name: "Tom W.", town: "Blackpool", rating: 5, text: "The ribeye off the grill was outstanding and the craft beer list is spot on. Relaxed, warm atmosphere — we'll be back." }
    ]
  },

  /* ---------- FAQ ---------- */
  faq: {
    heading: "Common Questions",
    items: [
      { q: "Is there parking nearby?", a: "Yes. There is a pay & display car park a short walk from the restaurant, and on-street parking is free after 6pm. (Example answer — update for your venue.)" },
      { q: "Are dogs welcome?", a: "Well-behaved dogs are welcome in our bar area and on the terrace. Please let us know when booking if you're bringing a dog." },
      { q: "Can you cater for allergies and dietary requirements?", a: "Absolutely. We offer vegetarian, vegan and gluten-free options, and our team can talk you through allergens for every dish. Please tell us about any allergies when booking and again when ordering." },
      { q: "Do you take group bookings?", a: "Yes. Tables of up to 12 can be booked through our reservation form. For larger groups or private dining for up to 30 guests, please call us." },
      { q: "Do I need to book for Sunday roast?", a: "Booking is recommended for Sundays as our roast sittings fill up quickly, especially for larger tables." },
      { q: "Is there step-free access?", a: "Yes, the entrance is step-free and we have an accessible WC on the ground floor. (Example answer.)" }
    ]
  },

  /* ---------- Footer ---------- */
  footer: {
    photoCredits: "Example photos: Unsplash (Unsplash License); Sunday roast by Acabashi via Wikimedia Commons (CC BY-SA 4.0).",
    credit: "Website template by WINJO Digital",
    creditUrl: "https://winjodigital.co.uk"
  }
};
