import "./style.css";
import { catalogue } from "./catalogue.ts";
import { CODE_PROMO, ajouterAuPanier, changerQuantite, codeValide ,nombreArticles , quantiteDans , resumeCommande , retirerDuPanier} from "./panier.ts";
import { estFiltreCategorie, estTri,filtrerProduits, formatPrix,panierVersTexte,texteVersPanier ,trierProduits } from "./outils.ts";
import type { FiltreCategorie, LignePanier , Tri} from "./types.ts";




function trouver<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (element === null) throw new Error(`Élément introuvable : ${id}`);
  return element as T;
}

const champRecherche = trouver<HTMLInputElement>("recherche");
const choixCategorie = trouver<HTMLSelectElement>("categorie");
const choixTri = trouver<HTMLSelectElement>("tri");
const zoneCatalogue = trouver<HTMLElement>("catalogue");
const listePanier = trouver<HTMLUListElement>("lignes-panier");
const compteur = trouver<HTMLElement>("compteur");
// const total = trouver<HTMLElement>("total");
const messageVide = trouver<HTMLElement>("panier-vide");
const boutonVider = trouver<HTMLButtonElement>("vider");
const formPromo = trouver<HTMLFormElement>("form-promo");
const champCode = trouver<HTMLInputElement>("code");
const messagePromo = trouver<HTMLElement>("message-promo");
const sousTotalAffiche = trouver<HTMLElement>("sous-total");
const remiseAffichee = trouver<HTMLElement>("remise");
const livraisonAffichee = trouver<HTMLElement>("livraison");

const CLE_PANIER = "boutique-panier";

function chargerPanier(): LignePanier[] {
  try {
    return texteVersPanier(localStorage.getItem(CLE_PANIER), catalogue);
  } catch {
    return [];
  }
}

function sauvegarderPanier(): void {
  try {
    localStorage.setItem(CLE_PANIER, panierVersTexte(panier));
  } catch {
    // stockage indisponible : on ignore
  }
}

let panier: LignePanier[] = chargerPanier();
let recherche = "";
let filtre: FiltreCategorie = "toutes";
let tri: Tri = "aucun";
let codeApplique = "";

function afficherCatalogue(): void {
  zoneCatalogue.replaceChildren();
  for (const produit of trierProduits(filtrerProduits(catalogue, recherche, filtre), tri)) {
    const reste = produit.stock - quantiteDans(panier, produit.id);
    const carte = document.createElement("article");
    const titre = document.createElement("h3");
    titre.textContent = produit.nom;
    const prix = document.createElement("p");
    prix.textContent = formatPrix(produit.prix);
    const ligneStock = document.createElement("p");
    const bouton = document.createElement("button");

    if (produit.stock === 0) {
      ligneStock.textContent = "Rupture de stock";
      bouton.textContent = "Épuisé";
      bouton.disabled = true;
    } else if (reste === 0) {
      ligneStock.textContent = "Tout le stock est dans votre panier";
      bouton.textContent = "Stock atteint";
      bouton.disabled = true;
    } else if (reste <= 3) {
      ligneStock.textContent = `Plus que ${reste} disponible(s)`;
      bouton.textContent = "Ajouter au panier";
    } else {
      ligneStock.textContent = `En stock : ${reste}`;
      bouton.textContent = "Ajouter au panier";
    }

    bouton.addEventListener("click", () => {
      panier = ajouterAuPanier(panier, produit);
      afficher();
    });
    carte.append(titre, prix, ligneStock, bouton);
    zoneCatalogue.append(carte);
  }
}
// function afficherCatalogue(): void {
//   zoneCatalogue.replaceChildren();
//   for (const produit of filtrerProduits(catalogue, recherche, filtre)) {
//     const carte = document.createElement("article");
//     const titre = document.createElement("h3");
//     titre.textContent = produit.nom;
//     const prix = document.createElement("p");
//     prix.textContent = formatPrix(produit.prix);
//     const bouton = document.createElement("button");
//     bouton.textContent = "Ajouter au panier";
//     bouton.addEventListener("click", () => {
//       panier = ajouterAuPanier(panier, produit);
//       afficher();
//     });
//     carte.append(titre, prix, bouton);
//     zoneCatalogue.append(carte);
//   }
// }

function afficherPanier(): void {
  listePanier.replaceChildren();
  for (const ligne of panier) {
    const item = document.createElement("li");

    const moins = document.createElement("button");
    moins.textContent = "-";
    moins.addEventListener("click", () => {
      panier = changerQuantite(panier, ligne.produit.id, -1);
      afficher();
    });

    const quantite = document.createElement("span");
    quantite.textContent = ` ${ligne.quantite} `;

    const plus = document.createElement("button");
    plus.textContent = "+";
    plus.disabled = ligne.quantite >= ligne.produit.stock;
    plus.addEventListener("click", () => {
      panier = changerQuantite(panier, ligne.produit.id, 1);
      afficher();
    });

    const nom = document.createElement("span");
    nom.textContent = ` ${ligne.produit.nom} — ${formatPrix(ligne.produit.prix * ligne.quantite)} `;

    const retirer = document.createElement("button");
    retirer.textContent = "Retirer";
    retirer.addEventListener("click", () => {
      panier = retirerDuPanier(panier, ligne.produit.id);
      afficher();
    });

    item.append(moins, quantite, plus, nom, retirer);
    listePanier.append(item);
  }
  messageVide.hidden = panier.length > 0;
  boutonVider.disabled = panier.length === 0;
  compteur.textContent = String(nombreArticles(panier));
  const resume = resumeCommande(panier, codeApplique);
  sousTotalAffiche.textContent = formatPrix(resume.sousTotal);
  remiseAffichee.textContent = formatPrix(resume.remise);
  livraisonAffichee.textContent = resume.livraison === 0 ? "Offerte" : formatPrix(resume.livraison);
  // total.textContent = formatPrix(resume.total);
}
// function afficherPanier(): void {
//   listePanier.replaceChildren();
//   for (const ligne of panier) {
//     const item = document.createElement("li");
//     item.textContent = `${ligne.quantite} × ${ligne.produit.nom} — ${formatPrix(ligne.produit.prix * ligne.quantite)} `;
//     const retirer = document.createElement("button");
//     retirer.textContent = "Retirer";
//     retirer.addEventListener("click", () => {
//       panier = retirerDuPanier(panier, ligne.produit.id);
//       afficher();
//     });
//     item.append(retirer);
//     listePanier.append(item);
//   }
//   messageVide.hidden = panier.length > 0;
//   boutonVider.disabled = panier.length === 0;
//   compteur.textContent = String(nombreArticles(panier));
//   total.textContent = formatPrix(totalPanier(panier));
// }

function afficher(): void {
  sauvegarderPanier();
  afficherCatalogue();
  afficherPanier();
}

champRecherche.addEventListener("input", () => {
  recherche = champRecherche.value;
  afficher();
});

choixCategorie.addEventListener("change", () => {
  if (estFiltreCategorie(choixCategorie.value)) {
    filtre = choixCategorie.value;
    afficher();
  }
});
boutonVider.addEventListener("click", () => {
  if (confirm("Vider le panier ?")) {
    panier = [];
    afficher();
  }
});
choixTri.addEventListener("change", () => {
  if (estTri(choixTri.value)) {
    tri = choixTri.value;
    afficher();
  }
});
formPromo.addEventListener("submit", (evenement) => {
  evenement.preventDefault();
  if (codeValide(champCode.value)) {
    codeApplique = champCode.value;
    messagePromo.textContent = `Code ${CODE_PROMO} appliqué : 10% de remise.`;
  } else {
    codeApplique = "";
    messagePromo.textContent = "Code inconnu.";
  }
  afficher();
});
afficher();
