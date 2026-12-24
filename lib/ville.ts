// « à Rezé », « aux Herbiers », « au Loroux-Bottereau » : la bonne préposition devant le nom d'une ville.
export const aVille = (nom: string) => (nom.startsWith("Les ") ? "aux " + nom.slice(4) : nom.startsWith("Le ") ? "au " + nom.slice(3) : "à " + nom);
