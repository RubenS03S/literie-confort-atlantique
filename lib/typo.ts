// Typographie française : espace insécable avant : ; ? ! » €, pour qu'un signe ne se retrouve jamais seul en début de ligne.
export const fr = (t: string) =>
  t
    .replace(/ ([:;?!»€])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) × (?=\d)/g, "$1\u00a0×\u00a0")
    .replace(/(\d) (km|cm|ans|€|h|jours)\b/g, "$1\u00a0$2");
