// Dans la maquette, c'est l'application Claude qui enregistre le fichier (une page de maquette n'a pas le droit de télécharger toute seule).
import { enregistrer as normal } from "../lib/enregistrer";
type D = { save(o: { filename: string; data: Blob }): Promise<unknown> } | null;
const outil = () => (window as unknown as { claude?: { use?: (n: string) => Promise<D> } }).claude?.use?.("downloads") ?? Promise.resolve(null);
export async function enregistrer(f: File) {
  const d = await Promise.race([outil().catch(() => null), new Promise<D>((r) => setTimeout(() => r(null), 4000))]);
  if (!d) return normal(f);
  try {
    await d.save({ filename: f.name, data: f });
  } catch (e) {
    if ((e as { code?: string }).code !== "declined") throw e;
  }
}
