import { getHostTopObstruction, HOST_TOP_GAP } from './host-top-obstruction';

const makeEl = (style: Partial<CSSStyleDeclaration>, rect: Partial<DOMRect>, parent?: HTMLElement) => {
  const el = document.createElement('div');
  Object.assign(el.style, style);
  el.getBoundingClientRect = () => ({ top: 0, left: 0, width: 1000, height: 100, bottom: 100, right: 1000, ...rect } as DOMRect);
  (parent || document.body).appendChild(el);
  return el;
};

describe('getHostTopObstruction', () => {
  const original = (document as any).elementsFromPoint;
  const originalGetComputedStyle = window.getComputedStyle;

  beforeEach(() => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, value: 1000 });
    Object.defineProperty(window, 'innerHeight', { configurable: true, value: 800 });
    document.body.innerHTML = '';
    // Stencil's mock DOM has no CSS cascade; expose the inline styles as computed ones.
    (window as any).getComputedStyle = (el: HTMLElement) => ({ position: el.style.position, top: el.style.top });
  });

  afterEach(() => {
    (document as any).elementsFromPoint = original;
    (window as any).getComputedStyle = originalGetComputedStyle;
  });

  const stubStack = (...els: Element[]) => {
    (document as any).elementsFromPoint = jest.fn(() => els);
  };

  it('returns 0 when the page has no pinned header', () => {
    const el = makeEl({ position: 'static' }, {});
    stubStack(el);
    expect(getHostTopObstruction()).toBe(0);
  });

  it('measures a pinned header (found through its child) plus a gap', () => {
    // `fixed` stands in for `sticky` here; the code treats both the same.
    const header = makeEl({ position: 'fixed', top: '0px' }, { bottom: 172 });
    const child = makeEl({ position: 'static' }, { bottom: 60 }, header);
    stubStack(child);
    expect(getHostTopObstruction()).toBe(172 + HOST_TOP_GAP);
  });

  it('ignores the widget itself', () => {
    const widget = makeEl({ position: 'fixed', top: '0px' }, { bottom: 300 });
    stubStack(widget);
    expect(getHostTopObstruction(widget)).toBe(0);
  });

  it('ignores full-screen overlays (modals, backdrops)', () => {
    const overlay = makeEl({ position: 'fixed', top: '0px' }, { bottom: 800 });
    stubStack(overlay);
    expect(getHostTopObstruction()).toBe(0);
  });

  it('ignores narrow pinned elements such as side tabs', () => {
    const tab = makeEl({ position: 'fixed', top: '0px' }, { width: 100, bottom: 100 });
    stubStack(tab);
    expect(getHostTopObstruction()).toBe(0);
  });

  it('ignores pinned elements that are not stuck to the top edge', () => {
    const el = makeEl({ position: 'fixed', top: '200px' }, { bottom: 300 });
    stubStack(el);
    expect(getHostTopObstruction()).toBe(0);
  });
});
