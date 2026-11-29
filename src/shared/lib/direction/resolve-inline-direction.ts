export type InlineDirection = 'ltr' | 'rtl';

/**
 * Направление текста для элемента: ближайший предок с атрибутом `dir`, затем вычисленный `direction`
 * (покрывает `dir` на `<html>` и CSS `direction`). Нужен там, где направление влияет на логику, а не на стили:
 * например, дельта жеста по оси X при изменении ширины колонки.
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

/** Множитель для физической дельты по оси X: в RTL «вперёд по тексту» означает движение влево. */
export const getInlineDirectionSign = (direction: InlineDirection): 1 | -1 => (direction === 'rtl' ? -1 : 1);
