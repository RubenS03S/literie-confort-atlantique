"use client";
// Prix qui roule chiffre par chiffre, comme un compteur. Lu normalement par les lecteurs d'écran et par Google.
export default function Prix({ n, prefixe = "" }: { n: number; prefixe?: string }) {
  const t = Math.round(n).toLocaleString("fr-FR").replace(/\s/g, "\u00a0"),
    L = t.length;
  return (
    <span className="roule">
      <span className="visually-hidden">
        {prefixe}
        {t}
        {"\u00a0"}€
      </span>
      <span aria-hidden="true">
        {prefixe}
        {t.split("").map((c, i) =>
          /\d/.test(c) ? (
            <span className="r-col" key={L - i}>
              <span style={{ transform: `translateY(${-10 * +c}%)`, transitionDelay: `${(L - i) * 35}ms` }}>
                {"0123456789".split("").map((d) => (
                  <i key={d}>{d}</i>
                ))}
              </span>
            </span>
          ) : (
            <span key={L - i}>{c}</span>
          ),
        )}
        {"\u00a0"}€
      </span>
    </span>
  );
}
