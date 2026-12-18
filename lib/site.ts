// Primary CTA site-wide: the exec-team application form (Tally). Always opens in a new tab.
export const JOIN_URL = "https://tally.so/r/yXyorx";
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;

export const EVENT = {
  season: "Spring 2027",
  region: "BC-wide",
  grades: "Grades 8–12",
};

export const PHOTOS = {
  diagonal: { src: "/photos/diagonal-green.jpg", w: 1200, h: 1800 },
  daisies: { src: "/photos/daisies-blue.jpg", w: 736, h: 1308 },
  marigolds: { src: "/photos/marigolds.jpg", w: 736, h: 1105 },
  hills: { src: "/photos/flower-hills.jpg", w: 736, h: 977 },
  field: { src: "/photos/field-train.jpg", w: 1152, h: 1934 },
} as const;

export const ROLES = [
  {
    name: "Logistics",
    line: "Venues, schedules, judges and the hundred small things that make finals day run on time.",
    photo: PHOTOS.field,
    glyph: "[::]",
  },
  {
    name: "Sponsorships",
    line: "Pitch companies and labs, land prizes and funding, and keep partners in the loop.",
    photo: PHOTOS.marigolds,
    glyph: "($$)",
  },
  {
    name: "Outreach",
    line: "Get Frontier 49 into every school in BC, from Surrey to Prince George to Tofino.",
    photo: PHOTOS.daisies,
    glyph: "<~~>",
  },
  {
    name: "Design",
    line: "Own the look: posters, socials, slides, merch and this website.",
    photo: PHOTOS.hills,
    glyph: "{**}",
  },
  {
    name: "Tech",
    line: "Build the submission platform, run workshops and write the starter kits teams learn from.",
    photo: PHOTOS.diagonal,
    glyph: "</>",
  },
] as const;

// Example project prompts for the "Problems worth stealing" index. Illustrations, not official challenges.
export const IDEAS = [
  { tag: "City", text: "A bus tracker for the routes the transit app always gets wrong." },
  { tag: "Interior", text: "Reading smoke forecasts so coaches know when to move practice inside." },
  { tag: "Anywhere", text: "A flashcard tutor for a language your grandparents speak and school doesn't teach." },
  { tag: "Coast", text: "Counting salmon in a local creek from trail-cam footage." },
  { tag: "Anywhere", text: "Sorting what actually goes in your town's recycling, from one photo." },
  { tag: "North", text: "Flagging icy stretches on a rural school bus route before the bus leaves." },
  { tag: "City", text: "Turning city council agendas into a two-minute summary for students." },
  { tag: "Anywhere", text: "Matching food bank surplus with the families who need it that week." },
  { tag: "Coast", text: "Spotting invasive plants along a trail with a phone camera." },
  { tag: "Anywhere", text: "A study planner that works around part-time job shifts." },
  { tag: "City", text: "Helping newcomer families fill out school forms in their own language." },
  { tag: "Interior", text: "Telling a community garden which plots need water today." },
] as const;
