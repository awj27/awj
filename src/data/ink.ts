// Andy's handwriting as vectors, traced from the photographed pages (public/notebook/ink/mNN.svg).
// w and h are the drawing's size; lines are the top and bottom of each handwritten line, so the
// writing animation can reveal the page one line at a time.
export interface InkPage { w: number; h: number; lines: [number, number][]; }

export const inkPages: Record<number, InkPage> = {
  1: { w: 2680, h: 1174, lines: [[5, 819], [835, 1170]] },
  2: { w: 2730, h: 933, lines: [[5, 279], [442, 619], [804, 929]] },
  3: { w: 2629, h: 692, lines: [[5, 300], [457, 688]] },
  4: { w: 2800, h: 656, lines: [[6, 259], [394, 652]] },
  5: { w: 2950, h: 1271, lines: [[5, 303], [460, 633], [781, 951], [1091, 1267]] },
  6: { w: 2656, h: 1347, lines: [[5, 446], [564, 1011], [1188, 1342]] },
  7: { w: 2579, h: 1450, lines: [[6, 467], [602, 955], [1048, 1446]] },
  8: { w: 2940, h: 1421, lines: [[5, 468], [657, 1002], [1136, 1417]] },
  9: { w: 2495, h: 714, lines: [[5, 406], [509, 710]] },
  10: { w: 2842, h: 1737, lines: [[5, 489], [1325, 1733]] },
  11: { w: 2129, h: 852, lines: [[6, 254], [342, 555], [670, 848]] },
  12: { w: 2693, h: 725, lines: [[5, 274], [452, 721]] },
  13: { w: 2578, h: 1285, lines: [[5, 328], [410, 625], [769, 952], [1069, 1281]] },
  14: { w: 2712, h: 1086, lines: [[5, 284], [389, 559], [650, 856], [905, 1081]] },
  15: { w: 2518, h: 1155, lines: [[5, 424], [467, 793], [928, 1151]] },
  18: { w: 2723, h: 1456, lines: [[5, 452], [603, 943], [1092, 1452]] },
  19: { w: 2008, h: 1860, lines: [[5, 463], [660, 966], [1079, 1361], [1573, 1855]] },
  20: { w: 2314, h: 1313, lines: [[5, 510], [611, 870], [1092, 1309]] },
};

export const inkSrc = (n: number) => `/notebook/ink/m${String(n).padStart(2, '0')}.svg`;
