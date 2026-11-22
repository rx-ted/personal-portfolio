import { root, UI } from './state';
import { applyPalette, applyStyle, showToast } from './utils';

export function setupSettingsPanel() {
  const toggle = document.getElementById(
    'appearance-toggle',
  ) as HTMLButtonElement | null;
  const panel = document.getElementById(
    'appearance-panel',
  ) as HTMLElement | null;
  if (!toggle || !panel) return;

  const wrap = toggle.closest('.appearance-wrap') as HTMLElement | null;
  const currentPalette = () => root.getAttribute('data-palette') || 'slate';
  const currentStyle = () => root.getAttribute('data-style') || 'soft';

  function syncActive() {
    const p = currentPalette();
    panel?.querySelectorAll('[data-palette]').forEach((b) => {
      const on = b.getAttribute('data-palette') === p;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const s = currentStyle();
    panel?.querySelectorAll('[data-style]').forEach((b) => {
      const on = b.getAttribute('data-style') === s;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
  }

  let backdrop: HTMLDivElement | null = null;
  function ensureBackdrop() {
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.className = 'appearance-backdrop';
    backdrop.hidden = true;
    document.body.appendChild(backdrop);
    backdrop.addEventListener('click', closePanel);
    return backdrop;
  }

  function openPanel() {
    ensureBackdrop()!.hidden = false;
    panel!.hidden = false;
    toggle?.setAttribute('aria-expanded', 'true');
    syncActive();
  }
  function closePanel() {
    if (backdrop) backdrop.hidden = true;
    panel!.hidden = true;
    toggle?.setAttribute('aria-expanded', 'false');
  }

  toggle.addEventListener('click', (e) => {
    e.preventDefault();
    if (panel.hidden) openPanel();
    else closePanel();
  });

  panel.addEventListener('click', (e) => {
    const rawTarget: any = e.target;
    const target: any =
      rawTarget && rawTarget.nodeType === 1
        ? rawTarget
        : rawTarget?.parentElement;
    if (!target?.closest) return;
    const st = target.closest('[data-style]');
    const pal = target.closest('[data-palette]');
    console.log('[appearance]', {
      target: target.className,
      style: st?.getAttribute('data-style'),
      palette: pal?.getAttribute('data-palette'),
      inSeg: !!st?.closest('.appearance-segments'),
      inSw: !!pal?.closest('.appearance-swatches'),
    });
    if (st?.closest('.appearance-segments')) {
      const value = st.getAttribute('data-style');
      if (value) {
        applyStyle(value);
        showToast(`${UI.toastStyle || 'Style:'} ${value}`);
      }
      syncActive();
      return;
    }
    if (pal?.closest('.appearance-swatches')) {
      const value = pal.getAttribute('data-palette');
      if (value) {
        applyPalette(value);
        showToast(`${UI.toastAccent || 'Accent:'} ${value}`);
      }
      syncActive();
    }
  });

  document.addEventListener('click', (e) => {
    if (!panel.hidden && wrap && !wrap.contains(e.target as Node)) closePanel();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      e.preventDefault();
      closePanel();
      toggle.focus();
    }
  });

  syncActive();
}
