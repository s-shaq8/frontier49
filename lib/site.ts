// PLACEHOLDER: swap APPLY_URL for the real exec-team application form (e.g. a Tally link) when it exists.
export const APPLY_URL = "#apply-form-coming-soon";

// Primary CTA site-wide. Points at the team section, which explains the roles and links to APPLY_URL.
export const JOIN_HREF = "/#team";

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
