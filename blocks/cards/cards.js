import { createOptimizedPicture } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

export default function decorate(block) {
  /* change to ul, li */
  const ul = document.createElement('ul');
  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    moveInstrumentation(row, li);
    while (row.firstElementChild) li.append(row.firstElementChild);
    [...li.children].forEach((div) => {
      if (div.children.length === 1 && div.querySelector('picture')) div.className = 'cards-card-image';
      else div.className = 'cards-card-body';
    });
    // cell order: image, eyebrow, text, link (eyebrow and link cells are optional)
    const bodies = [...li.querySelectorAll('.cards-card-body')];
    if (bodies.length > 2) {
      const last = bodies[bodies.length - 1];
      last.className = 'cards-card-link';
      if (!last.querySelector('a')) last.remove();
    }
    if (bodies.length > 1) {
      bodies[0].className = 'cards-card-eyebrow';
      if (!bodies[0].textContent.trim()) bodies[0].remove();
    }
    // make the whole card clickable through the first link in the card
    const link = li.querySelector('.cards-card-body a, .cards-card-link a');
    if (link) li.classList.add('cards-card-linked');
    ul.append(li);
  });
  ul.querySelectorAll('picture > img').forEach((img) => {
    const optimizedPic = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
    moveInstrumentation(img, optimizedPic.querySelector('img'));
    img.closest('picture').replaceWith(optimizedPic);
  });
  block.replaceChildren(ul);
}
