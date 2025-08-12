// script.js
// On utilise defer dans le HTML, mais on peut quand même attendre DOMContentLoaded pour être rigoureux.
document.addEventListener('DOMContentLoaded', () => {
  const colorBox = document.getElementById('color-box');
  const changeBtn = document.getElementById('change-color-btn');
  const colorCodeSpan = document.getElementById('color-code');

  // Génère une couleur hex aléatoire #RRGGBB
  function getRandomColor() {
    // On calcule 3 octets aléatoires puis on les transforme en hex à 2 chiffres
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    // convertit en chaîne hex deux caractères
    const toHex = n => n.toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
  }

  // Met à jour la couleur de fond et le texte accessible
  function applyRandomColor() {
    const color = getRandomColor();
    colorBox.style.backgroundColor = color;

    // Ajoute ou met à jour un petit texte visible à l'intérieur si on souhaite
    // Ici on affiche le code couleur seulement si le contraste le permet.
    // Pour simplifier on va créer un élément .code si absent.
    let codeEl = colorBox.querySelector('.code');
    if (!codeEl) {
      codeEl = document.createElement('div');
      codeEl.className = 'code';
      colorBox.appendChild(codeEl);
    }
    codeEl.textContent = color;

    // Met à jour le span accessible (aria-live) pour lecteurs d'écran
    if (colorCodeSpan) colorCodeSpan.textContent = color;
  }

  // Événement du bouton
  changeBtn.addEventListener('click', applyRandomColor);

  // Optionnel : changer couleur aussi avec la touche espace/entrée quand le bouton a le focus
  changeBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      applyRandomColor();
    }
  });
});