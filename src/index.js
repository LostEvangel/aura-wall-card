import VanillaTilt from 'vanilla-tilt';

/** Align with haowallpaper-style VanillaTilt defaults */
const TILT_OPTIONS = {
  max: 15,
  perspective: 1000,
  scale: 1,
  speed: 400,
  easing: 'cubic-bezier(.03,.98,.52,.99)',
  glare: false,
  reverse: false,
  transition: true,
  reset: true,
  gyroscope: false,
};

function prefersReducedMotion() {
  return typeof window !== 'undefined'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function formatNumber(n) {
  if (n == null || n === '') return '';
  return new Intl.NumberFormat('zh-CN').format(Number(n));
}

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function normalizeItem(item = {}) {
  return {
    id: item.id ?? '',
    image: item.image ?? '',
    alt: item.alt ?? `壁纸预览 ${item.id ?? ''}`.trim(),
    tags: Array.isArray(item.tags) ? item.tags : [],
    likes: item.likes,
    views: item.views,
    resolution: item.resolution ?? '',
    size: item.size ?? '',
    href: item.href ?? '#',
    ctaLabel: item.ctaLabel ?? '前往',
  };
}

function buildCardHtml(item, { widthMode = 'fluid' } = {}) {
  const data = normalizeItem(item);
  const tags = data.tags
    .map((tag) => `<span class="awc-card__tag">${escapeHtml(tag)}</span>`)
    .join('');

  const stats = [
    data.likes != null ? `<span title="点赞">赞 ${escapeHtml(formatNumber(data.likes))}</span>` : '',
    data.views != null ? `<span title="浏览">览 ${escapeHtml(formatNumber(data.views))}</span>` : '',
    data.resolution ? `<span title="分辨率">${escapeHtml(data.resolution)}</span>` : '',
    data.size ? `<span title="体积">${escapeHtml(data.size)}</span>` : '',
  ].filter(Boolean).join('');

  const widthClass = widthMode === 'grid' ? ' awc-card--grid' : '';

  return `
    <article class="awc-card${widthClass}" data-tilt data-awc-card>
      <div class="awc-card__media">
        <img
          src="${escapeHtml(data.image)}"
          alt="${escapeHtml(data.alt)}"
          loading="lazy"
          width="800"
          height="560"
        />
      </div>
      <div class="awc-card__panel">
        <div class="awc-card__tags">${tags}</div>
        <a class="awc-card__cta" href="${escapeHtml(data.href)}" aria-label="${escapeHtml(data.ctaLabel)} ${escapeHtml(data.id)}">${escapeHtml(data.ctaLabel)}</a>
        <div class="awc-card__stats">${stats}</div>
      </div>
    </article>
  `;
}

function applyTheme(el, theme = 'dark') {
  const next = theme === 'light' ? 'light' : 'dark';
  el.setAttribute('data-awc-theme', next);
}

function bindCardInteractions(root, { onCtaClick } = {}) {
  if (!prefersReducedMotion()) {
    const cards = root.querySelectorAll('[data-tilt]');
    if (cards.length) VanillaTilt.init(cards, TILT_OPTIONS);
  }

  root.querySelectorAll('.awc-card__cta').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (typeof onCtaClick === 'function') {
        onCtaClick(event, link);
        return;
      }
      if (link.getAttribute('href') === '#') {
        event.preventDefault();
      }
    });
  });
}

/**
 * Mount a single wall card into a container.
 * @param {ParentNode} container
 * @param {object} options
 * @returns {HTMLElement} the card element
 */
export function mountWallCard(container, options = {}) {
  if (!container) throw new Error('mountWallCard: container is required');

  const {
    theme = 'dark',
    item,
    onCtaClick,
    ...itemFields
  } = options;

  const data = item ?? itemFields;
  applyTheme(container, theme);
  container.classList.add('awc-root');
  container.innerHTML = buildCardHtml(data, { widthMode: 'fluid' });
  bindCardInteractions(container, { onCtaClick });
  return container.querySelector('[data-awc-card]');
}

/**
 * Mount a responsive card grid into a container.
 * @param {ParentNode} container
 * @param {object} options
 * @returns {HTMLElement} the gallery element
 */
export function mountWallGrid(container, options = {}) {
  if (!container) throw new Error('mountWallGrid: container is required');

  const {
    theme = 'dark',
    items = [],
    onCtaClick,
  } = options;

  applyTheme(container, theme);
  container.classList.add('awc-root');
  container.innerHTML = `
    <div class="awc-gallery" data-awc-gallery>
      ${items.map((item) => buildCardHtml(item, { widthMode: 'grid' })).join('')}
    </div>
  `;
  bindCardInteractions(container, { onCtaClick });
  return container.querySelector('[data-awc-gallery]');
}

export const tiltOptions = { ...TILT_OPTIONS };
