// Mouvement des fauteuils : pièces découpées dans les vraies photos, et leur position (matrices) dans chaque pose.
// 05 = assis, 06 = allongé, 04 = debout. Généré une fois, ne pas modifier à la main.
export type Mat = number[];
export type Poses = {
  w: number;
  h: number;
  sens: 1 | -1;
  centre: number[];
  cou: number[];
  parties: Record<string, number[]>;
  poses: Record<"04" | "06", { corps: Mat; dos: Mat }>;
};
export const POSES: Record<"paris" | "bordeaux", Poses> = {
  paris: {
    w: 1600,
    h: 1067,
    sens: 1,
    centre: [794.0, 705.5],
    cou: [794.0, 565],
    parties: {
      dos05: [512, 277, 239, 288],
      corps05: [540, 490, 508, 431],
      dos04: [649, 127, 197, 301],
      socle04: [541, 766, 416, 155],
      corps04: [541, 371, 572, 550],
      dos06: [235, 412, 280, 316],
      coque06: [431, 717, 78, 152],
      pied06: [904, 504, 265, 254],
      socle06: [643, 656, 329, 265],
      corps06: [431, 450, 541, 471],
    },
    poses: {
      "04": { corps: [0.93853, 0.34519, -0.34519, 0.93853, 335.15, -336.75], dos: [0.85511, 0.51845, -0.51845, 0.85511, 433.57, -414.75] },
      "06": { corps: [0.97221, -0.23409, 0.23409, 0.97221, -238.19, 193.92], dos: [0.87212, -0.48929, 0.48929, 0.87212, -380.58, 484.56] },
    },
  },
  bordeaux: {
    w: 1600,
    h: 1082,
    sens: -1,
    centre: [851.5, 735.0],
    cou: [851.5, 667],
    parties: {
      dos05: [918, 303, 280, 364],
      corps05: [584, 518, 535, 434],
      dos04: [840, 145, 207, 344],
      socle04: [656, 814, 434, 132],
      corps04: [548, 394, 542, 552],
      dos06: [1073, 446, 379, 326],
      coque06: [1161, 733, 79, 160],
      pied06: [438, 530, 330, 267],
      socle06: [668, 895, 98, 37],
      corps06: [667, 481, 573, 462],
    },
    poses: {
      "04": { corps: [0.9485, -0.31677, 0.31677, 0.9485, -237.12, 201.3], dos: [0.95641, -0.29203, 0.29203, 0.95641, -211.88, 174.14] },
      "06": { corps: [0.9754, 0.22044, -0.22044, 0.9754, 274.14, -177.56], dos: [0.92576, 0.3781, -0.3781, 0.92576, 456.63, -245.46] },
    },
  },
};
