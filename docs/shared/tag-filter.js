// Tag filter for the docs index feature grid.
// Progressive enhancement: filter markup ships hidden and is revealed once buttons are built.

(() => {
  const FILTER_SELECTOR = '[data-tag-filter]';
  const GRID_SELECTOR = '[data-tag-filter-grid]';
  const STATUS_SELECTOR = '[data-tag-filter-status]';
  const CARD_SELECTOR = '.feature-card';
  const TAG_SELECTOR = '.card-tags .tag';
  const BUTTON_CLASS = 'tag-filter-button';
  const CHECK_CLASS = 'tag-filter-check';
  const CHECK_MARK = '\u2713';
  const ALL_LABEL = 'All';

  const filter = document.querySelector(FILTER_SELECTOR);
  const grid = document.querySelector(GRID_SELECTOR);
  const status = document.querySelector(STATUS_SELECTOR);
  if (!filter || !grid || !status) return;

  const cards = Array.from(grid.querySelectorAll(CARD_SELECTOR)).map((card) => ({
    element: card,
    tags: new Set(
      Array.from(card.querySelectorAll(TAG_SELECTOR), (tag) => tag.textContent.trim()),
    ),
  }));

  const tagCounts = new Map();
  for (const card of cards) {
    for (const tag of card.tags) tagCounts.set(tag, (tagCounts.get(tag) ?? 0) + 1);
  }
  const tags = Array.from(tagCounts.keys()).sort((a, b) => a.localeCompare(b));

  const matches = (state, card) => state.kind === 'all' || card.tags.has(state.tag);

  const sameState = (state, other) =>
    state.kind === other.kind && (state.kind === 'all' || state.tag === other.tag);

  const makeButton = (label, count, state) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = BUTTON_CLASS;
    const check = document.createElement('span');
    check.className = CHECK_CLASS;
    check.setAttribute('aria-hidden', 'true');
    check.textContent = CHECK_MARK;
    button.append(check, `${label} (${count})`);
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      const pressedAgain = state.kind === 'tag' && sameState(current, state);
      apply(pressedAgain ? SHOW_ALL : state, { announce: true });
    });
    return { button, state };
  };

  const SHOW_ALL = { kind: 'all' };
  const buttons = [
    makeButton(ALL_LABEL, cards.length, SHOW_ALL),
    ...tags.map((tag) => makeButton(tag, tagCounts.get(tag), { kind: 'tag', tag })),
  ];

  let current = SHOW_ALL;

  const describe = (state, shown) =>
    state.kind === 'all'
      ? `Showing all ${cards.length} features.`
      : `Showing ${shown} of ${cards.length} features tagged ${state.tag}.`;

  function apply(state, { announce }) {
    current = state;
    let shown = 0;
    for (const card of cards) {
      const visible = matches(state, card);
      card.element.hidden = !visible;
      if (visible) shown += 1;
    }
    for (const { button, state: buttonState } of buttons) {
      button.setAttribute('aria-pressed', String(sameState(state, buttonState)));
    }
    if (announce) status.textContent = describe(state, shown);
  }

  const list = filter.querySelector('[data-tag-filter-buttons]');
  for (const { button } of buttons) list.append(button);

  apply(SHOW_ALL, { announce: false });
  filter.hidden = false;
})();
