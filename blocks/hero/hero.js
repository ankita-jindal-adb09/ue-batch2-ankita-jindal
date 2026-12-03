/**
 * Expected rows (one per model field, in order):
 * image | eyebrow | heading + copy | primary CTA | secondary CTA
 * @param {Element} block The hero block element
 */
export default function decorate(block) {
  const rows = [...block.children];
  const [imageRow, eyebrowRow, textRow, ...ctaRows] = rows;

  imageRow?.classList.add('hero-image');
  eyebrowRow?.classList.add('hero-eyebrow');
  textRow?.classList.add('hero-text');

  const content = document.createElement('div');
  content.className = 'hero-content';
  [eyebrowRow, textRow].filter(Boolean).forEach((row) => content.append(row));

  const actions = document.createElement('div');
  actions.className = 'hero-actions';
  ctaRows.forEach((row, i) => {
    const link = row.querySelector('a');
    if (link) {
      link.classList.add('button', i === 0 ? 'accent' : 'secondary');
      link.closest('p')?.classList.add('button-wrapper');
    }
    row.classList.add('hero-cta');
    actions.append(row);
  });
  content.append(actions);
  block.append(content);

  // empty optional rows should not take up space
  [eyebrowRow, ...ctaRows].forEach((row) => {
    if (row && !row.textContent.trim() && !row.querySelector('a, img')) row.hidden = true;
  });
}
