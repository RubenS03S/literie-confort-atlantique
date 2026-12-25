// Typographie française : espace insécable avant : ; ? ! » €, pour qu'un signe ne se retrouve jamais seul en début de ligne,
// et pas de coupure au milieu de « convient-il », « livrez-vous », « Puis-je ».
export const fr = (t: string) =>
  t
    .replace(/ ([:;?!»€])/g, "\u00a0$1")
    .replace(/« /g, "«\u00a0")
    .replace(/-t-(il|elle|on)\b/g, "\u2060-\u2060t\u2060-\u2060$1")
    .replace(/([a-zé])-(il|elle|on|je|vous|nous|ce)(?![a-zé-])/g, "$1\u2060-\u2060$2")
    .replace(/anti-(?=[a-z])/g, "anti\u2060-\u2060")
    .replace(/Oeko-Tex/g, "Oeko\u2060-\u2060Tex")
    .replace(/(\d) °C/g, "$1\u00a0°C")
    .replace(/(\d) × (?=\d)/g, "$1\u00a0×\u00a0")
    .replace(/(\d) (km|cm|ans|€|h|jours)\b/g, "$1\u00a0$2");
