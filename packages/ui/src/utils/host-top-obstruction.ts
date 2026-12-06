/**
 * Gap (in px) kept between the host page's sticky/fixed header and the top
 * edge of the messenger, so the header never looks cramped against it.
 */
export const HOST_TOP_GAP = 12;

/** Elements must span at least this share of the viewport width to count as a header/navigation bar. */
const MIN_WIDTH_RATIO = 0.5;
/** Anything reaching further down than this share of the viewport is an overlay/modal, not a header. */
const MAX_HEIGHT_RATIO = 0.5;
const SAMPLE_POINTS = [0.1, 0.25, 0.5, 0.75, 0.9];

const isPinnedToTop = (el: Element): boolean => {
  const style = window.getComputedStyle(el);
  if (style.position !== 'fixed' && style.position !== 'sticky') return false;
  const top = parseFloat(style.top);
  return !Number.isNaN(top) && top <= 1;
};

/**
 * Measures how much of the top of the viewport is occupied by the host page's
 * own fixed / sticky header (logo, main menu, mailbox links, ...).
 *
 * The widget uses it to keep its (open) messenger below that header, so the
 * website's main navigation always stays visible and clickable regardless of
 * screen size or how tall the header happens to be.
 *
 * @param ignore element (the widget itself) that must not be treated as a header
 * @returns the height in px covered by the header (0 if the page has none)
 */
export const getHostTopObstruction = (ignore?: Element | null): number => {
  if (typeof document === 'undefined' || typeof document.elementsFromPoint !== 'function') return 0;

  const { innerWidth, innerHeight } = window;
  let obstruction = 0;

  for (const ratio of SAMPLE_POINTS) {
    const stack = document.elementsFromPoint(Math.round(innerWidth * ratio), 1);

    for (const hit of stack) {
      for (let el: Element | null = hit; el && el !== document.documentElement; el = el.parentElement) {
        if (el === ignore || el === document.body) break;
        if (!isPinnedToTop(el)) continue;

        const rect = el.getBoundingClientRect();
        if (rect.width < innerWidth * MIN_WIDTH_RATIO) continue;
        if (rect.bottom <= 0 || rect.bottom > innerHeight * MAX_HEIGHT_RATIO) continue;

        obstruction = Math.max(obstruction, rect.bottom);
      }
    }
  }

  return obstruction > 0 ? Math.ceil(obstruction) + HOST_TOP_GAP : 0;
};
