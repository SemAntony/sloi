export type InlineDirection = 'ltr' | 'rtl';

/**
 * Text direction of an element: the closest ancestor with `dir`, then the computed `direction`
 * (covers `dir` on `<html>` and the CSS property). Needed where direction affects logic rather than styles,
 * for example the horizontal gesture delta while resizing a column.
 */
export const resolveInlineDirection = (element: Element | null): InlineDirection => {
  const dirAttribute = element?.closest('[dir]')?.getAttribute('dir');
  if (dirAttribute === 'rtl' || dirAttribute === 'ltr') {
    return dirAttribute;
  }

  if (element && typeof window !== 'undefined') {
    return window.getComputedStyle(element).direction === 'rtl' ? 'rtl' : 'ltr';
  }

  return 'ltr';
};

/** Factor for a horizontal delta: in RTL, moving forward along the text means moving left. */
export const getInlineDirectionSign = (direction: InlineDirection): 1 | -1 => (direction === 'rtl' ? -1 : 1);
