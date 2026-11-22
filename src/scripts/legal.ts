import { setupCommandPalette } from './command-palette';
import { setupCopyEmail, setupInteractions } from './interactions';
import { renderFooter, renderNav } from './render';
import { setupSettingsPanel } from './settings';
import { initState } from './state';
import { initThemeAndMeta } from './utils';

if (!(window as any).SITE) {
  document.body.innerHTML =
    '<p style="padding:2rem;font-family:sans-serif">Could not load site data.</p>';
} else {
  initState();
  initThemeAndMeta();
  const navbar = document.getElementById('navbar');
  const footer = document.getElementById('site-footer');
  if (navbar) navbar.innerHTML = renderNav();
  if (footer) footer.innerHTML = renderFooter();
  setupInteractions();
  setupSettingsPanel();
  setupCopyEmail();
  setupCommandPalette();
}
