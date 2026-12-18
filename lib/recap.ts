// Photos from the 2026 Surrey AI Youth Summit (sourced from surreyaisummit.vercel.app/recap).
// `wide` photos span the full grid width.
export type RecapPhoto = { src: string; alt: string; width: number; height: number; wide?: boolean };

const p = (name: string, alt: string, width: number, height: number, wide = false): RecapPhoto => ({
  src: `/recap/${name}.webp`,
  alt,
  width,
  height,
  wide,
});

export const RECAP_PHOTOS: RecapPhoto[] = [
  p("group", "Group photo of the students, organizers, mentors and judges at the summit", 1600, 1200, true),
  p("library-crowd", "The library filled with student teams during the summit", 1600, 1183),
  p("students-gathered", "Students gathered in the library", 1600, 1149),
  p("keynote", "Dr. Peter Ostafichuk giving the keynote", 1600, 1182),
  p("project-on-projector", "A team project on the projector", 1600, 1197),
  p("teams-in-library", "Teams working at tables in the library", 1600, 1184, true),
  p("judges-visiting", "Judges visiting a team at their table", 1600, 1175),
  p("team-presenting", "A team presenting their project to judges", 1600, 1176),
  p("mentor-helping", "A Generation AI mentor helping a team at their laptops", 1600, 1167),
  p("team-building", "A team working on their build", 1600, 1191),
  p("first-place", "First place team on stage", 1600, 1188, true),
];
