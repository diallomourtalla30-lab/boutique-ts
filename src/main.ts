function trouver<T extends HTMLElement>(selecteur: string): T {
  const element = document.querySelector<T>(selecteur);
  if (!element) throw new Error(`Élément ${selecteur} introuvable`);
  return element;
}

const app = trouver<HTMLDivElement>("#app");
app.innerHTML = `
  <input id="quantite" type="number" value="2" />
  <button id="ajouter">Ajouter</button>
  <p id="resultat"></p>
`;

const champ = trouver<HTMLInputElement>("#quantite");
const bouton = trouver<HTMLButtonElement>("#ajouter");
const resultat = trouver<HTMLParagraphElement>("#resultat");

bouton.addEventListener("click", () => {
  const total = Number(champ.value) * 25000;
  resultat.textContent = `Total : ${total} F CFA`;
});