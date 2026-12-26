import type { FiltreCategorie, Produit } from "./types.ts";

const formateur = new Intl.NumberFormat("fr-SN", { style: "currency", currency: "XOF" });

export function formatPrix(montant: number): string {
  return formateur.format(montant);
}

export function filtrerProduits(
  produits: Produit[],
  texte: string,
  filtre: FiltreCategorie,
): Produit[] {
  const recherche = texte.trim().toLowerCase();
  return produits.filter(
    (p) =>
      p.nom.toLowerCase().includes(recherche) &&
      (filtre === "toutes" || p.categorie === filtre),
  );
}

export function estFiltreCategorie(valeur: string): valeur is FiltreCategorie {
  return (
    valeur === "toutes" ||
    valeur === "vetements" ||
    valeur === "chaussures" ||
    valeur === "accessoires" ||
    valeur === "maison"
  );
}