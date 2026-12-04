import { getMetadata } from '../../scripts/aem.js';
import { loadFragment } from '../fragment/fragment.js';

/**
 * loads and decorates the footer
 * @param {Element} block The footer block element
 */
export default async function decorate(block) {
  // load footer as fragment
  const footerMeta = getMetadata('footer');
  const footerPath = footerMeta ? new URL(footerMeta, window.location).pathname : '/footer';
  const fragment = await loadFragment(footerPath);

  // decorate footer DOM
  block.textContent = '';
  const footer = document.createElement('div');
  while (fragment.firstElementChild) footer.append(fragment.firstElementChild);

  const children = [...footer.children];
  if (children.length === 1) {
    const content = children[0];
    const [brandImage, brandText, destinationList, contactTitle,
      contactList, copyright, socialTitle, socialList] = content.children;

    if (brandImage && brandText && destinationList) {
      const brand = document.createElement('div');
      brand.className = 'footer-brand';
      brand.append(brandImage);

      brandText.querySelectorAll('br').forEach((br) => br.remove());
      brandText.textContent = brandText.textContent.replace(/Destinations\s*$/, '').trim();
      brand.append(brandText);

      const destinations = document.createElement('div');
      destinations.className = 'footer-destinations';
      const destinationsHeading = document.createElement('h2');
      destinationsHeading.textContent = 'Destinations';
      destinations.append(destinationsHeading, destinationList);

      const contact = document.createElement('div');
      contact.className = 'footer-contact';
      const contactHeading = document.createElement('h2');
      contactHeading.textContent = contactTitle.textContent;
      contact.append(contactHeading, contactList);

      const social = document.createElement('div');
      social.className = 'footer-social';
      const socialHeading = document.createElement('h2');
      socialHeading.textContent = socialTitle.textContent;
      social.append(socialHeading, socialList);

      const bottom = document.createElement('div');
      bottom.className = 'footer-bottom';
      bottom.append(copyright);

      content.replaceChildren(brand, destinations, contact, social, bottom);
    }
  }

  block.append(footer);
}
