/*
 * iranga-home-card
 * A custom Lovelace card. Single file, no build step, no dependencies.
 *
 * Install:
 *   1. Copy to /config/www/iranga-home-card.js
 *   2. Settings > Dashboards > (top right) > Resources > + Add resource
 *        URL:  /local/iranga-home-card.js?v=1
 *        Type: JavaScript module
 *   3. In your dashboard raw editor, add a card:
 *        - type: custom:iranga-home-card
 *
 * Everything below is yours to edit. Colours live in the CSS block.
 */

const ENTITIES = {
  people: [
    { id: "person.iranga_fernando", name: "Iranga" },
    { id: "person.wife_home_president", name: "Mayodhya" },
  ],
  weather: "weather.forecast_home",
  lights: [
    { id: "light.conecto_s_led_a60_e27_2pk_806lm_wrgb_6", name: "Window Lamp" },
    { id: "light.conecto_s_led_a60_e27_2pk_806lm_wrgb_5", name: "Living Area" },
    { id: "light.dining", name: "Coffee Area" },
    { id: "light.entrance_lampa", name: "Entrance" },
    { id: "light.bed_room", name: "Bedroom" },
    { id: "light.living_room_floor_lampa", name: "Floor Lamp" },
    { id: "light.conecto_led_strip_rgb_3m_wifi", name: "LED Strip" },
  ],
  // Only these get colour swatches on the grid tiles. Override with
  // `colour: [...]` in the card config.
  colour: [
    "light.conecto_s_led_a60_e27_2pk_806lm_wrgb_6", // Window Lamp
    "light.conecto_led_strip_rgb_3m_wifi", // LED Strip
  ],
  doors: [
    { id: "binary_sensor.front_door", name: "Front Door" },
    { id: "binary_sensor.balcony_door", name: "Balcony Door" },
  ],
  modes: [
    { id: "input_boolean.cinema_mode", name: "Cinema" },
    { id: "input_boolean.away_mode", name: "Away" },
  ],
  scripts: {
    allOn: "script.all_lights_on",
    allOff: "script.all_lights_off",
  },
  // Plain on/off things - each gets its own toggle card
  // (see SWATCHES / WHITES below for the colour presets)
  // The humidifier gets its own wave gauge rather than a plain tile.
  humidifier: "humidifier.living_room",
  devices: [
    { id: "switch.living_room_beep", name: "Beep", domain: "switch" },
    { id: "light.living_room_display_backlight", name: "Display", domain: "light" },
  ],
  media: "media_player.living_room_living_room",

  // Music Assistant player the mood buttons play to
  massPlayer: "media_player.living_room_2",
  moods: [
    { name: "Morning Vibe", id: "Morning Vibe", c: "#f0a52c" },
    { name: "After Work", id: "After Work", c: "#2ec4a6" },
    { name: "Friday", id: "Friday", c: "#ef5a9a" },
    { name: "Party", id: "Party", c: "#a97bf0" },
    { name: "80s & 90s", id: "80s 90s", c: "#54a9ef" },
    { name: "Sinhala", id: "Sinhala", c: "#5bd47e" },
    { name: "Sinhala Christmas", id: "Sinhala Christmas", c: "#e0474c" },
    { name: "English Christmas", id: "English Christmas", c: "#2f9e6b" },
    { name: "Party Sinhala", id: "Party Sinhala", c: "#ff7ab8" },
    { name: "Acoustic Sinhala", id: "Acoustic Sinhala", c: "#c9a227" },
    { name: "Geethika", id: "Sinhala Geethika", c: "#7f8cff" },
    { name: "Mount Zion", id: "Mount Zion Sinhala", c: "#56c8d8" },
  ],
  // ---- listening profiles ----
  // A whole room's sound in one press: tone, loudness, night sound, speech
  // enhancement, and a volume where that makes sense. Anything a profile
  // leaves out is left alone, so a speaker without night sound simply skips
  // that line rather than failing.
  //
  //   bass / treble               -10..10, the Sonos range
  //   loudness / night / speech   true or false
  //   vol                         0..1, only where a profile sets it
  //
  // Edit the numbers to taste. They apply to every room the card can see
  // tone controls for.
  profiles: [
    {
      key: "music",
      name: "Music",
      c: "#4fb286",
      why: "Balanced, a little lift at both ends",
      set: { bass: 1, treble: 1, loudness: true, night: false, speech: false },
    },
    {
      key: "movie",
      name: "Movie",
      c: "#5a8fd6",
      why: "Weight underneath, dialogue clear",
      set: { bass: 3, treble: 1, loudness: true, night: false, speech: true },
    },
    {
      key: "speech",
      name: "Speech",
      c: "#c9a227",
      why: "For news and podcasts",
      set: { bass: -2, treble: 2, loudness: false, night: false, speech: true },
    },
    {
      key: "party",
      name: "Party",
      c: "#e0734a",
      why: "Bass up, nothing held back",
      set: { bass: 5, treble: 2, loudness: true, night: false, speech: false },
    },
    {
      key: "night",
      name: "Night",
      c: "#8b6ad6",
      why: "Quiet and even, no thump through the wall",
      // the only profile that touches volume, and only ever downwards
      set: { bass: -3, treble: 0, loudness: false, night: true, speech: false, vol: 0.22 },
    },
    {
      key: "flat",
      name: "Flat",
      c: "#9aa0a6",
      why: "Everything back to zero",
      set: { bass: 0, treble: 0, loudness: false, night: false, speech: false },
    },
  ],

  // ---- albums ----
  // Shelves of records. Each tile is searched by name when you press it, so
  // nothing has to exist in a playlist first - if Spotify has it, it plays.
  //
  //   { t: "Arrival", a: "ABBA" }   an album: plays that record, in order
  //   { a: "Nanda Malini", artist: true }   an artist: plays their music
  //
  // Artists are there for Sinhala, where Spotify mostly carries singles
  // rather than albums, so asking for a record by name often finds nothing.
  //
  // To change a shelf, edit the list. To add one, copy a group and give it
  // a name - the tabs are drawn from whatever is here.
  albums: [
    {
      key: "english",
      name: "English",
      c: "#5a8fd6",
      items: [
        { t: "Arrival", a: "ABBA" },
        { t: "ABBA Gold: Greatest Hits", a: "ABBA", short: "ABBA Gold" },
        { t: "Super Trouper", a: "ABBA" },
        { t: "Voulez-Vous", a: "ABBA" },
        { t: "The Album", a: "ABBA" },
        { t: "Waterloo", a: "ABBA" },
        { t: "Rumours", a: "Fleetwood Mac" },
        { t: "Thriller", a: "Michael Jackson" },
        { t: "Bad", a: "Michael Jackson" },
        { t: "Off the Wall", a: "Michael Jackson" },
        { t: "Greatest Hits", a: "Queen" },
        { t: "A Night at the Opera", a: "Queen" },
        { t: "Hotel California", a: "Eagles" },
        { t: "Their Greatest Hits 1971-1975", a: "Eagles", short: "Eagles Greatest Hits" },
        { t: "The Dark Side of the Moon", a: "Pink Floyd", short: "Dark Side of the Moon" },
        { t: "The Wall", a: "Pink Floyd" },
        { t: "Abbey Road", a: "The Beatles" },
        { t: "Sgt. Pepper's Lonely Hearts Club Band", a: "The Beatles", short: "Sgt. Pepper's" },
        { t: "1", a: "The Beatles", short: "The Beatles 1" },
        { t: "Legend", a: "Bob Marley & The Wailers" },
        { t: "Exodus", a: "Bob Marley & The Wailers" },
        { t: "Bridge Over Troubled Water", a: "Simon & Garfunkel" },
        { t: "Back in Black", a: "AC/DC" },
        { t: "Born in the U.S.A.", a: "Bruce Springsteen" },
        { t: "Saturday Night Fever", a: "Bee Gees" },
        { t: "The Bodyguard", a: "Whitney Houston" },
        { t: "Whitney Houston", a: "Whitney Houston", short: "Whitney Houston" },
        { t: "Brothers in Arms", a: "Dire Straits" },
        { t: "Tapestry", a: "Carole King" },
        { t: "Goodbye Yellow Brick Road", a: "Elton John" },
        { t: "Diamonds", a: "Elton John", short: "Elton John: Diamonds" },
        { t: "No Jacket Required", a: "Phil Collins" },
        { t: "Graceland", a: "Paul Simon" },
        { t: "Supernatural", a: "Santana" },
        { t: "Look Sharp!", a: "Roxette" },
        { t: "The Magic of Boney M.", a: "Boney M.", short: "The Magic of Boney M." },
        { t: "Back to Black", a: "Amy Winehouse" },
        { t: "A Rush of Blood to the Head", a: "Coldplay" },
        { t: "Parachutes", a: "Coldplay" },
        { t: "21", a: "Adele" },
        { t: "25", a: "Adele" },
        { t: "30", a: "Adele" },
        { t: "Divide", a: "Ed Sheeran" },
        { t: "Multiply", a: "Ed Sheeran" },
        { t: "1989", a: "Taylor Swift" },
        { t: "Folklore", a: "Taylor Swift" },
      ],
    },
    {
      key: "nineties",
      name: "90s",
      c: "#b065d8",
      items: [
        { t: "(What's the Story) Morning Glory?", a: "Oasis", short: "Morning Glory" },
        { t: "Definitely Maybe", a: "Oasis" },
        { t: "Spice", a: "Spice Girls" },
        { t: "Spiceworld", a: "Spice Girls" },
        { t: "Millennium", a: "Backstreet Boys" },
        { t: "Backstreet's Back", a: "Backstreet Boys" },
        { t: "Falling into You", a: "Celine Dion" },
        { t: "Let's Talk About Love", a: "Celine Dion" },
        { t: "Come On Over", a: "Shania Twain" },
        { t: "Jagged Little Pill", a: "Alanis Morissette" },
        { t: "The Miseducation of Lauryn Hill", a: "Lauryn Hill", short: "Miseducation" },
        { t: "The Score", a: "Fugees" },
        { t: "CrazySexyCool", a: "TLC" },
        { t: "FanMail", a: "TLC" },
        { t: "Ray of Light", a: "Madonna" },
        { t: "The Immaculate Collection", a: "Madonna", short: "Immaculate Collection" },
        { t: "Talk on Corners", a: "The Corrs" },
        { t: "Forgiven, Not Forgotten", a: "The Corrs" },
        { t: "Travelling Without Moving", a: "Jamiroquai" },
        { t: "...Baby One More Time", a: "Britney Spears", short: "Baby One More Time" },
        { t: "Life Thru a Lens", a: "Robbie Williams" },
        { t: "I've Been Expecting You", a: "Robbie Williams" },
        { t: "The Sign", a: "Ace of Base" },
        { t: "Happy Nation", a: "Ace of Base" },
        { t: "Aquarium", a: "Aqua" },
        { t: "Crash! Boom! Bang!", a: "Roxette" },
        { t: "Dangerous", a: "Michael Jackson" },
        { t: "HIStory", a: "Michael Jackson" },
        { t: "Cross Road", a: "Bon Jovi" },
        { t: "Stars", a: "Simply Red" },
        { t: "Tragic Kingdom", a: "No Doubt" },
        { t: "Nevermind", a: "Nirvana" },
        { t: "In Utero", a: "Nirvana" },
        { t: "MTV Unplugged in New York", a: "Nirvana", short: "Unplugged in New York" },
        { t: "OK Computer", a: "Radiohead" },
        { t: "The Bends", a: "Radiohead" },
        { t: "Automatic for the People", a: "R.E.M." },
        { t: "Dookie", a: "Green Day" },
        { t: "Ten", a: "Pearl Jam" },
        { t: "Mezzanine", a: "Massive Attack" },
        { t: "Blue Lines", a: "Massive Attack" },
        { t: "Grace", a: "Jeff Buckley" },
        { t: "Enema of the State", a: "blink-182" },
      ],
    },
    {
      key: "sinhala",
      name: "Sinhala",
      c: "#4fb286",
      items: [
        { a: "Sunil Edirisinghe", artist: true },
        { a: "W. D. Amaradeva", artist: true },
        { a: "Nanda Malini", artist: true },
        { a: "Victor Ratnayake", artist: true },
        { a: "Clarence Wijewardena", artist: true },
        { a: "Milton Mallawarachchi", artist: true },
        { a: "Gunadasa Kapuge", artist: true },
        { a: "Edward Jayakody", artist: true },
        { a: "Neela Wickramasinghe", artist: true },
        { a: "Rookantha Gunathilake", artist: true },
        { a: "Chandralekha Perera", artist: true },
        { a: "Amal Perera", artist: true },
        { a: "Sunil Perera", artist: true },
        { a: "Bathiya and Santhush", artist: true },
        { a: "Infinity", artist: true },
        { a: "Marians", artist: true },
        { a: "Daddy", artist: true },
        { a: "Centigradz", artist: true },
        { a: "Wayo", artist: true },
        { a: "Iraj", artist: true },
        { a: "Umaria Sinhawansa", artist: true },
        { a: "Ashanthi", artist: true },
        { a: "Kasun Kalhara", artist: true },
        { a: "Sanuka Wickramasinghe", artist: true },
        { a: "Ridma Weerawardena", artist: true },
        { a: "Dinesh Gamage", artist: true },
        { a: "Raini Charuka", artist: true },
        { a: "Lahiru Perera", artist: true },
        { a: "Supun Perera", artist: true },
        { a: "Yohani", artist: true },
        { a: "Mihindu Ariyaratne", artist: true },
        { a: "Shan Putha", artist: true },
      ],
    },
    {
      key: "hindi",
      name: "Hindi",
      c: "#e0734a",
      items: [
        { t: "Dil Se..", a: "A. R. Rahman" },
        { t: "Rockstar", a: "A. R. Rahman" },
        { t: "Lagaan", a: "A. R. Rahman" },
        { t: "Taal", a: "A. R. Rahman" },
        { t: "Rangeela", a: "A. R. Rahman" },
        { t: "Swades", a: "A. R. Rahman" },
        { t: "Jodhaa Akbar", a: "A. R. Rahman" },
        { t: "Guru", a: "A. R. Rahman" },
        { t: "Delhi-6", a: "A. R. Rahman" },
        { t: "Highway", a: "A. R. Rahman" },
        { t: "Tamasha", a: "A. R. Rahman" },
        { t: "Yeh Jawaani Hai Deewani", a: "Pritam" },
        { t: "Jab We Met", a: "Pritam" },
        { t: "Barfi!", a: "Pritam" },
        { t: "Ae Dil Hai Mushkil", a: "Pritam" },
        { t: "Love Aaj Kal", a: "Pritam" },
        { t: "Jagga Jasoos", a: "Pritam" },
        { t: "Brahmastra", a: "Pritam" },
        { t: "Kal Ho Naa Ho", a: "Shankar-Ehsaan-Loy" },
        { t: "Kabhi Alvida Naa Kehna", a: "Shankar-Ehsaan-Loy", short: "Kabhi Alvida Naa Kehna" },
        { t: "Dil Chahta Hai", a: "Shankar-Ehsaan-Loy" },
        { t: "Rock On!!", a: "Shankar-Ehsaan-Loy" },
        { t: "Zindagi Na Milegi Dobara", a: "Shankar-Ehsaan-Loy", short: "Zindagi Na Milegi Dobara" },
        { t: "Kabhi Khushi Kabhie Gham", a: "Jatin-Lalit", short: "K3G" },
        { t: "Dilwale Dulhania Le Jayenge", a: "Jatin-Lalit", short: "DDLJ" },
        { t: "Kuch Kuch Hota Hai", a: "Jatin-Lalit" },
        { t: "Fanaa", a: "Jatin-Lalit" },
        { t: "Om Shanti Om", a: "Vishal-Shekhar" },
        { t: "Student of the Year", a: "Vishal-Shekhar" },
        { t: "Aashiqui 2", a: "Mithoon" },
        { t: "Dev.D", a: "Amit Trivedi" },
        { t: "Queen", a: "Amit Trivedi" },
        { t: "Bajirao Mastani", a: "Sanjay Leela Bhansali" },
        { t: "Padmaavat", a: "Sanjay Leela Bhansali" },
        { t: "Goliyon Ki Raasleela Ram-Leela", a: "Sanjay Leela Bhansali", short: "Ram-Leela" },
        { t: "Devdas", a: "Ismail Darbar" },
        { t: "Hum Dil De Chuke Sanam", a: "Ismail Darbar" },
        { t: "Veer-Zaara", a: "Madan Mohan" },
        { t: "Mohabbatein", a: "Jatin-Lalit" },
        { t: "Taare Zameen Par", a: "Shankar-Ehsaan-Loy" },
        { t: "3 Idiots", a: "Shantanu Moitra" },
        { t: "Kabir Singh", a: "Mithoon" },
        { t: "Gully Boy", a: "Various Artists" },
      ],
    },
    {
      key: "xmas",
      name: "Christmas",
      c: "#d1443f",
      items: [
        { t: "Merry Christmas", a: "Mariah Carey" },
        { t: "Christmas", a: "Michael Bublé" },
        { t: "A Christmas Gift for You from Phil Spector", a: "Phil Spector", short: "A Christmas Gift for You" },
        { t: "Elvis' Christmas Album", a: "Elvis Presley" },
        { t: "White Christmas", a: "Bing Crosby" },
        { t: "The Christmas Song", a: "Nat King Cole" },
        { t: "Noël", a: "Josh Groban" },
        { t: "These Are Special Times", a: "Celine Dion" },
        { t: "Wrapped in Red", a: "Kelly Clarkson" },
        { t: "A Christmas Album", a: "Barbra Streisand" },
        { t: "When My Heart Finds Christmas", a: "Harry Connick Jr." },
        { t: "Home for Christmas", a: "*NSYNC" },
        { t: "Christmas Eve and Other Stories", a: "Trans-Siberian Orchestra", short: "Christmas Eve & Other Stories" },
        { t: "Christmas with the Rat Pack", a: "Frank Sinatra", short: "Christmas with the Rat Pack" },
        { t: "Snowed In", a: "Hanson" },
        { t: "Everyday Is Christmas", a: "Sia" },
      ],
    },
  ],
  // Sveriges Radio is a built-in Music Assistant provider - these are the
  // channel names it exposes, searched by name, no stream URLs needed.
  radio: [
    { name: "P1", sub: "News & talk", id: "P1", c: "#e8734a" },
    { name: "P2", sub: "Classical", id: "P2", c: "#6fa8dc" },
    { name: "P3", sub: "Pop", id: "P3", c: "#d6467f" },
    { name: "P4 Uppland", sub: "Local", id: "P4 Uppland", c: "#4fb286" },
    { name: "P4 Stockholm", sub: "Local", id: "P4 Stockholm", c: "#3d8fc4" },
    { name: "Radio Sweden", sub: "English", id: "Radio Sweden", c: "#c9a227" },
  ],
  prayer: "Jesus Prayer (English) Patrick Lenk",
  guest: "input_boolean.guest_mode",
  // Monthly budget. Every figure lives in an input_number helper so it is
  // the same on your phone, the tablet and the wall, and survives a
  // restart. The budget.yaml package creates all of them.
  budget: {
    currency: "kr",
    income: [
      { id: "input_number.budget_salary", name: "Salary 1" },
      { id: "input_number.budget_salary_2", name: "Salary 2" },
      { id: "input_number.budget_extra", name: "Other income" },
    ],
    savings: "input_number.budget_savings",
    // `spent` is what has gone out this month; the card adds to it and the
    // package resets it on the 1st. `fixed` means it leaves the account on
    // its own, so it is taken off the top instead of being something to
    // spend day by day. `zone` is where that category gets spent.
    cats: [
      {
        key: "grocery", t: "b_grocery", c: "#4fb286",
        budget: "input_number.budget_grocery",
        spent: "input_number.spent_grocery",
        // Any zone whose name reads like a food shop counts, so a zone
        // added in the Home Assistant interface is picked up on its own
        // whatever entity id it gets. Add a chain here to cover more.
        zoneMatch: "ica|coop|willys|lidl|hemk\u00f6p|hemkop|city gross|citygross|" +
          "math\u00f6rnan|handel|stormarknad|livs|grocery",
      },
      {
        key: "rent", t: "b_rent", c: "#3d8fc4", fixed: true,
        budget: "input_number.budget_rent",
        spent: "input_number.spent_rent",
      },
      {
        key: "transport", t: "b_transport", c: "#c9a227",
        budget: "input_number.budget_transport",
        spent: "input_number.spent_transport",
      },
      {
        key: "eating", t: "b_eating", c: "#e8734a",
        budget: "input_number.budget_eating",
        spent: "input_number.spent_eating",
      },
      {
        key: "subs", t: "b_subs", c: "#8b6ad6", fixed: true,
        budget: "input_number.budget_subs",
        spent: "input_number.spent_subs",
      },
      {
        key: "other", t: "b_other", c: "#9aa0a6",
        budget: "input_number.budget_other",
        spent: "input_number.spent_other",
      },
    ],
    quick: [50, 100, 200, 500],
  },
  // Ambience. `id` is searched by name through whatever Music Assistant
  // providers you have; set `uri` instead to point at an exact MA item.
  ambience: [
    { name: "Rain", sub: "Steady rainfall", id: "Rain Sounds", c: "#5aa9d6" },
    { name: "Thunderstorm", sub: "Rain & thunder", id: "Thunderstorm Rain Sounds", c: "#7f8cff" },
    { name: "Heavy Storm", sub: "Wind & thunder", id: "Heavy Thunderstorm Sounds", c: "#6472c9" },
    { name: "Ocean", sub: "Waves", id: "Ocean Waves Sounds", c: "#2fb6b0" },
    { name: "Fireplace", sub: "Crackling fire", id: "Fireplace Sounds", c: "#e8734a" },
    { name: "White Noise", sub: "For sleep", id: "White Noise", c: "#9aa0a6" },
  ],
};

// Background palettes. Five stops, top of the card to the bottom.
// Minimal QR encoder: byte mode, EC level M, versions 1-10.
// Enough for a WIFI: payload, and it runs entirely in the browser so the
// wifi password never leaves the house.

const QR_CAP = [0, 14, 26, 42, 62, 84, 106, 122, 152, 180, 213]; // byte chars, level M
const QR_EC = [0, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26];       // EC codewords per block
// [group1 blocks, group1 data cw, group2 blocks, group2 data cw]
const QR_BLK = [
  null,
  [1, 16, 0, 0], [1, 28, 0, 0], [1, 44, 0, 0], [2, 32, 0, 0], [2, 43, 0, 0],
  [4, 27, 0, 0], [4, 31, 0, 0], [2, 38, 2, 39], [3, 36, 2, 37], [4, 43, 1, 44],
];
const QR_ALIGN = [
  null, [], [6, 18], [6, 22], [6, 26], [6, 30],
  [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
];
const QR_FMT = [
  0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0,
];
const QR_VER = [
  0, 0, 0, 0, 0, 0, 0,
  0x07c94, 0x085bc, 0x09a99, 0x0a4d3,
];

// --- GF(256) ---
const GEXP = new Uint8Array(512);
const GLOG = new Uint8Array(256);
(function () {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GEXP[i] = x;
    GLOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) GEXP[i] = GEXP[i - 255];
})();
const gmul = (a, b) => (a === 0 || b === 0 ? 0 : GEXP[GLOG[a] + GLOG[b]]);

function rsPoly(n) {
  let p = [1];
  for (let i = 0; i < n; i++) {
    const q = [1, GEXP[i]];
    const r = new Array(p.length + 1).fill(0);
    for (let j = 0; j < p.length; j++) {
      r[j] ^= gmul(p[j], q[0]);
      r[j + 1] ^= gmul(p[j], q[1]);
    }
    p = r;
  }
  return p;
}

function rsEncode(data, ecLen) {
  const gen = rsPoly(ecLen);
  const res = new Array(ecLen).fill(0);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ res[0];
    res.shift();
    res.push(0);
    if (factor !== 0) {
      for (let j = 0; j < ecLen; j++) res[j] ^= gmul(gen[j + 1], factor);
    }
  }
  return res;
}

function utf8(str) {
  const out = [];
  for (const ch of unescape(encodeURIComponent(str))) out.push(ch.charCodeAt(0));
  return out;
}

function qrMatrix(text) {
  const bytes = utf8(text);
  let ver = 0;
  for (let v = 1; v <= 10; v++) {
    if (bytes.length <= QR_CAP[v]) { ver = v; break; }
  }
  if (!ver) return null; // too long for this encoder

  const [g1n, g1d, g2n, g2d] = QR_BLK[ver];
  const ecLen = QR_EC[ver];
  const totalData = g1n * g1d + g2n * g2d;

  // --- bitstream ---
  const bits = [];
  const put = (val, len) => {
    for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
  };
  put(4, 4);                                  // byte mode
  put(bytes.length, ver < 10 ? 8 : 16);
  bytes.forEach((b) => put(b, 8));
  for (let i = 0; i < 4 && bits.length < totalData * 8; i++) bits.push(0);
  while (bits.length % 8) bits.push(0);
  const dataCw = [];
  for (let i = 0; i < bits.length; i += 8) {
    dataCw.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  }
  const PAD = [0xec, 0x11];
  let pi = 0;
  while (dataCw.length < totalData) dataCw.push(PAD[pi++ % 2]);

  // --- blocks + EC ---
  const blocks = [];
  let off = 0;
  for (let i = 0; i < g1n; i++) { blocks.push(dataCw.slice(off, off + g1d)); off += g1d; }
  for (let i = 0; i < g2n; i++) { blocks.push(dataCw.slice(off, off + g2d)); off += g2d; }
  const ecs = blocks.map((b) => rsEncode(b, ecLen));

  const final = [];
  const maxD = Math.max(g1d, g2d);
  for (let i = 0; i < maxD; i++) {
    blocks.forEach((b) => { if (i < b.length) final.push(b[i]); });
  }
  for (let i = 0; i < ecLen; i++) ecs.forEach((e) => final.push(e[i]));

  // --- matrix ---
  const size = ver * 4 + 17;
  const m = Array.from({ length: size }, () => new Array(size).fill(null));
  const res = Array.from({ length: size }, () => new Array(size).fill(false));
  const set = (r, c, v) => { m[r][c] = v; res[r][c] = true; };

  const finder = (r, c) => {
    for (let i = -1; i <= 7; i++) {
      for (let j = -1; j <= 7; j++) {
        const rr = r + i, cc = c + j;
        if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
        const on =
          i >= 0 && i <= 6 && (j === 0 || j === 6) ||
          j >= 0 && j <= 6 && (i === 0 || i === 6) ||
          i >= 2 && i <= 4 && j >= 2 && j <= 4;
        set(rr, cc, on);
      }
    }
  };
  finder(0, 0); finder(0, size - 7); finder(size - 7, 0);

  QR_ALIGN[ver].forEach((r) => {
    QR_ALIGN[ver].forEach((c) => {
      if (res[r][c]) return; // skip the ones overlapping finders
      for (let i = -2; i <= 2; i++) {
        for (let j = -2; j <= 2; j++) {
          set(r + i, c + j, Math.max(Math.abs(i), Math.abs(j)) !== 1);
        }
      }
    });
  });

  for (let i = 8; i < size - 8; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  set(size - 8, 8, true); // dark module

  // reserve format areas
  for (let i = 0; i < 9; i++) {
    if (!res[8][i]) set(8, i, false);
    if (!res[i][8]) set(i, 8, false);
  }
  for (let i = 0; i < 8; i++) {
    if (!res[8][size - 1 - i]) set(8, size - 1 - i, false);
    if (!res[size - 1 - i][8]) set(size - 1 - i, 8, false);
  }
  if (ver >= 7) {
    const vb = QR_VER[ver];
    for (let i = 0; i < 18; i++) {
      const bit = ((vb >> i) & 1) === 1;
      set(Math.floor(i / 3), size - 11 + (i % 3), bit);
      set(size - 11 + (i % 3), Math.floor(i / 3), bit);
    }
  }

  // --- data placement ---
  let bi = 0;
  const dataBits = [];
  final.forEach((b) => { for (let i = 7; i >= 0; i--) dataBits.push((b >> i) & 1); });
  let up = true;
  for (let col = size - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let k = 0; k < size; k++) {
      const row = up ? size - 1 - k : k;
      for (let c = 0; c < 2; c++) {
        const cc = col - c;
        if (res[row][cc]) continue;
        m[row][cc] = bi < dataBits.length ? dataBits[bi++] === 1 : false;
      }
    }
    up = !up;
  }

  // --- masking ---
  const maskFn = [
    (r, c) => (r + c) % 2 === 0,
    (r) => r % 2 === 0,
    (r, c) => c % 3 === 0,
    (r, c) => (r + c) % 3 === 0,
    (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
    (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
    (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
  ];

  const penalty = (g) => {
    let p = 0;
    // rule 1: runs of 5+
    for (let i = 0; i < size; i++) {
      for (const line of [g[i], g.map((row) => row[i])]) {
        let run = 1;
        for (let j = 1; j < size; j++) {
          if (line[j] === line[j - 1]) run++;
          else { if (run >= 5) p += run - 2; run = 1; }
        }
        if (run >= 5) p += run - 2;
      }
    }
    // rule 2: 2x2 blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = g[r][c];
        if (v === g[r][c + 1] && v === g[r + 1][c] && v === g[r + 1][c + 1]) p += 3;
      }
    }
    // rule 3: finder-like patterns
    const pat = [true, false, true, true, true, false, true, false, false, false, false];
    const rpat = pat.slice().reverse();
    const hit = (line, i, pt) => pt.every((v, k) => line[i + k] === v);
    for (let i = 0; i < size; i++) {
      for (const line of [g[i], g.map((row) => row[i])]) {
        for (let j = 0; j + 11 <= size; j++) {
          if (hit(line, j, pat) || hit(line, j, rpat)) p += 40;
        }
      }
    }
    // rule 4: dark ratio
    let dark = 0;
    g.forEach((row) => row.forEach((v) => { if (v) dark++; }));
    const pct = (dark * 100) / (size * size);
    p += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return p;
  };

  let best = null, bestScore = Infinity, bestMask = 0;
  for (let mask = 0; mask < 8; mask++) {
    const g = m.map((row, r) =>
      row.map((v, c) => (res[r][c] ? !!v : !!v !== maskFn[mask](r, c) ? true : false))
    );
    // write format bits for this mask
    const fmt = QR_FMT[mask];
    for (let i = 0; i < 15; i++) {
      const bit = ((fmt >> i) & 1) === 1;
      // vertical copy, down the left of the top-right finder
      if (i < 6) g[i][8] = bit;
      else if (i < 8) g[i + 1][8] = bit;
      else g[size - 15 + i][8] = bit;
      // horizontal copy, along the top from the right edge
      if (i < 8) g[8][size - 1 - i] = bit;
      else if (i === 8) g[8][7] = bit;
      else g[8][14 - i] = bit;
    }
    g[size - 8][8] = true;
    const s = penalty(g);
    if (s < bestScore) { bestScore = s; best = g; bestMask = mask; }
  }
  return { size, grid: best, version: ver, mask: bestMask };
}

function wifiPayload(ssid, password, security) {
  const esc = (s) => String(s).replace(/([\\;,:"])/g, "\\$1");
  const t = (security || "WPA").toUpperCase();
  if (t === "NOPASS" || !password) return `WIFI:T:nopass;S:${esc(ssid)};;`;
  return `WIFI:T:${t};S:${esc(ssid)};P:${esc(password)};H:false;;`;
}

// Colour presets offered to any light that reports RGB support.
// Christmas first, because that is what the strip is going up for.
const SWATCHES = [
  [214, 40, 40],    // christmas red
  [255, 109, 56],   // ember
  [255, 176, 59],   // amber
  [255, 230, 160],  // candle
  [120, 200, 110],  // tree green
  [36, 160, 120],   // pine
  [64, 176, 220],   // ice
  [70, 110, 220],   // deep blue
  [150, 95, 220],   // violet
  [236, 100, 170],  // pink
  [255, 0, 255],    // magenta
];

const WHITES = [
  { name: "Candle", k: 2000, css: "#ffb867" },
  { name: "Warm", k: 2700, css: "#ffd1a1" },
  { name: "Soft", k: 3500, css: "#ffe6c9" },
  { name: "Neutral", k: 4500, css: "#fff5ea" },
  { name: "Cool", k: 6500, css: "#eaf3ff" },
];

// media_player supported_features bits we care about
// A small television for the art tile when the Sonos is on TV audio.
const TV_SVG = `
<svg viewBox="0 0 64 56" aria-hidden="true">
  <defs>
    <linearGradient id="tvg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#8fb4ff"/>
      <stop offset="1" stop-color="#b89bff"/>
    </linearGradient>
    <clipPath id="tvc"><rect x="7" y="6" width="50" height="33" rx="4"/></clipPath>
  </defs>
  <path d="M20 4 L32 13 L44 4" fill="none" stroke="#9fb0d0"
        stroke-width="2.4" stroke-linecap="round"/>
  <rect x="4" y="9" width="56" height="37" rx="6" fill="#1b2336"
        stroke="#49557a" stroke-width="2"/>
  <rect x="7" y="12" width="50" height="31" rx="4" fill="url(#tvg)" opacity=".9"/>
  <g clip-path="url(#tvc)" opacity=".35">
    <rect class="tvscan" x="7" y="12" width="50" height="5" fill="#ffffff"/>
  </g>
  <rect x="18" y="47" width="28" height="3.4" rx="1.7" fill="#49557a"/>
</svg>`;

// Home Assistant's MediaPlayerEntityFeature bits. The card checks these
// before it draws a button, so a control that the speaker cannot do is
// dimmed rather than silently doing nothing when you press it.
const SF = {
  PAUSE: 1,
  SEEK: 2,
  VOLUME_SET: 4,
  VOLUME_MUTE: 8,
  PREV: 16,
  NEXT: 32,
  TURN_ON: 128,
  TURN_OFF: 256,
  PLAY_MEDIA: 512,
  VOLUME_STEP: 1024,
  SOURCE: 2048,
  STOP: 4096,
  PLAY: 16384,
  SHUFFLE: 32768,
  REPEAT: 262144,
  GROUPING: 524288,
};

// ---------- language ----------
// Every word the card draws is here. English is the fallback: a key missing
// from `sv` falls back to the English text rather than showing blank.
const STRINGS = {
  en: {
    lang_en: "EN", lang_sv: "SV",
    outside: "Outside",
    wx_hum: "humidity", wx_wind: "wind",
    g_night: "Good night", g_morning: "Good morning",
    g_afternoon: "Good afternoon", g_evening: "Good evening",
    home: "Home", away: "Away", unavailable: "Unavailable",
    modes: "Modes", lighting: "Lighting", devices: "Devices", status: "Status",
    on: "On", off: "Off", toggle: "Toggle",
    humidity: "Humidity", dry: "Dry", humid: "Humid",
    too_dry: "Too dry", bit_dry: "A little dry", comfortable: "Comfortable",
    bit_humid: "A little humid", too_humid: "Too humid",
    no_reading: "No reading", target: "Target", running: "Running", notrun: "Off",
    door_open: "Open", door_closed: "Closed", door_dead: "No signal",
    nothing_playing: "Nothing playing", now_playing: "Now playing",
    television: "Television", tv_sound: "Sound from the TV",
    vol: "VOL", signal: "SIGNAL", stereo: "STEREO", volume: "VOLUME",
    power: "Power", source: "Source", input: "INPUT", tv: "TV",
    prev: "Previous", playpause: "Play / pause", next: "Next",
    mute: "Mute", unmute: "Unmute", vol_down: "Volume down", vol_up: "Volume up",
    shuffle: "Shuffle", repeat: "Repeat", repeat_one: "Repeat 1",
    repeat_all: "Repeat all", repeat_off: "Repeat off",
    repeat_one_t: "Repeat one track", repeat_all_t: "Repeat the queue",
    not_supported: "This speaker can't do that",
    f_search: "Search", f_playlists: "Playlists", f_radio: "Radio",
    f_ambience: "Ambience", f_night: "Night",
    night_on: "Night Sound on", night_off: "Night Sound off",
    s_place: "Song, artist or album…", s_play: "Play", s_queue: "Queue",
    t_auto: "Auto", t_track: "Track", t_artist: "Artist", t_album: "Album",
    t_playlist: "Playlist", t_radio: "Radio",
    s_playing: "Playing", s_queued: "Queued",
    s_res_track: "Songs", s_res_album: "Albums", s_res_artist: "Artists",
    s_res_playlist: "Playlists", s_res_radio: "Radio",
    s_searching: "Searching…", s_noresults: "No results",
    s_err: "Couldn't search Music Assistant", s_all: "All",
    lyrics: "Lyrics", speakers: "Speakers", join_all: "Join all",
    ungroup: "Ungroup", sound: "Sound", moods: "Moods",
    morning_prayer: "Morning Prayer", stop: "Stop", ambience: "Ambience",
    radio: "Radio", guest: "Guest",
    albums: "Albums", alb_artist: "Artist",
    profiles: "Listening profiles", prof_set: "Set to",
    prof_none: "No speaker with tone controls found",
    alb_looking: "Looking for", alb_playing: "Playing",
    alb_queued: "Queued", alb_none: "Spotify doesn't have",
    guest_on: "Guest mode on", guest_off: "Guest mode off",
    guest_need: "Create an input_boolean called guest_mode to use this.",
    guest_tx_on:
      "Guests can scan the code to open Music Assistant and add songs to the queue.",
    guest_tx_off: "Turn on when you have people over.",
    guest_scan: "Scan to add songs",
    // budget
    budget: "Budget", month_budget: "Monthly budget",
    income: "Income", savings: "Saving target", to_spend: "To spend",
    spent: "Spent", left: "Left", per_day: "a day", today: "today",
    days_left: "days left", day_left: "day left", resets: "resets",
    over: "over budget", fixed: "fixed",
    b_grocery: "Grocery", b_rent: "Rent", b_transport: "Transport",
    b_eating: "Eating out", b_subs: "Subscriptions", b_other: "Other",
    at_shop: "You're at the shop",
    at_named: "You're at",
    at_shop_tx: "Groceries left this month",
    add_spend: "Add", undo: "Undo", custom: "Other…",
    budget_label: "Budget", edit_hint: "Tap a figure to change it",
    no_helpers:
      "No budget helpers found. Add the budget package to Home Assistant " +
      "and these figures will fill in.",
    allowance: "Daily allowance",
    left_to_spend: "left to spend",
    unassigned: "unassigned",
    of: "of",
  },
  sv: {
    lang_en: "EN", lang_sv: "SV",
    outside: "Ute",
    wx_hum: "luftfuktighet", wx_wind: "vind",
    g_night: "God natt", g_morning: "God morgon",
    g_afternoon: "God eftermiddag", g_evening: "God kväll",
    home: "Hemma", away: "Borta", unavailable: "Otillgänglig",
    modes: "Lägen", lighting: "Belysning", devices: "Enheter", status: "Status",
    on: "På", off: "Av", toggle: "Slå av/på",
    humidity: "Luftfuktighet", dry: "Torrt", humid: "Fuktigt",
    too_dry: "För torrt", bit_dry: "Lite torrt", comfortable: "Behagligt",
    bit_humid: "Lite fuktigt", too_humid: "För fuktigt",
    no_reading: "Ingen mätning", target: "Mål", running: "Igång", notrun: "Av",
    door_open: "Öppen", door_closed: "Stängd", door_dead: "Ingen signal",
    nothing_playing: "Inget spelas", now_playing: "Spelas nu",
    television: "TV", tv_sound: "Ljud från TV:n",
    vol: "VOL", signal: "SIGNAL", stereo: "STEREO", volume: "VOLYM",
    power: "Ström", source: "Källa", input: "KÄLLA", tv: "TV",
    prev: "Föregående", playpause: "Spela / pausa", next: "Nästa",
    mute: "Ljud av", unmute: "Ljud på", vol_down: "Sänk volymen",
    vol_up: "Höj volymen",
    shuffle: "Blanda", repeat: "Repetera", repeat_one: "Repetera 1",
    repeat_all: "Repetera alla", repeat_off: "Repetering av",
    repeat_one_t: "Repetera en låt", repeat_all_t: "Repetera kön",
    not_supported: "Den här högtalaren klarar inte det",
    f_search: "Sök", f_playlists: "Spellistor", f_radio: "Radio",
    f_ambience: "Ljudmiljö", f_night: "Natt",
    night_on: "Nattljud på", night_off: "Nattljud av",
    s_place: "Låt, artist eller album…", s_play: "Spela", s_queue: "Köa",
    t_auto: "Auto", t_track: "Låt", t_artist: "Artist", t_album: "Album",
    t_playlist: "Spellista", t_radio: "Radio",
    s_playing: "Spelar", s_queued: "Köad",
    s_res_track: "Låtar", s_res_album: "Album", s_res_artist: "Artister",
    s_res_playlist: "Spellistor", s_res_radio: "Radio",
    s_searching: "Söker…", s_noresults: "Inga träffar",
    s_err: "Kunde inte söka i Music Assistant", s_all: "Alla",
    lyrics: "Sångtext", speakers: "Högtalare", join_all: "Koppla alla",
    ungroup: "Dela upp", sound: "Ljud", moods: "Stämningar",
    morning_prayer: "Morgonbön", stop: "Stopp", ambience: "Ljudmiljö",
    radio: "Radio", guest: "Gäst",
    albums: "Album", alb_artist: "Artist",
    profiles: "Ljudlägen", prof_set: "Ställt på",
    prof_none: "Hittade ingen högtalare med tonkontroller",
    alb_looking: "S\u00f6ker efter", alb_playing: "Spelar",
    alb_queued: "K\u00f6ad", alb_none: "Spotify har inte",
    guest_on: "Gästläge på", guest_off: "Gästläge av",
    guest_need: "Skapa en input_boolean som heter guest_mode för att använda detta.",
    guest_tx_on:
      "Gäster kan skanna koden för att öppna Music Assistant och lägga " +
      "låtar i kön.",
    guest_tx_off: "Slå på när du har folk hemma.",
    guest_scan: "Skanna för att lägga till låtar",
    // budget
    budget: "Budget", month_budget: "Månadsbudget",
    income: "Inkomst", savings: "Sparmål", to_spend: "Att spendera",
    spent: "Spenderat", left: "Kvar", per_day: "per dag", today: "idag",
    days_left: "dagar kvar", day_left: "dag kvar", resets: "nollställs",
    over: "över budget", fixed: "fast",
    b_grocery: "Matvaror", b_rent: "Hyra", b_transport: "Transport",
    b_eating: "Restaurang", b_subs: "Abonnemang", b_other: "Övrigt",
    at_shop: "Du är i butiken",
    at_named: "Du är hos",
    at_shop_tx: "Kvar till matvaror denna månad",
    add_spend: "Lägg till", undo: "Ångra", custom: "Annat…",
    budget_label: "Budget", edit_hint: "Tryck på en siffra för att ändra",
    no_helpers:
      "Inga budgethjälpare hittades. Lägg till budgetpaketet i Home Assistant " +
      "så fylls siffrorna i.",
    allowance: "Dagspeng",
    left_to_spend: "kvar att spendera",
    unassigned: "ej fördelat",
    of: "av",
  },
};

const PALETTES = {
  // the "pro" theme: deep slate, one cool glow, nothing festive
  slate: {
    stops: ["#0a0e15", "#0d121b", "#101722", "#131b27", "#161f2d"],
    glow: ["rgba(110,150,230,.13)", "rgba(226,178,124,.07)"],
    veil: [[10, 14, 21], [16, 23, 34], [22, 31, 45]],
  },
  christmas: {
    stops: ["#2a050b", "#4a0b14", "#701320", "#8e1a28", "#a6212e"],
    glow: ["rgba(244,206,130,.26)", "rgba(40,150,105,.20)"],
    veil: [[61, 8, 16], [143, 22, 34], [184, 36, 47]],
  },
  autumn: {
    stops: ["#3a3c63", "#614e74", "#8d5a68", "#a9624f", "#b76d4c"],
    glow: ["rgba(126,134,214,.45)", "rgba(222,126,84,.45)"],
    veil: [[58, 60, 99], [141, 90, 104], [183, 109, 76]],
  },
  winter: {
    stops: ["#0f1b3d", "#1b2f5c", "#2b4a76", "#3d6b8f", "#4a7fa0"],
    glow: ["rgba(120,180,230,.30)", "rgba(200,230,255,.18)"],
    veil: [[15, 27, 61], [43, 74, 118], [74, 127, 160]],
  },
};

// Music sources, recognised from the start of a Music Assistant uri
// (spotify://track/..., ytmusic://album/...). Anything unknown still gets a
// neutral badge carrying its own name, so a new provider needs no code.
const PROVIDERS = {
  spotify: { n: "Spotify", c: "#1ed760" },
  ytmusic: { n: "YT Music", c: "#ff5a4f" },
  youtube_music: { n: "YT Music", c: "#ff5a4f" },
  library: { n: "Library", c: "#e0b27a" },
  filesystem_local: { n: "Local", c: "#8fb0ff" },
  tidal: { n: "Tidal", c: "#6fd3e8" },
  qobuz: { n: "Qobuz", c: "#5aa9ff" },
  deezer: { n: "Deezer", c: "#c08bff" },
  soundcloud: { n: "SoundCloud", c: "#ff8a3d" },
  radiobrowser: { n: "Radio", c: "#f2c14e" },
  tunein: { n: "TuneIn", c: "#4fd1c5" },
};

function escHTML(v) {
  return String(v == null ? "" : v).replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}
// a url that is safe to drop inside a CSS url("...")
function cssUrl(u) {
  return String(u).replace(/['"()\s\\]/g, (c) => (
    { "'": "%27", '"': "%22", "(": "%28", ")": "%29", " ": "%20", "\\": "%5C" }[c]
  ));
}

// The glass bulb drawn in every light tile. All colour comes from CSS
// (--lc / --lg on the tile), so one drawing serves every lamp and every state.
const BULB_SVG =
  `<svg viewBox="0 0 48 66" aria-hidden="true">` +
  `<path class="b-glass" d="M24 3C12 3 5 12 5 22c0 7 4 12 8 16 2 2 3 4 3 7v2h16v-2c0-3 1-5 3-7 4-4 8-9 8-16C43 12 36 3 24 3z"/>` +
  `<path class="b-shine" d="M12 17c1-5 5-8 9-9"/>` +
  `<path class="b-fil" d="M20 45V30l4 5 4-5v15"/>` +
  `<rect class="b-base" x="16" y="49" width="16" height="4" rx="1.6"/>` +
  `<rect class="b-base" x="17" y="54" width="14" height="4" rx="1.6"/>` +
  `<path class="b-base" d="M20 59h8l-1.6 4.4h-4.8z"/>` +
  `</svg>`;

// Little animated weather pictures, drawn in code so there is nothing to
// download. They are only rebuilt when the weather or time of day changes,
// so their animations are never restarted by an ordinary state update.
function wxIcon(state, night) {
  const cloud = (x, y, k, fill) =>
    `<g transform="translate(${x} ${y}) scale(${k})"><path fill="${fill}" d="M20 44c-8 0-12-6-10-12 2-6 8-8 12-6 2-8 10-12 18-8 6 3 8 8 7 12 6 0 9 6 7 10-1 3-4 4-7 4z"/></g>`;
  const sun = (cx, cy, r) =>
    `<g><animateTransform attributeName="transform" type="rotate" values="0 ${cx} ${cy};360 ${cx} ${cy}" dur="40s" repeatCount="indefinite"/>` +
    [0, 45, 90, 135, 180, 225, 270, 315].map((a) =>
      `<line x1="${cx}" y1="${cy - r - 4}" x2="${cx}" y2="${cy - r - 9}" stroke="#ffc94a" stroke-width="2.6" stroke-linecap="round" transform="rotate(${a} ${cx} ${cy})"/>`
    ).join("") + `</g>` +
    `<circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="#ffd25a" opacity=".22"/>` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffd25a"/><circle cx="${cx - r * 0.3}" cy="${cy - r * 0.3}" r="${r * 0.45}" fill="#fff0b0" opacity=".7"/>`;
  const moon = (cx, cy, r) =>
    `<path fill="#f6e7b0" d="M${cx + r * 0.3} ${cy - r} A${r} ${r} 0 1 0 ${cx + r} ${cy + r * 0.3} A${r * 0.78} ${r * 0.78} 0 1 1 ${cx + r * 0.3} ${cy - r}z"/>` +
    `<circle cx="${cx + r * 1.2}" cy="${cy - r * 0.9}" r="1.4" fill="#fff6d0"><animate attributeName="opacity" values="1;.2;1" dur="2.4s" repeatCount="indefinite"/></circle>` +
    `<circle cx="${cx + r * 0.5}" cy="${cy - r * 1.3}" r="1" fill="#fff6d0"><animate attributeName="opacity" values=".2;1;.2" dur="3s" repeatCount="indefinite"/></circle>`;
  const drops = (n) => {
    let o = "";
    for (let i = 0; i < n; i++) {
      const x = 22 + i * (22 / Math.max(n - 1, 1)) * 1.4;
      const d = (i * 0.37) % 1.1;
      o += `<line x1="${x}" y1="46" x2="${x - 3}" y2="53" stroke="#6fb4ff" stroke-width="2.6" stroke-linecap="round" opacity="0">` +
        `<animate attributeName="opacity" values="0;1;0" dur="1.1s" begin="${d}s" repeatCount="indefinite"/>` +
        `<animateTransform attributeName="transform" type="translate" values="0 -3;-3 9" dur="1.1s" begin="${d}s" repeatCount="indefinite"/></line>`;
    }
    return o;
  };
  const flakes = () =>
    [24, 34, 44].map((x, i) =>
      `<circle cx="${x}" cy="48" r="2.2" fill="#fff" opacity="0">` +
      `<animate attributeName="opacity" values="0;1;0" dur="2.4s" begin="${i * 0.7}s" repeatCount="indefinite"/>` +
      `<animateTransform attributeName="transform" type="translate" values="0 -2;${i % 2 ? 3 : -3} 12" dur="2.4s" begin="${i * 0.7}s" repeatCount="indefinite"/></circle>`
    ).join("");
  const bolt =
    `<path fill="#ffd25a" d="M34 40l-9 12h7l-3 10 12-15h-8z"><animate attributeName="opacity" values="1;.25;1;1;.4;1" dur="2.2s" repeatCount="indefinite"/></path>`;
  const fog = [48, 54, 60].map((y, i) =>
    `<line x1="${14 + i * 3}" y1="${y}" x2="${50 - i * 3}" y2="${y}" stroke="#cfd8e6" stroke-width="3" stroke-linecap="round" opacity=".85"/>`
  ).join("");
  const wind = [26, 36, 46].map((y, i) =>
    `<path d="M10 ${y}h${30 - i * 6}c6 0 6-8 0-8" fill="none" stroke="#d6e0ef" stroke-width="3" stroke-linecap="round"/>`
  ).join("");

  const white = "#f4f8ff", grey = "#aebbd1", dark = "#7f8da6";
  let body = "";
  switch (state) {
    case "sunny": body = sun(32, 32, 12); break;
    case "clear-night": body = moon(30, 32, 14); break;
    case "partlycloudy":
      body = (night ? moon(22, 24, 10) : sun(22, 24, 9)) + cloud(8, 10, 0.9, white); break;
    case "cloudy": body = cloud(2, 0, 0.8, grey) + cloud(10, 10, 0.9, white); break;
    case "fog": body = cloud(6, 2, 0.9, white) + fog; break;
    case "rainy": body = cloud(4, 2, 0.95, white) + drops(3); break;
    case "pouring": body = cloud(4, 2, 0.95, grey) + drops(5); break;
    case "snowy": body = cloud(4, 2, 0.95, white) + flakes(); break;
    case "snowy-rainy": body = cloud(4, 2, 0.95, white) + drops(2) + flakes(); break;
    case "hail": body = cloud(4, 2, 0.95, grey) + flakes(); break;
    case "lightning": body = cloud(4, 0, 0.95, dark) + bolt; break;
    case "lightning-rainy": body = cloud(4, 0, 0.95, dark) + bolt + drops(2); break;
    case "windy": case "windy-variant": body = wind; break;
    default: body = night ? moon(30, 32, 14) : cloud(6, 6, 0.95, white);
  }
  const calm = typeof window !== "undefined" && window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm) body = body.replace(/<animate(Transform)?\b[^>]*\/>/g, "");
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${body}</svg>`;
}

const WEATHER_WORDS = {
  "clear-night": "Clear night",
  cloudy: "Cloudy",
  fog: "Fog",
  hail: "Hail",
  lightning: "Lightning",
  "lightning-rainy": "Thunderstorms",
  partlycloudy: "Partly cloudy",
  pouring: "Pouring",
  rainy: "Rainy",
  snowy: "Snowy",
  "snowy-rainy": "Sleet",
  sunny: "Sunny",
  windy: "Windy",
  "windy-variant": "Windy",
  exceptional: "Exceptional",
};

const WEATHER_TEXT = (s) =>
  WEATHER_WORDS[s] || String(s).replace(/[-_]/g, " ").replace(/^./, (c) => c.toUpperCase());

const CSS = `
  :host { display: block; }

  /* The browser's own [hidden] rule is weaker than any display: we set, so
     a flex element with hidden on it stays visible. This puts that right
     for the whole card. */
  [hidden] { display: none !important; }

  .wrap {
    position: relative;
    border-radius: 28px;
    padding: 22px;
    overflow: hidden;
    /* fallback only - the palette is applied from JS */
    background: linear-gradient(162deg, #3d0810 0%, #8f1622 62%, #b8242f 100%);
    color: #ffffff;
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(12, 1fr);
    gap: 12px;
    position: relative;
    z-index: 2;
  }

  /* ---- animated decoration ---- */
  .decor {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
    z-index: 1;            /* ground / waves sit behind the panels */
  }
  .decor.front {
    z-index: 3;            /* leaves drift over the top */
  }
  /* The leaf box is as tall as the card, so a % translate moves a full card height.
     The little SVG sits at the top of that box. */
  .leaf {
    position: absolute;
    top: 0;
    left: var(--x);
    width: var(--sz);
    height: 100%;
    opacity: 0;
    animation: fall var(--dur) linear var(--delay) infinite;
    will-change: transform;
  }
  .leaf svg { width: var(--sz); height: var(--sz); display: block; }
  @keyframes fall {
    0%   { transform: translate3d(0, -12%, 0) rotate(0deg); opacity: 0; }
    8%   { opacity: var(--op); }
    50%  { transform: translate3d(var(--dx), 46%, 0) rotate(calc(var(--rot) * .5)); }
    92%  { opacity: var(--op); }
    100% { transform: translate3d(calc(var(--dx) * -1), 104%, 0) rotate(var(--rot)); opacity: 0; }
  }

  .ground {
    position: absolute;
    left: 0; right: 0; bottom: 0;
    width: 100%; height: 74px;
    display: block;
  }

  /* ---- christmas ---- */
  .flake {
    position: absolute;
    top: 0;
    left: var(--x);
    width: var(--sz);
    height: 100%;
    opacity: 0;
    animation: fall var(--dur) linear var(--delay) infinite;
    will-change: transform;
  }
  .flake i {
    display: block;
    width: var(--sz);
    height: var(--sz);
    border-radius: 50%;
    background: #ffffff;
    box-shadow: 0 0 6px rgba(255,255,255,.7);
  }
  .flake svg {
    display: block;
    width: var(--sz);
    height: var(--sz);
    filter: drop-shadow(0 0 3px rgba(255,255,255,.55));
  }
  .flake.far { filter: blur(1.2px); }

  /* The sleigh box is the whole card, so a % translate crosses the whole card. */
  .sleigh {
    position: absolute;
    inset: 0;
    width: 100%; height: 100%;
    animation: fly var(--dur) linear var(--delay) infinite;
    will-change: transform;
  }
  .sleigh svg {
    position: absolute;
    top: 0; left: 0;
    width: var(--w);
    height: auto;
  }
  /* low on the left, climbing away to the top right, with a short pause offstage */
  @keyframes fly {
    0%   { transform: translate3d(-110%, var(--y0), 0) rotate(-3deg); }
    30%  { transform: translate3d(-30%, calc(var(--y0) * .5), 0) rotate(-7deg); }
    62%  { transform: translate3d(40%, var(--y1), 0) rotate(-4deg); }
    88%  { transform: translate3d(118%, calc(var(--y1) - 5%), 0) rotate(-2deg); }
    100% { transform: translate3d(118%, calc(var(--y1) - 5%), 0) rotate(-2deg); }
  }

  .waveset {
    position: absolute;
    left: 0; bottom: 0;
    width: 200%; height: 88px;
    animation: drift 18s linear infinite;
    will-change: transform;
  }
  .waveset.b { height: 64px; opacity: .55; animation-duration: 26s; animation-direction: reverse; }
  @keyframes drift {
    from { transform: translate3d(0,0,0); }
    to   { transform: translate3d(-50%,0,0); }
  }

  @media (prefers-reduced-motion: reduce) {
    .leaf, .waveset, .flake { animation: none; opacity: var(--op, .5); }
    .sleigh { display: none; }
  }

  .glass {
    background: rgba(255,255,255,.11);
    border: 1px solid rgba(255,255,255,.17);
    border-radius: 22px;
    backdrop-filter: blur(22px) saturate(140%);
    -webkit-backdrop-filter: blur(22px) saturate(140%);
    box-shadow: 0 8px 28px rgba(30,20,45,.18);
  }

  .label {
    font-size: 10.5px;
    letter-spacing: 2.2px;
    text-transform: uppercase;
    color: rgba(255,255,255,.62);
    font-weight: 600;
  }

  /* ---- tabs ---- */
  .tabs {
    grid-column: span 12;
    display: flex; gap: 5px; justify-content: center;
    width: fit-content; margin: 0 auto 2px;
    background: rgba(255,255,255,.08);
    border: 1px solid rgba(255,255,255,.14);
    border-radius: 99px; padding: 5px;
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }
  .tab {
    border: 0; background: transparent; color: rgba(255,255,255,.72);
    padding: 9px 24px; border-radius: 99px;
    font-size: 13.5px; font-weight: 600; cursor: pointer;
    font-family: inherit;
    transition: background .2s, color .2s;
  }
  .tab:hover { color: #ffffff; }
  .tab.active { background: rgba(255,255,255,.95); color: #2a1016; }

  /* pages drop into the parent grid, so the 12-col layout still applies */
  .page { display: contents; }
  .page.hidden { display: none; }

  /* ---- moods ---- */
  .moods { display: grid; grid-template-columns: repeat(auto-fit, minmax(154px, 1fr)); gap: 10px; }
  .mood {
    position: relative; overflow: hidden;
    border: 1px solid rgba(255,255,255,.14);
    background: rgba(255,255,255,.07);
    border-radius: 18px; padding: 16px 16px 16px 17px;
    color: #ffffff; cursor: pointer; text-align: left;
    font-size: 14px; font-weight: 600; font-family: inherit;
    display: flex; align-items: center; gap: 12px;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    transition: background .22s, border-color .22s, transform .12s;
  }
  /* each playlist carries its own colour as a wash and an edge, so the
     wall of buttons is scannable instead of a grid of identical boxes */
  .mood::before {
    content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 3px;
    background: var(--c); box-shadow: 0 0 14px var(--c);
  }
  .mood::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(130% 110% at 0% 50%, var(--c), transparent 58%);
    opacity: .17; transition: opacity .25s;
  }
  .mood:hover { background: rgba(255,255,255,.13); border-color: rgba(255,255,255,.26); }
  .mood:hover::after { opacity: .3; }
  .mood:active { transform: scale(.975); }
  .mood > * { position: relative; z-index: 1; }
  .mood i {
    width: 30px; height: 30px; border-radius: 10px; flex: 0 0 auto;
    background: var(--c); box-shadow: 0 4px 14px var(--c);
    display: grid; place-items: center;
    position: relative;
  }
  /* a small play triangle punched into the colour chip */
  .mood i::after {
    content: ""; border-style: solid;
    border-width: 5px 0 5px 8px;
    border-color: transparent transparent transparent rgba(20,10,14,.78);
    margin-left: 2px;
  }
  .mood.stop i::after {
    border: 0; margin: 0; width: 9px; height: 9px; border-radius: 2px;
    background: rgba(20,10,14,.78);
  }

  /* ---- colour + effects (RGB strips) ---- */
  .lx { margin-top: 12px; display: flex; flex-direction: column; gap: 9px; }
  .sw-row { display: flex; flex-wrap: wrap; gap: 7px; justify-content: center; }
  .sw {
    width: 27px; height: 27px; border-radius: 50%; cursor: pointer;
    border: 2px solid rgba(255,255,255,.26);
    padding: 0; transition: transform .14s, border-color .2s, box-shadow .2s;
  }
  .sw:hover { transform: scale(1.14); }
  .sw.on {
    border-color: #ffffff;
    box-shadow: 0 0 0 2px rgba(0,0,0,.28), 0 0 14px rgba(255,255,255,.55);
  }
  .sw.white { width: 23px; height: 23px; }
  .light:not(.one) .lx { margin-top: 10px; gap: 7px; }
  .light:not(.one) .sw { width: 20px; height: 20px; border-width: 2px; }
  .light:not(.one) .sw.white { width: 17px; height: 17px; }
  .light:not(.one) .fx {
    flex-wrap: nowrap; overflow-x: auto; max-height: none;
    justify-content: flex-start;
    scrollbar-width: none;
  }
  .light:not(.one) .fx::-webkit-scrollbar { display: none; }
  .light:not(.one) .fx button { padding: 4px 9px; font-size: 10px; flex: none; }
  .fx { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; max-height: 112px; overflow: auto; }
  .fx button {
    border: 1px solid rgba(255,255,255,.18);
    background: rgba(255,255,255,.07);
    color: rgba(255,255,255,.82);
    border-radius: 99px; padding: 5px 11px;
    font-size: 11px; font-weight: 600; font-family: inherit; cursor: pointer;
    white-space: nowrap;
    transition: background .18s, color .18s;
  }
  .fx button:hover { background: rgba(255,255,255,.16); }
  .fx button.on { background: #ffffff; color: #2a1016; border-color: transparent; }

  /* ---- readability over a background photo ----
     Glass panels assume a dark gradient behind them. A photo, especially a
     bright one, kills the contrast - so darken the panels, firm up the
     borders and put a real shadow under the text. */
  .has-bg .glass {
    background: rgba(26,9,14,.52);
    border-color: rgba(255,255,255,.2);
    backdrop-filter: blur(18px) saturate(1.1);
    -webkit-backdrop-filter: blur(18px) saturate(1.1);
    box-shadow: 0 10px 30px rgba(0,0,0,.3);
  }
  .has-bg .label { color: rgba(255,255,255,.78); }
  .has-bg .sec > .label { text-shadow: 0 1px 6px rgba(0,0,0,.6); }
  .has-bg .chip,
  .has-bg .mode,
  .has-bg .mood,
  .has-bg .amb,
  .has-bg .spk,
  .has-bg .radio { background: rgba(26,9,14,.5); }
  .has-bg .mode.active,
  .has-bg .chip.on { background: rgba(255,255,255,.94); }
  .has-bg .hero,
  .has-bg #clock { text-shadow: 0 2px 16px rgba(0,0,0,.5); }

  /* ---- playlist grid ----
     Real cover art where Music Assistant has it, the playlist's colour
     and initial where it does not. */
  .pgrid {
    display: grid; gap: 12px;
    grid-template-columns: repeat(auto-fill, minmax(112px, 1fr));
  }
  .ptile {
    border: 0; padding: 0; background: none; cursor: pointer;
    font-family: inherit; color: #fff; text-align: left;
    display: flex; flex-direction: column; gap: 8px;
    transition: transform .14s;
  }
  .ptile:active { transform: scale(.96); }
  .ptile-art {
    position: relative; width: 100%; aspect-ratio: 1; border-radius: 12px;
    overflow: hidden; display: grid; place-items: center;
    background:
      radial-gradient(120% 120% at 25% 20%, rgba(255,255,255,.22), transparent 60%),
      var(--c);
    background-size: cover; background-position: center;
    box-shadow: 0 8px 22px rgba(0,0,0,.4);
    transition: box-shadow .25s, transform .25s;
  }
  .ptile:hover .ptile-art {
    box-shadow: 0 12px 30px rgba(0,0,0,.5), 0 0 0 2px rgba(255,255,255,.3);
  }
  .ptile-art em {
    font-style: normal; font-size: 30px; font-weight: 800;
    color: rgba(20,10,14,.55); letter-spacing: -1px;
  }
  .ptile-art.has-img em { display: none; }
  /* a play badge that appears on the artwork */
  .ptile-art::after {
    content: ""; position: absolute; right: 8px; bottom: 8px;
    width: 26px; height: 26px; border-radius: 50%;
    background: rgba(12,8,10,.72);
    backdrop-filter: blur(6px);
    opacity: 0; transform: translateY(5px);
    transition: opacity .2s, transform .2s;
    background-image: linear-gradient(#fff, #fff), linear-gradient(#fff, #fff);
  }
  .ptile:hover .ptile-art::after { opacity: 1; transform: translateY(0); }
  .ptile-nm {
    font-size: 12.5px; font-weight: 600; line-height: 1.3;
    color: rgba(255,255,255,.88);
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
    overflow: hidden;
  }

  /* ---- receiver chassis ----
     A real hi-fi face: brushed metal, a recessed lit screen, indicator
     lamps, preset keys and labelled control knobs along the bottom. */
  .player.rcvr {
    display: block; padding: 0; overflow: hidden;
    background:
      linear-gradient(180deg, rgba(255,255,255,.09), rgba(0,0,0,.26)),
      repeating-linear-gradient(90deg,
        rgba(255,255,255,.03) 0 1px, transparent 1px 3px),
      linear-gradient(160deg, #2b2429, #171316);
    border-color: rgba(255,255,255,.18);
    box-shadow:
      0 20px 50px rgba(0,0,0,.5),
      inset 0 1px 0 rgba(255,255,255,.14),
      inset 0 -1px 0 rgba(0,0,0,.5);
  }

  .rcvr-main { display: flex; align-items: stretch; gap: 20px; padding: 20px 22px 16px; }

  /* left: name plate, power key, lamps */
  .rcvr-left { flex: 0 0 104px; display: flex; flex-direction: column; gap: 16px; }
  .plate {
    font-size: 16px; font-weight: 800; letter-spacing: 3.5px;
    color: rgba(255,255,255,.76);
    text-shadow: 0 1px 0 rgba(0,0,0,.7), 0 -1px 0 rgba(255,255,255,.14);
  }
  .pwrblock { display: flex; flex-direction: column; gap: 12px; }
  .pwrkey {
    width: 58px; height: 30px; border-radius: 5px; cursor: pointer;
    border: 1px solid rgba(0,0,0,.6);
    background: linear-gradient(180deg, #4a4248, #241f23);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.16), 0 2px 0 rgba(0,0,0,.5);
    transition: transform .08s;
  }
  .pwrkey:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.16); }
  .leds { display: flex; flex-direction: column; gap: 8px; }
  .led {
    all: unset; box-sizing: border-box;
    display: flex; align-items: center; gap: 7px;
    font-size: 8.5px; font-weight: 700; letter-spacing: 1.2px;
    color: rgba(255,255,255,.4);
  }
  .led i {
    width: 7px; height: 7px; border-radius: 50%; flex: none;
    background: rgba(255,255,255,.1);
    box-shadow: inset 0 1px 2px rgba(0,0,0,.7);
    transition: background .3s, box-shadow .3s;
  }
  .led.led-sig.lit i { background: #57e08a; box-shadow: 0 0 10px #57e08a; }
  .led.led-ste.lit i { background: #ffc24a; box-shadow: 0 0 10px #ffc24a; }
  .led.lit { color: rgba(255,255,255,.75); }
  .pwrkey.on {
    background: linear-gradient(180deg, #6a3a38, #37201f);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 0 14px rgba(255,90,78,.5);
  }

  /* centre: the lit screen */
  .screen {
    flex: 1; min-width: 0;
    border-radius: 10px; padding: 13px 15px;
    background: linear-gradient(170deg, #07060a, #030205);
    border: 1px solid rgba(0,0,0,.8);
    box-shadow:
      inset 0 3px 18px rgba(0,0,0,.9),
      inset 0 0 0 1px rgba(255,255,255,.05),
      0 0 30px rgba(var(--ac), .16);
    transition: box-shadow .9s;
  }
  .scr-head {
    display: flex; justify-content: space-between; align-items: center;
    font-size: 9.5px; font-weight: 700; letter-spacing: 1.4px;
    text-transform: uppercase; color: rgba(var(--ac), .85);
    margin-bottom: 9px; transition: color .9s;
  }
  .scr-src { display: inline-flex; align-items: center; gap: 7px; }
  /* three rising bars as a signal mark */
  .wifi {
    width: 11px; height: 9px; display: inline-block;
    background:
      linear-gradient(rgb(var(--ac)), rgb(var(--ac))) 0 100%/2px 40% no-repeat,
      linear-gradient(rgb(var(--ac)), rgb(var(--ac))) 4.5px 100%/2px 70% no-repeat,
      linear-gradient(rgb(var(--ac)), rgb(var(--ac))) 9px 100%/2px 100% no-repeat;
  }
  .scr-vol b { color: #fff; font-variant-numeric: tabular-nums; }
  .scr-body { display: flex; align-items: center; gap: 15px; }
  .scr-text { flex: 1; min-width: 0; }
  .rcvr .art {
    flex: 0 0 auto; width: 84px; height: 84px; border-radius: 4px;
    box-shadow: 0 6px 20px rgba(0,0,0,.7), 0 0 20px rgba(var(--ac), .28);
  }
  .rcvr .ptitle { font-size: 21px; }
  .rcvr .pbar { margin-top: 10px; }
  .rcvr .viz { height: 18px; margin: 8px 0 2px; justify-content: flex-end; }
  .rcvr .ptimes { margin-top: 4px; }

  /* right: the big knob and two small keys */
  .rcvr-right {
    flex: 0 0 96px; display: flex; flex-direction: column;
    align-items: center; justify-content: center; gap: 7px;
  }
  .knob {
    position: relative; border-radius: 50%;
    cursor: ns-resize; touch-action: none; border: 0; padding: 0;
    background:
      radial-gradient(circle at 50% 28%, rgba(255,255,255,.2), transparent 58%),
      conic-gradient(from 180deg, #241f23, #4e444c, #241f23, #4e444c, #241f23);
    box-shadow:
      0 7px 18px rgba(0,0,0,.6),
      inset 0 0 0 1px rgba(255,255,255,.12),
      inset 0 -5px 12px rgba(0,0,0,.6);
  }
  .knob.big { width: 72px; height: 72px; }
  .knob.sm { width: 40px; height: 40px; cursor: pointer; }
  .knob-face {
    position: absolute; inset: 10px; border-radius: 50%;
    background: radial-gradient(circle at 50% 32%, #403841, #1d1920);
    box-shadow: inset 0 1px 2px rgba(255,255,255,.12);
  }
  .knob.sm .knob-face { inset: 6px; }
  .knob-mark {
    position: absolute; left: 50%; top: 7px;
    width: 3px; height: 18px; margin-left: -1.5px; border-radius: 2px;
    background: #ff5a4e; box-shadow: 0 0 9px rgba(255,90,78,.9);
    transform-origin: 50% 29px;
    transition: transform .25s;
  }
  .knob.sm .knob-mark {
    top: 5px; height: 11px; transform-origin: 50% 15px;
    background: rgb(var(--ac)); box-shadow: 0 0 7px rgba(var(--ac), .8);
  }
  .knob-lab {
    font-size: 8.5px; font-weight: 700; letter-spacing: 1.4px;
    color: rgba(255,255,255,.45);
  }
  .minikeys { display: flex; gap: 6px; margin-top: 4px; }
  .minikey {
    border: 1px solid rgba(255,255,255,.14); border-radius: 4px;
    background: linear-gradient(180deg, rgba(255,255,255,.1), rgba(255,255,255,.02));
    box-shadow: 0 2px 0 rgba(0,0,0,.45);
    color: rgba(255,255,255,.75); font-family: inherit; cursor: pointer;
    font-size: 9px; font-weight: 700; letter-spacing: .8px; padding: 5px 9px;
  }
  .minikey:active { transform: translateY(2px); box-shadow: none; }
  .minikey.on { background: rgb(var(--ac)); color: #17090d; border-color: transparent; }

  /* preset strip */
  .rcvr-presets {
    display: flex; flex-wrap: wrap; gap: 7px;
    padding: 0 22px 14px;
  }
  .preset {
    flex: 1 1 74px; min-width: 64px;
    border: 1px solid rgba(255,255,255,.12); border-radius: 5px;
    background: linear-gradient(180deg, rgba(255,255,255,.1), rgba(255,255,255,.02));
    box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 2px 0 rgba(0,0,0,.45);
    color: rgba(255,255,255,.8); font-family: inherit; cursor: pointer;
    font-size: 10.5px; font-weight: 700; letter-spacing: .5px; padding: 8px 6px;
    border-bottom: 2px solid var(--c, rgba(255,255,255,.2));
    transition: transform .08s, background .2s;
  }
  .preset:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.12); }
  .preset.wide { flex: 1 1 86px; border-bottom-color: rgba(255,255,255,.2); }
  .preset.act { background: rgb(var(--ac)); color: #17090d; border-color: transparent; }

  /* bottom deck */
  .rcvr-deck {
    display: flex; align-items: flex-end; justify-content: space-between;
    gap: 18px; flex-wrap: wrap;
    padding: 14px 22px 16px;
    background: linear-gradient(180deg, rgba(0,0,0,.3), rgba(255,255,255,.035));
    border-top: 1px solid rgba(255,255,255,.09);
  }

  .keys { display: flex; align-items: center; gap: 9px; }
  .key {
    width: 44px; height: 34px; border-radius: 6px;
    border: 1px solid rgba(255,255,255,.14);
    background: linear-gradient(180deg, rgba(255,255,255,.12), rgba(255,255,255,.03));
    box-shadow: 0 2px 0 rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.15);
    color: #fff; font-size: 14px; font-family: inherit; cursor: pointer;
    display: grid; place-items: center;
    transition: transform .08s, background .2s, box-shadow .2s;
  }
  .key:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.15); }
  .key.big { width: 54px; height: 40px; font-size: 17px; }
  .key.sm { width: 34px; height: 30px; font-size: 12px; }
  .key.act {
    background: rgb(var(--ac)); color: #17090d; border-color: transparent;
    box-shadow: 0 0 14px rgba(var(--ac), .55), inset 0 1px 0 rgba(255,255,255,.3);
  }
  .key.dis { opacity: .3; cursor: not-allowed; }
  .rcvr .pvol { width: auto; flex: 1 1 190px; max-width: 300px; }
  .rcvr .psearch {
    margin: 0; padding: 14px 22px 18px; border-top: 1px solid rgba(255,255,255,.07);
  }

  /* the cover tints the chassis only faintly - the metal has to stay
     metal, and the screen is what carries the colour */
  .rcvr .artbleed.show { opacity: .3; }
  .rcvr .artbleed::after {
    background: linear-gradient(160deg,
      rgba(14,11,13,.88) 0%, rgba(14,11,13,.76) 50%, rgba(14,11,13,.9) 100%);
  }

  @media (max-width: 680px) {
    /* A receiver does not shrink: rebuild it as a stack with the screen
       as the hero and the chrome reduced to a thin top strip. */
    .rcvr-main { flex-wrap: wrap; gap: 12px; padding: 13px 13px 0; }

    .rcvr-left {
      flex-basis: 100%; flex-direction: row; align-items: center;
      justify-content: space-between; gap: 10px;
    }
    .plate { font-size: 13px; letter-spacing: 2.5px; }
    .pwrblock { flex-direction: row-reverse; align-items: center; gap: 10px; }
    .pwrkey { width: 34px; height: 22px; border-radius: 4px; }
    .leds { flex-direction: row; gap: 10px; }
    .led { font-size: 7.5px; letter-spacing: .8px; }

    .screen { flex-basis: 100%; padding: 11px 12px; }
    .rcvr .ptitle { font-size: 18px; }
    .rcvr .art { width: 62px; height: 62px; }
    .scr-body { gap: 11px; }

    /* knob, its label and the two keys read as one control cluster */
    .rcvr-right {
      flex-basis: 100%; flex-direction: row; justify-content: center;
      align-items: center; gap: 16px; padding: 2px 0 4px;
      display: grid; grid-template-columns: auto 1fr;
      grid-template-areas: "knob keys" "lab keys";
      justify-items: start; align-items: center;
    }
    .rcvr-right .knob.big { grid-area: knob; width: 58px; height: 58px; }
    .rcvr-right .knob-lab { grid-area: lab; justify-self: center; }
    .minikeys { grid-area: keys; justify-self: end; margin: 0; }
    .minikey { padding: 7px 12px; font-size: 10px; }

    /* presets three up, compact */
    .rcvr-presets { padding: 12px 13px; gap: 6px; }
    .preset {
      flex: 1 1 calc(33.333% - 6px); min-width: 0; padding: 8px 4px;
      font-size: 9.5px; letter-spacing: .2px;
    }
    .preset.wide { flex: 1 1 calc(50% - 4px); }

    /* deck: one centred row of knobs, then transport, then volume */
    .rcvr-deck {
      padding: 12px 13px 14px; gap: 14px;
      flex-direction: column; align-items: stretch;
    }
    .fnrow { gap: 7px; }
    .fnbtn { flex: 1 1 calc(50% - 4px); min-height: 44px; font-size: 11.5px; }
    /* transport: thumb sized, centred, with room between them */
    .keys { justify-content: space-between; gap: 8px; width: 100%; }
    .key { width: 54px; height: 46px; font-size: 17px; }
    .key.big { width: 68px; height: 52px; font-size: 21px; }
    .key.sm { width: 46px; height: 42px; font-size: 15px; }
    .rcvr .pvol { max-width: none; width: 100%; flex: none; gap: 8px; }

    .rcvr .psearch { padding: 12px 13px 14px; }
    .psearch .sbtn { padding: 10px 13px; font-size: 12.5px; }
  }

  @media (max-width: 380px) {
    .minikeys { display: none; }
    .preset { font-size: 9px; }
  }

  /* ---- search, inside the player card ---- */
  .psearch {
    flex-basis: 100%; order: 9;
    margin-top: 14px; padding-top: 13px;
    border-top: 1px solid rgba(255,255,255,.12);
    display: flex; align-items: center; gap: 9px; flex-wrap: wrap;
  }
  .psearch input {
    flex: 1; min-width: 150px;
    background: rgba(255,255,255,.1);
    border: 1px solid rgba(255,255,255,.16);
    border-radius: 13px; padding: 10px 14px;
    color: #fff; font-family: inherit; font-size: 14px; outline: none;
    transition: background .2s, border-color .2s;
  }
  .psearch input::placeholder { color: rgba(255,255,255,.45); }
  .psearch input:focus {
    background: rgba(255,255,255,.16); border-color: rgba(255,255,255,.4);
  }
  .psearch .srch-types { flex-basis: 100%; margin-top: 2px; }
  .psearch .srch-note { flex-basis: 100%; margin-top: 4px; }

  /* ---- TV mode ----
     Sound is coming off the telly, so there is no track to show. Drop the
     bars and run a slow cinematic sweep instead. */
  .player.tv .viz i {
    animation-name: tvsweep;
    animation-duration: 3.4s;
    animation-direction: normal;
    background: linear-gradient(to top,
      rgba(120,170,255,.95), rgba(190,120,255,.45));
  }
  @keyframes tvsweep {
    0%, 100% { transform: scaleY(.12); }
    50%      { transform: scaleY(1); }
  }
  .player.tv .art {
    background: linear-gradient(145deg, #18233f, #2b1840);
  }
  /* the art tile becomes a small television with a live screen */
  .player.tv .art { padding: 0; font-size: 0; }
  .player.tv .art svg { width: 74%; height: 74%; }
  .tvscan { animation: tvscan 3.6s linear infinite; }
  @keyframes tvscan {
    from { transform: translateY(-13px); }
    to   { transform: translateY(13px); }
  }

  /* ---- lyrics ---- */
  .lyr { padding: 6px 4px; }
  .lyr-src {
    font-size: 11px; color: rgba(255,255,255,.45); font-weight: 600;
    letter-spacing: .3px;
  }
  .lyr-scroll {
    max-height: 300px; overflow-y: auto; scroll-behavior: smooth;
    padding: 14px 18px;
    /* fade the top and bottom so lines arrive and leave softly */
    -webkit-mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent);
    mask-image: linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent);
  }
  .lyr-scroll::-webkit-scrollbar { width: 4px; }
  .lyr-scroll::-webkit-scrollbar-thumb {
    background: rgba(255,255,255,.2); border-radius: 99px;
  }
  .lyr-line {
    font-size: 16px; line-height: 1.55; font-weight: 500;
    color: rgba(255,255,255,.38);
    padding: 3px 0;
    transition: color .3s, transform .3s, opacity .3s;
    transform-origin: left center;
  }
  .lyr-line.now {
    color: rgb(var(--ac)); font-weight: 650;
    transform: scale(1.045);
    text-shadow: 0 2px 14px rgba(0,0,0,.45);
  }
  .lyr-line.past { color: rgba(255,255,255,.26); }
  .lyr-plain {
    font-size: 15px; line-height: 1.7; color: rgba(255,255,255,.8);
    white-space: pre-wrap;
  }
  .lyr-msg {
    font-size: 13.5px; color: rgba(255,255,255,.5);
    padding: 18px 2px; text-align: center;
  }

  /* ---- visualiser ----
     Motion only: the browser can't hear what Sonos is playing, so these
     bars show that something IS playing, they don't follow the audio. */
  .viz {
    display: flex; align-items: flex-end; gap: 2px;
    height: 26px; width: 100%; margin: 12px 0 4px; opacity: .5;
    transition: opacity .5s;
  }
  .viz i {
    flex: 1; min-width: 0; height: var(--h); border-radius: 2px 2px 0 0;
    background: linear-gradient(to top, rgba(var(--ac),.95), rgba(var(--ac2),.6));
    transform-origin: bottom;
    animation-name: vizbar;
    animation-timing-function: ease-in-out;
    animation-iteration-count: infinite;
    animation-direction: alternate;
    animation-play-state: paused;
    transform: scaleY(.22);
    will-change: transform;
  }
  .player.playing .viz { opacity: 1; }
  .player.playing .viz i { animation-play-state: running; }
  @keyframes vizbar {
    from { transform: scaleY(.16); }
    to   { transform: scaleY(1); }
  }
  @media (prefers-reduced-motion: reduce) {
    .viz i { animation: none; transform: scaleY(.5); }
  }

  /* ---- ambience ---- */
  .ambs { display: grid; grid-template-columns: repeat(auto-fit, minmax(168px, 1fr)); gap: 11px; }
  .amb {
    position: relative; overflow: hidden;
    border: 1px solid rgba(255,255,255,.15);
    background: rgba(255,255,255,.07);
    border-radius: 17px; padding: 13px 15px;
    color: #fff; font-family: inherit; cursor: pointer; text-align: left;
    display: flex; align-items: center; gap: 12px;
    transition: background .2s, border-color .2s, transform .12s;
  }
  .amb::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(120% 100% at 0% 50%, var(--c), transparent 60%);
    opacity: .16; transition: opacity .25s;
  }
  .amb:hover { background: rgba(255,255,255,.13); border-color: rgba(255,255,255,.28); }
  .amb:hover::after { opacity: .3; }
  .amb:active { transform: scale(.975); }
  .amb > * { position: relative; z-index: 1; }
  .amb-ic {
    width: 36px; height: 36px; flex: none; border-radius: 12px;
    display: grid; place-items: center; color: var(--c);
    background: rgba(255,255,255,.1);
  }
  .amb-tx { min-width: 0; }
  .amb-tx b { display: block; font-size: 14px; font-weight: 600; }
  .amb-tx em {
    display: block; font-style: normal; font-size: 11.5px;
    color: rgba(255,255,255,.6); margin-top: 2px;
  }

  /* ---- section header with actions on the right ---- */
  .shead {
    display: flex; align-items: center; justify-content: space-between;
    gap: 12px; margin-bottom: 10px;
  }
  .sall { display: flex; gap: 6px; }
  .sall button {
    border: 1px solid rgba(255,255,255,.18);
    background: rgba(255,255,255,.07);
    color: rgba(255,255,255,.8);
    border-radius: 99px; padding: 5px 12px;
    font-size: 11.5px; font-weight: 600; font-family: inherit; cursor: pointer;
    transition: background .18s;
  }
  .sall button:hover { background: rgba(255,255,255,.16); }
  .sall button:active { transform: scale(.96); }

  /* ---- search ---- */
  .srch { padding: 14px 16px; }
  .srch-row { display: flex; align-items: center; gap: 9px; }
  .srch-ic { font-size: 19px; opacity: .55; flex: none; margin-left: 2px; }
  .srch input {
    flex: 1; min-width: 0;
    background: rgba(255,255,255,.1);
    border: 1px solid rgba(255,255,255,.16);
    border-radius: 13px; padding: 11px 14px;
    color: #fff; font-family: inherit; font-size: 14.5px;
    outline: none;
    transition: background .2s, border-color .2s;
  }
  .srch input::placeholder { color: rgba(255,255,255,.45); }
  .srch input:focus {
    background: rgba(255,255,255,.16);
    border-color: rgba(255,255,255,.4);
  }
  .srch input::-webkit-search-cancel-button { filter: invert(1); opacity: .5; }
  .sbtn {
    border: 1px solid rgba(255,255,255,.2);
    background: rgba(255,255,255,.1);
    color: #fff; border-radius: 13px; padding: 11px 16px;
    font-size: 13px; font-weight: 600; font-family: inherit; cursor: pointer;
    flex: none; transition: background .2s, transform .12s;
  }
  .sbtn:active { transform: scale(.96); }
  .sbtn.go { background: #ffffff; color: #2a1016; border-color: transparent; }
  .srch-types { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 11px; }
  .srch-types button {
    border: 1px solid rgba(255,255,255,.16);
    background: transparent; color: rgba(255,255,255,.7);
    border-radius: 99px; padding: 5px 12px;
    font-size: 11.5px; font-weight: 600; font-family: inherit; cursor: pointer;
    transition: background .18s, color .18s;
  }
  .srch-types button.on {
    background: rgba(255,255,255,.9); color: #2a1016; border-color: transparent;
  }
  .srch-note {
    font-size: 12px; color: rgba(255,255,255,.6);
    margin-top: 9px; min-height: 15px;
  }

  /* ---- guest ---- */
  .guest {
    padding: 16px 18px;
    display: flex; align-items: center; gap: 18px; flex-wrap: wrap;
  }
  .g-tog {
    border: 0; background: transparent; cursor: pointer; font-family: inherit;
    display: flex; align-items: center; gap: 12px; color: #fff; padding: 0;
  }
  .g-ring {
    width: 46px; height: 26px; border-radius: 99px; flex: none;
    background: rgba(255,255,255,.18);
    border: 1px solid rgba(255,255,255,.22);
    position: relative; transition: background .25s, border-color .25s;
  }
  .g-ring::after {
    content: ""; position: absolute; top: 2px; left: 2px;
    width: 20px; height: 20px; border-radius: 50%;
    background: rgba(255,255,255,.8);
    transition: transform .25s cubic-bezier(.4,0,.2,1), background .25s;
  }
  .guest.on .g-ring { background: rgba(120,228,170,.55); border-color: rgba(167,243,205,.6); }
  .guest.on .g-ring::after { transform: translateX(20px); background: #fff; }
  .g-lab { font-size: 15px; font-weight: 600; }
  .g-tx { flex: 1; min-width: 160px; font-size: 12.5px; color: rgba(255,255,255,.65); line-height: 1.5; }
  .g-qr {
    display: none; flex-direction: column; align-items: center; gap: 7px;
    padding: 10px; border-radius: 16px; background: #ffffff;
  }
  .guest.on .g-qr { display: flex; }
  .g-qr img { width: 112px; height: 112px; display: block; image-rendering: pixelated; }
  .g-qr span { font-size: 10.5px; font-weight: 600; color: #2a1016; letter-spacing: .2px; }

  /* ---- speakers (join / unjoin) ---- */
  .spks { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 11px; }
  .spk {
    position: relative; overflow: hidden;
    border: 1px solid rgba(255,255,255,.16);
    background: rgba(255,255,255,.08);
    border-radius: 17px; padding: 12px 14px 11px;
    color: #fff; font-family: inherit; text-align: left;
    transition: background .2s, border-color .2s;
  }
  .spk-main {
    width: 100%; border: 0; background: transparent; padding: 0;
    color: inherit; font-family: inherit; cursor: pointer; text-align: left;
    display: flex; align-items: center; gap: 12px;
  }
  .spk-main:active { transform: scale(.985); }
  /* the fader is its own row so dragging it never triggers join/unjoin */
  .spk-v {
    display: flex; align-items: center; gap: 8px;
    margin-top: 11px; padding-top: 10px;
    border-top: 1px solid rgba(255,255,255,.12);
  }
  .spk-v input[type=range] { flex: 1; margin: 0; min-width: 0; }
  .spk-mute {
    width: 28px; height: 28px; flex: none; border-radius: 50%;
    border: 0; background: rgba(255,255,255,.1); color: #fff;
    font-size: 11px; cursor: pointer; display: grid; place-items: center;
    transition: background .2s;
  }
  .spk-mute.on { background: rgba(255,138,138,.45); }
  .spk-pct {
    width: 26px; text-align: right; font-size: 11.5px; font-weight: 600;
    color: rgba(255,255,255,.75); font-variant-numeric: tabular-nums; flex: none;
  }
  .spk.joined { background: rgba(255,255,255,.2); border-color: rgba(255,255,255,.42); }
  .spk.leader { background: rgba(232,199,90,.22); border-color: rgba(232,199,90,.55); }
  .spk-ic {
    width: 34px; height: 34px; flex: none; border-radius: 10px;
    display: grid; place-items: center; font-size: 15px;
    background: rgba(255,255,255,.12);
  }
  .spk.joined .spk-ic, .spk.leader .spk-ic { background: rgba(255,255,255,.26); }
  .spk-tx { min-width: 0; flex: 1; }
  .spk-tx b { display: block; font-size: 14.5px; font-weight: 600; }
  .spk-tx em {
    display: block; font-style: normal; font-size: 11.5px;
    color: rgba(255,255,255,.65); margin-top: 2px;
  }
  .spk-vol {
    position: absolute; left: 0; bottom: 0; height: 3px;
    background: rgba(255,255,255,.55); transition: width .3s;
  }

  /* ---- EQ ---- */
  .eqs { display: grid; grid-template-columns: repeat(auto-fit, minmax(290px, 1fr)); gap: 12px; }
  .eq { padding: 14px 16px 12px; }
  .eq-h { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
  .eq-h b { font-size: 14.5px; font-weight: 600; }
  .eq-row { display: flex; align-items: center; gap: 11px; margin: 9px 0; }
  .eq-row label { width: 52px; font-size: 12px; color: rgba(255,255,255,.68); flex: none; }
  .eq-row input[type=range] { margin: 0; flex: 1; }
  .eq-row u {
    width: 28px; text-align: right; font-size: 12px; text-decoration: none;
    color: rgba(255,255,255,.8); font-variant-numeric: tabular-nums; flex: none;
  }
  .eq-sw { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 11px; }
  .eq-sw button {
    border: 1px solid rgba(255,255,255,.18);
    background: rgba(255,255,255,.07);
    color: rgba(255,255,255,.8);
    border-radius: 99px; padding: 6px 13px;
    font-size: 11.5px; font-weight: 600; font-family: inherit; cursor: pointer;
    transition: background .2s, color .2s, border-color .2s;
  }
  .eq-sw button.on {
    background: rgba(255,255,255,.92); color: #2a1016; border-color: transparent;
  }
  .eq-flat {
    border: 0; background: rgba(255,255,255,.1); color: rgba(255,255,255,.85);
    border-radius: 99px; padding: 5px 12px; font-size: 11px; font-weight: 600;
    font-family: inherit; cursor: pointer;
  }

  /* ---- radio ---- */
  .radios { display: grid; grid-template-columns: repeat(auto-fit, minmax(168px, 1fr)); gap: 11px; }
  .radio {
    border: 1px solid rgba(255,255,255,.16);
    background: rgba(255,255,255,.08);
    border-radius: 17px; padding: 13px 15px;
    color: #fff; font-family: inherit; cursor: pointer; text-align: left;
    display: flex; align-items: center; gap: 12px;
    transition: background .2s, transform .12s;
  }
  .radio:hover { background: rgba(255,255,255,.15); }
  .radio:active { transform: scale(.98); }
  .rwave { display: flex; align-items: flex-end; gap: 2.5px; height: 20px; flex: none; }
  .rwave i {
    width: 3px; border-radius: 2px; background: var(--c);
    box-shadow: 0 0 8px var(--c); height: 7px;
    animation: eqbar 1.1s ease-in-out infinite;
  }
  .rwave i:nth-child(2) { animation-delay: .18s; height: 15px; }
  .rwave i:nth-child(3) { animation-delay: .36s; height: 10px; }
  .rwave i:nth-child(4) { animation-delay: .54s; height: 18px; }
  @keyframes eqbar { 0%,100% { transform: scaleY(.45); } 50% { transform: scaleY(1); } }
  .rwave i { transform-origin: bottom; }
  .rtx b { display: block; font-size: 14px; font-weight: 600; }
  .rtx em { display: block; font-style: normal; font-size: 11.5px; color: rgba(255,255,255,.6); margin-top: 2px; }

  /* ---- devices ---- */
  .devices { display: grid; grid-template-columns: repeat(auto-fit, minmax(188px, 1fr)); gap: 12px; }
  .dev {
    padding: 14px 16px;
    display: flex; align-items: center; gap: 12px;
    cursor: pointer;
  }
  .dev .dot { font-size: 15px; }
  .dev.on .dot { background: rgba(255,214,140,.3); color: #ffe6b8; }
  .dev .nm { font-size: 14.5px; font-weight: 550; }
  .dev .st { font-size: 12px; color: rgba(255,255,255,.62); }

  /* ---- humidity: a glass of water that fills to the reading ---- */
  .hum {
    grid-column: span 12;
    padding: 16px 18px;
    display: flex; align-items: center; gap: 20px;
    cursor: pointer;
  }
  .gauge { position: relative; width: 132px; height: 132px; flex: none; }
  .gauge svg { width: 100%; height: 100%; display: block; }
  .water { transition: transform 1.4s cubic-bezier(.4,0,.2,1); }
  .w1 { fill: #4fc9c0; opacity: .9; animation: swell 7s linear infinite; }
  .w2 { fill: #7fe3db; opacity: .45; animation: swell 11s linear infinite reverse; }
  @keyframes swell {
    from { transform: translateX(0); }
    to   { transform: translateX(-120px); }
  }
  /* Sits in the upper third so a normal 30-60% reading never cuts the
     digits in half at the waterline. */
  .gval {
    position: absolute; inset: 0;
    display: flex; align-items: flex-start; justify-content: center;
    padding-top: 30px;
    font-size: 33px; font-weight: 300; letter-spacing: -1px;
    color: #ffffff; text-shadow: 0 2px 12px rgba(0,0,0,.55);
    pointer-events: none;
  }
  .gval i {
    font-size: 15px; font-style: normal; opacity: .75;
    align-self: flex-start; margin: 14px 0 0 3px;
  }
  .hum-r { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 7px; }
  .hum-top { display: flex; align-items: center; gap: 10px; }
  .hum-nm { font-size: 16px; font-weight: 550; }
  .hum-verdict { font-size: 13px; color: rgba(255,255,255,.72); }
  .hum-bar {
    position: relative; height: 6px; border-radius: 99px;
    background: rgba(255,255,255,.16); overflow: visible;
  }
  .hum-band {
    position: absolute; top: 0; bottom: 0;
    left: 40%; right: 40%;
    background: rgba(127,227,219,.35); border-radius: 99px;
  }
  .hum-pin {
    position: absolute; top: 50%; width: 12px; height: 12px;
    margin: -6px 0 0 -6px; border-radius: 50%;
    background: #ffffff; box-shadow: 0 0 10px rgba(127,227,219,.9);
    transition: left 1.4s cubic-bezier(.4,0,.2,1);
  }
  .hum-tick {
    position: absolute; top: -5px; width: 2px; height: 16px;
    margin-left: -1px; border-radius: 2px;
    background: rgba(255,255,255,.75);
  }
  .hum-foot { display: flex; gap: 16px; font-size: 12px; color: rgba(255,255,255,.6); }
  .hum.off .w1, .hum.off .w2 { animation-play-state: paused; }
  .hum.off .w1 { fill: rgba(255,255,255,.3); }
  .hum.off .w2 { fill: rgba(255,255,255,.18); }
  @media (max-width: 560px) {
    .hum { flex-direction: column; align-items: stretch; gap: 14px; }
    .gauge { align-self: center; }
  }

  /* ---- header: clock and weather share one panel ---- */
  .hero {
    grid-column: span 12;
    padding: 22px 26px;
    display: flex; align-items: center; gap: 26px;
  }
  .hero-l { flex: 1; min-width: 0; }
  .hero .clock {
    font-size: clamp(40px, 6vw, 64px);
    font-weight: 200;
    line-height: 1;
    margin: 10px 0 8px;
    letter-spacing: -2px;
    font-variant-numeric: tabular-nums;
  }
  .hero .greet { font-size: 14px; color: rgba(255,255,255,.78); }
  .hero-sep { width: 1px; align-self: stretch; background: rgba(255,255,255,.14); }
  .hero-r { flex: 0 0 auto; text-align: right; cursor: pointer; }
  .hero-r .temp {
    font-size: clamp(34px, 4.5vw, 50px); font-weight: 250; line-height: 1;
    margin-top: 10px; font-variant-numeric: tabular-nums;
  }
  .hero-r .cond { font-size: 13px; color: rgba(255,255,255,.72); margin-top: 8px; text-transform: capitalize; }

  /* ---- people ---- */
  .person {
    grid-column: span 3;
    position: relative; overflow: hidden;
    padding: 16px 18px;
    display: flex; align-items: center; gap: 14px;
    cursor: pointer;
    transition: transform .14s, border-color .3s;
  }
  .person:active { transform: scale(.985); }
  /* a soft wash of colour that only lights up when they're in */
  .person::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(120% 90% at 0% 0%, rgba(120,228,170,.22), transparent 62%);
    opacity: 0; transition: opacity .45s;
  }
  .person.home::after { opacity: 1; }
  .person.home { border-color: rgba(167,243,205,.34); }

  .dot {
    position: relative; z-index: 1;
    width: 50px; height: 50px; border-radius: 50%;
    display: grid; place-items: center;
    font-size: 17px; font-weight: 700; letter-spacing: .5px;
    flex: 0 0 auto;
    background: rgba(255,255,255,.12);
    color: rgba(255,255,255,.58);
    box-shadow: 0 0 0 2px rgba(255,255,255,.1);
    transition: background .3s, color .3s, box-shadow .35s;
  }
  .person.home .dot {
    background: linear-gradient(145deg, rgba(120,228,170,.42), rgba(60,180,140,.3));
    color: #eafff5;
    box-shadow: 0 0 0 2px rgba(167,243,205,.6), 0 0 18px rgba(120,228,170,.45);
  }
  /* one slow breath on the ring so "home" feels alive, not just coloured */
  .person.home .dot::before {
    content: ""; position: absolute; inset: -2px; border-radius: 50%;
    border: 1px solid rgba(167,243,205,.55);
    animation: breathe 3.6s ease-in-out infinite;
  }
  @keyframes breathe {
    0%, 100% { transform: scale(1); opacity: .65; }
    50% { transform: scale(1.14); opacity: 0; }
  }
  .pinfo { position: relative; z-index: 1; min-width: 0; }
  .person .nm { font-size: 15.5px; font-weight: 600; letter-spacing: -.1px; }
  .person .st {
    display: inline-flex; align-items: center; gap: 6px;
    margin-top: 5px; padding: 3px 10px 3px 7px;
    border-radius: 99px; background: rgba(255,255,255,.1);
    font-size: 11.5px; font-weight: 600; color: rgba(255,255,255,.72);
  }
  .person .st i {
    width: 6px; height: 6px; border-radius: 50%; flex: none;
    background: rgba(255,255,255,.5);
  }
  .person.home .st { background: rgba(120,228,170,.22); color: #cdfbe5; }
  .person.home .st i { background: #6ee7b7; box-shadow: 0 0 8px #6ee7b7; }

  /* ---- lights ---- */
  .sec { grid-column: span 12; margin-top: 6px; }
  .lights {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(168px, 1fr));
    gap: 12px; align-items: start;
  }
  .light { padding: 16px; position: relative; overflow: hidden; }
  .light .top { display: flex; justify-content: space-between; align-items: flex-start; }
  .pwr {
    width: 30px; height: 30px; border-radius: 50%;
    background: rgba(255,255,255,.14);
    border: 0; cursor: pointer; display: grid; place-items: center;
    color: rgba(255,255,255,.7); font-size: 13px;
    transition: background .2s, color .2s;
  }
  .light { --lc: 255,215,0; --lg: 0; }
  .light.on .pwr {
    background: rgba(var(--lc), .28); color: rgb(var(--lc));
  }
  .light.on {
    background: rgba(var(--lc), calc(var(--lg) * .22));
    border-color: rgba(var(--lc), calc(var(--lg) * .55));
  }
  /* a soft pool of the bulb's own colour behind the tile */
  .light.on::after {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background: radial-gradient(90% 70% at 50% 38%,
      rgba(var(--lc), calc(var(--lg) * .35)), transparent 70%);
    transition: background .5s;
  }
  .light > * { position: relative; z-index: 1; }
  /* a CSS ring rather than a text glyph - renders identically everywhere */
  .bulb {
    display: grid; place-items: center;
    height: 76px; margin: 10px 0 4px;
    cursor: pointer; user-select: none;
  }
  .bulb::before {
    content: "";
    width: 62px; height: 62px;
    border-radius: 50%;
    border: 3px solid rgba(255,255,255,.22);
    transition: border-color .4s, box-shadow .4s;
  }
  .light.on .bulb::before {
    border-color: rgb(var(--lc));
    box-shadow:
      0 0 calc(10px + var(--lg) * 26px) rgba(var(--lc), calc(.25 + var(--lg) * .5)),
      inset 0 0 14px rgba(var(--lc), calc(var(--lg) * .3));
  }
  .light .pct { font-size: 12px; color: rgba(255,255,255,.62); text-align: center; height: 16px; font-variant-numeric: tabular-nums; }
  input[type=range] {
    -webkit-appearance: none; appearance: none;
    width: 100%; height: 5px; margin-top: 10px;
    border-radius: 99px; background: rgba(255,255,255,.22);
    outline: none; cursor: pointer;
  }
  input[type=range]::-webkit-slider-thumb {
    -webkit-appearance: none; appearance: none;
    width: 15px; height: 15px; border-radius: 50%;
    background: #ffffff; border: 0; cursor: pointer;
    box-shadow: 0 1px 5px rgba(0,0,0,.3);
  }
  input[type=range]::-moz-range-thumb {
    width: 15px; height: 15px; border-radius: 50%;
    background: #ffffff; border: 0; cursor: pointer;
    box-shadow: 0 1px 5px rgba(0,0,0,.3);
  }
  input[type=range]:disabled::-webkit-slider-thumb { background: rgba(255,255,255,.3); box-shadow: none; }
  input[type=range]:disabled::-moz-range-thumb { background: rgba(255,255,255,.3); box-shadow: none; }
  .light:not(.on) input[type=range]::-webkit-slider-thumb { background: rgba(255,255,255,.4); }
  .light:not(.on) input[type=range]::-moz-range-thumb { background: rgba(255,255,255,.4); }

  /* ---- single light card (light: in the config) ---- */
  .wrap.solo { border-radius: 22px; padding: 12px; }
  .sec.solo { margin-top: 0; }
  .light.one {
    min-height: 270px;
    padding: 16px 16px 14px;
    display: flex; flex-direction: column;
  }
  .light.one .photo {
    position: absolute; inset: 0;
    background-size: cover; background-position: center;
    opacity: 0; transition: opacity .5s ease;
  }
  .light.one .photo.show { opacity: .5; }
  .light.one.on .photo.show { opacity: .62; }
  .light.one > .top,
  .light.one > .bulb,
  .light.one > .pct,
  .light.one > input { position: relative; z-index: 4; }
  .light.one > .top .label { font-size: 11px; }
  .light.one .bulb { flex: 1; height: auto; min-height: 110px; margin: 4px 0 2px; }
  .light.one .bulb::before { width: 92px; height: 92px; border-width: 4px; }
  .light.one.on .bulb::before {
    box-shadow: 0 0 34px rgba(255,215,0,.6), inset 0 0 22px rgba(255,215,0,.25);
  }
  .light.one .pct { font-size: 13px; height: 18px; }
  .light.one .pwr { width: 34px; height: 34px; font-size: 15px; }
  @media (max-width: 500px) {
    .light.one { min-height: 230px; }
    .light.one .bulb::before { width: 78px; height: 78px; }
  }

  /* ---- chips ---- */
  /* ---- mode buttons ---- */
  #chips { display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 9px; }
  .mode {
    position: relative; overflow: hidden;
    border: 1px solid rgba(255,255,255,.16);
    background: rgba(255,255,255,.07);
    border-radius: 16px; padding: 13px 10px 11px;
    color: rgba(255,255,255,.88); font-family: inherit; cursor: pointer;
    display: flex; flex-direction: column; align-items: center; gap: 7px;
    transition: background .22s, border-color .22s, transform .12s, color .22s;
  }
  .mode:active { transform: scale(.96); }
  .mode .mi {
    width: 34px; height: 34px; border-radius: 11px;
    display: grid; place-items: center; font-size: 15px;
    background: rgba(255,255,255,.1);
    transition: background .22s, color .22s, box-shadow .3s;
  }
  .mode .mn { font-size: 12.5px; font-weight: 600; letter-spacing: -.1px; }
  .mode:hover { background: rgba(255,255,255,.13); }
  .mode.warm .mi { background: rgba(240,180,70,.24); color: #ffd79a; }
  .mode.cool .mi { background: rgba(120,150,230,.22); color: #c3d2ff; }
  .mode.active {
    background: rgba(255,255,255,.93); color: #2a1016;
    border-color: transparent;
    box-shadow: 0 6px 20px rgba(0,0,0,.26);
  }
  .mode.active .mi {
    background: rgba(42,16,22,.1); color: #2a1016;
    box-shadow: 0 0 0 1px rgba(42,16,22,.12) inset;
  }

  .chips { display: flex; flex-wrap: wrap; gap: 9px; }
  .chip {
    border: 1px solid rgba(255,255,255,.18);
    background: rgba(255,255,255,.12);
    color: #ffffff;
    border-radius: 99px; padding: 9px 16px;
    font-size: 13px; font-weight: 550; cursor: pointer;
    display: inline-flex; align-items: center; gap: 7px;
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    transition: background .2s, color .2s, border-color .2s;
  }
  .chip:hover { background: rgba(255,255,255,.2); }
  .chip.active { background: rgba(255,255,255,.94); color: #3d3156; border-color: transparent; }
  .chip.alert { background: rgba(255,138,138,.28); border-color: rgba(255,170,170,.42); color: #ffdcdc; }
  .chip.warn {
    background: rgba(255,196,84,.2); border-color: rgba(255,208,120,.45);
    color: #ffe2ad; font-style: italic;
  }

  /* ---- modes panel ---- */
  .modes { grid-column: span 6; padding: 16px 18px; display: flex; flex-direction: column; gap: 12px; justify-content: center; }

  /* ---- player ---- */
  .wrap { --ac: 232,199,90; --ac2: 255,120,90; }

  /* ---- album art everywhere ---- */
  .artbleed {
    position: absolute; inset: 0; z-index: 0;
    overflow: hidden; border-radius: inherit;
    opacity: 0; transition: opacity 1.1s ease;
    pointer-events: none;
    background: inherit;
  }
  .artbleed.show { opacity: 1; }
  /* the cover, blown up and blurred until it is just colour and shape */
  .artbleed::before {
    content: ""; position: absolute; inset: -40%;
    background: inherit;
    background-size: cover; background-position: center;
    filter: blur(50px) saturate(1.6) brightness(.9);
    transform: scale(1.15);
  }
  /* and a veil over it so the words stay readable on any cover */
  .artbleed::after {
    content: ""; position: absolute; inset: 0;
    background: linear-gradient(105deg,
      rgba(16,7,11,.7) 0%, rgba(16,7,11,.42) 45%, rgba(16,7,11,.66) 100%);
  }
  .player > *:not(.artbleed) { position: relative; z-index: 1; }
  .player {
    border-color: rgba(var(--ac), .3);
    box-shadow: 0 16px 44px rgba(0,0,0,.4), 0 0 44px rgba(var(--ac), .14);
    transition: border-color .9s, box-shadow .9s;
  }
  .player .art {
    box-shadow: 0 10px 30px rgba(0,0,0,.45), 0 0 26px rgba(var(--ac), .35);
    transition: box-shadow .9s;
  }
  .player .psrc { color: rgba(var(--ac), .9); transition: color .9s; }

  .player {
    grid-column: span 12;
    padding: 20px 22px;
    display: flex; align-items: center; gap: 22px;
    flex-wrap: wrap;
  }
  /* art + meta + controls stay on the first line; the search row wraps
     onto its own line underneath */
  .player > .art, .player > .pmeta, .player > .pctrl { order: 1; }
  .art {
    width: 108px; height: 108px; border-radius: 18px; flex: 0 0 auto;
    background: rgba(255,255,255,.14) center/cover no-repeat;
    display: grid; place-items: center; font-size: 34px;
    box-shadow: 0 10px 28px rgba(0,0,0,.35);
  }
  .pmeta { flex: 1; min-width: 0; }
  .psrc {
    font-size: 10.5px; letter-spacing: 2.2px; text-transform: uppercase;
    color: rgba(255,255,255,.55); font-weight: 600;
  }
  .ptitle {
    font-size: 21px; font-weight: 600; margin-top: 7px; letter-spacing: -.2px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .partist {
    font-size: 13.5px; color: rgba(255,255,255,.68); margin-top: 3px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .pbar {
    height: 4px; border-radius: 99px; margin-top: 16px;
    background: rgba(255,255,255,.2); overflow: hidden;
  }
  .pfill {
    height: 100%; width: 0%; border-radius: 99px;
    background: linear-gradient(90deg, rgba(var(--ac2),.9), rgb(var(--ac)));
    box-shadow: 0 0 10px rgba(var(--ac), .7);
    transition: width .9s linear, background .8s;
  }
  .ptimes {
    display: flex; justify-content: space-between; margin-top: 7px;
    font-size: 11.5px; color: rgba(255,255,255,.55); font-variant-numeric: tabular-nums;
  }
  .pctrl { flex: 0 0 auto; display: flex; flex-direction: column; align-items: center; gap: 14px; }
  .pbtns { display: flex; align-items: center; gap: 14px; }
  .mbtn {
    width: 44px; height: 44px; border-radius: 50%; flex: 0 0 auto;
    background: rgba(255,255,255,.14); border: 0; color: #ffffff;
    font-size: 16px; cursor: pointer; display: grid; place-items: center;
    transition: background .2s, transform .12s;
  }
  .mbtn:hover { background: rgba(255,255,255,.24); }
  .mbtn:active { transform: scale(.93); }
  .mbtn.big {
    width: 62px; height: 62px; font-size: 22px;
    background: #ffffff; color: #2a1016;
    box-shadow: 0 6px 20px rgba(0,0,0,.3);
  }
  .mbtn.big:hover { background: #ffffff; }
  .mbtn.sm { width: 36px; height: 36px; font-size: 13px; background: rgba(255,255,255,.08); }
  .mbtn.act {
    background: rgb(var(--ac)); color: #17090d;
    box-shadow: 0 0 16px rgba(var(--ac), .6);
    transition: background .9s, box-shadow .9s;
  }
  .mbtn.dis { opacity: .3; cursor: not-allowed; }
  .pvol { display: flex; align-items: center; gap: 7px; width: 290px; }
  .pvol span { font-size: 13px; opacity: .65; }
  .pvol b {
    font-size: 12px; font-weight: 600; width: 26px; text-align: right;
    color: rgba(255,255,255,.75); font-variant-numeric: tabular-nums;
  }
  .pvol input[type=range] { margin-top: 0; flex: 1; }

  .unavail { opacity: .4; filter: grayscale(1); }

  @media (max-width: 820px) {
    .hero { flex-direction: column; align-items: stretch; gap: 16px; }
    .hero-sep { width: auto; height: 1px; align-self: auto; }
    .hero-r { text-align: left; }
    .person { grid-column: span 6; }
    .modes { grid-column: span 12; }
    .player { flex-direction: column; align-items: stretch; gap: 16px; }
    .art { width: 100%; height: 190px; }
    .pmeta { text-align: center; }
    .pctrl { gap: 16px; }
    .pvol { width: 100%; }
    .wrap { padding: 16px; border-radius: 22px; }
  }

  /* ---- listening profiles ----
     Each one says what it is for, because "Movie" alone does not tell you
     whether it will wake the neighbours. */
  .profs {
    display: grid; gap: 9px;
    grid-template-columns: repeat(auto-fit, minmax(188px, 1fr));
  }
  .prof {
    all: unset; box-sizing: border-box; cursor: pointer;
    display: flex; align-items: center; gap: 11px;
    padding: 12px 13px; border-radius: 14px;
    background: rgba(255,255,255,.06);
    border: 1px solid rgba(255,255,255,.1);
    font-family: inherit;
    transition: background .2s, border-color .2s, box-shadow .2s, transform .1s;
  }
  .prof:active { transform: translateY(1px); }
  .prof:focus-visible { outline: 2px solid rgb(var(--ac)); outline-offset: 2px; }
  .prof.on {
    background: rgba(var(--pc), .16);
    border-color: rgba(var(--pc), .75);
    box-shadow: 0 0 0 1px rgba(var(--pc), .4), 0 8px 22px rgba(0,0,0,.3);
  }
  .prof-dot {
    width: 11px; height: 11px; border-radius: 50%; flex: none;
    background: rgb(var(--pc)); opacity: .45;
    transition: opacity .2s, box-shadow .2s;
  }
  .prof.on .prof-dot { opacity: 1; box-shadow: 0 0 10px rgba(var(--pc), .85); }
  .prof-tx { min-width: 0; }
  .prof-tx b {
    display: block; font-size: 14px; font-weight: 650; line-height: 1.2;
  }
  .prof-tx em {
    display: block; font-style: normal; font-size: 11px; margin-top: 2px;
    color: rgba(255,255,255,.58); line-height: 1.35;
  }
  .prof-note {
    font-size: 12px; color: rgba(255,255,255,.72);
    max-height: 0; overflow: hidden; opacity: 0;
    transition: max-height .25s ease, opacity .25s ease, margin .25s ease;
  }
  .prof-note.on { max-height: 40px; opacity: 1; margin-top: 10px; }
  @media (max-width: 680px) {
    .profs { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 8px; }
    .prof { padding: 11px; }
    .prof-tx em { display: none; }
  }

  /* ---- albums ----
     Tiles are set like record sleeves: artist small and spaced at the top,
     title large at the foot. Where Music Assistant hands us a cover we use
     it; where it doesn't, the typography is the sleeve rather than a grey
     box with a broken image in it. */
  .alb-note {
    font-size: 12px; line-height: 1.4; color: rgba(255,255,255,.72);
    max-height: 0; overflow: hidden; opacity: 0;
    transition: max-height .25s ease, opacity .25s ease, margin .25s ease;
  }
  .alb-note.on { max-height: 40px; opacity: 1; margin-bottom: 8px; }
  .alb-tabs {
    display: flex; gap: 7px; flex-wrap: wrap; margin-bottom: 12px;
  }
  .alb-tab {
    all: unset; box-sizing: border-box; cursor: pointer;
    min-height: 34px; padding: 0 14px;
    display: inline-grid; place-items: center; border-radius: 999px;
    border: 1px solid rgba(255,255,255,.14);
    background: rgba(255,255,255,.06);
    font-family: inherit; font-size: 12.5px; font-weight: 600;
    color: rgba(255,255,255,.72);
    transition: background .2s, color .2s, border-color .2s;
  }
  .alb-tab.on {
    background: rgb(var(--gc)); border-color: transparent;
    color: #17090d; font-weight: 700;
  }

  /* the shelf scrolls on its own so the page doesn't grow forever */
  .alb-shelf {
    position: relative;
    max-height: 460px; overflow-y: auto; overscroll-behavior: contain;
    -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 14px,
                        #000 calc(100% - 14px), transparent 100%);
            mask-image: linear-gradient(180deg, transparent 0, #000 14px,
                        #000 calc(100% - 14px), transparent 100%);
    padding: 10px 2px;
  }
  .alb-shelf::-webkit-scrollbar { width: 6px; }
  .alb-shelf::-webkit-scrollbar-thumb {
    background: rgba(255,255,255,.18); border-radius: 3px;
  }
  .alb-grid {
    display: grid; gap: 12px;
    grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
  }
  .alb-grp { display: none; }
  .alb-grp.on { display: block; }

  /* every box in a sleeve counts its padding inside its width, or a 12px
     pad pushes the art 24px wider than the tile it sits in */
  .alb, .alb *, .alb-tab { box-sizing: border-box; }

  .alb {
    all: unset; box-sizing: border-box; cursor: pointer;
    position: relative; display: block; border-radius: 10px;
    aspect-ratio: 1 / 1;
    overflow: hidden; isolation: isolate;
    box-shadow: 0 6px 20px rgba(0,0,0,.45), 0 0 0 1px rgba(255,255,255,.07);
    transition: transform .16s ease, box-shadow .16s ease;
  }
  .alb:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(0,0,0,.55); }
  .alb:active { transform: translateY(0) scale(.985); }
  .alb:focus-visible { outline: 2px solid rgb(var(--ac)); outline-offset: 2px; }
  .alb-art {
    position: relative; width: 100%; height: 100%;
    display: flex; flex-direction: column; justify-content: space-between;
    padding: 11px 12px;
    background:
      radial-gradient(120% 90% at 15% 8%, rgba(255,255,255,.2), transparent 62%),
      linear-gradient(155deg, rgb(var(--ic)) 0%, rgba(0,0,0,.84) 108%);
    background-size: cover; background-position: center;
  }
  /* the spindle hole, just visible - it reads as a record without shouting */
  .alb-art::after {
    content: ""; position: absolute; right: -26px; bottom: -26px;
    width: 86px; height: 86px; border-radius: 50%;
    border: 11px solid rgba(255,255,255,.07);
  }
  /* where a real cover loads, the lettering stays but gets a scrim under it
     so it is still readable over someone else's artwork */
  .alb-art.has-img::after { display: none; }
  .alb-art.has-img::before {
    content: ""; position: absolute; inset: 0;
    background: linear-gradient(180deg, rgba(0,0,0,.5) 0, transparent 38%,
                transparent 46%, rgba(0,0,0,.78) 100%);
  }
  .alb-ar {
    font-size: 9px; font-weight: 800; letter-spacing: 1.3px;
    text-transform: uppercase; color: rgba(255,255,255,.74);
    line-height: 1.35; z-index: 1; min-width: 0; overflow-wrap: break-word;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
    overflow: hidden;
    text-shadow: 0 1px 3px rgba(0,0,0,.6);
  }
  .alb-ti {
    font-size: 15px; font-weight: 800; line-height: 1.14;
    letter-spacing: -.3px; color: #fff; z-index: 1;
    min-width: 0; overflow-wrap: break-word; hyphens: none;
    display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical;
    overflow: hidden;
    text-shadow: 0 1px 4px rgba(0,0,0,.6);
  }
  .alb-ti.lg { font-size: 13px; letter-spacing: -.2px; }
  .alb-ti.xl { font-size: 11.5px; letter-spacing: 0; line-height: 1.2; }
  /* queue button, top right of the sleeve */
  .alb-q {
    all: unset; box-sizing: border-box; cursor: pointer;
    position: absolute; top: 7px; right: 7px; z-index: 2;
    width: 30px; height: 30px; border-radius: 50%;
    display: grid; place-items: center;
    background: rgba(0,0,0,.5); backdrop-filter: blur(6px);
    border: 1px solid rgba(255,255,255,.2);
    color: #fff; font-size: 16px; line-height: 1;
    opacity: 0; transition: opacity .18s, transform .12s;
  }
  .alb:hover .alb-q, .alb:focus-within .alb-q { opacity: 1; }
  .alb-q:active { transform: scale(.9); }
  .alb.playing { box-shadow: 0 0 0 2px rgb(var(--ac)), 0 10px 28px rgba(0,0,0,.5); }

  @media (max-width: 680px) {
    .alb-grid { gap: 10px; grid-template-columns: repeat(auto-fill, minmax(106px, 1fr)); }
    .alb-shelf { max-height: 400px; }
    .alb-ti { font-size: 13px; }
    .alb-q { opacity: 1; width: 34px; height: 34px; }
    .alb-tab { min-height: 38px; padding: 0 16px; }
  }
  @media (hover: none) {
    .alb-q { opacity: 1; }
  }

  /* ---- language switch ----
     Two words, one lit. Small enough to live in a corner, big enough to
     hit with a thumb. */
  .lang {
    display: inline-flex; gap: 2px; padding: 2px;
    border-radius: 999px; background: rgba(0,0,0,.3);
    border: 1px solid rgba(255,255,255,.14);
    flex: none;
  }
  .lang button {
    all: unset; box-sizing: border-box; cursor: pointer;
    min-width: 38px; min-height: 28px; padding: 0 10px;
    display: grid; place-items: center; border-radius: 999px;
    font-family: inherit; font-size: 11px; font-weight: 800; letter-spacing: 1px;
    color: rgba(255,255,255,.6);
    transition: background .18s, color .18s;
  }
  .lang button.on { background: rgba(255,255,255,.92); color: #17090d; }
  .hero-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
  .rcvr-left .lang { align-self: flex-start; }
  .rcvr-left .lang button { min-width: 32px; min-height: 24px; font-size: 10px; }

  /* ---- player: function row ----
     The four little knobs on the deck were decoration that happened to be
     clickable. These are buttons, labelled, thumb sized. */
  .fnrow {
    display: flex; flex-wrap: wrap; gap: 8px; flex: 1 1 100%;
  }
  .fnbtn {
    all: unset; box-sizing: border-box; cursor: pointer;
    flex: 1 1 86px; min-height: 40px; padding: 0 10px;
    display: inline-flex; align-items: center; justify-content: center; gap: 7px;
    border-radius: 7px;
    border: 1px solid rgba(255,255,255,.14);
    background: linear-gradient(180deg, rgba(255,255,255,.1), rgba(255,255,255,.02));
    box-shadow: inset 0 1px 0 rgba(255,255,255,.12), 0 2px 0 rgba(0,0,0,.45);
    font-family: inherit; font-size: 11px; font-weight: 700; letter-spacing: .6px;
    text-transform: uppercase; color: rgba(255,255,255,.8);
    transition: transform .08s, background .2s;
  }
  .fnbtn:active { transform: translateY(2px); box-shadow: inset 0 1px 0 rgba(255,255,255,.12); }
  .fnbtn.on {
    background: rgb(var(--ac)); color: #17090d; border-color: transparent;
    box-shadow: 0 0 13px rgba(var(--ac), .5);
  }
  .fnbtn i {
    width: 7px; height: 7px; border-radius: 50%; flex: none;
    background: rgba(255,255,255,.22);
  }
  .fnbtn.on i { background: rgba(23,9,13,.55); }

  /* the player's volume slider is the one you reach for most, so it gets a
     thicker track and a thumb you can actually land on with a thumb */
  .rcvr .pvol input[type=range] {
    height: 8px; border-radius: 99px;
    background: rgba(255,255,255,.26);
  }
  .rcvr .pvol input[type=range]::-webkit-slider-thumb {
    width: 24px; height: 24px;
    box-shadow: 0 2px 8px rgba(0,0,0,.5), 0 0 0 1px rgba(0,0,0,.25);
  }
  .rcvr .pvol input[type=range]::-moz-range-thumb {
    width: 24px; height: 24px;
    box-shadow: 0 2px 8px rgba(0,0,0,.5), 0 0 0 1px rgba(0,0,0,.25);
  }

  /* the progress bar doubles as a scrubber where the player can seek */
  .pbar.seekable { cursor: pointer; padding: 7px 0; margin-top: 3px; background: none; }
  .pbar.seekable > .pfill { pointer-events: none; }
  .pbar.seekable::before {
    content: ""; position: absolute; left: 0; right: 0; top: 50%;
    height: 4px; margin-top: -2px; border-radius: 3px;
    background: rgba(255,255,255,.18);
  }

  /* ---- budget ----
     A month on one screen: what comes in, what is set aside, what is left
     to spend and how much that is per day for the days still to come. */
  .bud {
    grid-column: span 12;
    display: flex; flex-direction: column; gap: 14px; padding: 18px;
  }
  .bud-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
  .bud-ttl { font-size: 17px; font-weight: 700; letter-spacing: .2px; }
  .bud-sub {
    font-size: 11.5px; color: rgba(255,255,255,.6); margin-top: 3px;
  }
  .bud-big {
    display: flex; align-items: baseline; gap: 10px; flex-wrap: wrap;
  }
  .bud-left {
    font-size: 38px; font-weight: 800; line-height: 1;
    font-variant-numeric: tabular-nums; letter-spacing: -1px;
  }
  .bud-left.red { color: #ff7b6e; }
  .bud-cur { font-size: 15px; font-weight: 600; color: rgba(255,255,255,.6); }
  .bud-day {
    margin-left: auto; text-align: right; font-size: 12px;
    color: rgba(255,255,255,.72); line-height: 1.5;
  }
  .bud-day b { display: block; font-size: 19px; color: #fff; font-variant-numeric: tabular-nums; }

  .bud-track {
    position: relative; height: 10px; border-radius: 6px;
    background: rgba(0,0,0,.3); overflow: hidden;
    box-shadow: inset 0 1px 3px rgba(0,0,0,.5);
  }
  .bud-fill {
    position: absolute; left: 0; top: 0; bottom: 0; width: 0%;
    border-radius: 6px; transition: width .5s ease;
    background: linear-gradient(90deg, #4fb286, #c9a227);
  }
  .bud-fill.red { background: linear-gradient(90deg, #e8734a, #ff5a4e); }
  .bud-mark {
    position: absolute; top: -3px; bottom: -3px; width: 2px;
    background: rgba(255,255,255,.75); border-radius: 2px;
  }

  /* income / savings strip */
  .bud-tops {
    display: grid; gap: 9px;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  }
  .bud-top {
    all: unset; box-sizing: border-box; cursor: pointer; text-align: left;
    padding: 11px 12px; border-radius: 13px;
    background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.1);
    font-family: inherit; display: block;
  }
  .bud-top em {
    font-style: normal; display: block; font-size: 10px; font-weight: 700;
    letter-spacing: 1px; text-transform: uppercase;
    color: rgba(255,255,255,.5); margin-bottom: 5px;
  }
  .bud-top b { font-size: 17px; font-weight: 700; font-variant-numeric: tabular-nums; }
  .bud-top i { font-style: normal; font-size: 11px; color: rgba(255,255,255,.5); margin-left: 3px; }

  /* one row per category - two up once there is room for them */
  .bud-cats {
    display: grid; gap: 9px;
    grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
    align-items: start;
  }
  .bcat {
    border-radius: 15px; padding: 12px 13px;
    background: rgba(255,255,255,.06);
    border: 1px solid rgba(255,255,255,.09);
    transition: box-shadow .3s, background .3s, border-color .3s;
  }
  .bcat.here {
    background: rgba(255,255,255,.12);
    border-color: rgba(var(--bc), .75);
    box-shadow: 0 0 0 1px rgba(var(--bc), .45), 0 8px 26px rgba(0,0,0,.35);
  }
  .bcat-top { display: flex; align-items: center; gap: 9px; }
  .bcat-dot {
    width: 10px; height: 10px; border-radius: 50%; flex: none;
    background: rgb(var(--bc)); box-shadow: 0 0 9px rgba(var(--bc), .7);
  }
  .bcat-nm { font-size: 14px; font-weight: 600; flex: 1; min-width: 0; }
  .bcat-fix {
    font-size: 9px; font-weight: 700; letter-spacing: .8px; text-transform: uppercase;
    padding: 3px 7px; border-radius: 999px;
    background: rgba(255,255,255,.1); color: rgba(255,255,255,.55);
  }
  .bcat-fig {
    font-size: 13px; font-variant-numeric: tabular-nums;
    color: rgba(255,255,255,.78); white-space: nowrap;
  }
  .bcat-fig b { color: #fff; font-weight: 700; }
  .bcat-fig.red b { color: #ff7b6e; }
  .bcat-track {
    position: relative; height: 7px; border-radius: 5px; margin: 9px 0 0;
    background: rgba(0,0,0,.3); overflow: hidden;
  }
  .bcat-fill {
    position: absolute; left: 0; top: 0; bottom: 0; width: 0%;
    border-radius: 5px; background: rgb(var(--bc)); transition: width .5s ease;
  }
  .bcat-fill.red { background: #ff5a4e; }
  .bcat-foot {
    display: flex; align-items: center; gap: 7px; flex-wrap: wrap;
    margin-top: 10px;
  }
  .bcat-foot .hint {
    font-size: 11px; color: rgba(255,255,255,.52); margin-right: auto;
  }
  .bq {
    all: unset; box-sizing: border-box; cursor: pointer;
    min-height: 34px; min-width: 46px; padding: 0 11px;
    display: inline-grid; place-items: center; border-radius: 9px;
    background: rgba(255,255,255,.1); border: 1px solid rgba(255,255,255,.14);
    font-family: inherit; font-size: 12.5px; font-weight: 700;
    color: rgba(255,255,255,.88);
    font-variant-numeric: tabular-nums;
    transition: transform .08s, background .2s;
  }
  .bq:active { transform: translateY(2px); }
  .bq.undo { color: #ffb4ab; min-width: 40px; }
  .bq.edit { color: rgba(255,255,255,.7); }

  /* inline editing: the figure becomes a field in place */
  .bedit {
    all: unset; box-sizing: border-box;
    width: 110px; min-height: 34px; padding: 0 10px; border-radius: 9px;
    background: rgba(255,255,255,.14); border: 1px solid rgba(var(--ac), .8);
    color: #fff; font-family: inherit; font-size: 14px; font-weight: 700;
    font-variant-numeric: tabular-nums; text-align: right;
  }
  .bud-note {
    font-size: 12px; line-height: 1.5; color: rgba(255,255,255,.6);
  }
  .bud-shop {
    display: flex; align-items: center; gap: 11px;
    padding: 12px 14px; border-radius: 15px;
    background: rgba(79,178,134,.18);
    border: 1px solid rgba(79,178,134,.5);
  }
  .bud-shop .cart { flex: none; color: #8fe3b6; }
  .bud-shop div { min-width: 0; }
  .bud-shop b { display: block; font-size: 14px; font-weight: 700; }
  .bud-shop em {
    font-style: normal; display: block; font-size: 12px;
    color: rgba(255,255,255,.72); margin-top: 2px;
  }

  @media (max-width: 680px) {
    .bud { padding: 14px; gap: 12px; }
    .bud-tops { grid-template-columns: repeat(2, 1fr); }
    .bud-left { font-size: 32px; }
    .bud-day { margin-left: 0; text-align: left; width: 100%; }
    .bcat-top { flex-wrap: wrap; }
    .bcat-fig { width: 100%; }
    .bq { flex: 1 1 auto; }
    .bcat-foot .hint { flex: 1 1 100%; margin: 0 0 2px; }
  }

  /* =====================================================================
     PRO THEME  (theme: pro - the default; theme: classic restores the
     festive look). Everything here is scoped to .wrap.pro, so removing
     this block, or setting theme: classic, leaves the old card untouched.
     ===================================================================== */
  .wrap.pro {
    --pro-accent: 226,178,124;      /* warm brass - the one accent colour */
    --pro-surface: rgba(255,255,255,.045);
    --pro-surface-hi: rgba(255,255,255,.075);
    --pro-line: rgba(255,255,255,.085);
    --pro-text: #eef1f6;
    --pro-mute: rgba(226,232,243,.58);
    --ac: 226,178,124; --ac2: 126,170,255;
    border-radius: 26px;
    padding: 18px;
    color: var(--pro-text);
    font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    box-shadow: inset 0 0 0 1px rgba(255,255,255,.05);
  }
  .wrap.pro .grid { gap: 12px; }

  /* surfaces: quiet, flat, hairline border - no glow, no heavy shadow */
  .wrap.pro .glass,
  .wrap.pro.has-bg .glass {
    background: var(--pro-surface);
    border: 1px solid var(--pro-line);
    border-radius: 20px;
    box-shadow: 0 1px 0 rgba(255,255,255,.04) inset, 0 10px 30px rgba(0,0,0,.22);
    backdrop-filter: blur(18px) saturate(120%);
    -webkit-backdrop-filter: blur(18px) saturate(120%);
  }
  .wrap.pro.has-bg .glass { background: rgba(10,14,22,.62); }

  /* type: one small caps label style, tighter and calmer */
  .wrap.pro .label,
  .wrap.pro.has-bg .label {
    font-size: 11px; letter-spacing: 1.3px; font-weight: 600;
    color: var(--pro-mute); text-shadow: none;
  }
  .wrap.pro .sec > .label { margin: 4px 4px 10px; display: block; }

  /* header */
  .wrap.pro .hero { padding: 22px 24px; }
  .wrap.pro .hero .clock { font-weight: 300; letter-spacing: -1.5px; margin: 8px 0 6px; }
  .wrap.pro .hero .greet { color: var(--pro-mute); font-size: 14px; }
  .wrap.pro .hero-sep { background: var(--pro-line); }
  .wrap.pro .hero-r .temp { font-weight: 300; }
  .wrap.pro .hero-r .cond { color: var(--pro-mute); }
  .wrap.pro .lang { background: rgba(255,255,255,.06); border: 1px solid var(--pro-line); }
  .wrap.pro .lang button { color: var(--pro-mute); }
  .wrap.pro .lang button.on { background: rgba(var(--pro-accent), .95); color: #1b1408; }

  /* people */
  .wrap.pro .person { padding: 14px 16px; }
  .wrap.pro .person.home { border-color: rgba(110,220,160,.28); }
  .wrap.pro .person::after { background: radial-gradient(120% 90% at 0% 0%, rgba(110,220,160,.12), transparent 60%); }
  .wrap.pro .dot { width: 44px; height: 44px; font-size: 15px; background: rgba(255,255,255,.07); box-shadow: 0 0 0 1px var(--pro-line); }
  .wrap.pro .person.home .dot { background: rgba(110,220,160,.18); box-shadow: 0 0 0 1.5px rgba(110,220,160,.55); color: #d9ffec; }
  .wrap.pro .person.home .dot::before { display: none; }
  .wrap.pro .person .st { background: rgba(255,255,255,.06); color: var(--pro-mute); }
  .wrap.pro .person.home .st { background: rgba(110,220,160,.14); color: #bff3d8; }
  .wrap.pro .person.home .st i { box-shadow: none; }

  /* buttons: modes, chips, tabs, filter pills */
  .wrap.pro .tabs { background: var(--pro-surface); border: 1px solid var(--pro-line); }
  .wrap.pro .tab { color: var(--pro-mute); }
  .wrap.pro .tab:hover { color: var(--pro-text); }
  .wrap.pro .tab.active { background: rgba(var(--pro-accent), .96); color: #1b1408; }
  .wrap.pro .mode,
  .wrap.pro.has-bg .mode { background: var(--pro-surface); border: 1px solid var(--pro-line); border-radius: 16px; color: var(--pro-text); }
  .wrap.pro .mode:hover { background: var(--pro-surface-hi); }
  .wrap.pro .mode .mi { background: rgba(255,255,255,.06); }
  .wrap.pro .mode.active,
  .wrap.pro.has-bg .mode.active { background: rgba(var(--pro-accent), .16); border-color: rgba(var(--pro-accent), .6); color: #fff; box-shadow: none; }
  .wrap.pro .mode.active .mi { background: rgba(var(--pro-accent), .95); color: #1b1408; box-shadow: none; }
  .wrap.pro .chip,
  .wrap.pro.has-bg .chip { background: var(--pro-surface); border-color: var(--pro-line); color: var(--pro-text); }
  .wrap.pro .chip:hover { background: var(--pro-surface-hi); }
  .wrap.pro .chip.active,
  .wrap.pro.has-bg .chip.on { background: rgba(var(--pro-accent), .95); color: #1b1408; }
  .wrap.pro .chip.alert { background: rgba(255,120,120,.14); border-color: rgba(255,140,140,.4); color: #ffc9c9; }
  .wrap.pro .chip.warn { background: rgba(255,196,84,.12); border-color: rgba(255,208,120,.35); color: #ffe2ad; font-style: normal; }
  .wrap.pro .fx button { background: var(--pro-surface); border-color: var(--pro-line); }
  .wrap.pro .fx button.on { background: rgba(var(--pro-accent), .95); color: #1b1408; }

  /* lights: tidy tile, thin ring, restrained glow */
  .wrap.pro .light { padding: 14px 16px 16px; }
  .wrap.pro .light.on {
    background: rgba(var(--lc), calc(var(--lg) * .10));
    border-color: rgba(var(--lc), calc(var(--lg) * .38));
  }
  .wrap.pro .light.on::after {
    background: radial-gradient(80% 60% at 50% 34%, rgba(var(--lc), calc(var(--lg) * .16)), transparent 70%);
  }
  .wrap.pro .pwr { width: 28px; height: 28px; background: rgba(255,255,255,.07); color: var(--pro-mute); }
  .wrap.pro .light.on .pwr { background: rgba(var(--lc), .22); color: rgb(var(--lc)); }
  .wrap.pro .bulb { height: 70px; margin: 8px 0 2px; }
  .wrap.pro .bulb::before { width: 54px; height: 54px; border-width: 2px; border-color: rgba(255,255,255,.18); }
  .wrap.pro .light.on .bulb::before {
    box-shadow: 0 0 calc(6px + var(--lg) * 16px) rgba(var(--lc), calc(.18 + var(--lg) * .3)),
                inset 0 0 10px rgba(var(--lc), calc(var(--lg) * .18));
  }
  .wrap.pro .light .pct { color: var(--pro-mute); font-weight: 500; }
  .wrap.pro input[type=range] { height: 4px; background: rgba(255,255,255,.14); }
  .wrap.pro input[type=range]::-webkit-slider-thumb { width: 16px; height: 16px; box-shadow: 0 0 0 4px rgba(255,255,255,.08), 0 1px 4px rgba(0,0,0,.4); }
  .wrap.pro input[type=range]::-moz-range-thumb { width: 16px; height: 16px; box-shadow: 0 0 0 4px rgba(255,255,255,.08), 0 1px 4px rgba(0,0,0,.4); }

  /* devices, humidity, status */
  .wrap.pro .dev { background: var(--pro-surface); border-color: var(--pro-line); }

  /* music: calmer cards, accent instead of white-on-white */
  .wrap.pro .mood,
  .wrap.pro.has-bg .mood { background: var(--pro-surface); border-color: var(--pro-line); }
  .wrap.pro .mood:hover { background: var(--pro-surface-hi); border-color: rgba(255,255,255,.16); }
  .wrap.pro .mood::after { opacity: .10; }
  .wrap.pro .mood::before { box-shadow: none; }
  .wrap.pro .prof,
  .wrap.pro .amb,
  .wrap.pro .spk,
  .wrap.pro .radio { border-color: var(--pro-line); }
  .wrap.pro .alb-tab.on,
  .wrap.pro .srch-types button.on,
  .wrap.pro .eq-sw button.on { background: rgba(var(--pro-accent), .95); color: #1b1408; }
  .wrap.pro .ptile-art,
  .wrap.pro .alb-art { box-shadow: 0 6px 18px rgba(0,0,0,.4); }


  /* the same narrow layout, driven by the card's own width rather than the
     screen's, so a narrow column on a big display behaves like a phone */
  .wrap.pro { container-type: inline-size; }
  @container (max-width: 820px) {
    .wrap.pro .hero { flex-direction: column; align-items: stretch; gap: 16px; }
    .wrap.pro .hero-sep { width: auto; height: 1px; align-self: auto; }
    .wrap.pro .hero-r { text-align: left; }
    .wrap.pro .person { grid-column: span 6; }
    .wrap.pro .modes { grid-column: span 12; }
  
  }
  @media (max-width: 520px) {
    .wrap.pro { padding: 12px; border-radius: 22px; }
    .wrap.pro .hero { padding: 18px; }
  }

  /* =====================================================================
     CHRISTMAS POLISH  (the default theme). Scoped to .wrap.xmas: deep
     burgundy glass, gold instead of white for "active", a string of fairy
     lights along the top. theme: pro or another palette leaves it alone.
     ===================================================================== */
  .wrap.xmas {
    --gold: 244,206,130;
    --gold-hi: linear-gradient(145deg, #f8e3a6, #e2b45a);
    --x-surface: rgba(34,4,10,.36);
    --x-surface-hi: rgba(52,8,16,.46);
    --x-line: rgba(255,226,176,.15);
    --x-mute: rgba(255,228,190,.66);
    --ac: 244,206,130; --ac2: 255,120,90;
    border-radius: 28px;
    padding: 30px 18px 18px;
    font-family: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
    box-shadow: inset 0 0 0 1px rgba(255,226,176,.12), inset 0 1px 0 rgba(255,240,210,.18);
  }
  .wrap.xmas.solo { padding: 12px; border-radius: 22px; box-shadow: none; }

  /* the vignette: pulls the eye to the middle, keeps the corners rich */
  .wrap.xmas .decor:first-of-type { z-index: 1; }

  /* ---- fairy lights ---- */
  .wrap.xmas::before, .wrap.xmas::after {
    content: ""; position: absolute; left: 0; right: 0; top: 0; height: 24px;
    z-index: 4; pointer-events: none;
    background-repeat: repeat-x;
    background-size: 120px 24px, 120px 24px, 100% 24px;
    animation: xtwinkle 2.8s ease-in-out infinite;
  }
  .wrap.xmas::before {
    background-image:
      radial-gradient(circle at 50% 10px, #ff6a5c 0 3.2px, rgba(255,106,92,.35) 4px, transparent 7px),
      radial-gradient(circle at 50% 10px, #7be6a8 0 3.2px, rgba(123,230,168,.35) 4px, transparent 7px),
      linear-gradient(rgba(255,236,200,.22), rgba(255,236,200,.22));
    background-position: 0 0, 60px 0, 0 4px;
    background-size: 120px 24px, 120px 24px, 100% 1px;
  }
  .wrap.xmas::after {
    background-image:
      radial-gradient(circle at 50% 10px, #ffd86a 0 3.2px, rgba(255,216,106,.35) 4px, transparent 7px),
      radial-gradient(circle at 50% 10px, #86bcff 0 3.2px, rgba(134,188,255,.35) 4px, transparent 7px);
    background-position: 30px 0, 90px 0;
    background-size: 120px 24px, 120px 24px;
    animation-delay: -1.4s;
  }
  .wrap.xmas.solo::before, .wrap.xmas.solo::after { display: none; }
  @keyframes xtwinkle { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
  @media (prefers-reduced-motion: reduce) {
    .wrap.xmas::before, .wrap.xmas::after { animation: none; }
  }

  /* ---- surfaces ---- */
  .wrap.xmas .glass,
  .wrap.xmas.has-bg .glass {
    background: var(--x-surface);
    border: 1px solid var(--x-line);
    border-radius: 22px;
    box-shadow: inset 0 1px 0 rgba(255,240,210,.08), 0 14px 34px rgba(20,0,4,.32);
    backdrop-filter: blur(16px) saturate(125%);
    -webkit-backdrop-filter: blur(16px) saturate(125%);
  }
  .wrap.xmas .label,
  .wrap.xmas.has-bg .label {
    font-size: 11px; letter-spacing: 1.7px; font-weight: 650; color: var(--x-mute);
  }
  .wrap.xmas .sec > .label { display: block; margin: 6px 4px 10px; }

  /* ---- header ---- */
  .wrap.xmas .hero { padding: 22px 26px; }
  .wrap.xmas .hero .clock {
    font-weight: 250; letter-spacing: -1.5px;
    background: linear-gradient(180deg, #fff7e4 20%, #f1d79a 120%);
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent; color: transparent;
  }
  .wrap.xmas .hero .greet, .wrap.xmas .hero-r .cond { color: var(--x-mute); }
  .wrap.xmas .hero-sep { background: var(--x-line); }
  .wrap.xmas .hero-r .temp { font-weight: 300; }
  .wrap.xmas .lang { background: rgba(34,4,10,.4); border: 1px solid var(--x-line); }
  .wrap.xmas .lang button { color: var(--x-mute); }
  .wrap.xmas .lang button.on { background: var(--gold-hi); color: #2e1406; }

  /* ---- people ---- */
  .wrap.xmas .person.home { border-color: rgba(150,235,185,.38); }
  .wrap.xmas .person .st { background: rgba(255,255,255,.08); color: var(--x-mute); }

  /* ---- active states go gold instead of white ---- */
  .wrap.xmas .tabs { background: var(--x-surface); border: 1px solid var(--x-line); }
  .wrap.xmas .tab { color: var(--x-mute); }
  .wrap.xmas .tab.active { background: var(--gold-hi); color: #2e1406; }
  .wrap.xmas .mode,
  .wrap.xmas.has-bg .mode { background: var(--x-surface); border-color: var(--x-line); }
  .wrap.xmas .mode:hover { background: var(--x-surface-hi); }
  .wrap.xmas .mode.active,
  .wrap.xmas.has-bg .mode.active { background: var(--gold-hi); color: #2e1406; border-color: transparent; box-shadow: 0 8px 22px rgba(20,0,4,.4), 0 0 0 1px rgba(255,236,190,.4) inset; }
  .wrap.xmas .mode.active .mi { background: rgba(46,20,6,.14); color: #2e1406; box-shadow: none; }
  .wrap.xmas .chip,
  .wrap.xmas.has-bg .chip { background: var(--x-surface); border-color: var(--x-line); }
  .wrap.xmas .chip:hover { background: var(--x-surface-hi); }
  .wrap.xmas .chip.active,
  .wrap.xmas.has-bg .chip.on { background: var(--gold-hi); color: #2e1406; }
  .wrap.xmas .fx button { background: var(--x-surface); border-color: var(--x-line); }
  .wrap.xmas .fx button.on,
  .wrap.xmas .alb-tab.on,
  .wrap.xmas .srch-types button.on,
  .wrap.xmas .eq-sw button.on { background: var(--gold-hi); color: #2e1406; border-color: transparent; }

  /* ---- lights ---- */
  .wrap.xmas .light { padding: 15px 16px 16px; }
  .wrap.xmas .light.on { border-color: rgba(var(--lc), calc(var(--lg) * .5)); }
  .wrap.xmas .bulb::before { border-width: 2.5px; }
  .wrap.xmas .pwr { background: rgba(255,255,255,.1); }
  .wrap.xmas input[type=range] { background: rgba(255,230,190,.2); }
  .wrap.xmas input[type=range]::-webkit-slider-thumb { background: #fff3d6; box-shadow: 0 0 0 4px rgba(255,226,176,.14), 0 1px 5px rgba(20,0,4,.5); }
  .wrap.xmas input[type=range]::-moz-range-thumb { background: #fff3d6; box-shadow: 0 0 0 4px rgba(255,226,176,.14), 0 1px 5px rgba(20,0,4,.5); }

  /* ---- music, devices ---- */
  .wrap.xmas .dev,
  .wrap.xmas .mood,
  .wrap.xmas.has-bg .mood,
  .wrap.xmas .prof,
  .wrap.xmas .amb,
  .wrap.xmas .spk,
  .wrap.xmas .radio { background: var(--x-surface); border-color: var(--x-line); }
  .wrap.xmas .mood:hover { background: var(--x-surface-hi); border-color: rgba(255,226,176,.28); }

  /* the same narrow layout, driven by the card's own width */
  .wrap.xmas { container-type: inline-size; }
  @container (max-width: 820px) {
    .wrap.xmas .hero { flex-direction: column; align-items: stretch; gap: 16px; }
    .wrap.xmas .hero-sep { width: auto; height: 1px; align-self: auto; }
    .wrap.xmas .hero-r { text-align: left; }
    .wrap.xmas .person { grid-column: span 6; }
    .wrap.xmas .modes { grid-column: span 12; }
  }
  @media (max-width: 520px) {
    .wrap.xmas:not(.solo) { padding: 28px 12px 12px; border-radius: 24px; }
  }

  /* =====================================================================
     VISUAL UPGRADE: outside weather + light tiles (all themes)
     ===================================================================== */

  /* ---- weather ---- */
  .hero-r { min-width: 0; }
  .wx-main { display: inline-flex; align-items: center; gap: 14px; margin-top: 8px; }
  .wx-ic { width: 66px; height: 66px; flex: none; filter: drop-shadow(0 6px 14px rgba(0,0,0,.28)); }
  .wx-ic svg { width: 100%; height: 100%; display: block; overflow: visible; }
  .wx-t { text-align: inherit; }
  .hero-r .wx-main .temp { margin-top: 0; font-size: clamp(38px, 6vw, 56px); }
  .hero-r .wx-main .cond { margin-top: 6px; }
  .wx-meta { display: flex; gap: 8px; flex-wrap: wrap; justify-content: inherit; margin-top: 12px; }
  .hero-r { text-align: right; }
  .hero-r .wx-meta { justify-content: flex-end; }
  .wx-meta span {
    display: inline-flex; align-items: baseline; gap: 5px;
    padding: 5px 11px; border-radius: 99px; font-size: 12px;
    background: rgba(255,255,255,.09); border: 1px solid rgba(255,255,255,.1);
    color: rgba(255,255,255,.72); white-space: nowrap;
  }
  .wx-meta span b { color: #fff; font-weight: 650; font-variant-numeric: tabular-nums; }
  @media (max-width: 820px) { .hero-r .wx-meta { justify-content: flex-start; } }
  @container (max-width: 820px) { .hero-r .wx-meta { justify-content: flex-start; } }

  /* ---- light tiles: a real bulb that glows in the lamp's own colour ---- */
  .light .bulb { position: relative; height: 92px; margin: 6px 0 0; }
  .light .bulb::before { content: none; }
  .light .bulb::after {
    content: ""; position: absolute; left: 50%; top: 46%;
    width: 120px; height: 120px; margin: -60px 0 0 -60px; border-radius: 50%;
    background: radial-gradient(circle, rgba(var(--lc), calc(var(--lg) * .6)) 0%, rgba(var(--lc), calc(var(--lg) * .22)) 38%, transparent 68%);
    opacity: 0; transition: opacity .5s; pointer-events: none;
  }
  .light.on .bulb::after { opacity: 1; }
  .bulb svg { position: relative; z-index: 1; width: 52px; height: 72px; overflow: visible; transition: transform .25s; }
  .bulb:active svg { transform: scale(.94); }
  .bulb:focus-visible { outline: 2px solid rgba(var(--lc), .9); outline-offset: 4px; border-radius: 18px; }
  .bulb .b-glass { fill: rgba(255,255,255,.05); stroke: rgba(255,255,255,.34); stroke-width: 1.7; transition: fill .4s, stroke .4s, filter .4s; }
  .bulb .b-fil { fill: none; stroke: rgba(255,255,255,.3); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; transition: stroke .4s, filter .4s; }
  .bulb .b-base { fill: rgba(255,255,255,.2); transition: fill .4s; }
  .bulb .b-shine { fill: none; stroke: rgba(255,255,255,.28); stroke-width: 2; stroke-linecap: round; }
  .light.on .bulb .b-glass {
    fill: rgba(var(--lc), calc(.28 + var(--lg) * .62));
    stroke: rgba(var(--lc), .95);
    filter: drop-shadow(0 0 calc(3px + var(--lg) * 11px) rgba(var(--lc), .85));
  }
  .light.on .bulb .b-fil { stroke: #fffbe9; filter: drop-shadow(0 0 3px rgba(255,255,255,.9)); }
  .light.on .bulb .b-base { fill: rgba(255,255,255,.55); }
  .light.on .bulb .b-shine { stroke: rgba(255,255,255,.7); }
  .light.one .bulb { height: auto; min-height: 120px; }
  .light.one .bulb svg { width: 78px; height: 108px; }
  .light.one .bulb::after { width: 190px; height: 190px; margin: -95px 0 0 -95px; }

  /* the brightness read-out sits under the bulb, the slider fills in the lamp's colour */
  .light .pct { font-size: 13px; font-weight: 600; letter-spacing: .2px; margin-top: 2px; }
  .light.on .pct { color: rgba(255,255,255,.92); }
  .wrap .light input[type=range] {
    height: 6px;
    background: linear-gradient(90deg, rgba(var(--lc), .95) 0, rgba(var(--lc), .95) var(--p, 0%), rgba(255,255,255,.16) var(--p, 0%), rgba(255,255,255,.16) 100%);
  }
  .wrap .light:not(.on) input[type=range] { background: rgba(255,255,255,.14); }

  /* ---- photos behind the light tiles ----
     A picture of the room or lamp: dim and grey while the light is off,
     full colour when it is on, with a gradient so the name and slider
     stay readable over any photo. */
  .light .photo {
    position: absolute; inset: 0; z-index: 0;
    background-size: cover; background-position: center;
    opacity: 0; transition: opacity .5s ease, filter .5s ease;
  }
  .light.has-photo { min-height: 236px; }
  .light.has-photo .photo { opacity: .6; filter: grayscale(.9) brightness(.75); }
  .light.has-photo.on .photo { opacity: .95; filter: none; }
  .light.has-photo::before {
    content: ""; position: absolute; inset: 0; z-index: 0; pointer-events: none;
    border-radius: inherit;
    background: linear-gradient(180deg, rgba(14,4,8,.62) 0%, rgba(14,4,8,.12) 38%, rgba(14,4,8,.2) 58%, rgba(14,4,8,.78) 100%);
  }
  .light.has-photo.on::after { opacity: .55; }
  .light.has-photo .label { text-shadow: 0 1px 8px rgba(0,0,0,.65); color: rgba(255,255,255,.92); }
  .light.has-photo .pct { text-shadow: 0 1px 8px rgba(0,0,0,.7); }
  .light.has-photo .bulb svg { filter: drop-shadow(0 4px 10px rgba(0,0,0,.45)); }
  .light.has-photo:not(.on) .bulb svg { opacity: .8; }

  /* ---- colour swatches: a six-column grid, so eleven colours settle as
     six and five instead of leaving one stranded on its own row ---- */
  .wrap .sw-row { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px 6px; justify-items: center; }
  .wrap .sw-row .sw { width: 100%; height: auto; aspect-ratio: 1; max-width: 25px; }
  .wrap .sw-row .sw.white { max-width: 21px; }
  .wrap .light.one .sw-row .sw { max-width: 30px; }
  .wrap .light.one .sw-row .sw.white { max-width: 25px; }

  /* ---- unified search results (Spotify + YouTube Music + library) ---- */
  .psearch .sprovs { margin-top: 10px; }
  .sprovs button { display: inline-flex; align-items: center; gap: 6px; }
  .sprovs button i { width: 8px; height: 8px; border-radius: 50%; background: var(--c, #9aa0a6); flex: none; }
  .sprovs button em { font-style: normal; opacity: .6; font-size: 11px; font-variant-numeric: tabular-nums; }
  .sres { margin-top: 12px; max-height: 420px; overflow-y: auto; overscroll-behavior: contain; padding-right: 2px; scrollbar-width: thin; }
  .sres-msg { text-align: center; color: rgba(255,255,255,.6); font-size: 13px; padding: 18px 0 12px; }
  .sres-h { font-size: 10.5px; letter-spacing: 1.6px; text-transform: uppercase; font-weight: 650; color: rgba(255,255,255,.55); margin: 14px 4px 6px; }
  .sres-h:first-child { margin-top: 2px; }
  .srow {
    display: flex; align-items: center; gap: 12px; padding: 8px 8px 8px 8px; margin-bottom: 4px;
    border-radius: 14px; cursor: pointer; background: rgba(255,255,255,.04);
    border: 1px solid transparent; transition: background .15s, border-color .15s, transform .1s;
  }
  .srow:hover, .srow:focus-visible { background: rgba(255,255,255,.1); border-color: rgba(255,255,255,.14); outline: none; }
  .srow:active { transform: scale(.985); }
  .srow-art {
    width: 44px; height: 44px; flex: none; border-radius: 9px; display: grid; place-items: center;
    background: radial-gradient(120% 120% at 25% 20%, rgba(255,255,255,.22), transparent 60%), var(--c, #555);
    background-size: cover; background-position: center; font-weight: 800; font-size: 18px; color: rgba(20,10,14,.6);
  }
  .srow-art.round { border-radius: 50%; }
  .srow-tx { flex: 1; min-width: 0; }
  .srow-tx b { display: block; font-size: 14px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .srow-tx em { display: block; font-style: normal; font-size: 12px; color: rgba(255,255,255,.58); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .srow-prov {
    flex: none; display: inline-flex; align-items: center; gap: 5px; font-size: 10.5px; font-weight: 650;
    padding: 3px 9px 3px 7px; border-radius: 99px; color: var(--c);
    background: rgba(255,255,255,.07); border: 1px solid rgba(255,255,255,.08);
  }
  .srow-prov i { width: 6px; height: 6px; border-radius: 50%; background: var(--c); }
  .srow-add {
    flex: none; width: 32px; height: 32px; border-radius: 50%; border: 1px solid rgba(255,255,255,.16);
    background: rgba(255,255,255,.07); color: #fff; font-size: 18px; line-height: 1; cursor: pointer;
    transition: background .15s;
  }
  .srow-add:hover { background: rgba(255,255,255,.2); }
  @media (max-width: 420px) { .srow-prov span { display: none; } .srow-prov { padding: 5px; } }
`;

class IrangaHomeCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._built = false;
    this._dragging = null;
    this._tick = null;
  }

  setConfig(config) {
    // Options (all optional):
    //   background: "auto"            cycles morning/afternoon/evening/night.jpg
    //               "/local/bg.jpg"   one fixed image
    //               false             no photo, gradient only
    //   theme: "classic" | "pro"   classic (default) is the festive look;
    //         pro is the clean slate look, no decoration
    //   decor: "christmas" | "leaves" | "waves" | "none"   (classic only)
    //   palette: "christmas" | "autumn" | "winter"
    //   tint: 0..1                    how strongly the gradient veils the photo
    //   show: which blocks to render. Any of:
    //         header, people, modes, lighting, devices, status,
    //         player, speakers, eq, search, radio, albums, moods,
//         ambience,
    //         guest, lyrics, budget
    //         e.g.  show: [player, moods]   -> a music tab on its own
    //
    //   language: "en" | "sv"   the language this card starts in. Whoever
    //         uses it can switch with the EN/SV control and that choice is
    //         remembered in that browser from then on.
    //
    //   photos: a picture behind each light tile. Either leave it alone and put
    //         files in /config/www/lights/ named after the tile
    //         (window-lamp.jpg, living-area.jpg, led-strip.jpg ...), or set
    //         them by hand:
    //            photos:
    //              light.entrance_lampa: /local/entrance.jpg
    //              light.bed_room: { on: /local/bed_on.jpg, off: /local/bed_off.jpg }
    //         photo_folder: where to look for those named files (default
    //         /local/lights). photos: false turns pictures off.
    //   light: one light on its own card. Takes the entity id or the name:
    //            light: light.entrance_lampa
    //            light: Entrance
    //          With this set the card renders nothing else, so four of these
    //          side by side give you four separate Christmas light cards.
    //          Optional alongside it:
    //            name:      override the label
    //            image_on:  "/local/entrance_on.jpg"
    //            image_off: "/local/entrance_off.jpg"
    this._config = Object.assign(
      {
        background: "auto",
        decor: "christmas",
        palette: "christmas",
        tint: 0.72,
        show: ["header", "people", "modes", "lighting", "devices", "status"],
      },
      config
    );

    // --- theme ---
    // "classic" (default): the festive look, exactly as before. Set decor /
    // palette / background to choose which season it wears.
    // "pro": slate palette, no snow or sleigh, quiet panels.
    this._pro = this._config.theme === "pro";
    if (this._pro) {
      this._config.palette = "slate";
      this._config.decor = "none";
      if (config.background === undefined) this._config.background = false;
    }

    // --- single-light mode ---
    this._one = null;
    if (this._config.light) {
      const want = String(this._config.light).trim().toLowerCase();
      const known = ENTITIES.lights.find(
        (l) => l.id.toLowerCase() === want || l.name.toLowerCase() === want
      );
      const id = known ? known.id : String(this._config.light).trim();
      if (!id.includes(".")) {
        throw new Error(
          `iranga-home-card: light "${this._config.light}" is not one I know. ` +
            `Use the full entity id, e.g. light: light.entrance_lampa`
        );
      }
      this._one = {
        id,
        name: this._config.name || (known ? known.name : id.split(".")[1].replace(/_/g, " ")),
        on: this._config.image_on || null,
        off: this._config.image_off || this._config.image_on || null,
      };
      // this card is only that light, unless show: was given explicitly
      if (!config.show) this._config.show = ["one"];
      // the time-of-day photos belong to the big card; here the light's own
      // picture is the background, so don't stack two images
      if (config.background === undefined) this._config.background = false;
    }

    // Which lights this card draws: the one, or the whole set.
    this._lightList = this._one ? [this._one] : ENTITIES.lights;

    this._show = {};
    (this._config.show || []).forEach((k) => (this._show[String(k).toLowerCase()] = true));
    this._bgSlot = null;
  }

  // Which time-of-day photo belongs to right now.
  // Same boundaries as the header card: <5 night, <12 morning, <18 afternoon, <22 evening.
  _bgSlotNow() {
    const h = new Date().getHours();
    if (h < 5) return "night";
    if (h < 12) return "morning";
    if (h < 18) return "afternoon";
    if (h < 22) return "evening";
    return "night";
  }

  getCardSize() {
    return this._one ? 6 : 14;
  }

  connectedCallback() {
    // Ticks once a second so the progress bar moves; the clock every ten.
    let n = 0;
    this._tick = setInterval(() => {
      this._paintPlayer();
      if (n++ % 10 === 0) this._paintClock();
    }, 1000);
  }

  disconnectedCallback() {
    if (this._tick) clearInterval(this._tick);
  }

  set hass(hass) {
    this._hass = hass;
    if (!this._built) {
      this._build();
      this._probePhotos();
    }
    this._paint();
  }

  // ---------- language ----------
  // The choice is remembered per browser, so your phone and the wall tablet
  // can each sit in whichever language suits whoever uses them.
  _lang() {
    if (this._langNow) return this._langNow;
    let l = null;
    try {
      l = window.localStorage.getItem("iranga-card-lang");
    } catch (e) {
      // private window, or storage blocked - fall through to the config
    }
    if (l !== "en" && l !== "sv") l = this._config.language === "sv" ? "sv" : "en";
    this._langNow = l;
    return l;
  }

  _str() {
    const l = this._lang();
    // English is the backstop: a key missing from sv falls back rather
    // than drawing an empty label.
    return Object.assign({}, STRINGS.en, STRINGS[l] || {});
  }

  _langHTML() {
    const l = this._lang();
    return (
      `<div class="lang" role="group" aria-label="Language">` +
      `<button data-lang="en"${l === "en" ? ' class="on"' : ""}>EN</button>` +
      `<button data-lang="sv"${l === "sv" ? ' class="on"' : ""}>SV</button>` +
      `</div>`
    );
  }

  _setLang(l) {
    if (l !== "en" && l !== "sv") return;
    if (l === this._lang()) return;
    this._langNow = l;
    try {
      window.localStorage.setItem("iranga-card-lang", l);
    } catch (e) {
      // not fatal - the card just forgets the choice on reload
    }
    // Labels are written into the markup, so the card is drawn again. The
    // per-track caches have to go with it or the new DOM stays blank.
    this._lyrKey = null;
    this._lyrLines = null;
    this.shadowRoot.innerHTML = "";
    this._built = false;
    this._bgSlot = null;
    this._build();
    this._paint();
  }

  // ---------- helpers ----------
  _s(id) {
    return this._hass && this._hass.states[id];
  }

  // Whichever player can actually carry out a transport command. With Music
  // Assistant the queue lives on the MA player, not on the Sonos, so
  // "next track" sent to the Sonos does nothing - this is why some of these
  // buttons did nothing before.
  _tEnt(bit) {
    return this._qEnt(bit);
  }

  _num(id) {
    const st = this._s(id);
    if (!st) return null;
    const v = Number(st.state);
    return Number.isFinite(v) ? v : null;
  }

  // ---------- budget ----------
  _bud() {
    const b = Object.assign({}, ENTITIES.budget, this._config.budget || {});
    if (!Array.isArray(b.quick) || !b.quick.length) b.quick = [50, 100, 200, 500];
    return b;
  }

  // A shelf of twelve sleeves in one flat colour reads as wallpaper. This
  // walks the hue a little either side of the group's colour and varies
  // how light it is, so the grid has some life without leaving the family.
  _shade(hex, i) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || "").trim());
    if (!m) return this._hex(hex);
    const n = parseInt(m[1], 16);
    let r = ((n >> 16) & 255) / 255,
      g = ((n >> 8) & 255) / 255,
      b = (n & 255) / 255;
    const mx = Math.max(r, g, b),
      mn = Math.min(r, g, b),
      d = mx - mn;
    let h = 0;
    const l = (mx + mn) / 2;
    const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
    if (d !== 0) {
      if (mx === r) h = ((g - b) / d) % 6;
      else if (mx === g) h = (b - r) / d + 2;
      else h = (r - g) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    // a repeating sweep, so the pattern does not drift off into another
    // colour on a long shelf
    const step = [0, 10, -8, 6, -13, 15, -5, 11][i % 8];
    const lift = [0, -0.05, 0.05, -0.03, 0.04, -0.07, 0.03, -0.02][i % 8];
    const H = (((h + step) % 360) + 360) % 360;
    const L = Math.min(0.72, Math.max(0.22, l + lift));
    const C = (1 - Math.abs(2 * L - 1)) * s;
    const X = C * (1 - Math.abs(((H / 60) % 2) - 1));
    const M = L - C / 2;
    const seg = Math.floor(H / 60) % 6;
    const rgb = [
      [C, X, 0], [X, C, 0], [0, C, X], [0, X, C], [X, 0, C], [C, 0, X],
    ][seg];
    return rgb.map((v) => Math.round((v + M) * 255)).join(",");
  }

  // "#4fb286" -> "79,178,134", so one hex in the config drives every
  // rgba() shade of that category.
  _hex(h) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(h || "").trim());
    if (!m) return "154,160,166";
    const n = parseInt(m[1], 16);
    return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
  }

  // Thousands separated with a thin space, which is how amounts are written
  // in Sweden, and no decimals - nobody budgets in öre.
  _kr(n) {
    if (!Number.isFinite(n)) return "—";
    const neg = n < 0;
    const s = String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return (neg ? "-" : "") + s;
  }

  // Days left in this month, counting today.
  _daysLeft() {
    const now = new Date();
    const last = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return Math.max(1, last - now.getDate() + 1);
  }

  _monthProgress() {
    const now = new Date();
    const last = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    return Math.min(1, (now.getDate() - 1 + now.getHours() / 24) / last);
  }

  // Is anyone standing in one of the zones this category gets spent in?
  // Takes one zone or a list of them, and gives back the name of the one
  // they are in so the banner can say which shop. Person entities report
  // the zone's friendly name as their state, and the zone itself counts
  // the people inside it - either is enough.
  _inZone(cat) {
    const seen = [];
    if (Array.isArray(cat.zone)) seen.push(...cat.zone);
    else if (cat.zone) seen.push(cat.zone);

    // A named zone wins. Beyond that, any zone whose name looks like this
    // kind of shop counts - so a zone you add in the Home Assistant
    // interface later is picked up without touching this file, whatever
    // entity id it ends up with.
    if (cat.zoneMatch && this._hass) {
      let rx = this._rxCache && this._rxCache[cat.key];
      if (!rx) {
        rx = new RegExp(cat.zoneMatch, "i");
        this._rxCache = this._rxCache || {};
        this._rxCache[cat.key] = rx;
      }
      for (const id in this._hass.states) {
        if (id.indexOf("zone.") !== 0 || id === "zone.home") continue;
        if (seen.indexOf(id) !== -1) continue;
        const a = this._hass.states[id].attributes || {};
        if (rx.test(a.friendly_name || id.slice(5).replace(/_/g, " "))) seen.push(id);
      }
    }

    for (let i = 0; i < seen.length; i++) {
      const z = this._s(seen[i]);
      if (!z) continue;
      const nm =
        (z.attributes && z.attributes.friendly_name) ||
        String(seen[i]).split(".")[1].replace(/_/g, " ");
      // The zone counts who is inside it; a person reports the zone's name
      // as their own state. Either one means somebody is there.
      if (Number(z.state) > 0) return nm;
      const want = String(nm).toLowerCase();
      const hit = ENTITIES.people.some((p) => {
        const st = this._s(p.id);
        return !!st && String(st.state).toLowerCase() === want;
      });
      if (hit) return nm;
    }
    return null;
  }

  _cartSVG() {
    return (
      `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">` +
      `<path d="M2 3h3l1 2h15l-2.6 8H8.2L7 9" fill="none" stroke="currentColor"` +
      ` stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="9.5" cy="19" r="1.7" fill="currentColor"/>` +
      `<circle cx="17.5" cy="19" r="1.7" fill="currentColor"/>` +
      `</svg>`
    );
  }

  // Turns a figure into a field in place. Enter or leaving the field saves
  // it; Escape puts it back as it was.
  _editNumber(btn, entity, label, after) {
    if (!entity || btn.querySelector("input")) return;
    const cur = this._num(entity);
    const st = this._s(entity);
    if (!st) return;
    const a = st.attributes || {};
    const keep = btn.innerHTML;
    const inp = document.createElement("input");
    inp.type = "number";
    inp.className = "bedit";
    inp.value = cur == null ? "" : String(cur);
    if (a.min != null) inp.min = a.min;
    if (a.max != null) inp.max = a.max;
    inp.step = a.step || 1;
    inp.setAttribute("aria-label", label || entity);
    btn.innerHTML = "";
    btn.appendChild(inp);
    this._editing = entity;
    let done = false;
    const close = (save) => {
      if (done) return;
      done = true;
      this._editing = null;
      const v = Number(inp.value);
      btn.innerHTML = keep;
      if (save && Number.isFinite(v)) {
        this._call("input_number", "set_value", { entity_id: entity, value: v });
      }
      if (after) after();
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") close(true);
      else if (e.key === "Escape") close(false);
      e.stopPropagation();
    });
    inp.addEventListener("blur", () => close(true));
    inp.addEventListener("click", (e) => e.stopPropagation());
    setTimeout(() => {
      inp.focus();
      inp.select();
    }, 10);
  }

  // "Other..." turns the key itself into a field: type the amount, press
  // Enter, and it is added to what that category has spent.
  _editSpend(btn, cat) {
    if (btn.querySelector("input")) return;
    const keep = btn.innerHTML;
    const inp = document.createElement("input");
    inp.type = "number";
    inp.className = "bedit";
    inp.min = "0";
    inp.step = "1";
    inp.placeholder = this._str().add_spend;
    inp.setAttribute("aria-label", this._str().add_spend);
    btn.innerHTML = "";
    btn.appendChild(inp);
    let done = false;
    const close = (save) => {
      if (done) return;
      done = true;
      const v = Number(inp.value);
      btn.innerHTML = keep;
      if (save && Number.isFinite(v) && v > 0) this._addSpend(cat, v);
    };
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter") close(true);
      else if (e.key === "Escape") close(false);
      e.stopPropagation();
    });
    inp.addEventListener("blur", () => close(true));
    inp.addEventListener("click", (e) => e.stopPropagation());
    setTimeout(() => inp.focus(), 10);
  }

  // Log a spend. Adding is the common case; the undo key takes the last
  // one back off, per category, so a mis-tap is not a trip to the helper.
  _addSpend(cat, amount) {
    if (!cat || !cat.spent) return;
    const cur = this._num(cat.spent);
    if (cur == null) return;
    const next = Math.max(0, cur + amount);
    this._undo = this._undo || {};
    if (amount > 0) this._undo[cat.key] = amount;
    this._call("input_number", "set_value", { entity_id: cat.spent, value: next });
  }

  _paintBudget() {
    const root = this._root;
    if (!root || !root.querySelector("#bud")) return;
    const T = this._str();
    const B = this._bud();
    const q = (s) => root.querySelector(s);

    // income and savings
    let income = 0;
    let anyHelper = false;
    B.income.forEach((x, i) => {
      const v = this._num(x.id);
      if (v != null) {
        income += v;
        anyHelper = true;
      }
      const btn = q(`#budInc${i}`);
      if (btn && this._editing !== x.id) {
        const b = btn.querySelector("b");
        if (b) b.textContent = this._kr(v);
      }
    });
    const save = this._num(B.savings) || 0;
    if (this._num(B.savings) != null) anyHelper = true;
    const sv = q("#budSav");
    if (sv && this._editing !== B.savings) {
      const b = sv.querySelector("b");
      if (b) b.textContent = this._kr(this._num(B.savings));
    }

    // categories
    let fixedTotal = 0;
    let flexBudget = 0;
    let flexSpent = 0;
    const rows = B.cats.map((c) => {
      const bud = this._num(c.budget);
      const spent = this._num(c.spent);
      if (bud != null) anyHelper = true;
      if (c.fixed) fixedTotal += bud || 0;
      else {
        flexBudget += bud || 0;
        flexSpent += spent || 0;
      }
      return { c, bud, spent: spent || 0 };
    });

    const days = this._daysLeft();
    const flexLeft = flexBudget - flexSpent;

    // headline: what is left to spend day to day this month
    const leftEl = q("#budLeft");
    leftEl.textContent = this._kr(flexLeft);
    leftEl.classList.toggle("red", flexLeft < 0);
    q("#budDay").textContent =
      `${this._kr(Math.max(0, flexLeft) / days)} ${B.currency}`;

    const used = flexBudget > 0 ? Math.min(1.2, flexSpent / flexBudget) : 0;
    const fill = q("#budFill");
    fill.style.width = `${Math.min(100, used * 100)}%`;
    fill.classList.toggle("red", flexLeft < 0);
    // the white tick is where the month itself has got to, so you can see
    // at a glance whether spending is ahead of the calendar
    q("#budMark").style.left = `${this._monthProgress() * 100}%`;

    const unalloc = income - save - fixedTotal - flexBudget;
    q("#budSub").textContent = anyHelper
      ? `${T.income} ${this._kr(income)} · ${T.savings} ${this._kr(save)} · ` +
        `${days} ${days === 1 ? T.day_left : T.days_left}` +
        (Math.abs(unalloc) >= 1
          ? ` · ${unalloc > 0 ? T.unassigned : T.over} ${this._kr(Math.abs(unalloc))}`
          : "")
      : T.no_helpers;

    // per category
    let shopRow = null;
    rows.forEach((r, i) => {
      const box = q(`#bcat${i}`);
      if (!box) return;
      const fig = q(`#bfig${i}`);
      const bar = q(`#bfill${i}`);
      const left = (r.bud || 0) - r.spent;
      const over = left < 0;
      fig.className = "bcat-fig" + (over ? " red" : "");
      fig.innerHTML =
        r.bud == null
          ? "—"
          : `<b>${this._kr(left)}</b> ${B.currency} ${
              over ? T.over : T.left.toLowerCase()
            } <span style="opacity:.6">· ${this._kr(r.spent)} ${T.of} ${this._kr(
              r.bud
            )}</span>`;
      const pct = r.bud > 0 ? Math.min(100, (r.spent / r.bud) * 100) : 0;
      bar.style.width = `${pct}%`;
      bar.classList.toggle("red", over);

      const hint = q(`#bhint${i}`);
      if (hint) {
        hint.textContent =
          r.bud == null || r.c.fixed
            ? ""
            : over
            ? `${this._kr(-left)} ${B.currency} ${T.over}`
            : `${this._kr(left / days)} ${B.currency} ${T.per_day}`;
      }

      const at = r.c.fixed ? null : this._inZone(r.c);
      box.classList.toggle("here", !!at);
      if (at && !shopRow) shopRow = Object.assign({ at }, r);
    });

    // the banner only appears when someone is actually in that zone
    const shop = q("#budShop");
    if (shop) {
      shop.hidden = !shopRow;
      if (shopRow) {
        const left = (shopRow.bud || 0) - shopRow.spent;
        q("#budShopT").textContent = shopRow.at
          ? `${T.at_named} ${shopRow.at}`
          : T.at_shop;
        q("#budShopX").textContent =
          `${T[shopRow.c.t] || shopRow.c.key}: ${this._kr(left)} ${B.currency} ` +
          `${T.left.toLowerCase()} · ${this._kr(Math.max(0, left) / days)} ` +
          `${B.currency} ${T.per_day}`;
      }
    }
  }

  _call(domain, service, data) {
    this._hass.callService(domain, service, data);
  }

  // ---------- album lookup ----------
  // Asking Music Assistant to play an album by name does not reliably find
  // it on Spotify - it answers "could not resolve". Searching first does
  // work, and a search result carries a URI, which always resolves. So the
  // tiles search, then play what the search found.

  // The search action needs the id of the Music Assistant entry. Asked for
  // once and kept.
  _maEntry() {
    if (this._maEntryP) return this._maEntryP;
    const hass = this._hass;
    if (!hass || !hass.callWS) return Promise.resolve(null);
    this._maEntryP = hass
      .callWS({ type: "config_entries/get", domain: "music_assistant" })
      .then((list) => {
        const e =
          (list || []).find((x) => x.state === "loaded") || (list || [])[0];
        return (e && e.entry_id) || null;
      })
      .catch(() => null);
    return this._maEntryP;
  }

  // Pick the result that really is the record asked for. The search is
  // allowed to be fuzzy; this is where we stop it handing back a tribute
  // album or a re-recording by somebody else.
  _bestMatch(list, want, artist) {
    if (!Array.isArray(list) || !list.length) return null;
    const norm = (x) =>
      String(x || "")
        .toLowerCase()
        .replace(/[‘’'`]/g, "")
        .replace(/[^a-z0-9]+/g, " ")
        .trim();
    const w = norm(want);
    const wa = norm(artist);
    const artistsOf = (it) => {
      const a = it.artists || it.artist || [];
      const arr = Array.isArray(a) ? a : [a];
      return arr.map((x) => norm(typeof x === "string" ? x : x && x.name)).join(" ");
    };
    let best = null;
    let bestScore = 0;
    for (const it of list) {
      if (!it || (!it.uri && !it.media_id)) continue;
      const n = norm(it.name || it.title);
      let title = 0;
      if (n === w) title = 6;
      else if (n.startsWith(w) || w.startsWith(n)) title = 4;
      else if (n.includes(w) || w.includes(n)) title = 2;
      if (!title) continue;

      let art = 0;
      if (wa) {
        const ar = artistsOf(it);
        if (ar === wa) art = 5;
        else if (ar.includes(wa) || wa.includes(ar)) art = 3;
        // Where we know the band, a result by somebody else is the wrong
        // record however well the title reads - that is how a karaoke
        // "Arrival Tribute" would otherwise get played instead of ABBA.
        if (!art) continue;
      } else if (title < 4) {
        // no band to check against, so the name has to carry it alone
        continue;
      }

      const score = title + art;
      if (score > bestScore) {
        bestScore = score;
        best = it;
      }
    }
    return best;
  }

  _albStatus(msg) {
    const el = this._root && this._root.querySelector("#albNote");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("on", !!msg);
    clearTimeout(this._albT);
    if (msg) this._albT = setTimeout(() => this._albStatus(""), 3500);
  }

  // Remembered URIs, so a record you have played before starts at once and
  // never goes near a search again. Per browser; losing it costs one extra
  // second the next time, so nothing here depends on it surviving.
  _uriCache() {
    if (this._uriMap) return this._uriMap;
    let m = {};
    try {
      m = JSON.parse(window.localStorage.getItem("iranga-alb-uris") || "{}") || {};
    } catch (e) {
      m = {};
    }
    this._uriMap = m;
    return m;
  }

  _uriRemember(key, uri) {
    const m = this._uriCache();
    m[key] = uri;
    try {
      window.localStorage.setItem("iranga-alb-uris", JSON.stringify(m));
    } catch (e) {
      // storage blocked or full - the cache just does not persist
    }
  }

  _playAlbum(it, enqueue) {
    if (!it) return;
    const T = this._str();
    const E = ENTITIES;
    const name = it.artist ? it.a : it.t;
    const label = it.artist ? it.a : `${it.t} — ${it.a}`;
    const key = it.artist ? `a|${it.a}` : `b|${it.t}|${it.a}`;
    const hass = this._hass;

    const extras = {
      enqueue: enqueue ? "add" : "play",
      ...(it.artist && !enqueue ? { radio_mode: true } : {}),
    };
    const said = (n) =>
      this._albStatus(`${enqueue ? T.alb_queued : T.alb_playing} ${n || label}`);

    const send = (data) => {
      const p = hass.callService("music_assistant", "play_media", data);
      // callService rejects when the action fails, which is how we learn
      // that a name did not resolve without the red banner appearing
      return p && p.then ? p : Promise.resolve();
    };

    // 1. A URI we already found. Instant, and it cannot fail to resolve.
    const cached = this._uriCache()[key];
    if (cached) {
      said();
      send({ entity_id: E.massPlayer, media_id: cached, ...extras }).catch(() => {
        // the remembered URI has gone stale - drop it and look again
        delete this._uriCache()[key];
        this._uriRemember(key, undefined);
        this._lookup(it, enqueue, key, label, extras, said);
      });
      return;
    }

    // 2. Ask by name in the form the action documents: "Artist - Title".
    //    One call, no round trip. This is the fast path.
    said();
    send({
      entity_id: E.massPlayer,
      media_id: it.artist ? it.a : `${it.a} - ${it.t}`,
      media_type: it.artist ? "artist" : "album",
      ...extras,
    }).catch(() => {
      // 3. Only now is it worth the slower, surer route.
      this._lookup(it, enqueue, key, label, extras, said);
    });
  }

  // The slow path: search Music Assistant, pick the right result, play its
  // URI, and remember it so this never happens twice for the same record.
  _lookup(it, enqueue, key, label, extras, said) {
    const T = this._str();
    const E = ENTITIES;
    const hass = this._hass;
    const name = it.artist ? it.a : it.t;
    if (!hass || !hass.callWS) {
      this._albStatus(`${T.alb_none} ${label}`);
      return;
    }
    this._albStatus(`${T.alb_looking} ${label}…`);
    this._maEntry()
      .then((entry) => {
        if (!entry) return null;
        return hass.callWS({
          type: "call_service",
          domain: "music_assistant",
          service: "search",
          service_data: {
            config_entry_id: entry,
            name,
            media_type: it.artist ? "artist" : "album",
            ...(it.artist ? {} : { artist: it.a }),
            limit: 8,
          },
          return_response: true,
        });
      })
      .then((res) => {
        const d = (res && (res.response || res)) || {};
        const pool = it.artist ? d.artists : d.albums;
        const hit = this._bestMatch(pool, name, it.artist ? "" : it.a);
        if (!hit) {
          this._albStatus(`${T.alb_none} ${label}`);
          return;
        }
        const uri = hit.uri || hit.media_id;
        this._uriRemember(key, uri);
        said(hit.name);
        hass.callService("music_assistant", "play_media", {
          entity_id: E.massPlayer,
          media_id: uri,
          ...extras,
        });
      })
      .catch(() => this._albStatus(`${T.alb_none} ${label}`));
  }

  _more(id) {
    const ev = new Event("hass-more-info", { bubbles: true, composed: true });
    ev.detail = { entityId: id };
    this.dispatchEvent(ev);
  }

  _lyricsFetch(artist, title, dur) {
    const key = `${artist}|${title}`;
    if (this._lyrKey === key) return;
    this._lyrKey = key;
    this._lyrLines = null;
    this._lyrNow = -1;

    const msg = (t) => {
      const root = this._root;
      if (!root) return;
      const box = root.querySelector("#lyrScroll");
      const src = root.querySelector("#lyrSrc");
      if (box) box.innerHTML = `<div class="lyr-msg">${t}</div>`;
      if (src) src.textContent = "";
    };

    if (!artist || !title) {
      msg("Nothing playing");
      return;
    }
    msg("Looking for lyrics…");

    // Your own .lrc files win over the online database, so Sinhala and
    // anything else LRCLIB has never heard of can still have lyrics.
    const folder = this._config.lyricsFolder || "/local/lyrics";
    const local = [
      `${folder}/${artist} - ${title}.lrc`,
      `${folder}/${title}.lrc`,
    ];
    this._lyrWanted = local[0];

    const tryLocal = (i) => {
      if (i >= local.length) return Promise.resolve(null);
      return fetch(encodeURI(local[i]))
        .then((r) => (r.ok ? r.text() : null))
        .then((t) =>
          // a 200 that is actually the HA app shell means "not found"
          t && !/^\s*</.test(t) ? { syncedLyrics: t, _local: true } : tryLocal(i + 1)
        )
        .catch(() => tryLocal(i + 1));
    };

    const u = new URL("https://lrclib.net/api/get");
    u.searchParams.set("artist_name", artist);
    u.searchParams.set("track_name", title);
    if (dur) u.searchParams.set("duration", Math.round(dur));

    tryLocal(0)
      .then((hit) => {
        if (hit) return hit;
        return fetch(u.toString(), { headers: { Accept: "application/json" } }).then(
          (r) => {
            if (r.status === 404) return null;
            if (!r.ok) throw new Error(`http ${r.status}`);
            return r.json();
          }
        );
      })
      .then((d) => {
        if (this._lyrKey !== key) return; // track changed while fetching
        if (!d) {
          // name the exact file to create, so there is nothing to guess
          msg(
            `No lyrics found.<br><span style="opacity:.6;font-size:12px">` +
              `Add your own as<br><code>${this._lyrWanted}</code></span>`
          );
          return;
        }
        if (d.instrumental) {
          msg("Instrumental");
          return;
        }
        const root = this._root;
        const box = root && root.querySelector("#lyrScroll");
        const src = root && root.querySelector("#lyrSrc");
        if (!box) return;

        // a .lrc with no timestamps is just plain lyrics - show them rather
        // than an empty panel
        if (d.syncedLyrics && !this._parseLRC(d.syncedLyrics).length) {
          d = { plainLyrics: d.syncedLyrics, _local: d._local };
        }

        if (d.syncedLyrics) {
          this._lyrLines = this._parseLRC(d.syncedLyrics);
          box.innerHTML = this._lyrLines
            .map((l, i) => `<div class="lyr-line" data-i="${i}"></div>`)
            .join("");
          box.querySelectorAll(".lyr-line").forEach((el, i) => {
            el.textContent = this._lyrLines[i].text || "♪";
          });
          if (src) src.textContent = d._local ? "your file" : "synced · LRCLIB";
          // the fetch resolved after this second's tick, so place the
          // highlight now instead of leaving a blank until the next one
          this._lyrNow = -1;
          this._lyricsTick(this._lyrPos || 0);
        } else if (d.plainLyrics) {
          box.innerHTML = `<div class="lyr-plain"></div>`;
          box.querySelector(".lyr-plain").textContent = d.plainLyrics;
          if (src) src.textContent = d._local ? "your file" : "LRCLIB";
        } else {
          msg("No lyrics found for this track");
        }
      })
      .catch(() => {
        if (this._lyrKey !== key) return;
        msg("Couldn't reach the lyrics service");
      });
  }

  _parseLRC(text) {
    const out = [];
    String(text)
      .split(/\r?\n/)
      .forEach((line) => {
        const stamps = line.match(/\[(\d+):(\d+(?:\.\d+)?)\]/g);
        if (!stamps) return;
        const body = line.replace(/\[(\d+):(\d+(?:\.\d+)?)\]/g, "").trim();
        stamps.forEach((s) => {
          const m = s.match(/\[(\d+):(\d+(?:\.\d+)?)\]/);
          out.push({ t: Number(m[1]) * 60 + Number(m[2]), text: body });
        });
      });
    return out.sort((a, b) => a.t - b.t);
  }

  // Called once a second from the player paint, with the live position.
  _lyricsTick(pos) {
    if (!this._lyrLines || !this._lyrLines.length) return;
    const root = this._root;
    const box = root && root.querySelector("#lyrScroll");
    if (!box) return;

    let i = -1;
    for (let k = 0; k < this._lyrLines.length; k++) {
      if (this._lyrLines[k].t <= pos + 0.25) i = k;
      else break;
    }
    if (i === this._lyrNow) return;
    this._lyrNow = i;

    box.querySelectorAll(".lyr-line").forEach((el, k) => {
      el.classList.toggle("now", k === i);
      el.classList.toggle("past", k < i);
    });
    const cur = box.querySelector(".lyr-line.now");
    if (cur) {
      // keep the active line centred without scrolling the whole page
      box.scrollTop =
        cur.offsetTop - box.clientHeight / 2 + cur.offsetHeight / 2;
    }
  }

  // Shuffle and repeat act on the queue, and with Music Assistant the queue
  // lives on the MA player, not the Sonos. Pick whichever entity actually
  // advertises the feature, preferring MA.
  // ---------- album-art colours ----------
  // The art comes from HA on the same origin, so the canvas is readable.
  // Anything else (a remote cover, a tainted canvas) falls back quietly.
  _artColours(url) {
    if (this._acUrl === url) return;
    this._acUrl = url;
    if (!url) return this._setAccent(null);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onerror = () => {
      if (this._acUrl === url) this._setAccent(null);
    };
    img.onload = () => {
      if (this._acUrl !== url) return;
      try {
        const N = 40;
        const cv = document.createElement("canvas");
        cv.width = N;
        cv.height = N;
        const cx = cv.getContext("2d", { willReadFrequently: true });
        cx.drawImage(img, 0, 0, N, N);
        const d = cx.getImageData(0, 0, N, N).data;

        const bins = {};
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          if (d[i + 3] < 128) continue;
          const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
          if (mx < 32 || mn > 232) continue; // near black / near white
          const sat = mx === 0 ? 0 : (mx - mn) / mx;
          const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
          const w = 1 + sat * 4; // favour colourful pixels
          const e = bins[key] || (bins[key] = { n: 0, r: 0, g: 0, b: 0, s: 0 });
          e.n += w; e.r += r * w; e.g += g * w; e.b += b * w; e.s += sat * w;
        }

        const list = Object.keys(bins)
          .map((k) => {
            const e = bins[k];
            return {
              r: e.r / e.n, g: e.g / e.n, b: e.b / e.n,
              s: e.s / e.n, n: e.n,
            };
          })
          .sort((x, y) => y.n * (0.3 + y.s) - x.n * (0.3 + x.s));

        if (!list.length) return this._setAccent(null);
        const a1 = list[0];
        // a second colour that is actually different from the first
        const far = (x, y) =>
          Math.abs(x.r - y.r) + Math.abs(x.g - y.g) + Math.abs(x.b - y.b);
        const a2 = list.find((c) => far(c, a1) > 90) || a1;
        this._setAccent([this._punch(a1), this._punch(a2)]);
      } catch (e) {
        this._setAccent(null);
      }
    };
    img.src = url;
  }

  // Lift a muted average into something that reads as an accent on glass.
  _punch(c) {
    let { r, g, b } = c;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
    const mid = (mx + mn) / 2;
    const k = 1.45; // saturation boost
    r = mid + (r - mid) * k;
    g = mid + (g - mid) * k;
    b = mid + (b - mid) * k;
    const peak = Math.max(r, g, b);
    if (peak < 170) { const f = 170 / (peak || 1); r *= f; g *= f; b *= f; }
    const cl = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return [cl(r), cl(g), cl(b)];
  }

  _setAccent(pair) {
    // _root is the .wrap element itself, not the shadow root
    const root = this._root;
    if (!root || !root.style) return;
    const a = (pair && pair[0]) || [232, 199, 90];
    const b = (pair && pair[1]) || [255, 120, 90];
    root.style.setProperty("--ac", a.join(","));
    root.style.setProperty("--ac2", b.join(","));
  }

  // ---------- playlist artwork ----------
  // Ask Music Assistant what playlists it has and borrow their covers.
  // Best effort: if the browse call is unavailable the tiles keep their
  // colour blocks, which is what they look like today.
  _loadPlaylistArt() {
    if (this._plArtDone) return;
    this._plArtDone = true;
    const hass = this._hass;
    if (!hass || !hass.callWS) return;

    const browse = (content_id, content_type) =>
      hass.callWS({
        type: "media_player/browse_media",
        entity_id: ENTITIES.massPlayer,
        ...(content_id ? { media_content_id: content_id } : {}),
        ...(content_type ? { media_content_type: content_type } : {}),
      });

    const collect = (node, out, depth) => {
      (node.children || []).forEach((c) => {
        if (c.title && c.thumbnail) out[c.title.toLowerCase()] = c.thumbnail;
      });
      return out;
    };

    browse()
      .then((root) => {
        const found = collect(root, {}, 0);
        // the top level is usually sources; dig into anything playlist-ish
        const kids = (root.children || []).filter((c) =>
          /playlist/i.test(c.title || "") || /playlist/i.test(c.media_content_type || "")
        );
        if (!kids.length) return found;
        return Promise.all(
          kids.slice(0, 4).map((k) =>
            browse(k.media_content_id, k.media_content_type)
              .then((n) => collect(n, found, 1))
              .catch(() => found)
          )
        ).then(() => found);
      })
      .then((map) => {
        this._plArt = map || {};
        this._applyPlaylistArt();
      })
      .catch(() => {
        this._plArt = {};
      });
  }

  _applyPlaylistArt() {
    const root = this._root;
    if (!root || !this._plArt) return;
    root.querySelectorAll(".ptile").forEach((t, i) => {
      const cfg = ENTITIES.moods[i] || {};
      const name = (t.dataset.pl || "").toLowerCase();
      const url = cfg.img || this._plArt[name];
      if (!url) return;
      const art = t.querySelector(".ptile-art");
      if (art && art.dataset.img !== url) {
        art.dataset.img = url;
        art.style.backgroundImage = `url('${url}')`;
        art.classList.add("has-img");
      }
    });
  }

  _wantsColour(id) {
    const list = this._config.colour || ENTITIES.colour || [];
    return list.indexOf(id) >= 0;
  }

  _qEnt(bit) {
    const ids = [ENTITIES.massPlayer, ENTITIES.media];
    for (let i = 0; i < ids.length; i++) {
      const s = this._s(ids[i]);
      if (!s) continue;
      if ((Number(s.attributes.supported_features) || 0) & bit) return ids[i];
    }
    return null;
  }

  _amb() {
    const c = this._config.ambience;
    return Array.isArray(c) && c.length ? c : ENTITIES.ambience;
  }

  // Drawn rather than emoji, so they match across phone, tablet and desktop.
  _ambIcon(name) {
    const n = String(name).toLowerCase();
    const cloud =
      `<path d="M7 15.5a3.5 3.5 0 0 1 .5-7 5 5 0 0 1 9.4 1.2 3 3 0 0 1-.4 5.8z"` +
      ` fill="currentColor" opacity=".85"/>`;
    const drops = (xs) =>
      xs
        .map(
          (x, i) =>
            `<line x1="${x}" y1="${17 + (i % 2)}" x2="${x - 1.6}" y2="${21 + (i % 2)}"` +
            ` stroke="currentColor" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>`
        )
        .join("");
    const bolt =
      `<path d="M12.6 15.4l-3 4.6h2.3l-.9 3.4 3.4-4.9h-2.3z" fill="#ffd97a"/>`;
    const wrap = (inner) =>
      `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${inner}</svg>`;

    if (n.indexOf("heavy") >= 0)
      return wrap(cloud + drops([7.5, 10.5, 17]) + bolt);
    if (n.indexOf("thunder") >= 0 || n.indexOf("storm") >= 0)
      return wrap(cloud + drops([8, 17]) + bolt);
    if (n.indexOf("rain") >= 0) return wrap(cloud + drops([7.5, 11, 14.5, 17.5]));
    if (n.indexOf("ocean") >= 0 || n.indexOf("wave") >= 0)
      return wrap(
        [8, 13, 18]
          .map(
            (y) =>
              `<path d="M2 ${y}q3-2.6 6 0t6 0 6 0" fill="none" stroke="currentColor"` +
              ` stroke-width="1.7" stroke-linecap="round" opacity=".9"/>`
          )
          .join("")
      );
    if (n.indexOf("fire") >= 0)
      return wrap(
        `<path d="M12 2.5c3.2 3.4 5.6 6 5.6 9.6a5.6 5.6 0 1 1-11.2 0c0-1.7.7-3 1.8-4.4.3 1.3 1 2 1.9 2.2` +
          `C9.8 7.4 10.6 4.8 12 2.5z" fill="currentColor"/>` +
          `<path d="M12 12c1.5 1.7 2.5 2.9 2.5 4.5a2.5 2.5 0 1 1-5 0c0-1.6 1-2.8 2.5-4.5z" fill="#ffd97a"/>`
      );
    return wrap(
      [6, 10, 14, 18]
        .map(
          (y, i) =>
            `<path d="M2.5 ${y}q2.4-${3 - i * 0.5} 4.8 0t4.8 0 4.8 0 4.6 0" fill="none"` +
            ` stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity="${0.9 - i * 0.14}"/>`
        )
        .join("")
    );
  }

  // Speakers are discovered, never hardcoded: anything that reports
  // group_members can be joined, so new Sonos units appear on their own.
  _speakers() {
    const st = this._hass && this._hass.states;
    if (!st) return [];
    return Object.keys(st)
      .filter((id) => id.indexOf("media_player.") === 0)
      .map((id) => ({ id, s: st[id], a: st[id].attributes || {} }))
      .filter((x) => Array.isArray(x.a.group_members))
      .map((x) => ({
        id: x.id,
        name: x.a.friendly_name || x.id.split(".")[1].replace(/_/g, " "),
        state: x.s.state,
        vol: x.a.volume_level,
        muted: !!x.a.is_volume_muted,
        members: x.a.group_members || [],
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  // Sonos exposes its sound settings as plain number/switch entities, one
  // set per speaker. Group them back together by their shared prefix.
  _eqRooms() {
    const st = this._hass && this._hass.states;
    if (!st) return [];
    const rx =
      /^(number|switch)\.(.+?)_(bass|treble|balance|loudness|night_sound|speech_enhancement|crossfade)$/;
    const rooms = {};
    Object.keys(st).forEach((id) => {
      const m = id.match(rx);
      if (!m) return;
      const slug = m[2];
      const r = (rooms[slug] = rooms[slug] || { slug, ctl: {} });
      r.ctl[m[3]] = id;
    });
    return Object.keys(rooms)
      .map((slug) => {
        const r = rooms[slug];
        // Only treat it as a speaker if it actually has tone controls.
        if (!r.ctl.bass && !r.ctl.treble) return null;
        const any = this._s(r.ctl.bass || r.ctl.treble);
        const fn = (any && any.attributes.friendly_name) || slug;
        return {
          slug,
          name: fn.replace(/\s+(Bass|Treble)$/i, "").trim(),
          ctl: r.ctl,
        };
      })
      .filter(Boolean)
      .sort((a, b) => a.name.localeCompare(b.name));
  }

  // ---------- listening profiles ----------
  _profiles() {
    const p = this._config.profiles || ENTITIES.profiles || [];
    return Array.isArray(p) ? p : [];
  }

  // Apply a profile to every room that has tone controls. A setting with no
  // matching entity is skipped rather than guessed at, so this behaves the
  // same whether a speaker has night sound and speech enhancement or not.
  _applyProfile(p) {
    if (!p || !p.set) return;
    const rooms = this._eqRooms();
    if (!rooms.length) {
      this._profStatus(this._str().prof_none);
      return;
    }
    const s = p.set;
    const sw = (ent, on) => {
      if (!ent) return;
      this._call("switch", on ? "turn_on" : "turn_off", { entity_id: ent });
    };
    const clamp = (v, st) => {
      const a = (st && st.attributes) || {};
      const lo = a.min != null ? Number(a.min) : -10;
      const hi = a.max != null ? Number(a.max) : 10;
      return Math.min(hi, Math.max(lo, v));
    };
    rooms.forEach((r) => {
      const c = r.ctl;
      if (s.bass != null && c.bass) {
        this._call("number", "set_value", {
          entity_id: c.bass,
          value: clamp(s.bass, this._s(c.bass)),
        });
      }
      if (s.treble != null && c.treble) {
        this._call("number", "set_value", {
          entity_id: c.treble,
          value: clamp(s.treble, this._s(c.treble)),
        });
      }
      if (s.loudness != null) sw(c.loudness, s.loudness);
      if (s.night != null) sw(c.night_sound, s.night);
      if (s.speech != null) sw(c.speech_enhancement, s.speech);
      if (s.crossfade != null) sw(c.crossfade, s.crossfade);
    });

    // Volume is the one setting that can startle somebody, so a profile
    // only ever uses it to turn things down, never up.
    if (s.vol != null) {
      const id = this._qEnt(SF.VOLUME_SET) || ENTITIES.media;
      const st = this._s(ENTITIES.media);
      const now = st && st.attributes.volume_level;
      if (now == null || s.vol < now) {
        this._call("media_player", "volume_set", {
          entity_id: id,
          volume_level: s.vol,
        });
      }
    }

    this._profLast = p.key;
    this._profStatus(`${this._str().prof_set} ${p.name}`);
  }

  _profStatus(msg) {
    const el = this._root && this._root.querySelector("#profNote");
    if (!el) return;
    el.textContent = msg || "";
    el.classList.toggle("on", !!msg);
    clearTimeout(this._profT);
    if (msg) this._profT = setTimeout(() => this._profStatus(""), 3500);
  }

  // Which profile the speakers are actually sitting in right now, worked
  // out from the entities rather than from what was last pressed - so it
  // stays right after someone turns a knob by hand.
  _profLive() {
    const rooms = this._eqRooms();
    if (!rooms.length) return null;
    const r = rooms[0];
    const c = r.ctl;
    const num = (ent) => (ent ? this._num(ent) : null);
    const on = (ent) => {
      const st = ent ? this._s(ent) : null;
      return st ? st.state === "on" : null;
    };
    const have = {
      bass: num(c.bass),
      treble: num(c.treble),
      loudness: on(c.loudness),
      night: on(c.night_sound),
      speech: on(c.speech_enhancement),
    };
    for (const p of this._profiles()) {
      let fits = true;
      for (const k of Object.keys(p.set)) {
        if (k === "vol" || k === "crossfade") continue;
        // a setting this speaker does not have cannot disagree
        if (have[k] == null) continue;
        if (have[k] !== p.set[k]) {
          fits = false;
          break;
        }
      }
      if (fits) return p.key;
    }
    return null;
  }

  _paintProfiles() {
    const root = this._root;
    if (!root || !root.querySelector("#profSec")) return;
    const live = this._profLive();
    this._profiles().forEach((p) => {
      const el = root.querySelector(`#prof_${p.key}`);
      if (el) el.classList.toggle("on", p.key === live);
    });
  }

  // ---------- decoration ----------
  _decorHTML() {
    const kind = this._config.decor;
    if (kind === "none") return "";
    if (kind === "waves") return this._wavesHTML();
    if (kind === "leaves") return this._leavesHTML();
    return this._christmasHTML();
  }

  // Santa's sleigh and two reindeer, drawn in colour. Rudolph leads.
  // Each deer is a galloping profile facing right (the direction of travel):
  // shaded body, white chest, branching antlers, harness and bell. The legs
  // swing on SMIL transforms, so they move whatever the page's CSS does.
  _deerSVG(lead, phase) {
    const p = phase || 0;
    const nose = lead ? "#ff3b30" : "#5a3a1c";
    const leg = (hx, hy, a0, a1, d, col, begin) =>
      `<g><animateTransform attributeName="transform" type="rotate" ` +
      `values="${a0} ${hx} ${hy};${a1} ${hx} ${hy};${a0} ${hx} ${hy}" ` +
      `dur="0.8s" begin="${begin}s" repeatCount="indefinite"/>` +
      `<path d="${d}" stroke="${col}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` +
      `<circle cx="${d.match(/L([\d.]+) [\d.]+$/)[1]}" cy="${d.match(/L[\d.]+ ([\d.]+)$/)[1]}" r="1.9" fill="#2b1a0e"/></g>`;
    const far = "#5e3d1d", near = "#7a4d26";
    return (
      `<g>` +
      // the whole animal bobs a little, like a gallop
      `<animateTransform attributeName="transform" type="translate" values="0 0;0 -1.6;0 0" dur="0.8s" begin="${p}s" repeatCount="indefinite"/>` +
      // far-side antler and legs, darker, so the animal has depth
      `<g stroke="#a98a5e" stroke-width="1.5" fill="none" stroke-linecap="round">` +
      `<path d="M57 3 C58 -3 62 -6 66 -6"/><path d="M60 -2 L60 -8"/><path d="M63 -4 L66 -9"/></g>` +
      leg(38, 26, -14, 14, "M38 26 L49 31 L54 29", far, p) +
      leg(14, 25, 12, -12, "M14 25 L5 30 L1 28", far, p) +
      // tail
      `<ellipse cx="7.6" cy="18.4" rx="3.2" ry="2.3" transform="rotate(-35 7.6 18.4)" fill="#f4ead8"/>` +
      // body, with a lighter belly and a darker back for volume
      `<path d="M8 20 C7 14 16 12 26 13 C35 13 42 14 45 18 C47 23 43 28 36 29 C27 30 14 30 10 26 C8 24 8 22 8 20 Z" fill="#8b5a2b"/>` +
      `<path d="M10 25 C16 29 30 30 40 27 C37 30 26 32 14 29 C11 28 10 26 10 25 Z" fill="#c29a62"/>` +
      `<path d="M12 15 C20 12 34 12 43 16 C34 13 22 14 12 15 Z" fill="#6b4423" opacity=".8"/>` +
      // neck and head
      `<path d="M38 15 C44 10 49 7 54 6 L59 11 C54 13 50 17 46 23 Z" fill="#8b5a2b"/>` +
      `<path d="M42 20 C46 18 49 20 49 24 C47 28 43 27 41 24 Z" fill="#f4ead8"/>` +
      `<path d="M49 11 C52 9 56 7 58 6 L60 8 C57 9 54 12 52 14 Z" fill="#a9713a"/>` +
      `<ellipse cx="58.5" cy="10" rx="6.2" ry="3.6" transform="rotate(28 58.5 10)" fill="#94602f"/>` +
      `<ellipse cx="63" cy="13" rx="3.4" ry="2.5" transform="rotate(28 63 13)" fill="#c9a06a"/>` +
      `<path d="M55 5 C54 2 56 0 58 1 C58 3 57 5 55 6 Z" fill="#7a4d26"/>` +
      `<circle cx="59" cy="8.6" r="1" fill="#1e120a"/>` +
      // nose: Rudolph's glows
      (lead
        ? `<circle cx="65.4" cy="12.6" r="5.2" fill="#ff3b30" opacity=".28">` +
          `<animate attributeName="opacity" values=".18;.5;.18" dur="1.6s" repeatCount="indefinite"/></circle>`
        : "") +
      `<circle cx="65.4" cy="12.6" r="1.9" fill="${nose}"/>` +
      // near antler, branching
      `<g stroke="#d9bd8b" stroke-width="1.8" fill="none" stroke-linecap="round">` +
      `<path d="M56 3 C54 -3 49 -6 45 -5"/><path d="M52.4 -2 L51 -8"/><path d="M48.6 -4.6 L45 -10"/>` +
      `<path d="M56 3 C58 -2 62 -5 66 -4"/><path d="M60 -1.2 L61 -7"/></g>` +
      // harness and bell
      `<path d="M41 15 C44 19 45 24 44 29" stroke="#e8c75a" stroke-width="1.6" fill="none"/>` +
      `<path d="M10 20 C16 17 26 17 40 18" stroke="#c9a227" stroke-width="1" fill="none" opacity=".8"/>` +
      `<circle cx="44" cy="30" r="1.9" fill="#f0cf6a"/><circle cx="44" cy="30" r=".6" fill="#8a6a1a"/>` +
      // near-side legs
      leg(36, 27, 14, -14, "M36 27 L45 33 L50 36", near, p) +
      leg(16, 26, -12, 12, "M16 26 L9 33 L5 35", near, p) +
      `</g>`
    );
  }

  _sleighSVG() {
    // little gold sparkles that trail behind the sleigh
    const spark = (x, y, r, d) =>
      `<path d="M${x} ${y - r} L${x + r * 0.28} ${y - r * 0.28} L${x + r} ${y} L${x + r * 0.28} ${y + r * 0.28} ` +
      `L${x} ${y + r} L${x - r * 0.28} ${y + r * 0.28} L${x - r} ${y} L${x - r * 0.28} ${y - r * 0.28} Z" fill="#ffe9a8">` +
      `<animate attributeName="opacity" values="0;1;0" dur="1.8s" begin="${d}s" repeatCount="indefinite"/></path>`;
    return (
      // Travel is left to right, so the leading edge is the high x side.
      // Reindeer out front, sleigh towed behind them, sparkles in its wake.
      `<svg viewBox="-44 -14 280 66">` +
      `<g>` +
      spark(-8, 30, 4.2, 0) + spark(-20, 24, 3.2, 0.5) + spark(-32, 34, 3.6, 0.9) +
      spark(-14, 40, 2.6, 1.2) + spark(-38, 26, 2.4, 0.3) +
      `</g>` +
      `<g stroke="#e8c75a" stroke-width="1.1" fill="none" opacity=".85">` +
      // reins run from Santa's glove to each deer's harness
      `<path d="M56 22 C84 20 112 24 140 28"/>` +
      `<path d="M56 23 C100 24 160 26 204 30"/></g>` +
      `<g transform="translate(96,3)">${this._deerSVG(false, 0.3)}</g>` +
      `<g transform="translate(160,0)">${this._deerSVG(true, 0)}</g>` +
      `<g transform="translate(0,0)">` +
      `<path d="M0 46 L52 46 C64 46 70 38 74 29 L69 26 C66 34 60 41 52 41 L0 41 Z" fill="#e8c75a"/>` +
      `<path d="M3 41 L3 16 C3 8 10 6 18 7 L18 41 Z" fill="#b5121b"/>` +
      `<path d="M3 18 C3 10 10 7 18 8 L18 11 C11 10 6 12 6 18 Z" fill="#e8c75a"/>` +
      // sack of presents
      `<path d="M6 25 C5 17 13 13 19 15 C25 17 25 25 22 26 Z" fill="#2f6b3d"/>` +
      `<rect x="9" y="17" width="5" height="5" rx=".8" fill="#e8c75a"/><path d="M11.5 17 V22 M9 19.5 H14" stroke="#b5121b" stroke-width=".9"/>` +
      `<rect x="15" y="19" width="5" height="5" rx=".8" fill="#4fa0e6"/><path d="M17.5 19 V24 M15 21.5 H20" stroke="#ffffff" stroke-width=".9"/>` +
      `<path d="M22 36 C22 26 26 21 33 21 C40 21 44 26 44 36 Z" fill="#d92b35"/>` +
      `<path d="M42 28 L54 22" stroke="#d92b35" stroke-width="4.2" stroke-linecap="round" fill="none"/>` +
      `<circle cx="55" cy="21.5" r="2.6" fill="#f4f4f4"/>` +
      `<circle cx="36" cy="14" r="5.6" fill="#f2c6a0"/>` +
      `<circle cx="39.6" cy="16.2" r="1.5" fill="#e98c78" opacity=".65"/>` +
      `<path d="M30.6 14.5 C30.6 21.5 34 24.5 38.5 23.5 C41.8 22.6 42.4 17.5 41.6 14.8` +
      ` C38 17 33.5 16.8 30.6 14.5 Z" fill="#ffffff"/>` +
      `<path d="M33 15.6 C35 17.2 38.4 17.2 40.4 15.6 C40 17.6 36.4 18.6 33 15.6 Z" fill="#ffffff"/>` +
      `<circle cx="38.6" cy="12.4" r="0.95" fill="#3a2614"/>` +
      `<path d="M30 11 C32 2 42 0.6 43.6 7.6 L40.6 9 Z" fill="#d92b35"/>` +
      `<path d="M29.6 11.6 C33 8.8 38.6 8.8 41.6 11 L41 13.4 C37.6 11.4 33.4 11.4 30.2 13.8 Z" fill="#ffffff"/>` +
      `<circle cx="44.6" cy="7.4" r="2.7" fill="#ffffff"/>` +
      `<path d="M3 41 L50 41 C50 41 48 31 40 29 L13 29 C6 31 3 35 3 41 Z" fill="#b5121b"/>` +
      `<path d="M5 36 L49 36 L48 33 L5 33 Z" fill="#e8c75a" opacity=".9"/>` +
      `</g></svg>`
    );
  }

  // A six-armed snowflake, each arm with two pairs of barbs.
  _flakeSVG() {
    let arms = "";
    for (let a = 0; a < 6; a++) {
      arms +=
        `<g transform="rotate(${a * 60})">` +
        `<path d="M0 0 L0 -10"/>` +
        `<path d="M0 -9.4 L-2.5 -6.5"/><path d="M0 -9.4 L2.5 -6.5"/>` +
        `<path d="M0 -5.8 L-2.3 -3.4"/><path d="M0 -5.8 L2.3 -3.4"/>` +
        `</g>`;
    }
    return (
      `<svg viewBox="-12 -12 24 24" fill="none" stroke="#ffffff"` +
      ` stroke-width="1.5" stroke-linecap="round">${arms}` +
      `<circle cx="0" cy="0" r="1.2" fill="#ffffff" stroke="none"/></svg>`
    );
  }

  _christmasHTML() {
    const rnd = (a, b) => a + Math.random() * (b - a);
    // A single-light card is a fraction of the width, so the same snow count
    // reads as a blizzard. Thin it out and send one small sleigh instead of three.
    const small = !!this._one;
    const near = small ? 7 : 20;
    const far = small ? 10 : 30;

    // behind the panels: a snow drift along the base.
    // A 1200-wide drift squeezed into a 250px card is a smear, so skip it there.
    let out = small
      ? ""
      : `<div class="decor">` +
        `<svg class="ground" viewBox="0 0 1200 74" preserveAspectRatio="none">` +
        `<path d="M0 74 L0 50 C150 30 280 58 420 46 C560 34 660 60 800 50 C940 40 1070 62 1200 48 L1200 74 Z" fill="rgba(255,255,255,.14)"/>` +
        `<path d="M0 74 L0 62 C170 48 310 70 470 60 C630 50 770 72 930 62 C1050 54 1130 68 1200 62 L1200 74 Z" fill="rgba(255,255,255,.2)"/>` +
        `</svg></div>`;

    // in front: snow, and the sleigh crossing now and then
    out += '<div class="decor front">';

    // near snow: proper flakes, spinning as they fall
    const flake = this._flakeSVG();
    for (let i = 0; i < near; i++) {
      const style = [
        `--x:${rnd(-2, 99).toFixed(1)}%`,
        `--sz:${rnd(8, 20).toFixed(1)}px`,
        `--dx:${rnd(-70, 70).toFixed(0)}px`,
        `--rot:${rnd(180, 760).toFixed(0)}deg`,
        `--dur:${rnd(16, 34).toFixed(1)}s`,
        `--delay:-${rnd(0, 32).toFixed(1)}s`,
        `--op:${rnd(0.55, 0.95).toFixed(2)}`,
      ].join(";");
      out += `<div class="flake" style="${style}">${flake}</div>`;
    }

    // distant snow: small blurred specks, for depth
    for (let i = 0; i < far; i++) {
      const style = [
        `--x:${rnd(-1, 100).toFixed(1)}%`,
        `--sz:${rnd(2, 5).toFixed(1)}px`,
        `--dx:${rnd(-40, 40).toFixed(0)}px`,
        `--rot:0deg`,
        `--dur:${rnd(22, 44).toFixed(1)}s`,
        `--delay:-${rnd(0, 40).toFixed(1)}s`,
        `--op:${rnd(0.25, 0.6).toFixed(2)}`,
      ].join(";");
      out += `<div class="flake far" style="${style}"><i></i></div>`;
    }

    // three sleighs, each sweeping the full width on its own diagonal
    const sleigh = this._sleighSVG();
    // phased so one is nearly always crossing
    const runs = small
      ? [{ dur: 26, delay: -6, w: 104, y0: "72%", y1: "14%", op: 0.9 }]
      : [
          { dur: 34, delay: -4, w: 236, y0: "80%", y1: "12%", op: 1 },
          { dur: 48, delay: -30, w: 158, y0: "54%", y1: "5%", op: 0.72 },
          { dur: 62, delay: -48, w: 108, y0: "90%", y1: "44%", op: 0.48 },
        ];
    runs.forEach((r) => {
      out +=
        `<div class="sleigh" style="--dur:${r.dur}s;--delay:${r.delay}s;` +
        `--w:${r.w}px;--y0:${r.y0};--y1:${r.y1};opacity:${r.op}">` +
        sleigh +
        `</div>`;
    });

    return out + "</div>";
  }

  _leavesHTML() {
    const palette = ["#e8a04a", "#d4703c", "#c9512f", "#f0c070", "#a8471f"];
    const rnd = (a, b) => a + Math.random() * (b - a);

    // behind the panels: a soft mound at the base
    let out =
      `<div class="decor">` +
      `<svg class="ground" viewBox="0 0 1200 74" preserveAspectRatio="none">` +
      `<path d="M0 74 L0 48 C140 28 260 56 400 44 C540 32 640 58 780 48 C920 38 1060 60 1200 46 L1200 74 Z" fill="rgba(90,38,22,.32)"/>` +
      `<path d="M0 74 L0 60 C160 46 300 68 460 58 C620 48 760 70 920 60 C1040 52 1120 66 1200 60 L1200 74 Z" fill="rgba(64,24,14,.4)"/>` +
      `</svg></div>`;

    // in front: the falling leaves
    out += '<div class="decor front">';

    for (let i = 0; i < 18; i++) {
      const c = palette[i % palette.length];
      const size = rnd(11, 22).toFixed(0);
      const style = [
        `--x:${rnd(-2, 99).toFixed(1)}%`,
        `--sz:${size}px`,
        `--dx:${rnd(-70, 70).toFixed(0)}px`,
        `--rot:${rnd(240, 900).toFixed(0)}deg`,
        `--dur:${rnd(11, 24).toFixed(1)}s`,
        `--delay:-${rnd(0, 22).toFixed(1)}s`,
        `--op:${rnd(0.45, 0.85).toFixed(2)}`,
      ].join(";");
      out +=
        `<div class="leaf" style="${style}">` +
        `<svg viewBox="0 0 24 24" fill="${c}">` +
        `<path d="M12 2C7 5 3 9 3 14a7 7 0 0 0 11.3 5.5C19 16 21 9 22 3c-3.4.6-7 .3-10-1z" opacity=".95"/>` +
        `<path d="M12.5 19c.8-5 3-9.4 6.5-13" stroke="rgba(0,0,0,.25)" stroke-width="1.1" fill="none"/>` +
        `</svg></div>`;
    }

    return out + "</div>";
  }

  _wavesHTML() {
    const wave =
      "M0 60 C150 20 300 100 450 60 C600 20 750 100 900 60 C1050 20 1200 100 1350 60" +
      " C1500 20 1650 100 1800 60 C1950 20 2100 100 2250 60 L2400 60 L2400 140 L0 140 Z";
    return (
      `<div class="decor">` +
      `<svg class="waveset b" viewBox="0 0 2400 140" preserveAspectRatio="none">` +
      `<path d="${wave}" fill="rgba(120,200,220,.22)"/></svg>` +
      `<svg class="waveset" viewBox="0 0 2400 140" preserveAspectRatio="none">` +
      `<path d="${wave}" fill="rgba(40,110,150,.34)"/></svg>` +
      `</div>`
    );
  }

  _applyBackground(root) {
    const pal = PALETTES[this._config.palette] || PALETTES.christmas;
    const cfg = this._config.background;

    // Work out which photo (if any) should be showing right now.
    let bg = null;
    if (cfg === "auto") bg = `/local/${this._bgSlotNow()}.jpg`;
    else if (cfg) bg = cfg;

    // Panels are translucent. Over the gradient that reads fine, but over a
    // photo - especially a bright one - everything turns milky. Tell the CSS
    // a photo is behind so the panels can darken and hold their contrast.
    root.classList.toggle("has-bg", !!bg);

    const key = `${this._config.palette}|${bg}`;
    if (key === this._bgSlot) return; // nothing has changed
    this._bgSlot = key;

    if (!bg) {
      const s = pal.stops;
      // The glows are sized for a full-width card. On a single-light card they
      // would be larger than the card itself and wash the red out to orange.
      const k = this._one ? 0.34 : 1;
      const px = (n) => Math.round(n * k);
      root.style.backgroundImage = [
        `radial-gradient(${px(900)}px ${px(620)}px at 8% -6%, ${pal.glow[0]}, transparent 64%)`,
        `radial-gradient(${px(1200)}px ${px(780)}px at 70% 110%, ${pal.glow[1]}, transparent 68%)`,
        `linear-gradient(162deg, ${s[0]} 0%, ${s[1]} 38%, ${s[2]} 62%, ${s[3]} 86%, ${s[4]} 100%)`,
      ].join(",");
      root.style.backgroundSize = "";
      root.style.backgroundPosition = "";
      root.style.backgroundRepeat = "";
      return;
    }

    // Photo, with a palette-coloured veil over it so the panels stay readable.
    const t = Math.min(Math.max(Number(this._config.tint), 0), 1);
    const veil = (i, v) => {
      const [r, g, b2] = pal.veil[i];
      return `rgba(${r},${g},${b2},${(v * t).toFixed(2)})`;
    };
    root.style.backgroundImage = [
      `linear-gradient(162deg, ${veil(0, 1)} 0%, ${veil(1, 0.95)} 55%, ${veil(2, 0.95)} 100%)`,
      `url('${bg}')`,
    ].join(",");
    root.style.backgroundSize = "cover, cover";
    root.style.backgroundPosition = "center, center";
    root.style.backgroundRepeat = "no-repeat, no-repeat";
  }

  // ---------- build DOM once ----------
  // ---------- unified search: Spotify + YouTube Music + library ----------
  // Music Assistant searches every provider you have set up in one call and
  // each result's uri starts with its source, which is how the badge is chosen.
  _provOf(uri) {
    const m = /^([a-z0-9_]+?)(?:--[a-z0-9]+)?:\/\//i.exec(String(uri || ""));
    const k = m ? m[1].toLowerCase() : "other";
    const p = PROVIDERS[k];
    return p ? { k: p.n, n: p.n, c: p.c } : { k, n: k.charAt(0).toUpperCase() + k.slice(1), c: "#9aa0a6" };
  }

  _sNormalise(d) {
    const out = [];
    const names = (a) =>
      (Array.isArray(a) ? a : a ? [a] : [])
        .map((x) => (typeof x === "string" ? x : x && x.name))
        .filter(Boolean)
        .join(", ");
    const take = (list, type) =>
      (Array.isArray(list) ? list : []).forEach((it) => {
        const uri = it && (it.uri || it.media_id);
        if (!uri) return;
        let sub = "";
        if (type === "track") {
          sub = [names(it.artists), it.album && (it.album.name || (typeof it.album === "string" ? it.album : ""))]
            .filter(Boolean)
            .join(" · ");
        } else if (type === "album") sub = names(it.artists);
        else if (type === "playlist") sub = it.owner || "";
        const im = it.image;
        const img = typeof im === "string" ? im : (im && (im.url || im.path)) || "";
        out.push({ type, uri, name: it.name || it.title || "", sub, img, prov: this._provOf(uri) });
      });
    take(d.tracks, "track");
    take(d.albums, "album");
    take(d.artists, "artist");
    take(d.playlists, "playlist");
    take(d.radio, "radio");
    return out;
  }

  _sSearch(text) {
    const hass = this._hass;
    const tok = ++this._sTok;
    this._sState = "loading";
    this._sRender();
    if (!hass || !hass.callWS) {
      this._sState = "error";
      this._sRender();
      return;
    }
    this._maEntry()
      .then((entry) => {
        if (!entry) throw new Error("no music assistant");
        return hass.callWS({
          type: "call_service",
          domain: "music_assistant",
          service: "search",
          service_data: {
            config_entry_id: entry,
            name: text,
            media_type: ["track", "album", "artist", "playlist", "radio"],
            limit: 12,
          },
          return_response: true,
        });
      })
      .then((res) => {
        if (tok !== this._sTok) return; // a newer search has replaced this one
        const d = (res && (res.response || res)) || {};
        this._sItems = this._sNormalise(d);
        this._sState = this._sItems.length ? "ok" : "empty";
        this._sRender();
      })
      .catch(() => {
        if (tok !== this._sTok) return;
        this._sState = "error";
        this._sRender();
      });
  }

  _sRender() {
    const root = this._root;
    const box = root && root.querySelector("#sres");
    if (!box) return;
    const provs = root.querySelector("#sprovs");
    const T = this._str();
    const st = this._sState;
    if (!st) {
      box.hidden = true;
      provs.hidden = true;
      box.innerHTML = "";
      return;
    }
    box.hidden = false;
    if (st !== "ok") {
      provs.hidden = true;
      box.innerHTML = `<div class="sres-msg">${
        st === "loading" ? T.s_searching : st === "empty" ? T.s_noresults : T.s_err
      }</div>`;
      return;
    }

    const items = this._sItems;
    // provider filter: one chip per source that actually returned something
    const seen = new Map();
    items.forEach((i) => {
      const e = seen.get(i.prov.k) || { n: i.prov.n, c: i.prov.c, count: 0 };
      e.count++;
      seen.set(i.prov.k, e);
    });
    if (this._sProv && !seen.has(this._sProv)) this._sProv = "";
    provs.hidden = seen.size < 2;
    provs.innerHTML =
      `<button data-p=""${!this._sProv ? ' class="on"' : ""}>${T.s_all}<em>${items.length}</em></button>` +
      [...seen.entries()]
        .map(([k, e]) =>
          `<button data-p="${escHTML(k)}"${this._sProv === k ? ' class="on"' : ""} style="--c:${e.c}">` +
          `<i></i>${escHTML(e.n)}<em>${e.count}</em></button>`
        )
        .join("");

    // the type chips above double as a filter on what is shown
    const sel = root.querySelector("#stypes button.on");
    const only = sel ? sel.dataset.t : "";
    const labels = {
      track: T.s_res_track, album: T.s_res_album, artist: T.s_res_artist,
      playlist: T.s_res_playlist, radio: T.s_res_radio,
    };
    let html = "";
    ["track", "album", "artist", "playlist", "radio"].forEach((type) => {
      if (only && only !== type) return;
      const rows = [];
      items.forEach((it, idx) => {
        if (it.type !== type) return;
        if (this._sProv && it.prov.k !== this._sProv) return;
        rows.push(
          `<div class="srow" data-i="${idx}" role="button" tabindex="0">` +
          `<div class="srow-art${type === "artist" ? " round" : ""}" style="--c:${it.prov.c};` +
          `${it.img ? `background-image:url(&quot;${escHTML(cssUrl(it.img))}&quot;)` : ""}">` +
          `${it.img ? "" : escHTML(it.name.charAt(0).toUpperCase())}</div>` +
          `<div class="srow-tx"><b>${escHTML(it.name)}</b><em>${escHTML(it.sub || labels[type])}</em></div>` +
          `<span class="srow-prov" style="--c:${it.prov.c}"><i></i><span>${escHTML(it.prov.n)}</span></span>` +
          `<button class="srow-add" data-add="${idx}" aria-label="${T.s_queue}" title="${T.s_queue}">+</button>` +
          `</div>`
        );
      });
      if (rows.length) html += `<div class="sres-h">${labels[type]}</div>` + rows.join("");
    });
    box.innerHTML = html || `<div class="sres-msg">${T.s_noresults}</div>`;
  }

  _sPlay(idx, enqueue) {
    const it = this._sItems && this._sItems[idx];
    if (!it) return;
    const T = this._str();
    this._call("music_assistant", "play_media", {
      entity_id: ENTITIES.massPlayer,
      media_id: it.uri,
      enqueue,
    });
    const note = this._root.querySelector("#snote");
    if (note) {
      note.textContent = `${enqueue === "add" ? T.s_queued : T.s_playing} “${it.name}” · ${it.prov.n}`;
      clearTimeout(this._noteT);
      this._noteT = setTimeout(() => (note.textContent = ""), 6000);
    }
  }

  // ---------- light photos ----------
  // Where a tile's picture comes from, first match wins:
  //   1. the single-light card's own image_on / image_off
  //   2. image_on / image_off on the light's entry in ENTITIES.lights
  //   3. photos: in the card config  { light.entrance_lampa: /local/x.jpg }
  //      (a path, or { on: path, off: path })
  //   4. a file named after the tile in the photo folder, found on its own:
  //      /local/lights/window-lamp.jpg for the tile called "Window Lamp"
  _photoSlug(name) {
    return String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  _photoFor(l) {
    if (l.on || l.off) return { on: l.on || l.off, off: l.off || l.on };
    if (l.image_on || l.image_off) {
      return { on: l.image_on || l.image_off, off: l.image_off || l.image_on };
    }
    const cfg = this._config.photos;
    const c = cfg && cfg[l.id];
    if (typeof c === "string") return { on: c, off: c };
    if (c && (c.on || c.off)) return { on: c.on || c.off, off: c.off || c.on };
    const found = this._photoFound && this._photoFound[l.id];
    return found ? { on: found, off: found } : null;
  }

  // Looks once for a picture named after each tile. A missing file costs one
  // quiet failed request; a found one is remembered and the tile repainted.
  _probePhotos() {
    if (this._config.photos === false || this._one) return;
    const folder = String(this._config.photo_folder || "/local/lights").replace(/\/+$/, "");
    this._photoFound = this._photoFound || {};
    ENTITIES.lights.forEach((l) => {
      if (this._photoFor(l)) return;
      const url = `${folder}/${this._photoSlug(l.name)}.jpg`;
      const img = new Image();
      img.onload = () => {
        this._photoFound[l.id] = url;
        this._paint();
      };
      img.src = url;
    });
  }

  _build() {
    this._sState = null;
    this._sItems = [];
    this._sTok = 0;
    const E = ENTITIES;
    const T = this._str();
    const root = document.createElement("div");
    root.className = (this._one ? "wrap solo" : "wrap") + (this._pro ? " pro" : this._config.palette === "christmas" ? " xmas" : "");

    const S = this._show;
    const blocks = [];

    if (S.header) blocks.push(`
        <div class="glass hero">
          <div class="hero-l">
            <div class="hero-top">
              <div class="label" id="date"></div>
              ${this._langHTML()}
            </div>
            <div class="clock" id="clock">--:--</div>
            <div class="greet" id="greet"></div>
          </div>
          <div class="hero-sep"></div>
          <div class="hero-r" id="wx">
            <div class="label">${T.outside}</div>
            <div class="wx-main">
              <div class="wx-ic" id="wxic"></div>
              <div class="wx-t">
                <div class="temp" id="wxtemp">--\u00b0</div>
                <div class="cond" id="wxcond">\u2014</div>
              </div>
            </div>
            <div class="wx-meta" id="wxmeta"></div>
          </div>
        </div>`);

    if (S.people) blocks.push(E.people.map((p, i) => `
        <div class="glass person" id="person${i}">
          <div class="dot" id="pdot${i}">${p.name.charAt(0)}</div>
          <div class="pinfo">
            <div class="nm">${p.name}</div>
            <div class="st"><i></i><span id="pst${i}">\u2014</span></div>
          </div>
        </div>`).join(""));

    if (S.modes) blocks.push(`
        <div class="glass modes">
          <div class="label">${T.modes}</div>
          <div class="chips" id="chips"></div>
        </div>`);

    // The lighting grid and the single-light card are the same card, drawn
    // once per light. show: [one] renders a list of exactly one.
    if (S.lighting || S.one) {
      const solo = !!this._one;
      const cards = this._lightList.map((l, i) => `
              <div class="glass light${solo ? " one" : ""}" id="light${i}">
                <div class="photo" id="photo${i}"></div>
                <div class="top">
                  <div class="label">${l.name}</div>
                  <button class="pwr" id="pwr${i}" title="${T.toggle}">\u23fb</button>
                </div>
                <div class="bulb" id="bulb${i}" role="button" tabindex="0" aria-label="${T.toggle}: ${l.name}">${BULB_SVG}</div>
                <div class="pct" id="pct${i}"></div>
                <input type="range" min="1" max="100" value="1" id="dim${i}" />
                ${solo || this._wantsColour(l.id)
                  ? `<div class="lx" id="lx${i}"></div>`
                  : ""}
              </div>`).join("");
      blocks.push(solo
        ? `<div class="sec solo">${cards}</div>`
        : `<div class="sec">
          <div class="label" style="margin-bottom:10px">${T.lighting}</div>
          <div class="lights">${cards}</div>
        </div>`);
    }

    // Humidity reads as a glass of water filling to the reading, with the
    // comfortable 40-60% band marked on the scale underneath.
    if (S.devices || S.humidity) blocks.push(`
        <div class="glass hum" id="hum">
          <div class="gauge">
            <svg viewBox="0 0 120 120">
              <defs>
                <clipPath id="hclip"><circle cx="60" cy="60" r="54"/></clipPath>
              </defs>
              <circle cx="60" cy="60" r="54" fill="rgba(255,255,255,.07)"/>
              <g clip-path="url(#hclip)">
                <g class="water" id="hwater" style="transform:translateY(120px)">
                  <path class="w1"
                    d="M0 20 Q30 10 60 20 T120 20 T180 20 T240 20 L240 220 L0 220 Z"/>
                  <path class="w2"
                    d="M0 24 Q30 34 60 24 T120 24 T180 24 T240 24 L240 220 L0 220 Z"/>
                </g>
              </g>
              <circle cx="60" cy="60" r="54" fill="none"
                stroke="rgba(255,255,255,.3)" stroke-width="2"/>
            </svg>
            <div class="gval"><span id="humval">--</span><i>%</i></div>
          </div>
          <div class="hum-r">
            <div class="hum-top">
              <div class="hum-nm">${T.humidity}</div>
              <div class="hum-verdict" id="humverdict">—</div>
            </div>
            <div class="hum-bar">
              <div class="hum-band"></div>
              <div class="hum-tick" id="humtick" style="left:50%;display:none"></div>
              <div class="hum-pin" id="humpin" style="left:0%"></div>
            </div>
            <div class="hum-foot">
              <span>${T.dry}</span>
              <span style="flex:1;text-align:center" id="humtarget">—</span>
              <span>${T.humid}</span>
            </div>
          </div>
        </div>`);

    if (S.devices) blocks.push(`
        <div class="sec">
          <div class="label" style="margin-bottom:10px">${T.devices}</div>
          <div class="devices">
            ${E.devices.map((d, i) => `
              <div class="glass dev" id="dev${i}">
                <div class="dot" id="ddot${i}">⏻</div>
                <div>
                  <div class="nm">${d.name}</div>
                  <div class="st" id="dst${i}">—</div>
                </div>
              </div>`).join("")}
          </div>
        </div>`);

    if (S.status) blocks.push(`
        <div class="sec">
          <div class="label" style="margin-bottom:10px">${T.status}</div>
          <div class="chips" id="status"></div>
        </div>`);

    if (S.player) blocks.push(`
        <div class="glass player rcvr">
          <div class="artbleed" id="artbleed"></div>

          <div class="rcvr-main">
            <div class="rcvr-left">
              <div class="plate">IRANGA</div>
              ${this._langHTML()}
              <div class="pwrblock">
                <button class="pwrkey" id="pwrkey" title="${T.power}"></button>
                <div class="leds">
                  <span class="led led-sig" id="ledSignal"><i></i>${T.signal}</span>
                  <span class="led led-ste" id="ledStereo"><i></i>${T.stereo}</span>
                </div>
              </div>
            </div>

            <div class="screen">
              <div class="scr-head">
                <span class="scr-src"><b class="wifi"></b><span id="psrc">\u2014</span></span>
                <span class="scr-vol">${T.vol} <b id="pvolv">0</b></span>
              </div>
              <div class="scr-body">
                <div class="scr-text">
                  <div class="ptitle" id="mt">${T.nothing_playing}</div>
                  <div class="partist" id="ma">\u2014</div>
                  <div class="pbar" id="pbar"><div class="pfill" id="pfill"></div></div>
                  <div class="viz" id="viz">${Array.from({ length: 22 }, (_, i) => {
                    const h = 18 + ((i * 37) % 62);
                    const d = 0.62 + (((i * 53) % 70) / 100);
                    const s = ((i * 29) % 90) / 100;
                    return `<i style="--h:${h}%;animation-duration:${d}s;animation-delay:-${s}s"></i>`;
                  }).join("")}</div>
                  <div class="ptimes"><span id="pcur">0:00</span><span id="pdur">0:00</span></div>
                </div>
                <div class="art" id="art">\u266a</div>
              </div>
            </div>

            <div class="rcvr-right">
              <div class="knob big" id="knob" title="${T.volume}">
                <span class="knob-face"></span>
                <span class="knob-mark"></span>
              </div>
              <div class="knob-lab">${T.volume}</div>
              <div class="minikeys">
                <button class="minikey" id="btnInput">${T.input}</button>
              </div>
            </div>
          </div>

          <div class="rcvr-presets" id="presets">
            ${E.radio.slice(0, 6).map((r, i) =>
              `<button class="preset" id="preset${i}" style="--c:${r.c}">${r.name}</button>`
            ).join("")}
          </div>

          <div class="rcvr-deck">
            <div class="keys">
              <button class="key sm" id="mshuf" title="${T.shuffle}">&#128256;</button>
              <button class="key" id="mprev" title="${T.prev}">&#9198;</button>
              <button class="key big" id="mplay" title="${T.playpause}">&#9654;</button>
              <button class="key" id="mnext" title="${T.next}">&#9197;</button>
              <button class="key sm" id="mrep" title="${T.repeat}">&#128257;</button>
            </div>

            <div class="pvol">
              <button class="key sm" id="mmute" title="${T.mute}">&#128264;</button>
              <button class="key sm" id="mvdn" title="${T.vol_down}">&#8722;</button>
              <input type="range" id="pvol" min="0" max="100" value="0"
                     aria-label="${T.volume}" />
              <button class="key sm" id="mvup" title="${T.vol_up}">&#43;</button>
            </div>

            <div class="fnrow">
              <button class="fnbtn" id="fnSearch"><i></i>${T.f_search}</button>
              <button class="fnbtn" id="fnPlaylists"><i></i>${T.f_playlists}</button>
              <button class="fnbtn" id="fnRadio"><i></i>${T.f_radio}</button>
              <button class="fnbtn" id="fnAmbience"><i></i>${T.f_ambience}</button>
              <button class="fnbtn" id="fnNight" hidden><i></i>${T.f_night}</button>
            </div>
          </div>

          <div class="psearch">
            <span class="srch-ic">\u2315</span>
            <input id="sq" type="search" autocomplete="off"
              placeholder="${T.s_place}" />
            <button class="sbtn go" id="sgo">${T.s_play}</button>
            <button class="sbtn" id="sadd">${T.s_queue}</button>
            <div class="srch-types" id="stypes">
              ${[
                ["", T.t_auto],
                ["track", T.t_track],
                ["artist", T.t_artist],
                ["album", T.t_album],
                ["playlist", T.t_playlist],
                ["radio", T.t_radio],
              ]
                .map(
                  ([v, lab], i) =>
                    `<button data-t="${v}"${i === 0 ? ' class="on"' : ""}>${lab}</button>`
                )
                .join("")}
            </div>
            <div class="srch-types sprovs" id="sprovs" hidden></div>
            <div class="sres" id="sres" hidden></div>
            <div class="srch-note" id="snote"></div>
          </div>
        </div>`);

    if (S.player || S.lyrics) blocks.push(`
        <div class="sec" id="lyrSec">
          <div class="shead">
            <span class="label">${T.lyrics}</span>
            <span class="lyr-src" id="lyrSrc"></span>
          </div>
          <div class="glass lyr" id="lyr">
            <div class="lyr-scroll" id="lyrScroll">
              <div class="lyr-msg" id="lyrMsg">—</div>
            </div>
          </div>
        </div>`);

    // Grouping. Tapping a speaker joins it to the one playing, or drops it
    // out again if it is already in the group.
    if (S.player || S.speakers) blocks.push(`
        <div class="sec" id="spkSec">
          <div class="shead">
            <div class="label">${T.speakers}</div>
            <div class="sall">
              <button id="joinAll">${T.join_all}</button>
              <button id="dropAll">${T.ungroup}</button>
            </div>
          </div>
          <div class="spks" id="spks"></div>
        </div>`);

    // ---- listening profiles ----
    // One press sets the whole room: tone, loudness, night sound, speech.
    if (S.player || S.profiles) blocks.push(`
        <div class="sec" id="profSec">
          <div class="label" style="margin-bottom:10px">${T.profiles}</div>
          <div class="profs">
            ${this._profiles().map((p) => `
              <button class="prof" id="prof_${p.key}" style="--pc:${this._hex(p.c)}">
                <span class="prof-dot"></span>
                <span class="prof-tx">
                  <b>${p.name}</b>
                  <em>${p.why || ""}</em>
                </span>
              </button>`).join("")}
          </div>
          <div class="prof-note" id="profNote"></div>
        </div>`);

    if (S.player || S.eq) blocks.push(`
        <div class="sec" id="eqSec">
          <div class="label" style="margin-bottom:10px">${T.sound}</div>
          <div class="eqs" id="eqs"></div>
        </div>`);

    if (S.player || S.ambience) blocks.push(`
        <div class="sec">
          <div class="label" style="margin-bottom:10px">${T.ambience}</div>
          <div class="ambs">
            ${this._amb().map((a, i) => `
              <button class="amb" id="amb${i}" style="--c:${a.c || "#7f8cff"}">
                <span class="amb-ic">${this._ambIcon(a.name)}</span>
                <span class="amb-tx"><b>${a.name}</b><em>${a.sub || ""}</em></span>
              </button>`).join("")}
          </div>
        </div>`);

    if (S.guest) blocks.push(`
        <div class="sec">
          <div class="label" style="margin-bottom:10px">${T.guest}</div>
          <div class="glass guest" id="guest">
            <button class="g-tog" id="gtog">
              <span class="g-ring"></span>
              <span class="g-lab" id="glab">${T.guest}</span>
            </button>
            <div class="g-tx" id="gtx"></div>
            <div class="g-qr" id="gqr">
              <img id="gqrimg" alt="" />
              <span>${T.guest_scan}</span>
            </div>
          </div>
        </div>`);

    if (S.player || S.radio) blocks.push(`
        <div class="sec">
          <div class="label" style="margin-bottom:10px">${T.radio}</div>
          <div class="radios">
            ${E.radio.map((r, i) => `
              <button class="radio" id="radio${i}" style="--c:${r.c}">
                <span class="rwave"><i></i><i></i><i></i><i></i></span>
                <span class="rtx"><b>${r.name}</b><em>${r.sub}</em></span>
              </button>`).join("")}
          </div>
        </div>`);

    if (S.moods) blocks.push(`
        <div class="sec">
          <div class="label" style="margin-bottom:10px">${T.moods}</div>
          <div class="pgrid">
            ${E.moods.map((m, i) => `
              <button class="ptile" id="mood${i}" style="--c:${m.c}"
                      data-pl="${String(m.id).replace(/"/g, "&quot;")}">
                <span class="ptile-art"><em>${m.name.charAt(0)}</em></span>
                <span class="ptile-nm">${m.name}</span>
              </button>`).join("")}
          </div>
          <div class="moods" style="margin-top:11px">
            <button class="mood" id="moodPrayer" style="--c:#8b6ad6">
              <i></i>${T.morning_prayer}
            </button>
            <button class="mood stop" id="moodStop" style="--c:#9aa0a6">
              <i></i>${T.stop}
            </button>
          </div>
        </div>`);

    // ---- albums ----
    // One shelf per group, only one on screen at a time. Tap a sleeve to
    // play it; the ⊕ in its corner adds it to the queue instead.
    if (S.albums) blocks.push(`
        <div class="sec" id="albSec">
          <div class="label" style="margin-bottom:10px">${T.albums}</div>
          <div class="alb-tabs" id="albTabs">
            ${E.albums.map((g, i) =>
              `<button class="alb-tab${i === 0 ? " on" : ""}" data-g="${g.key}"
                       style="--gc:${this._hex(g.c)}">${g.name}</button>`
            ).join("")}
          </div>
          <div class="alb-note" id="albNote"></div>
          <div class="alb-shelf">
            ${E.albums.map((g, i) => `
              <div class="alb-grp${i === 0 ? " on" : ""}" data-g="${g.key}">
                <div class="alb-grid">
                  ${g.items.map((it, j) => {
                    const title = it.artist ? it.a : it.short || it.t;
                    // an artist tile's name is already the big line, so a
                    // second "Artist" caption above it says nothing
                    const sub = it.artist ? "" : it.a;
                    const q = (x) => String(x).replace(/"/g, "&quot;");
                    const size = title.length > 22 ? " xl" : title.length > 15 ? " lg" : "";
                    return `
                    <div class="alb" id="alb_${g.key}_${j}" role="button" tabindex="0"
                            style="--ic:${it.c ? this._hex(it.c) : this._shade(g.c, j)}"
                            data-g="${g.key}" data-j="${j}"
                            title="${q(it.artist ? it.a : `${it.t} — ${it.a}`)}">
                      <span class="alb-art">
                        <span class="alb-ar">${sub}</span>
                        <span class="alb-ti${size}">${title}</span>
                      </span>
                      <button class="alb-q" data-g="${g.key}" data-j="${j}"
                              title="${T.s_queue}" aria-label="${T.s_queue}">+</button>
                    </div>`;
                  }).join("")}
                </div>
              </div>`).join("")}
          </div>
        </div>`);

    // ---- monthly budget ----
    // Figures live in input_number helpers, so they are the same on every
    // screen and survive a restart. Tap a figure to change it; the quick
    // keys log a spend. The daily allowance is worked out from what is left
    // and the days still to come, so it moves on its own as the month runs.
    if (S.budget) {
      const B = this._bud();
      blocks.push(`
        <div class="glass bud" id="bud">
          <div class="bud-head">
            <div>
              <div class="bud-ttl">${T.month_budget}</div>
              <div class="bud-sub" id="budSub">—</div>
            </div>
            ${this._langHTML()}
          </div>

          <div class="bud-shop" id="budShop" hidden>
            <span class="cart">${this._cartSVG()}</span>
            <div>
              <b id="budShopT">${T.at_shop}</b>
              <em id="budShopX">—</em>
            </div>
          </div>

          <div class="bud-big">
            <div class="bud-left" id="budLeft">—</div>
            <div class="bud-cur">${B.currency} ${T.left_to_spend}</div>
            <div class="bud-day">
              ${T.allowance}
              <b id="budDay">—</b>
            </div>
          </div>
          <div class="bud-track">
            <div class="bud-fill" id="budFill"></div>
            <div class="bud-mark" id="budMark" style="left:0%"></div>
          </div>

          <div class="bud-tops">
            ${B.income
              .map(
                (x, i) => `
              <button class="bud-top" id="budInc${i}"
                      data-ent="${x.id}" data-lab="${x.name}">
                <em>${x.name}</em>
                <b>—</b><i>${B.currency}</i>
              </button>`
              )
              .join("")}
            <button class="bud-top" id="budSav"
                    data-ent="${B.savings}" data-lab="${T.savings}">
              <em>${T.savings}</em>
              <b>—</b><i>${B.currency}</i>
            </button>
          </div>

          <div class="bud-cats" id="budCats">
            ${B.cats
              .map((c, i) => {
                const rgb = this._hex(c.c);
                return `
              <div class="bcat" id="bcat${i}" style="--bc:${rgb}" data-key="${c.key}">
                <div class="bcat-top">
                  <span class="bcat-dot"></span>
                  <span class="bcat-nm">${T[c.t] || c.key}</span>
                  ${c.fixed ? `<span class="bcat-fix">${T.fixed}</span>` : ""}
                  <span class="bcat-fig" id="bfig${i}">—</span>
                </div>
                <div class="bcat-track"><div class="bcat-fill" id="bfill${i}"></div></div>
                <div class="bcat-foot">
                  <span class="hint" id="bhint${i}"></span>
                  <button class="bq edit" id="bbud${i}"
                          data-ent="${c.budget}" data-lab="${T[c.t] || c.key}">
                    ${T.budget_label} ✎
                  </button>
                  ${
                    c.fixed
                      ? ""
                      : `<button class="bq undo" data-undo="${i}" title="${T.undo}">↶</button>` +
                        B.quick
                          .map(
                            (n) =>
                              `<button class="bq" data-add="${n}" data-i="${i}">+${n}</button>`
                          )
                          .join("") +
                        `<button class="bq" data-add="custom" data-i="${i}">${T.custom}</button>`
                  }
                </div>
              </div>`;
              })
              .join("")}
          </div>

          <div class="bud-note" id="budNote">${T.edit_hint}</div>
        </div>`);
    }

    root.innerHTML = `
      ${this._decorHTML()}
      <div class="grid">${blocks.join("")}</div>
    `;

    const style = document.createElement("style");
    style.textContent = CSS;
    this.shadowRoot.append(style, root);
    this._root = root;
    this._built = true;
    this._applyBackground(root);

    // --- wire events ---
    const q = (sel) => root.querySelector(sel);
    const on = (sel, ev, fn) => {
      const el = q(sel);
      if (el) el.addEventListener(ev, fn);
    };

    // language switch: one handler covers every copy of the control
    root.querySelectorAll(".lang").forEach((box) =>
      box.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-lang]");
        if (!b) return;
        this._setLang(b.dataset.lang);
      })
    );

    // --- budget ---
    if (S.budget) {
      const B = this._bud();
      // income and savings: tap the figure to change it
      B.income.forEach((x, i) =>
        on(`#budInc${i}`, "click", (e) =>
          this._editNumber(e.currentTarget, x.id, x.name, () => this._paintBudget())
        )
      );
      on("#budSav", "click", (e) =>
        this._editNumber(e.currentTarget, B.savings, T.savings, () => this._paintBudget())
      );

      const cats = q("#budCats");
      if (cats) {
        B.cats.forEach((c, i) =>
          on(`#bbud${i}`, "click", (e) => {
            e.stopPropagation();
            this._editNumber(e.currentTarget, c.budget, T[c.t] || c.key, () =>
              this._paintBudget()
            );
          })
        );
        // quick spend keys and undo, one listener for the lot
        cats.addEventListener("click", (e) => {
          const add = e.target.closest("button[data-add]");
          if (add) {
            const c = B.cats[Number(add.dataset.i)];
            if (!c) return;
            if (add.dataset.add === "custom") {
              // reuse the inline field: the key becomes the entry box
              this._editSpend(add, c);
              return;
            }
            this._addSpend(c, Number(add.dataset.add));
            return;
          }
          const un = e.target.closest("button[data-undo]");
          if (un) {
            const c = B.cats[Number(un.dataset.undo)];
            const last = this._undo && c ? this._undo[c.key] : 0;
            if (c && last) {
              this._addSpend(c, -last);
              this._undo[c.key] = 0;
            }
          }
        });
      }
    }

    if (S.lighting || S.one) this._lightList.forEach((l, i) => {
      on(`#pwr${i}`, "click", (e) => {
        e.stopPropagation();
        this._call("light", "toggle", { entity_id: l.id });
      });
      on(`#bulb${i}`, "click", () => {
        this._call("light", "toggle", { entity_id: l.id });
      });
      on(`#bulb${i}`, "keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          this._call("light", "toggle", { entity_id: l.id });
        }
      });
      // long-press the name opens the full HA dialog (colour, effects)
      on(`#light${i} .label`, "contextmenu", (e) => {
        e.preventDefault();
        this._more(l.id);
      });
      const dim = q(`#dim${i}`);
      if (!dim) return;
      dim.addEventListener("pointerdown", () => (this._dragging = i));
      dim.addEventListener("input", () => {
        root.querySelector(`#pct${i}`).textContent = `${dim.value}%`;
        dim.style.setProperty("--p", `${dim.value}%`);
      });
      const commit = () => {
        if (this._dragging !== i) return;
        this._dragging = null;
        this._call("light", "turn_on", {
          entity_id: l.id,
          brightness_pct: Number(dim.value),
        });
      };
      dim.addEventListener("change", commit);
      dim.addEventListener("pointerup", commit);
      dim.addEventListener("pointercancel", () => (this._dragging = null));
    });

    E.people.forEach((p, i) => on(`#person${i}`, "click", () => this._more(p.id)));

    // devices: tap toggles, long-press opens the entity
    E.devices.forEach((d, i) => {
      on(`#dev${i}`, "click", () => this._call(d.domain, "toggle", { entity_id: d.id }));
      on(`#dev${i}`, "contextmenu", (e) => {
        e.preventDefault();
        this._more(d.id);
      });
    });

    on("#hum", "click", () => this._call("humidifier", "toggle", { entity_id: E.humidifier }));
    on("#hum", "contextmenu", (e) => {
      e.preventDefault();
      this._more(E.humidifier);
    });

    on("#wx", "click", () => this._more(E.weather));

    // Transport goes to whichever player owns the queue. Music Assistant
    // holds it, not the Sonos, so sending "next" to the Sonos was the
    // reason that key did nothing.
    const transport = (bit, service) => () => {
      const id = this._tEnt(bit);
      if (!id) return; // the button is dimmed in this case anyway
      this._call("media_player", service, { entity_id: id });
    };
    on("#mprev", "click", transport(SF.PREV, "media_previous_track"));
    on("#mnext", "click", transport(SF.NEXT, "media_next_track"));
    on("#mplay", "click", () => {
      // play/pause has two bits; whichever player answers either one gets it
      const id = this._tEnt(SF.PAUSE) || this._tEnt(SF.PLAY) || E.media;
      this._call("media_player", "media_play_pause", { entity_id: id });
    });

    // seek by tapping the progress bar, where the player allows it
    const pbar = q("#pbar");
    if (pbar) {
      pbar.addEventListener("click", (e) => {
        const id = this._tEnt(SF.SEEK);
        if (!id) return;
        const st = this._s(E.media) || this._s(id);
        const dur = st ? Number(st.attributes.media_duration) : 0;
        if (!dur) return;
        const r = pbar.getBoundingClientRect();
        if (!r.width) return;
        const f = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
        this._call("media_player", "media_seek", {
          entity_id: id,
          seek_position: Math.round(f * dur),
        });
      });
    }

    // Volume belongs to the speaker itself, not to whatever is feeding it -
    // and the slider reads its level from the speaker, so writing anywhere
    // else would leave the two disagreeing.
    const vEnt = () => {
      const s = this._s(E.media);
      if (s && (Number(s.attributes.supported_features) || 0) & SF.VOLUME_SET) {
        return E.media;
      }
      return this._qEnt(SF.VOLUME_SET) || E.media;
    };
    const vol = q("#pvol");
    if (vol) {
      vol.addEventListener("pointerdown", () => (this._volDrag = true));
      const commitVol = () => {
        if (!this._volDrag) return;
        this._volDrag = false;
        this._call("media_player", "volume_set", {
          entity_id: vEnt(),
          volume_level: Number(vol.value) / 100,
        });
      };
      vol.addEventListener("input", () => {
        const v = q("#pvolv");
        if (v) v.textContent = vol.value;
      });
      vol.addEventListener("change", commitVol);
      vol.addEventListener("pointerup", commitVol);
      vol.addEventListener("pointercancel", () => (this._volDrag = false));
    }

    // --- chassis controls ---
    on("#pwrkey", "click", () =>
      this._call("media_player", "toggle", { entity_id: E.media })
    );
    // INPUT steps through the sources the speaker actually reports. With one
    // source or none it opens the full dialog instead, so it always does
    // something rather than looking broken.
    on("#btnInput", "click", () => {
      const st = this._s(E.media);
      const list = (st && st.attributes.source_list) || [];
      if (!this._qEnt(SF.SOURCE) || list.length < 2) {
        this._more(E.media);
        return;
      }
      const cur = st.attributes.source;
      const at = list.indexOf(cur);
      this._call("media_player", "select_source", {
        entity_id: E.media,
        source: list[(at + 1) % list.length],
      });
    });

    // preset keys play the radio stations
    E.radio.slice(0, 6).forEach((r, i) =>
      on(`#preset${i}`, "click", () =>
        this._call("music_assistant", "play_media", {
          entity_id: E.massPlayer,
          media_id: r.id,
          media_type: "radio",
        })
      )
    );

    // the labelled knobs jump to a section - real controls, not decoration
    const jump = (sel, focus) => {
      const t = this._root && this._root.querySelector(sel);
      if (!t) return;
      t.scrollIntoView({ behavior: "smooth", block: "center" });
      if (focus) {
        const f = this._root.querySelector(focus);
        if (f) setTimeout(() => f.focus(), 350);
      }
    };
    on("#fnSearch", "click", () => jump(".psearch", "#sq"));
    on("#fnPlaylists", "click", () => jump(".pgrid"));
    on("#fnRadio", "click", () => jump(".radios"));
    on("#fnAmbience", "click", () => jump(".ambs"));

    // NIGHT only exists if the speaker has Night Sound. No entity, no
    // button - better than a key that looks dead.
    const night = (this._eqRooms()[0] || { ctl: {} }).ctl.night_sound;
    const fnNight = q("#fnNight");
    if (fnNight && night) {
      fnNight.hidden = false;
      fnNight.dataset.ent = night;
      fnNight.addEventListener("click", () =>
        this._call("switch", "toggle", { entity_id: night })
      );
    }

    // knob: drag up or down, commit on release
    const knob = q("#knob");
    if (knob) {
      let startY = 0, startV = 0, dragging = false;
      const slider = q("#pvol");
      knob.addEventListener("pointerdown", (e) => {
        dragging = true;
        startY = e.clientY;
        startV = Number(slider ? slider.value : 0);
        this._volDrag = true;
        knob.setPointerCapture(e.pointerId);
      });
      knob.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const v = Math.max(0, Math.min(100, Math.round(startV + (startY - e.clientY) * 0.6)));
        if (slider) slider.value = v;
        const mark = q(".knob-mark");
        if (mark) mark.style.transform = `rotate(${-150 + (v / 100) * 300}deg)`;
        const out = q("#pvolv");
        if (out) out.textContent = v;
      });
      const done = () => {
        if (!dragging) return;
        dragging = false;
        this._volDrag = false;
        this._call("media_player", "volume_set", {
          entity_id: vEnt(),
          volume_level: Number(slider ? slider.value : 0) / 100,
        });
      };
      knob.addEventListener("pointerup", done);
      knob.addEventListener("pointercancel", () => {
        dragging = false;
        this._volDrag = false;
      });
    }

    // Volume up/down: step it where the speaker supports stepping, and
    // nudge the level by 5 where it does not, so the keys always move it.
    const nudge = (dir) => () => {
      const id = vEnt();
      const s = this._s(id);
      const sf = s ? Number(s.attributes.supported_features) || 0 : 0;
      if (sf & SF.VOLUME_STEP) {
        this._call("media_player", dir > 0 ? "volume_up" : "volume_down", {
          entity_id: id,
        });
        return;
      }
      const cur = s && s.attributes.volume_level != null ? s.attributes.volume_level : 0;
      this._call("media_player", "volume_set", {
        entity_id: id,
        volume_level: Math.min(1, Math.max(0, cur + dir * 0.05)),
      });
    };
    on("#mvdn", "click", nudge(-1));
    on("#mvup", "click", nudge(1));
    on("#mmute", "click", () => {
      const id = this._qEnt(SF.VOLUME_MUTE) || vEnt();
      const a = (this._s(id) || { attributes: {} }).attributes;
      this._call("media_player", "volume_mute", {
        entity_id: id,
        is_volume_muted: !a.is_volume_muted,
      });
    });
    on("#mshuf", "click", () => {
      const id = this._qEnt(SF.SHUFFLE);
      if (!id) return;
      const a = (this._s(id) || { attributes: {} }).attributes;
      this._call("media_player", "shuffle_set", {
        entity_id: id,
        shuffle: !a.shuffle,
      });
    });
    on("#mrep", "click", () => {
      const id = this._qEnt(SF.REPEAT);
      if (!id) return;
      const a = (this._s(id) || { attributes: {} }).attributes;
      const next = { off: "all", all: "one", one: "off" };
      this._call("media_player", "repeat_set", {
        entity_id: id,
        repeat: next[a.repeat] || "all",
      });
    });

    // --- search ---
    const sq = q("#sq");
    if (sq) {
      const types = q("#stypes");
      types.addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        types.querySelectorAll("button").forEach((x) => x.classList.remove("on"));
        b.classList.add("on");
        if (this._sState === "ok") this._sRender();
      });

      // search as you type: wait for a pause, ignore anything out of date
      let typing = null;
      sq.addEventListener("input", () => {
        clearTimeout(typing);
        const v = sq.value.trim();
        if (v.length < 2) {
          this._sTok++;
          this._sState = null;
          this._sRender();
          return;
        }
        typing = setTimeout(() => this._sSearch(v), 450);
      });
      sq.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
          sq.value = "";
          this._sTok++;
          this._sState = null;
          this._sRender();
        }
      });
      q("#sprovs").addEventListener("click", (e) => {
        const b = e.target.closest("button");
        if (!b) return;
        this._sProv = b.dataset.p || "";
        this._sRender();
      });
      const res = q("#sres");
      res.addEventListener("click", (e) => {
        const add = e.target.closest(".srow-add");
        if (add) {
          e.stopPropagation();
          this._sPlay(Number(add.dataset.add), "add");
          return;
        }
        const row = e.target.closest(".srow");
        if (row) this._sPlay(Number(row.dataset.i), "play");
      });
      res.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const row = e.target.closest && e.target.closest(".srow");
        if (row && e.target === row) {
          e.preventDefault();
          this._sPlay(Number(row.dataset.i), "play");
        }
      });
      const run = (enqueue) => {
        const text = sq.value.trim();
        const note = q("#snote");
        if (!text) {
          sq.focus();
          return;
        }
        const sel = types.querySelector("button.on");
        const mt = sel ? sel.dataset.t : "";
        const data = {
          entity_id: E.massPlayer,
          media_id: text,
          enqueue: enqueue,
        };
        if (mt) data.media_type = mt;
        this._call("music_assistant", "play_media", data);
        note.textContent =
          (enqueue === "add" ? "Queued " : "Playing ") + `“${text}”`;
        if (enqueue !== "add") sq.value = "";
        clearTimeout(this._noteT);
        this._noteT = setTimeout(() => (note.textContent = ""), 6000);
      };
      on("#sgo", "click", () => run("play"));
      on("#sadd", "click", () => run("add"));
      sq.addEventListener("keydown", (e) => {
        if (e.key === "Enter") run("play");
      });
    }

    // --- ambience ---
    this._amb().forEach((a, i) =>
      on(`#amb${i}`, "click", () => {
        const data = { entity_id: E.massPlayer, enqueue: "play" };
        if (a.uri) {
          data.media_id = a.uri;
        } else {
          data.media_id = a.id || a.name;
        }
        if (a.media_type) data.media_type = a.media_type;
        this._call("music_assistant", "play_media", data);
        // ambience is for staying on, so leave it repeating
        this._call("media_player", "repeat_set", {
          entity_id: E.media,
          repeat: "all",
        });
      })
    );

    // --- group everything / ungroup everything ---
    on("#joinAll", "click", () => {
      const others = this._speakers()
        .map((s) => s.id)
        .filter((id) => id !== E.media);
      if (others.length)
        this._call("media_player", "join", {
          entity_id: E.media,
          group_members: others,
        });
    });
    on("#dropAll", "click", () => {
      const ids = this._speakers().map((s) => s.id);
      if (ids.length) this._call("media_player", "unjoin", { entity_id: ids });
    });

    // --- guest mode ---
    on("#gtog", "click", () =>
      this._call("input_boolean", "toggle", { entity_id: E.guest })
    );

    // radio
    E.radio.forEach((r, i) =>
      on(`#radio${i}`, "click", () =>
        this._call("music_assistant", "play_media", {
          entity_id: E.massPlayer,
          media_id: r.id,
          media_type: "radio",
        })
      )
    );

    // --- listening profiles ---
    this._profiles().forEach((p) =>
      on(`#prof_${p.key}`, "click", () => this._applyProfile(p))
    );

    // --- albums ---
    // Nothing here needs a playlist to exist first: the name is searched
    // when you press it, so if Spotify has the record it plays.
    const albTabs = q("#albTabs");
    if (albTabs) {
      albTabs.addEventListener("click", (e) => {
        const b = e.target.closest(".alb-tab");
        if (!b) return;
        albTabs.querySelectorAll(".alb-tab").forEach((x) =>
          x.classList.toggle("on", x === b)
        );
        root.querySelectorAll(".alb-grp").forEach((g) =>
          g.classList.toggle("on", g.dataset.g === b.dataset.g)
        );
        const shelf = root.querySelector(".alb-shelf");
        if (shelf) shelf.scrollTop = 0;
      });
    }

    const albSec = q("#albSec");
    if (albSec) {
      const find = (el) => {
        const g = (E.albums || []).find((x) => x.key === el.dataset.g);
        return g && g.items[Number(el.dataset.j)];
      };
      const playAlbum = (it, enqueue) => this._playAlbum(it, enqueue);

      albSec.addEventListener("click", (e) => {
        const qb = e.target.closest(".alb-q");
        if (qb) {
          e.stopPropagation();
          playAlbum(find(qb), true);
          return;
        }
        const tile = e.target.closest(".alb");
        if (tile) playAlbum(find(tile), false);
      });
      // the sleeves are divs so the queue button can live inside them, so
      // they need the keyboard handling a button would have given us
      albSec.addEventListener("keydown", (e) => {
        if (e.key !== "Enter" && e.key !== " ") return;
        const tile = e.target.closest(".alb");
        if (!tile || e.target.closest(".alb-q")) return;
        e.preventDefault();
        playAlbum(find(tile), false);
      });
    }

    // moods: play to the Music Assistant player
    on("#moodPrayer", "click", () =>
      this._call("music_assistant", "play_media", {
        entity_id: E.massPlayer,
        media_id: E.prayer,
        media_type: "track",
      })
    );
    E.moods.forEach((m, i) =>
      on(`#mood${i}`, "click", () =>
        this._call("music_assistant", "play_media", {
          entity_id: E.massPlayer,
          media_id: m.id,
          media_type: "playlist",
          radio_mode: true,
        })
      )
    );
    on("#moodStop", "click", () =>
      this._call("media_player", "media_stop", { entity_id: E.massPlayer })
    );

    // --- modes chips ---
    const chips = q("#chips");
    if (chips) {
      const mk = (text, icon, tone, onClick, id) => {
        const b = document.createElement("button");
        b.className = "mode" + (tone ? ` ${tone}` : "");
        b.innerHTML = `<span class="mi"></span><span class="mn"></span>`;
        b.querySelector(".mi").textContent = icon;
        b.querySelector(".mn").textContent = text;
        if (id) b.dataset.entity = id;
        b.addEventListener("click", onClick);
        chips.appendChild(b);
        return b;
      };
      mk("All on", "☀", "warm", () =>
        this._call("script", "turn_on", { entity_id: E.scripts.allOn })
      );
      mk("All off", "☽", "cool", () =>
        this._call("script", "turn_on", { entity_id: E.scripts.allOff })
      );
      const icons = { "input_boolean.cinema_mode": "▶", "input_boolean.away_mode": "✈" };
      E.modes.forEach((m) =>
        mk(
          m.name,
          icons[m.id] || "◆",
          "",
          () => this._call("input_boolean", "toggle", { entity_id: m.id }),
          m.id
        )
      );
    }

    this._paintClock();
  }

  // ---------- paint ----------
  _paintClock() {
    if (!this._root) return;
    this._applyBackground(this._root); // swaps the photo when the hour bucket changes
    if (!this._root.querySelector("#clock")) return; // header not on this view
    const T = this._str();
    const loc = this._lang() === "sv" ? "sv-SE" : "en-GB";
    const now = new Date();
    const h = now.getHours();
    const greet =
      h < 5 ? T.g_night : h < 12 ? T.g_morning : h < 18 ? T.g_afternoon : T.g_evening;
    const name =
      (this._hass && this._hass.user && this._hass.user.name
        ? this._hass.user.name.split(" ")[0]
        : "") || "";
    this._root.querySelector("#clock").textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    this._root.querySelector("#date").textContent = now.toLocaleDateString(loc, {
      weekday: "long",
      day: "numeric",
      month: "long",
    });
    this._root.querySelector("#greet").textContent = name ? `${greet}, ${name}` : greet;
  }

  _paint() {
    const E = ENTITIES;
    const T = this._str();
    const root = this._root;
    if (!root) return;

    const q = (sel) => root.querySelector(sel);
    this._paintClock();

    // weather
    const wx = this._s(E.weather);
    if (q("#wxtemp")) {
      q("#wxtemp").textContent = wx ? `${Math.round(wx.attributes.temperature)}°` : "--°";
      q("#wxcond").textContent = wx ? WEATHER_TEXT(wx.state) : "—";
      // picture: night comes from the sun entity when there is one, the clock when not
      const sun = this._s("sun.sun");
      const h = new Date().getHours();
      const night = sun ? sun.state === "below_horizon" : h < 6 || h >= 21;
      const key = wx ? `${wx.state}|${night}` : "none";
      if (key !== this._wxKey) {
        this._wxKey = key;
        q("#wxic").innerHTML = wx ? wxIcon(wx.state, night) : "";
      }
      const a = wx ? wx.attributes : {};
      const bits = [];
      if (Number.isFinite(Number(a.humidity)) && a.humidity !== null)
        bits.push(`<span><b>${Math.round(a.humidity)}%</b> ${T.wx_hum}</span>`);
      if (Number.isFinite(Number(a.wind_speed)) && a.wind_speed !== null)
        bits.push(`<span><b>${Math.round(a.wind_speed)}</b> ${String(a.wind_speed_unit || "km/h").replace(/[&<>"']/g, "")} ${T.wx_wind}</span>`);
      const meta = bits.join("");
      if (meta !== this._wxMeta) {
        this._wxMeta = meta;
        q("#wxmeta").innerHTML = meta;
      }
    }

    // people
    E.people.forEach((p, i) => {
      if (!q(`#person${i}`)) return;
      const st = this._s(p.id);
      const home = st && st.state === "home";
      q(`#person${i}`).classList.toggle("home", !!home);
      q(`#pst${i}`).textContent = st ? (home ? T.home : T.away) : T.unavailable;
    });

    // humidity gauge
    const hum = q("#hum");
    if (hum) {
      const st = this._s(E.humidifier);
      const pct = st ? Number(st.attributes.current_humidity) : NaN;
      const target = st ? Number(st.attributes.humidity) : NaN;
      const live = !!st && st.state !== "unavailable";
      hum.classList.toggle("unavail", !live);
      hum.classList.toggle("off", !live || st.state !== "on");

      const water = q("#hwater");
      const pin = q("#humpin");
      if (Number.isFinite(pct)) {
        q("#humval").textContent = Math.round(pct);
        // water surface sits at y=20 inside the group, so shift the group
        // until that line lands at the right height in the 120-unit circle.
        water.style.transform = `translateY(${120 - pct * 1.2 - 20}px)`;
        pin.style.left = `${Math.min(Math.max(pct, 0), 100)}%`;
        q("#humverdict").textContent =
          pct < 30 ? T.too_dry :
          pct < 40 ? T.bit_dry :
          pct <= 60 ? T.comfortable :
          pct <= 70 ? T.bit_humid : T.too_humid;
      } else {
        q("#humval").textContent = "--";
        water.style.transform = "translateY(120px)";
        pin.style.left = "0%";
        q("#humverdict").textContent = live ? T.no_reading : T.unavailable;
      }
      const tick = q("#humtick");
      if (Number.isFinite(target)) {
        tick.style.display = "";
        tick.style.left = `${Math.min(Math.max(target, 0), 100)}%`;
        q("#humtarget").textContent =
          `${T.target} ${Math.round(target)}% · ` +
          `${st.state === "on" ? T.running.toLowerCase() : T.notrun.toLowerCase()}`;
      } else {
        tick.style.display = "none";
        q("#humtarget").textContent = live
          ? st.state === "on" ? T.running : T.notrun
          : "";
      }
    }

    // devices
    E.devices.forEach((d, i) => {
      const card = q(`#dev${i}`);
      if (!card) return;
      const st = this._s(d.id);
      const label = q(`#dst${i}`);
      if (!st || st.state === "unavailable") {
        card.classList.add("unavail");
        card.classList.remove("on");
        label.textContent = T.unavailable;
        return;
      }
      card.classList.remove("unavail");
      const isOn = st.state === "on";
      card.classList.toggle("on", isOn);
      let extra = "";
      if (d.attr && st.attributes[d.attr] != null) {
        extra = ` · ${st.attributes[d.attr]}${d.unit || ""}`;
      }
      label.textContent = (isOn ? T.on : T.off) + extra;
    });

    // lights
    this._lightList.forEach((l, i) => {
      const card = q(`#light${i}`);
      if (!card) return;
      const st = this._s(l.id);
      const dim = q(`#dim${i}`);
      const pct = q(`#pct${i}`);
      const photo = q(`#photo${i}`);

      if (!st || st.state === "unavailable") {
        card.classList.add("unavail");
        card.classList.remove("on");
        pct.textContent = T.unavailable;
        dim.disabled = true;
        return;
      }
      card.classList.remove("unavail");
      const on = st.state === "on";
      card.classList.toggle("on", on);
      dim.disabled = false;

      // photo behind the tile: the "on" picture while lit, the "off" one (or the
      // same picture, dimmed by CSS) while not
      if (photo) {
        const pic = this._photoFor(l);
        const src = pic ? (on ? pic.on : pic.off) : null;
        card.classList.toggle("has-photo", !!src);
        if (src) {
          if (photo.dataset.src !== src) {
            photo.dataset.src = src;
            photo.style.backgroundImage = `url("${src}")`;
          }
          photo.classList.add("show");
        } else {
          photo.classList.remove("show");
        }
      }

      // The tile wears the bulb's real colour, and glows harder the
      // brighter it is - so the wall reads at a glance.
      const rgb = st.attributes.rgb_color;
      const lit = on && Array.isArray(rgb) && rgb.length === 3;
      card.style.setProperty("--lc", lit ? `${rgb[0]},${rgb[1]},${rgb[2]}` : "255,215,0");
      const bri = st.attributes.brightness;
      card.style.setProperty(
        "--lg",
        on ? String(0.25 + 0.6 * ((bri || 255) / 255)) : "0"
      );

      const b = bri;
      const p = on && b ? Math.round((b / 255) * 100) : on ? 100 : 0;
      if (this._dragging !== i) {
        dim.value = Math.max(1, p);
        dim.style.setProperty("--p", on ? `${p}%` : "0%");
        pct.textContent = on ? `${p}%` : T.off;
      }
    });

    // mode chips
    root.querySelectorAll("#chips .mode[data-entity]").forEach((b) => {
      const st = this._s(b.dataset.entity);
      b.classList.toggle("active", !!st && st.state === "on");
    });

    // status chips (doors)
    const status = q("#status");
    if (status) {
      status.innerHTML = "";
      E.doors.forEach((d) => {
        const st = this._s(d.id);
        // A sensor that has dropped off must never read "Closed" — we don't
        // know that it is. Say so instead.
        const dead = !st || st.state === "unavailable" || st.state === "unknown";
        const open = !dead && st.state === "on";
        const b = document.createElement("button");
        b.className = "chip" + (open ? " alert" : dead ? " warn" : "");
        b.textContent =
          `${d.name} · ${dead ? T.door_dead : open ? T.door_open : T.door_closed}`;
        b.addEventListener("click", () => this._more(d.id));
        status.appendChild(b);
      });
    }

    // guest panel: the QR only appears while guest mode is on
    const guest = q("#guest");
    if (guest) {
      const st = this._s(E.guest);
      const on_ = !!st && st.state === "on";
      guest.classList.toggle("on", on_);
      q("#glab").textContent = on_ ? T.guest_on : T.guest_off;
      q("#gtx").textContent = !st
        ? T.guest_need
        : on_
        ? T.guest_tx_on
        : T.guest_tx_off;
      const img = q("#gqrimg");
      if (img) {
        const src = this._config.guestQr || "/local/guest_music.png";
        if (img.getAttribute("src") !== src) img.setAttribute("src", src);
      }
    }

    this._loadPlaylistArt();
    this._applyPlaylistArt();
    this._paintColour();
    this._paintAudio();
    this._paintPlayer();
    this._paintBudget();
    this._paintProfiles();
  }

  // Colour and effects only appear for lights that actually report them,
  // so a plain dimmable bulb stays a plain dimmable bulb and an RGB strip
  // grows a palette and an effect list without any config.
  _paintColour() {
    const root = this._root;
    if (!root) return;
    this._lightList.forEach((l, i) => {
      const host = root.querySelector(`#lx${i}`);
      if (!host) return;
      const st = this._s(l.id);
      if (!st) {
        host.innerHTML = "";
        return;
      }
      const a = st.attributes || {};
      const modes = a.supported_color_modes || [];
      const rgb = modes.some((m) => ["rgb", "rgbw", "rgbww", "hs", "xy"].indexOf(m) >= 0);
      const temp = modes.indexOf("color_temp") >= 0;
      const fx = Array.isArray(a.effect_list) ? a.effect_list : [];
      const sig = `${rgb}|${temp}|${fx.join(",")}`;

      if (host.dataset.sig !== sig) {
        host.dataset.sig = sig;
        host.innerHTML = "";
        if (!rgb && !temp && !fx.length) return;

        if (rgb) {
          const row = document.createElement("div");
          row.className = "sw-row";
          SWATCHES.forEach((c) => {
            const b = document.createElement("button");
            b.className = "sw";
            b.dataset.rgb = c.join(",");
            b.style.background = `rgb(${c.join(",")})`;
            b.addEventListener("click", (e) => {
              e.stopPropagation();
              this._call("light", "turn_on", { entity_id: l.id, rgb_color: c });
            });
            row.appendChild(b);
          });
          host.appendChild(row);
        }

        if (temp) {
          const row = document.createElement("div");
          row.className = "sw-row";
          WHITES.forEach((w) => {
            const b = document.createElement("button");
            b.className = "sw white";
            b.title = w.name;
            b.style.background = w.css;
            b.addEventListener("click", (e) => {
              e.stopPropagation();
              this._call("light", "turn_on", {
                entity_id: l.id,
                color_temp_kelvin: w.k,
              });
            });
            row.appendChild(b);
          });
          host.appendChild(row);
        }

        if (fx.length) {
          const wrap = document.createElement("div");
          wrap.className = "fx";
          fx.slice(0, 24).forEach((name) => {
            const b = document.createElement("button");
            b.dataset.fx = name;
            b.textContent = name;
            b.addEventListener("click", (e) => {
              e.stopPropagation();
              this._call("light", "turn_on", { entity_id: l.id, effect: name });
            });
            wrap.appendChild(b);
          });
          host.appendChild(wrap);
        }
      }

      // mark what is currently live
      const cur = a.rgb_color ? a.rgb_color.join(",") : null;
      host.querySelectorAll(".sw[data-rgb]").forEach((b) =>
        b.classList.toggle("on", b.dataset.rgb === cur)
      );
      host.querySelectorAll(".fx button").forEach((b) =>
        b.classList.toggle("on", b.dataset.fx === a.effect)
      );
    });
  }

  // Speakers and EQ are drawn from whatever HA actually has, so they are
  // rebuilt only when the set of entities changes - otherwise a slider
  // would be torn out from under your finger every second.
  _paintAudio() {
    const root = this._root;
    if (!root) return;

    const spks = root.querySelector("#spks");
    if (spks) {
      const list = this._speakers();
      const main = ENTITIES.media;
      const mainSt = this._s(main);
      const group = (mainSt && mainSt.attributes.group_members) || [];
      const sig = list
        .map((s) => `${s.id}:${s.state}:${Math.round((s.vol || 0) * 100)}`)
        .join("|") + "#" + group.join(",");

      const sec = root.querySelector("#spkSec");
      if (sec) sec.style.display = list.length > 1 ? "" : "none";

      // never rebuild while a finger is on one of the faders
      if (sig !== this._spkSig && !this._spkDrag) {
        this._spkSig = sig;
        spks.innerHTML = "";
        // Leader first, then whoever is joined to it, then the free ones.
        const rank = (id) => {
          const ix = group.indexOf(id);
          return ix < 0 ? 2 : ix === 0 ? 0 : 1;
        };
        list.sort((x, y) => rank(x.id) - rank(y.id) || x.name.localeCompare(y.name));
        list.forEach((s) => {
          const leader = group.length > 1 && group[0] === s.id;
          const joined = !leader && group.indexOf(s.id) >= 0;
          const pct = Math.round((s.vol || 0) * 100);

          const box = document.createElement("div");
          box.className = "spk" + (leader ? " leader" : joined ? " joined" : "");
          box.dataset.id = s.id;
          box.innerHTML =
            `<button class="spk-main">` +
            `<span class="spk-ic"></span>` +
            `<span class="spk-tx"><b></b><em></em></span>` +
            `</button>` +
            `<div class="spk-v">` +
            `<button class="spk-mute" title="Mute"></button>` +
            `<input type="range" min="0" max="100" value="${pct}" />` +
            `<b class="spk-pct">${pct}</b>` +
            `</div>`;

          box.querySelector(".spk-ic").textContent = leader
            ? "★"
            : joined
            ? "♫"
            : "○";
          box.querySelector(".spk-tx b").textContent = s.name;
          box.querySelector(".spk-tx em").textContent = leader
            ? "Group leader"
            : joined
            ? "Joined · tap to drop"
            : s.state === "playing"
            ? "Playing alone · tap to join"
            : "Tap to join";

          box.querySelector(".spk-main").addEventListener("click", () => {
            if (joined || leader) {
              this._call("media_player", "unjoin", { entity_id: s.id });
            } else {
              this._call("media_player", "join", {
                entity_id: main,
                group_members: [s.id],
              });
            }
          });

          const mute = box.querySelector(".spk-mute");
          mute.innerHTML = s.muted ? "&#128263;" : "&#128264;";
          mute.classList.toggle("on", s.muted);
          mute.addEventListener("click", (e) => {
            e.stopPropagation();
            this._call("media_player", "volume_mute", {
              entity_id: s.id,
              is_volume_muted: !s.muted,
            });
          });

          // each speaker's own fader - writes only to that speaker
          const sl = box.querySelector("input[type=range]");
          const out = box.querySelector(".spk-pct");
          sl.addEventListener("pointerdown", (e) => {
            e.stopPropagation();
            this._spkDrag = s.id;
          });
          sl.addEventListener("input", () => (out.textContent = sl.value));
          const commit = () => {
            if (this._spkDrag !== s.id) return;
            this._spkDrag = null;
            this._call("media_player", "volume_set", {
              entity_id: s.id,
              volume_level: Number(sl.value) / 100,
            });
          };
          sl.addEventListener("change", commit);
          sl.addEventListener("pointerup", commit);
          sl.addEventListener("pointercancel", () => (this._spkDrag = null));

          spks.appendChild(box);
        });
      } else if (this._spkDrag) {
        // mid-drag: refresh everyone except the fader being held
        list.forEach((s) => {
          if (s.id === this._spkDrag) return;
          const box = spks.querySelector(`.spk[data-id="${s.id}"]`);
          if (!box) return;
          const sl = box.querySelector("input[type=range]");
          const pct = Math.round((s.vol || 0) * 100);
          if (sl) sl.value = pct;
          box.querySelector(".spk-pct").textContent = pct;
        });
      }
    }

    const eqs = root.querySelector("#eqs");
    if (!eqs) return;
    const rooms = this._eqRooms();
    const sec = root.querySelector("#eqSec");
    if (sec) sec.style.display = rooms.length ? "" : "none";
    if (!rooms.length) return;

    const sig = rooms.map((r) => r.slug + Object.keys(r.ctl).join()).join("|");
    if (sig !== this._eqSig) {
      this._eqSig = sig;
      eqs.innerHTML = "";
      rooms.forEach((r) => {
        const box = document.createElement("div");
        box.className = "glass eq";
        const tone = ["bass", "treble", "balance"].filter((k) => r.ctl[k]);
        box.innerHTML =
          `<div class="eq-h"><b></b><button class="eq-flat">Flat</button></div>` +
          tone
            .map(
              (k) =>
                `<div class="eq-row"><label>${k[0].toUpperCase() + k.slice(1)}</label>` +
                `<input type="range" data-k="${k}"/><u data-v="${k}">0</u></div>`
            )
            .join("") +
          `<div class="eq-sw"></div>`;
        box.querySelector("b").textContent = r.name;

        tone.forEach((k) => {
          const ent = this._s(r.ctl[k]) || { attributes: {} };
          const sl = box.querySelector(`input[data-k="${k}"]`);
          sl.min = ent.attributes.min != null ? ent.attributes.min : -10;
          sl.max = ent.attributes.max != null ? ent.attributes.max : 10;
          sl.step = ent.attributes.step || 1;
          sl.addEventListener("pointerdown", () => (this._eqDrag = r.ctl[k]));
          sl.addEventListener("input", () => {
            box.querySelector(`u[data-v="${k}"]`).textContent = sl.value;
          });
          const commit = () => {
            if (this._eqDrag !== r.ctl[k]) return;
            this._eqDrag = null;
            this._call("number", "set_value", {
              entity_id: r.ctl[k],
              value: Number(sl.value),
            });
          };
          sl.addEventListener("change", commit);
          sl.addEventListener("pointerup", commit);
          sl.addEventListener("pointercancel", () => (this._eqDrag = null));
        });

        box.querySelector(".eq-flat").addEventListener("click", () => {
          tone.forEach((k) =>
            this._call("number", "set_value", { entity_id: r.ctl[k], value: 0 })
          );
        });

        const sw = box.querySelector(".eq-sw");
        ["loudness", "night_sound", "speech_enhancement", "crossfade"].forEach((k) => {
          if (!r.ctl[k]) return;
          const b = document.createElement("button");
          b.dataset.sw = k;
          b.textContent = k.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
          b.addEventListener("click", () =>
            this._call("switch", "toggle", { entity_id: r.ctl[k] })
          );
          sw.appendChild(b);
        });

        box.dataset.slug = r.slug;
        eqs.appendChild(box);
      });
    }

    // values
    rooms.forEach((r) => {
      const box = eqs.querySelector(`.eq[data-slug="${r.slug}"]`);
      if (!box) return;
      ["bass", "treble", "balance"].forEach((k) => {
        if (!r.ctl[k]) return;
        const st = this._s(r.ctl[k]);
        const sl = box.querySelector(`input[data-k="${k}"]`);
        if (!sl || this._eqDrag === r.ctl[k] || !st) return;
        const v = Number(st.state);
        if (!Number.isFinite(v)) return;
        sl.value = v;
        box.querySelector(`u[data-v="${k}"]`).textContent = v;
      });
      ["loudness", "night_sound", "speech_enhancement", "crossfade"].forEach((k) => {
        if (!r.ctl[k]) return;
        const st = this._s(r.ctl[k]);
        const b = box.querySelector(`button[data-sw="${k}"]`);
        if (b && st) b.classList.toggle("on", st.state === "on");
      });
    });
  }

  _fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  _paintPlayer() {
    const root = this._root;
    if (!root) return;
    const T = this._str();
    const art = root.querySelector("#art");
    if (!art) return; // player not on this view
    const m = this._s(ENTITIES.media);
    const a = m ? m.attributes : {};

    // TV audio: Sonos reports the optical stream as an spdif content id,
    // and some setups show it as the TV source instead.
    const tv =
      String(a.media_content_id || "").indexOf("spdif") >= 0 ||
      String(a.source || "").toUpperCase() === "TV";

    if (tv) {
      art.style.backgroundImage = "";
      art.innerHTML = TV_SVG;
      this._artColours(null);
    } else if (a.entity_picture) {
      art.style.backgroundImage = `url('${a.entity_picture}')`;
      art.textContent = "";
      this._artColours(a.entity_picture);
    } else {
      art.style.backgroundImage = "";
      art.textContent = "♪";
      this._artColours(null);
    }

    // the cover itself, blurred, bleeding behind the player card
    const bleed = root.querySelector("#artbleed");
    if (bleed) {
      const url = !tv && a.entity_picture ? a.entity_picture : "";
      if (bleed.dataset.url !== url) {
        bleed.dataset.url = url;
        bleed.style.backgroundImage = url ? `url('${url}')` : "";
        bleed.classList.toggle("show", !!url);
      }
    }

    const playing = m && m.state === "playing";
    const card = root.querySelector(".glass.player");
    if (card) card.classList.toggle("playing", !!playing);

    if (card) card.classList.toggle("tv", !!tv);

    root.querySelector("#psrc").textContent = a.friendly_name || T.now_playing;
    root.querySelector("#mt").textContent = tv
      ? T.television
      : a.media_title || (m && m.state === "off" ? T.off : T.nothing_playing);
    root.querySelector("#ma").textContent = tv
      ? T.tv_sound
      : a.media_artist || a.media_album_name || (m ? m.state : "—");
    root.querySelector("#mplay").innerHTML = playing ? "&#10073;&#10073;" : "&#9654;";

    // progress: media_position is a snapshot, so add the time since it was taken
    const dur = Number(a.media_duration) || 0;
    let pos = Number(a.media_position) || 0;
    if (playing && a.media_position_updated_at) {
      pos += (Date.now() - new Date(a.media_position_updated_at).getTime()) / 1000;
    }
    if (dur) pos = Math.min(pos, dur);

    // lyrics follow the same clock as the progress bar
    if (root.querySelector("#lyr")) {
      this._lyrPos = pos;
      if (tv) {
        // nothing to look up for a television
        if (this._lyrKey !== "__tv__") {
          this._lyrKey = "__tv__";
          this._lyrLines = null;
          root.querySelector("#lyrScroll").innerHTML =
            `<div class="lyr-msg">${T.tv_sound}</div>`;
          root.querySelector("#lyrSrc").textContent = "";
        }
      } else {
        this._lyricsFetch(a.media_artist, a.media_title, dur);
        this._lyricsTick(pos);
      }
    }
    root.querySelector("#pfill").style.width = dur ? `${(pos / dur) * 100}%` : "0%";
    root.querySelector("#pcur").textContent = dur ? this._fmt(pos) : "--:--";
    root.querySelector("#pdur").textContent = dur ? this._fmt(dur) : "--:--";

    const vol = root.querySelector("#pvol");
    if (!this._volDrag && a.volume_level != null) {
      vol.value = Math.round(a.volume_level * 100);
    }
    const volv = root.querySelector("#pvolv");
    if (volv) volv.textContent = vol.value;

    const mute = root.querySelector("#mmute");
    if (mute) {
      mute.innerHTML = a.is_volume_muted ? "&#128263;" : "&#128264;";
      mute.classList.toggle("act", !!a.is_volume_muted);
      mute.title = a.is_volume_muted ? T.unmute : T.mute;
    }

    // INPUT shows which source is live, where the speaker reports one
    const inp = root.querySelector("#btnInput");
    if (inp) {
      const list = a.source_list || [];
      inp.textContent = a.source && list.length > 1 ? a.source : T.input;
      inp.title = list.length > 1 ? `${T.source}: ${a.source || "—"}` : T.source;
    }

    // NIGHT lights up when Night Sound is on
    const fnN = root.querySelector("#fnNight");
    if (fnN && fnN.dataset.ent) {
      const nst = this._s(fnN.dataset.ent);
      const nOn = !!nst && nst.state === "on";
      fnN.classList.toggle("on", nOn);
      fnN.title = nOn ? T.night_on : T.night_off;
    }

    // indicator lamps
    const live = !!m && m.state !== "unavailable" && m.state !== "unknown";
    const act = live && (m.state === "playing" || m.state === "paused");
    const led = (id, on_) => {
      const e = root.querySelector(id);
      if (e) e.classList.toggle("lit", !!on_);
    };
    const pk = root.querySelector("#pwrkey");
    if (pk) pk.classList.toggle("on", live && m.state !== "off");
    led("#ledSignal", act);
    led("#ledStereo", playing);

    // the knob points at the current level: -150deg at 0, +150deg at 100
    const knob = root.querySelector(".knob-mark");
    if (knob) {
      const v = Number(vol.value) || 0;
      knob.style.transform = `rotate(${-150 + (v / 100) * 300}deg)`;
    }
    // read these from the queue owner, which may not be the player above
    const shufId = this._qEnt(SF.SHUFFLE);
    const repId = this._qEnt(SF.REPEAT);
    const shufA = shufId ? (this._s(shufId) || { attributes: {} }).attributes : {};
    const repA = repId ? (this._s(repId) || { attributes: {} }).attributes : {};

    const shuf = root.querySelector("#mshuf");
    if (shuf) {
      shuf.classList.toggle("act", !!shufA.shuffle);
      shuf.classList.toggle("dis", !shufId);
      shuf.title = shufId ? T.shuffle : T.not_supported;
    }
    const rep = root.querySelector("#mrep");
    if (rep) {
      rep.classList.toggle("act", !!repA.repeat && repA.repeat !== "off");
      rep.classList.toggle("dis", !repId);
      // the key keeps its icon; "repeat one" gets the digit on it
      rep.innerHTML = repA.repeat === "one" ? "&#128258;" : "&#128257;";
      rep.title = !repId
        ? T.not_supported
        : repA.repeat === "one" ? T.repeat_one_t
        : repA.repeat === "all" ? T.repeat_all_t
        : T.repeat_off;
    }

    // Transport keys dim when neither player can do that thing, so a key
    // that will not work looks like it will not work.
    const dim = (sel, ok) => {
      const e = root.querySelector(sel);
      if (e) e.classList.toggle("dis", !ok);
    };
    dim("#mprev", !!this._tEnt(SF.PREV));
    dim("#mnext", !!this._tEnt(SF.NEXT));
    const prevK = root.querySelector("#mprev");
    if (prevK) prevK.title = this._tEnt(SF.PREV) ? T.prev : T.not_supported;
    const nextK = root.querySelector("#mnext");
    if (nextK) nextK.title = this._tEnt(SF.NEXT) ? T.next : T.not_supported;

    // the bar is only a scrubber if the player can seek
    const pbar = root.querySelector("#pbar");
    if (pbar) pbar.classList.toggle("seekable", !!this._tEnt(SF.SEEK) && !!dur);
  }
}

customElements.define("iranga-home-card", IrangaHomeCard);

window.customCards = window.customCards || [];
window.customCards.push({
  type: "iranga-home-card",
  name: "Iranga Home Card",
  description: "Custom home dashboard card",
  preview: false,
});

console.info("%c IRANGA-HOME-CARD %c v45 ", "background:#e0a63c;color:#101010", "");
