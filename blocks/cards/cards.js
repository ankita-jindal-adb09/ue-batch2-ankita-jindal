import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    // cell order: image, eyebrow, text, link; any of them may be empty
    const cells = [...li.children];
    const [first] = cells;
    const hasImageCell = first && (first.querySelector('picture') || !first.textContent.trim());
    const rest = hasImageCell ? cells.slice(1) : cells;
    if (hasImageCell) first.className = 'cards-card-image';
    let roles = ['cards-card-body'];
    if (rest.length === 2) roles = ['cards-card-eyebrow', 'cards-card-body'];
    if (rest.length > 2) roles = ['cards-card-eyebrow', 'cards-card-body', 'cards-card-link'];
    rest.forEach((div, i) => {
      div.className = roles[i] || 'cards-card-body';
      if (!div.textContent.trim() && !div.querySelector('img')) div.remove();
    });
    // make the whole card clickable through the first link in the card
    const link = li.querySelector('.cards-card-body a, .cards-card-link a');
    if (link) li.classList.add('cards-card-linked');
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    let optimizedPic;
    try {
      const { pathname } = new URL(img.currentSrc || img.src, window.location.href);
      if (pathname.toLowerCase().endsWith('.svg')) return;
      optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]);
    } catch {
      optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '400' }]);
    }
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
}
