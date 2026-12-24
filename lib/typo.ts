// Typographie française : espace insécable avant : ; ? ! » €, pour qu'un signe ne se retrouve jamais seul en début de ligne,
// et pas de coupure au milieu de « convient-il », « livrez-vous », « Puis-je ».
export const fr = (t: string) =>
  t
    .replace(/ ([:;?!»€])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/([a-zé])-(il|elle|on|je|vous|nous|ce)(?![a-zé-])/g, "$1\u2060-\u2060$2")
    .replace(/(\d) × (?=\d)/g, "$1\u00a0×\u00a0")
    .replace(/(\d) (km|cm|ans|€|h|jours)\b/g, "$1\u00a0$2");
