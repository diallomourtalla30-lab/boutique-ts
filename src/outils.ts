import type { FiltreCategorie, Produit , Tri } from "./types.ts";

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

export function trierProduits(produits: Produit[], tri: Tri): Produit[] {
  switch (tri) {
    case "aucun":
      return [...produits];
    case "prix-croissant":
      return produits.toSorted((a, b) => a.prix - b.prix);
    case "prix-decroissant":
      return produits.toSorted((a, b) => b.prix - a.prix);
    case "nom":
      return produits.toSorted((a, b) => a.nom.localeCompare(b.nom, "fr"));
  }
}

export function estTri(valeur: string): valeur is Tri {
  return (
    valeur === "aucun" ||
    valeur === "prix-croissant" ||
    valeur === "prix-decroissant" ||
    valeur === "nom"
  );
}