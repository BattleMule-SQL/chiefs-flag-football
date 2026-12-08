// =====================================================================
//  TEAM PAGE CONTENT — edit this file to update the site.
//  Everything on the page comes from here. Save, commit, push, done.
// =====================================================================

const TEAM = {
  name: "Chiefs",
  league: "Flag Football 2026 · Ages 6–8 · Team 1",
  // Primary + accent colors (any CSS color)
  colors: { primary: "#c8102e", accent: "#ffb81c" },
  contact: "", // optional footer line, e.g. "Questions? Text Coach at ..."
};

// Newest first. Set pinned: true to keep one at the top.
const ANNOUNCEMENTS = [
  {
    date: "2026-12-08",
    title: "Game week: Bears Wednesday, Bills Saturday",
    body: "Two games this week! Wednesday, December 9 at 6:00 PM vs. the Bears at Sports Park (New Fields – Football Middle/West). No practice Wednesday — the game replaces it. Saturday, December 12 at 10:00 AM vs. the Bills at Citizens Park, Field 4. Snacks: Giselle & Noah on Wednesday, Maribel on Saturday. Thanks to Winston for snacks at last Saturday's game. Go Chiefs!",
    pinned: true,
  },
];

// One entry per park. Field keys are referenced by the schedule below.
// Add the street address to enable the Directions button.
const FIELDS = {
  sportspark: {
    name: "Sports Park NP",
    address: "",
    notes: "Wednesday practices on Field 4. 6:00 PM games on the New Fields.",
  },
  citizens: {
    name: "Citizens Park",
    address: "",
    notes: "Saturday 10:00 AM games (Fields 2 and 4).",
  },
};

// Field maps shown under Field Locations. Put images in the images/ folder.
const MAPS = [
  {
    title: "Sports Park — New Side",
    image: "images/sports-park-map.jpg",
    caption: "Fields 1–4. Wednesday practices are on Field 4 (bottom left).",
  },
  {
    title: "Citizens Park",
    image: "images/citizens-park-map.jpg",
    caption: "Fields 1–4. Our Saturday games are on Field 2 (bottom left) and Field 4 (top, next to the basketball courts). Parking lot is off N Thompson Ave.",
  },
];

// type: "game", "practice", or "event" (events use title instead of opponent).
// spot: which field within the park (optional). field is optional for events.
// home: true/false is optional — leave it out to just show "vs".
// Add result like "W 28–14" or "L 7–21" once a game is played.
// snack: name of the family bringing post-game snacks (optional).
const SCHEDULE = [
  // Games — Team 1 (Chiefs)
  { date: "2026-11-18", time: "18:00", type: "game", opponent: "Bears", field: "sportspark", spot: "New Fields – Soccer West", result: "Canceled (weather)" },
  { date: "2026-11-21", time: "10:00", type: "game", opponent: "Bills", field: "citizens", spot: "Field 2", result: "Played" },
  { date: "2026-12-05", time: "10:00", type: "game", opponent: "Raiders", field: "citizens", spot: "Field 2", snack: "Winston", result: "Played" },
  { date: "2026-12-09", time: "18:00", type: "game", opponent: "Bears", field: "sportspark", spot: "New Fields – Football Middle/West", snack: "Giselle & Noah" },
  { date: "2026-12-12", time: "10:00", type: "game", opponent: "Bills", field: "citizens", spot: "Field 4", snack: "Maribel" },
  { date: "2026-12-19", time: "10:00", type: "game", opponent: "Raiders", field: "citizens", spot: "Field 4", snack: "Damien" },

  // Team events
  { date: "2026-11-19", time: "18:30", type: "event", title: "Picture Day – Community Center, California Room (arrive 6:20 PM) · Wear Chiefs jersey + black shorts or black sweats" },

  // Practices — Wednesdays at 6:00 PM, Sports Park Field 4
  // (Nov 18 and Dec 9 dropped — games those nights)
  { date: "2026-11-11", time: "18:00", type: "practice", field: "sportspark", spot: "Field 4" },
  { date: "2026-11-25", time: "18:00", type: "practice", field: "sportspark", spot: "Field 4" },
  { date: "2026-12-02", time: "18:00", type: "practice", field: "sportspark", spot: "Field 4" },
  { date: "2026-12-16", time: "18:00", type: "practice", field: "sportspark", spot: "Field 4" },
];

// Spanish versions of the text above, used by the "Español" button.
// Left side must match the English text exactly. Anything not listed stays in English.
const SPANISH = {
  "Game week: Bears Wednesday, Bills Saturday": "Semana de partidos: Bears el miércoles, Bills el sábado",
  "Two games this week! Wednesday, December 9 at 6:00 PM vs. the Bears at Sports Park (New Fields – Football Middle/West). No practice Wednesday — the game replaces it. Saturday, December 12 at 10:00 AM vs. the Bills at Citizens Park, Field 4. Snacks: Giselle & Noah on Wednesday, Maribel on Saturday. Thanks to Winston for snacks at last Saturday's game. Go Chiefs!": "¡Dos partidos esta semana! Miércoles 9 de diciembre a las 6:00 p.m. contra los Bears en Sports Park (Campos Nuevos – Fútbol Americano Centro/Oeste). No hay práctica el miércoles — el partido la reemplaza. Sábado 12 de diciembre a las 10:00 a.m. contra los Bills en Citizens Park, Campo 4. Merienda: Giselle y Noah el miércoles, Maribel el sábado. Gracias a Winston por la merienda del sábado pasado. ¡Vamos Chiefs!",
  "Played": "Jugado",
  "Citizens Park": "Citizens Park",
  "Fields 1–4. Our Saturday games are on Field 2 (bottom left) and Field 4 (top, next to the basketball courts). Parking lot is off N Thompson Ave.": "Campos 1–4. Nuestros partidos de los sábados son en el Campo 2 (abajo a la izquierda) y el Campo 4 (arriba, junto a las canchas de básquetbol). El estacionamiento está sobre N Thompson Ave.",
  "Canceled (weather)": "Cancelado (clima)",
  "Flag Football 2026 · Ages 6–8 · Team 1": "Flag Football 2026 · 6 a 8 años · Equipo 1",
  "Wednesday practices on Field 4. 6:00 PM games on the New Fields.": "Prácticas los miércoles en el Campo 4. Partidos de las 6:00 p.m. en los Campos Nuevos.",
  "Saturday 10:00 AM games (Fields 2 and 4).": "Partidos los sábados a las 10:00 a.m. (Campos 2 y 4).",
  "Sports Park — New Side": "Sports Park — Lado Nuevo",
  "Fields 1–4. Wednesday practices are on Field 4 (bottom left).": "Campos 1–4. Las prácticas de los miércoles son en el Campo 4 (abajo a la izquierda).",
  "Picture Day – Community Center, California Room (arrive 6:20 PM) · Wear Chiefs jersey + black shorts or black sweats": "Día de fotos – Centro Comunitario, California Room (llegar a las 6:20 p.m.) · Usar camiseta de los Chiefs + shorts negros o pants deportivos negros",
  "Field 2": "Campo 2",
  "Field 4": "Campo 4",
  "New Fields – Soccer West": "Campos Nuevos – Fútbol Oeste",
  "New Fields – Football Middle/West": "Campos Nuevos – Fútbol Americano Centro/Oeste",
};
