import { icon } from './icons';
import { PALETTES, SITE, STYLES, UI } from './state';
import { esc, extAttr, formatDate, socialLinks } from './utils';

/* RENDER: navbar */
export function renderNav(): string {
  const isLegal =
    typeof document !== 'undefined' && document.body?.dataset?.page === 'legal';
  const home = SITE.lang && SITE.lang.current === 'zh' ? '/zh/' : '/';
  const sectionLinks = (SITE.sections || [])
    .filter((s: any) => s.show)
    .map((s: any) => {
      const href = isLegal ? `${home}#${s.id}` : `#${s.id}`;
      return `<li><a class="navbar__link" href="${href}">${esc(s.nav)}</a></li>`;
    })
    .join('');

  const links = sectionLinks;
  const showToggle = SITE.nav?.showThemeToggle !== false;
  const showCmdk = SITE.nav?.commandPalette !== false;

  const paletteNames: Record<string, string> = {
    slate: 'Slate',
    forest: 'Forest',
    sunset: 'Sunset',
    violet: 'Violet',
    rose: 'Rose',
    ocean: 'Ocean',
    mono: 'Mono',
  };
  const paletteBtns = (PALETTES as readonly string[])
    .map(
      (p) =>
        '<button type="button" class="appearance-swatch" data-palette="' +
        esc(p) +
        '" title="' +
        esc(paletteNames[p] || p) +
        '" aria-label="' +
        esc(paletteNames[p] || p) +
        '"><span class="appearance-swatch__dot appearance-swatch__dot--' +
        esc(p) +
        '"></span></button>',
    )
    .join('');
  const styleBtns = (STYLES as readonly string[])
    .map((s) => {
      const label =
        s === 'flat'
          ? UI.styleFlatLabel || UI.cmdkStyleFlat || 'Flat'
          : UI.styleSoftLabel || UI.cmdkStyleSoft || 'Soft';
      return (
        '<button type="button" class="appearance-segment" data-style="' +
        esc(s) +
        '">' +
        esc(label) +
        '</button>'
      );
    })
    .join('');

  const lang = SITE.lang as any;
  const langOpts = lang?.options ? lang.options : [];
  const currentLang = lang?.current;
  const alt =
    langOpts.find((o: any) => o.locale !== currentLang) || lang?.alternate;
  const langBtn = alt?.href
    ? '<a class="icon-btn nav-lang" href="' +
      esc(alt.href) +
      '" aria-label="' +
      esc(UI.switchLanguage || 'Switch language') +
      '" title="' +
      esc(
        (UI.switchLanguage || 'Switch language') +
          (alt.label ? `: ${alt.label}` : ''),
      ) +
      '">' +
      icon('globe') +
      '</a>'
    : '';

  const brandHref = isLegal ? home : '#top';
  return (
    '<div class="navbar__inner">' +
    '<a class="navbar__brand" href="' +
    brandHref +
    '">' +
    esc(SITE.nav?.brand || '') +
    '</a>' +
    '<nav aria-label="' +
    esc(UI.sectionsAria) +
    '"><ul class="navbar__links" id="nav-links">' +
    links +
    '</ul></nav>' +
    '<div class="navbar__actions">' +
    (showCmdk
      ? '<button class="cmdk-open" id="cmdk-open" type="button" aria-label="' +
        esc(UI.searchQuickActions) +
        '" aria-haspopup="dialog" title="' +
        esc(UI.searchTitle) +
        '">' +
        icon('search') +
        '<span class="cmdk-open__hint" aria-hidden="true"><kbd>⌘</kbd><kbd>K</kbd></span>' +
        '</button>'
      : '') +
    '<div class="appearance-wrap">' +
    '<button class="icon-btn appearance-toggle" id="appearance-toggle" type="button" aria-label="' +
    esc(UI.settings || 'Appearance') +
    '" aria-expanded="false" aria-controls="appearance-panel">' +
    icon('palette') +
    '</button>' +
    '<div class="appearance-panel" id="appearance-panel" hidden>' +
    '<div class="appearance-item"><div class="appearance-item__label">' +
    esc(UI.colourTheme || 'Color theme') +
    '</div><div class="appearance-swatches">' +
    paletteBtns +
    '</div></div>' +
    '<div class="appearance-item"><div class="appearance-item__label">' +
    esc(UI.layoutStyle || 'Layout style') +
    '</div><div class="appearance-segments">' +
    styleBtns +
    '</div></div>' +
    '</div>' +
    '</div>' +
    langBtn +
    '<button class="icon-btn nav-toggle" id="nav-toggle" type="button" aria-label="' +
    esc(UI.openMenu) +
    '" aria-expanded="false" aria-controls="nav-links">' +
    icon('menu') +
    '</button>' +
    (showToggle
      ? '<button class="icon-btn theme-toggle" id="theme-toggle" type="button" aria-label="' +
        esc(UI.toggleDark) +
        '"></button>'
      : '') +
    '</div>' +
    '</div>'
  );
}

/* RENDER: hero */
export function renderHero(): string {
  const h = (SITE.hero || {}) as any;

  let nameHtml = esc(h.name);
  if (h.nameHighlight) {
    const hl = esc(h.nameHighlight);
    nameHtml = nameHtml.replace(hl, `<span class="hl">${hl}</span>`);
  }

  const glance = (h.glance || [])
    .map(
      (g: any) =>
        '<a class="glance__row" href="' +
        esc(g.href) +
        '">' +
        '<span class="glance__icon">' +
        icon(g.icon) +
        '</span>' +
        '<span class="glance__text"><span class="glance__label">' +
        esc(g.label) +
        '</span>' +
        '<span class="glance__value">' +
        esc(g.value) +
        '</span></span>' +
        '<span class="glance__chev">' +
        icon('chevron-right') +
        '</span></a>',
    )
    .join('');

  const roleHtml = h.role ? `<p class="hero__role">${esc(h.role)}</p>` : '';
  const focusHtml = h.focus ? `<p class="hero__focus">${esc(h.focus)}</p>` : '';

  function ctaBtn(cta: any, cls: string, withArrow?: boolean): string {
    if (!cta?.label || !cta.href) return '';
    const href = String(cta.href);
    const isDownload = !!cta.download || /\.pdf($|[?#])/i.test(href);
    const dl = isDownload ? ' download' : '';
    const arrow = withArrow ? icon('arrow-right') : '';
    const dlIcon = isDownload ? icon('download') : '';
    return (
      '<a class="btn ' +
      cls +
      '" href="' +
      esc(href) +
      '"' +
      dl +
      '>' +
      dlIcon +
      esc(cta.label) +
      arrow +
      '</a>'
    );
  }

  const ctaHtml = [
    ctaBtn(h.primaryCta, 'btn--primary', true),
    ctaBtn(h.secondaryCta, 'btn--ghost'),
    ctaBtn(h.tertiaryCta, 'btn--ghost'),
  ]
    .filter(Boolean)
    .join('');

  // Backward compat: if no tertiary and cv.show, render cv as before
  const legacyCv =
    !h.tertiaryCta && h.cv && h.cv.show
      ? '<a class="btn btn--ghost" href="' +
        esc(h.cv.file) +
        '" download>' +
        icon('download') +
        esc(h.cv.label) +
        '</a>'
      : '';

  const photo = h.photo || (SITE.about && (SITE.about as any).photo) || '';
  const photoAlt = h.photoAlt || h.name || 'Portrait';
  const asidePhoto = photo
    ? '<div class="hero__photo-wrap"><img class="hero__photo" src="' +
      esc(photo) +
      '" alt="' +
      esc(photoAlt) +
      '" loading="eager" decoding="async" width="480" height="480"></div>'
    : '';

  return (
    '<section class="hero" id="top">' +
    '<div class="container hero__grid">' +
    '<div class="hero__intro reveal">' +
    '<span class="pill"><span class="pill__dot ' +
    (h.statusOpen ? 'pill__dot--open' : '') +
    '"></span>' +
    esc(h.statusText) +
    '</span>' +
    '<p class="hero__eyebrow">' +
    esc(h.eyebrow) +
    '</p>' +
    '<h1 class="hero__name">' +
    nameHtml +
    '</h1>' +
    roleHtml +
    focusHtml +
    '<p class="hero__tagline">' +
    esc(h.tagline) +
    '</p>' +
    '<div class="hero__cta">' +
    ctaHtml +
    legacyCv +
    '</div>' +
    '<div class="hero__social">' +
    socialLinks() +
    '</div>' +
    '</div>' +
    '<div class="hero__aside reveal">' +
    asidePhoto +
    '<div class="glance">' +
    '<p class="glance__title">' +
    esc(h.glanceTitle) +
    '</p>' +
    glance +
    '</div>' +
    '</div>' +
    '</div>' +
    '<div class="container"><div class="scroll-hint">' +
    esc(UI.scroll) +
    ' ' +
    icon('arrow-down') +
    '</div></div>' +
    '</section>'
  );
}

function timeline(data: any): string {
  return (
    '<ul class="timeline reveal">' +
    (data.items || [])
      .map(
        (it: any) =>
          '<li class="timeline__item">' +
          '<div class="timeline__head">' +
          (it.logo
            ? `<img class="timeline__logo" src="${esc(it.logo)}" alt="">`
            : '') +
          '<span class="timeline__title">' +
          esc(it.title) +
          '</span>' +
          '<span class="timeline__org">' +
          esc(it.org) +
          '</span>' +
          '<span class="timeline__dates">' +
          esc(it.dates) +
          '</span>' +
          '</div>' +
          (it.bullets?.length
            ? '<ul class="timeline__bullets">' +
              it.bullets.map((b: any) => `<li>${esc(b)}</li>`).join('') +
              '</ul>'
            : '') +
          '</li>',
      )
      .join('') +
    '</ul>'
  );
}

function skillIcon(name: string): string {
  const n = String(name || '')
    .toLowerCase()
    .trim();
  const icons: Record<string, string> = {
    typescript:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h18v18H3V3zm10.71 14.86v-1.67c.3.25.66.45 1.07.58.41.14.8.2 1.16.2.46 0 .8-.07 1.01-.22.22-.15.33-.34.33-.58 0-.17-.06-.32-.19-.45a2 2 0 0 0-.52-.35c-.22-.1-.56-.23-1.02-.4a7.7 7.7 0 0 1-1.28-.58 2.6 2.6 0 0 1-.83-.79c-.22-.32-.33-.72-.33-1.2 0-.63.17-1.15.5-1.56.34-.41.78-.71 1.32-.9.54-.19 1.1-.29 1.67-.29.45 0 .88.03 1.29.1.41.06.77.16 1.08.29v1.56a3.7 3.7 0 0 0-.97-.35 4.5 4.5 0 0 0-1.1-.13c-.42 0-.74.07-.95.21a.64.64 0 0 0-.31.56c0 .16.05.3.16.42.11.12.26.23.46.33.2.1.5.22.91.37.52.2.96.4 1.32.61.36.21.66.48.89.8.24.32.36.73.36 1.23 0 .66-.17 1.2-.5 1.61-.33.41-.76.71-1.3.89-.53.18-1.11.27-1.73.27-.51 0-1-.05-1.48-.14a4.8 4.8 0 0 1-1.01-.32zm-5.38-5.7h-2.1V10.5h6.13v1.66h-2.1v5.7h-1.93v-5.7z"/></svg>',
    javascript:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h18v18H3V3zm13.73 13.54c0 1.2-.7 1.75-1.73 1.75-.93 0-1.47-.48-1.74-1.06l-.95.57c.38.75 1.15 1.55 2.73 1.55 1.6 0 2.77-.85 2.77-2.72v-5.5h-1.08v5.41zm-5.08.27c0-1.07-.61-1.55-1.7-2.02l-.36-.15c-.62-.27-.89-.44-.89-.87 0-.35.27-.62.69-.62.42 0 .69.18.94.62l.93-.6c-.48-.85-1.15-1.17-1.87-1.17-1.17 0-1.92.75-1.92 1.73 0 1.07.63 1.58 1.58 1.98l.36.16c.66.29 1.05.46 1.05.95 0 .41-.38.71-.98.71-.71 0-1.11-.37-1.42-.88l-.97.56c.42.83 1.28 1.46 2.43 1.46 1.27 0 2.13-.66 2.13-1.86z"/></svg>',
    python:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.95 2c-4.3 0-4.03 1.86-4.03 1.86l.01 1.93h4.1v.58H6.3S3.55 6.06 3.55 10.4c0 4.35 2.4 4.2 2.4 4.2h1.43v-2.02s-.08-2.4 2.36-2.4h4.07s2.28.04 2.28-2.2V4.28S16.44 2 11.95 2zM9.69 3.32a.74.74 0 1 1 0 1.48.74.74 0 0 1 0-1.48zm2.4 18.68c4.3 0 4.03-1.86 4.03-1.86l-.01-1.93h-4.1v-.58h5.73s2.75.31 2.75-4.03c0-4.35-2.4-4.2-2.4-4.2h-1.43v2.02s.08 2.4-2.36 2.4H10.23s-2.28-.04-2.28 2.2v3.7S7.6 22 12.09 22zm2.26-1.32a.74.74 0 1 1 0-1.48.74.74 0 0 1 0 1.48z"/></svg>',
    java: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8.85 18.72s-.74.43.53.58c1.54.18 2.33.15 4.03-.17 0 0 .45.28 1.07.52-3.81 1.63-8.63-.1-5.63-.93zm-.47-2.14s-.83.62.44.75c1.65.17 2.95.18 5.2-.25 0 0 .31.32.8.49-4.61 1.35-9.75.11-6.44-.99zM12.35 13c.94 1.08-.25 2.05-.25 2.05s2.38-1.23 1.29-2.77c-1.02-1.44-1.8-2.15 2.43-4.61 0 0-6.64 1.66-3.47 5.33zM17.4 20.3s.55.45-.6.8c-2.19.66-9.11.86-11.03.03-.69-.3.6-.72 1.01-.81.42-.09.67-.07.67-.07-.77-.54-4.96 1.06-2.13 1.52 7.72 1.25 14.07-.56 12.08-1.47zM9.2 14.35s-3.52.84-1.25 1.14c.96.13 2.87.1 4.65-.05 1.46-.12 2.92-.39 2.92-.39s-.51.22-.88.47c-3.57.94-10.47.5-8.48-.46 1.68-.81 3.04-.71 3.04-.71zm6.39 3.57c3.63-1.89 1.95-3.7.78-3.46-.29.06-.42.11-.42.11s.11-.17.31-.24c2.34-.82 4.14 2.43-.75 3.72 0 0 .06-.05.08-.13zM13.39 2s2.01 2.01-1.91 5.1c-3.14 2.48-.72 3.89-.01 5.51-1.83-1.65-3.17-3.11-2.27-4.47C10.52 6.15 14.17 5.18 13.39 2zM9.56 22c3.48.22 8.83-.12 8.96-1.77 0 0-.24.62-2.88 1.12-2.97.56-6.64.49-8.82.13 0 0 .45.37 2.74.52z"/></svg>',
    'c/c++':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M11.5 3L3 7.75v8.5L11.5 21l8.5-4.75v-8.5L11.5 3zm0 2.06l6.5 3.63v7.24l-6.5 3.63-6.5-3.63V8.69l6.5-3.63zM9 9v1h1v4H9v1h3v-1h-1v-4h1V9H9zm4 0v1h1v1h1v1h-1v1h-1v1h-1v-1H11v-1h1v-1h-1V9h2z"/></svg>',
    'node.js':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.18l7 3.89v7.86l-7 3.89-7-3.89V8.07l7-3.89zM11 8v8h2V8h-2z"/></svg>',
    'spring boot':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.3 14.2c-.3.5-1 .6-1.4.3-3.9-2.4-8.8-2.9-13-1.6-.6.2-1.1-.2-1.3-.7-.2-.6.2-1.1.7-1.3 4.8-1.5 10.3-.9 14.7 1.8.5.3.6 1 .3 1.5z"/></svg>',
    react:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="12" r="2.1"/><ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" stroke-width="1.2"/><ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" stroke-width="1.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4.2" fill="none" stroke="currentColor" stroke-width="1.2" transform="rotate(120 12 12)"/></svg>',
    'next.js':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm3.7 14.3l-1.4.9-4.1-5.7V16H8.5V8h1.5l4.3 6V8h1.7v8.3h-.3z"/></svg>',
    astro:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 7.3c.1.3.4.5.7.6l7.4 1.1-6.5 4.2c-.3.2-.4.5-.3.8l2 7.3-6.2-4.4a.9.9 0 0 0-1 0L4.8 23l2-7.3c.1-.3 0-.6-.3-.8L0 10.7l7.4-1.1c.3 0 .6-.3.7-.6L11 2z"/></svg>',
    'tailwind css':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.47 12 7 12z"/></svg>',
    mysql:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 8.1c0 .4-.3.7-.7.7s-.7-.3-.7-.7.3-.7.7-.7.7.3.7.7zM12 3C7 3 3 5.2 3 8v8c0 2.8 4 5 9 5s9-2.2 9-5V8c0-2.8-4-5-9-5zm7 13c0 1.7-3.1 3-7 3s-7-1.3-7-3v-1.1c1.6 1.3 4.6 2.1 7 2.1s5.4-.8 7-2.1V16zm0-4c0 1.7-3.1 3-7 3s-7-1.3-7-3v-1.1C6.6 12.2 9.6 13 12 13s5.4-.8 7-2.1V12zm-7-1c-3.9 0-7-1.3-7-3s3.1-3 7-3 7 1.3 7 3-3.1 3-7 3z"/></svg>',
    redis:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 4l9 3-9 3-9-3 9-3zm9 5v2l-9 3-9-3V9l9 3 9-3zm0 4v2l-9 3-9-3v-2l9 3 9-3z"/></svg>',
    'cloudflare workers':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.5 7.5c-.3-1.7-1.8-3-3.6-3-1.4 0-2.7.8-3.3 2-1.5.2-2.6 1.4-2.6 2.9 0 .2 0 .4.1.6-1.7.1-3.1 1.5-3.1 3.3 0 1.8 1.5 3.2 3.3 3.2h9.4c1.7 0 3.1-1.4 3.1-3.1 0-1.5-1.1-2.8-2.6-3.1-.1-1.3-.4-2.2-.7-2.8z"/></svg>',
    'cloudflare pages':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 5h16v14H4V5zm2 2v10h12V7H6zm2 2h8v2H8V9zm0 4h5v2H8v-2z"/></svg>',
    'cloudflare d1':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C7 3 3 4.8 3 7v10c0 2.2 4 4 9 4s9-1.8 9-4V7c0-2.2-4-4-9-4zm0 2c4 0 7 1.3 7 2s-3 2-7 2-7-1.3-7-2 3-2 7-2z"/></svg>',
    'cloudflare r2':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 7h10v3l4 4-4 4v-3H7v3l-4-4 4-4V7z"/></svg>',
    'cloudflare kv':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h12v4H6V4zm0 6h12v4H6v-4zm0 6h12v4H6v-4zm2-10v1h2V6H8zm0 6v1h2v-1H8zm0 6v1h2v-1H8z"/></svg>',
    'aws s3':
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l8 3v14l-8 3-8-3V5l8-3zm0 2.2L6 6.5v11L12 19.8l6-2.3v-11L12 4.2z"/></svg>',
    git: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 11.4L12.6 2.4a1.3 1.3 0 0 0-1.8 0L9 4.2l2.3 2.3a1.5 1.5 0 0 1 1.9 1.9l2.2 2.2a1.5 1.5 0 1 1-.9.9l-2.1-2.1v5.5a1.5 1.5 0 1 1-1.2 0V9.3a1.5 1.5 0 0 1-.8-2L8.1 5 2.4 10.7a1.3 1.3 0 0 0 0 1.8l9 9a1.3 1.3 0 0 0 1.8 0l8.4-8.3a1.3 1.3 0 0 0 0-1.8z"/></svg>',
    jest: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2 5 5 .5-4 3.2 1.3 4.8L12 12.8 7.7 15.5 9 10.7 5 7.5 10 7l2-5z"/></svg>',
    vitest:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 10-12h-7l0-8z"/></svg>',
  };
  const key = n;
  if (icons[key]) return icons[key];
  if (key.includes('cloudflare')) return icons['cloudflare workers'];
  if (key.includes('rest'))
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 7h8v2H8V7zm0 4h8v2H8v-2zm0 4h5v2H8v-2zM4 4h16v16H4V4z"/></svg>';
  if (key.includes('sql') || key.includes('database') || key.includes('d1'))
    return icons.mysql;
  return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.5 5.5L20 10l-5.5 2.5L12 18l-2.5-5.5L4 10l5.5-2.5L12 2z"/></svg>';
}

const RENDERERS: Record<string, (d: any) => string> = {
  about: (d) =>
    '<div class="about__grid reveal">' +
    '<img class="about__photo" src="' +
    esc(d.photo) +
    '" alt="' +
    esc(d.photoAlt) +
    '" loading="lazy" width="600" height="600">' +
    '<div class="about__bio">' +
    (d.paragraphs || []).map((p: any) => `<p>${esc(p)}</p>`).join('') +
    (d.interests?.length
      ? '<div class="about__interests">' +
        d.interests
          .map((i: any) => `<span class="chip">${esc(i)}</span>`)
          .join('') +
        '</div>'
      : '') +
    (d.quickFacts?.length
      ? '<ul class="about__facts">' +
        d.quickFacts
          .map(
            (f: any) =>
              '<li><span class="fact-label">' +
              esc(f.label) +
              '</span><span class="fact-value">' +
              esc(f.value) +
              '</span></li>',
          )
          .join('') +
        '</ul>'
      : '') +
    '</div>' +
    '</div>',

  now: (d) =>
    '<ul class="now__list reveal">' +
    (d.items || [])
      .map(
        (it: any) =>
          '<li class="now__item"><span class="now__icon">' +
          icon(it.icon) +
          '</span><span>' +
          esc(it.text) +
          '</span></li>',
      )
      .join('') +
    '</ul>',

  stats: (d) =>
    '<div class="stats__grid reveal">' +
    (d.items || [])
      .map(
        (it: any) =>
          '<div class="stat"><div class="stat__value" data-value="' +
          esc(it.value) +
          '">' +
          esc(it.value) +
          '</div>' +
          '<div class="stat__label">' +
          esc(it.label) +
          '</div></div>',
      )
      .join('') +
    '</div>',

  gallery: (d) =>
    '<div class="gallery__grid reveal">' +
    (d.items || [])
      .map((it: any, idx: number) => {
        const cap = it.caption || '';
        return (
          '<button class="gallery__item" type="button" data-full="' +
          esc(it.image) +
          '" data-caption="' +
          esc(cap) +
          '" aria-label="' +
          esc(cap || `${UI.openPhoto} ${idx + 1}`) +
          '">' +
          '<img src="' +
          esc(it.image) +
          '" alt="' +
          esc(cap || `${UI.galleryPhoto} ${idx + 1}`) +
          '" loading="lazy">' +
          (cap ? `<span class="gallery__caption">${esc(cap)}</span>` : '') +
          '</button>'
        );
      })
      .join('') +
    '</div>',

  experience: timeline,
  education: timeline,

  skills: (d) => {
    function pill(item: any): string {
      var name =
        item && typeof item === 'object'
          ? String(item.name || item.label || '')
          : String(item || '');
      var iconSvg =
        item && typeof item === 'object' && item.icon
          ? String(item.icon)
          : skillIcon(name);
      return (
        '<span class="skill-pill">' +
        '<span class="skill-pill__icon" aria-hidden="true">' +
        iconSvg +
        '</span>' +
        '<span class="skill-pill__name">' +
        esc(name) +
        '</span>' +
        '</span>'
      );
    }
    function group(g: any): string {
      return (
        '<div class="skills__group">' +
        '<h3 class="skills__group-title">' +
        esc(g.name) +
        '</h3>' +
        '<div class="skills__pills">' +
        (g.items || []).map(pill).join('') +
        '</div>' +
        '</div>'
      );
    }
    var groups = (d.groups || []).map(group).join('');
    const moreGroups = d.moreGroups || [];
    let more = '';
    if (moreGroups.length) {
      const label =
        d.moreLabel ||
        ((UI.locale || '').toLowerCase().startsWith('zh')
          ? '更多技术'
          : 'More Technologies');
      more =
        '<details class="skills__more">' +
        '<summary class="skills__more-summary">' +
        esc(label) +
        '</summary>' +
        '<div class="skills__more-body">' +
        moreGroups.map(group).join('') +
        '</div>' +
        '</details>';
    }
    return `<div class="skills reveal">${groups}${more}</div>`;
  },

  projects: (d) => {
    const items = d.items || [];
    const tagLabel = (t: any): string =>
      t && typeof t === 'object'
        ? String(t.label || t.name || '')
        : String(t || '');
    const tagKey = (t: any): string => tagLabel(t).toLowerCase();

    const featuredIndex = items.findIndex((p: any) => !!p.featured);
    const grid =
      '<div class="projects__grid reveal">' +
      items
        .map((p: any, idx: number) => {
          const linksHtml = (p.links || [])
            .filter((l: any) => l.url)
            .map(
              (l: any) =>
                '<a class="btn btn--ghost btn--small" href="' +
                esc(l.url) +
                '"' +
                extAttr(l.url) +
                '>' +
                esc(l.label) +
                (l.type === 'source' ? icon('github') : icon('external-link')) +
                '</a>',
            )
            .join('');
          const tagKeys = (p.tags || []).map((t: any) => tagKey(t)).join('|');
          const isHero = idx === featuredIndex;
          const cls = `project${p.featured ? ' project--featured' : ''}${isHero ? ' project--hero' : ''}`;
          return (
            '<article class="' +
            cls +
            '" data-tags="' +
            esc(tagKeys) +
            '">' +
            '<div class="project__media"><img src="' +
            esc(p.image || 'assets/img/placeholder.svg') +
            '" alt="' +
            esc(p.title) +
            ' preview" loading="lazy"></div>' +
            '<div class="project__body">' +
            '<p class="project__eyebrow">' +
            (p.featured
              ? esc(UI.featuredLabel || 'Featured')
              : esc(UI.projectLabel || 'Project')) +
            '</p>' +
            '<h3 class="project__title">' +
            esc(p.title) +
            '</h3>' +
            '<p class="project__desc">' +
            esc(p.description) +
            '</p>' +
            (p.tags?.length
              ? '<div class="project__tags">' +
                p.tags
                  .map((t: any) => {
                    var label = tagLabel(t);
                    var url =
                      t && typeof t === 'object' && t.url
                        ? String(t.url)
                        : `https://www.google.com/search?q=${encodeURIComponent(label)}`;
                    var iconSvg =
                      t && typeof t === 'object' && t.icon
                        ? String(t.icon)
                        : '';
                    return (
                      '<a class="tag tag--link" href="' +
                      esc(url) +
                      '"' +
                      extAttr(url) +
                      '>' +
                      (iconSvg
                        ? `<span class="tag__icon" aria-hidden="true">${iconSvg}</span>`
                        : '') +
                      '<span class="tag__label">' +
                      esc(label) +
                      '</span>' +
                      '<span class="tag__external" aria-hidden="true">' +
                      icon('external-link') +
                      '</span>' +
                      '</a>'
                    );
                  })
                  .join('') +
                '</div>'
              : '') +
            (linksHtml
              ? `<div class="project__links">${linksHtml}</div>`
              : '') +
            '</div>' +
            '</article>'
          );
        })
        .join('') +
      '</div>';

    const moreLabel = (UI.locale || '').toLowerCase().startsWith('zh')
      ? '更多项目，访问 GitHub'
      : 'More projects on GitHub';
    const more =
      '<div class="projects__more reveal"><a class="btn btn--ghost" href="https://github.com/rx-ted" target="_blank" rel="noopener noreferrer">' +
      icon('github') +
      esc(moreLabel) +
      icon('external-link') +
      '</a></div>';
    return grid + more;
  },

  writing: (d) => {
    const grid =
      '<div class="writing__grid reveal">' +
      (d.items || [])
        .map(
          (post: any) =>
            '<a class="post" href="' +
            esc(post.url) +
            '"' +
            extAttr(post.url) +
            '>' +
            '<span class="post__date">' +
            formatDate(post.date) +
            '</span>' +
            '<span class="post__title">' +
            esc(post.title) +
            '</span>' +
            '<span class="post__blurb">' +
            esc(post.blurb) +
            '</span>' +
            '<span class="post__more">' +
            esc(UI.readMore) +
            icon('arrow-right') +
            '</span>' +
            '</a>',
        )
        .join('') +
      '</div>';
    const moreLabel = (UI.locale || '').toLowerCase().startsWith('zh')
      ? '更多文章，访问博客'
      : 'More articles on Blog';
    const more =
      '<div class="writing__more reveal"><a class="btn btn--ghost" href="https://blog.19981204.xyz" target="_blank" rel="noopener noreferrer">' +
      icon('external-link') +
      esc(moreLabel) +
      '</a></div>';
    return grid + more;
  },

  testimonials: (d) =>
    '<div class="quotes__grid reveal">' +
    (d.items || [])
      .map(
        (q: any) =>
          '<figure class="quote">' +
          '<span class="quote__mark">' +
          icon('quote') +
          '</span>' +
          '<blockquote class="quote__text">' +
          esc(q.quote) +
          '</blockquote>' +
          '<figcaption class="quote__who"><span class="quote__name">' +
          esc(q.name) +
          '</span><span class="quote__role">' +
          esc(q.role) +
          '</span></figcaption>' +
          '</figure>',
      )
      .join('') +
    '</div>',

  contact: (d) => {
    const form = d.form
      ? '<form class="contact-form reveal" action="' +
        esc(d.formAction) +
        '" method="POST">' +
        '<div><label for="cf-name">' +
        esc(UI.formName) +
        '</label><input id="cf-name" name="name" type="text" autocomplete="name" required></div>' +
        '<div><label for="cf-email">' +
        esc(UI.formEmail) +
        '</label><input id="cf-email" name="email" type="email" autocomplete="email" required></div>' +
        '<div><label for="cf-msg">' +
        esc(UI.formMessage) +
        '</label><textarea id="cf-msg" name="message" required></textarea></div>' +
        '<div class="hp" aria-hidden="true"><label>' +
        esc(UI.formHoneypot) +
        '<input type="text" name="_gotcha" tabindex="-1" autocomplete="off"></label></div>' +
        '<button class="btn btn--primary contact-form__submit" type="submit">' +
        icon('send') +
        '<span>' +
        esc(UI.sendMessage) +
        '</span></button>' +
        '<p class="contact-form__status" role="status" aria-live="polite" hidden></p>' +
        '</form>'
      : '';
    const copyBtn = d.email
      ? '<button class="btn btn--ghost" type="button" data-copy-email="' +
        esc(d.email) +
        '" aria-label="' +
        esc(UI.copyEmailAria) +
        '">' +
        icon('copy') +
        '<span>' +
        esc(UI.copyEmail) +
        '</span></button>'
      : '';
    return (
      '<div class="contact__card reveal">' +
      '<h3 class="contact__heading">' +
      esc(d.heading) +
      '</h3>' +
      '<p class="contact__text">' +
      esc(d.text) +
      '</p>' +
      '<div class="contact__actions"><a class="btn btn--primary" href="mailto:' +
      esc(d.email) +
      '">' +
      icon('mail') +
      esc(d.emailButtonLabel) +
      '</a>' +
      copyBtn +
      '</div>' +
      '<div class="contact__social">' +
      socialLinks() +
      '</div>' +
      form +
      '</div>'
    );
  },
};

export function renderSection(reg: any): string {
  const data = (SITE as any)[reg.id];
  if (!data) return '';
  const renderer = RENDERERS[reg.id];
  let body = '';
  if (renderer) body = renderer(data);
  else if (typeof data.html === 'string')
    body = `<div class="embed reveal">${data.html}</div>`;
  if (!body) return '';
  return (
    '<section class="section" id="' +
    reg.id +
    '" aria-labelledby="' +
    reg.id +
    '-title">' +
    '<div class="container">' +
    '<header class="section__head reveal">' +
    '<div class="section__divider"><span class="em-dash">—</span>' +
    '<h2 class="section__title" id="' +
    reg.id +
    '-title">' +
    esc(reg.nav) +
    '</h2></div>' +
    (data.intro ? `<p class="section__intro">${esc(data.intro)}</p>` : '') +
    '</header>' +
    body +
    '</div>' +
    '</section>'
  );
}

export function renderFooter(): string {
  const f = (SITE.footer || {}) as any;
  const isZh = (UI.locale || '').toLowerCase().startsWith('zh');
  const year = new Date().getFullYear();
  const prefix = isZh ? '/zh' : '';
  const legal = [
    { label: isZh ? '条款' : 'Terms', href: `${prefix}/terms/` },
    { label: isZh ? '隐私' : 'Privacy', href: `${prefix}/privacy/` },
  ]
    .map(
      (l) =>
        `<a class="footer__legal-link" href="${esc(l.href)}">${esc(l.label)}</a>`,
    )
    .join('<span class="footer__sep" aria-hidden="true">·</span>');

  const copyrightName =
    '<a href="https://github.com/rx-ted" target="_blank" rel="noopener noreferrer">rx-ted / 木羽</a>';
  const copyright = `© ${year} ${copyrightName}${isZh ? '。保留所有权利。' : '. All rights reserved.'}`;

  return (
    '<div class="container footer__inner">' +
    (f.tagline ? `<p class="footer__tagline">${esc(f.tagline)}</p>` : '') +
    '<div class="footer__legal">' +
    legal +
    '</div>' +
    '<p class="footer__copyright">' +
    copyright +
    '</p>' +
    '</div>'
  );
}

export function renderPage() {
  const navbar = document.getElementById('navbar');
  const content = document.getElementById('content');
  const footer = document.getElementById('site-footer');
  if (navbar) navbar.innerHTML = renderNav();
  if (content)
    content.innerHTML =
      renderHero() +
      (SITE.sections || [])
        .filter((s: any) => s.show)
        .map(renderSection)
        .join('');
  if (footer) footer.innerHTML = renderFooter();
}
