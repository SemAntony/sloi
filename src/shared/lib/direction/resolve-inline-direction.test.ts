import { describe, expect, it } from 'vitest';
import { getInlineDirectionSign, resolveInlineDirection } from './resolve-inline-direction';

const mount = (html: string) => {
  const container = document.createElement('div');
  container.innerHTML = html;
  document.body.appendChild(container);
  return container;
};

describe('resolveInlineDirection', () => {
  it('берёт направление из ближайшего предка с dir', () => {
    const container = mount('<div dir="rtl"><section dir="ltr"><span id="inner"></span></section><span id="outer"></span></div>');

    expect(resolveInlineDirection(container.querySelector('#inner'))).toBe('ltr');
    expect(resolveInlineDirection(container.querySelector('#outer'))).toBe('rtl');
    container.remove();
  });

  it('по умолчанию ltr, если dir нигде не задан', () => {
    const container = mount('<span id="target"></span>');

    expect(resolveInlineDirection(container.querySelector('#target'))).toBe('ltr');
    container.remove();
  });

  it('учитывает dir на корневом элементе документа', () => {
    document.documentElement.setAttribute('dir', 'rtl');
    const container = mount('<span id="target"></span>');

    expect(resolveInlineDirection(container.querySelector('#target'))).toBe('rtl');

    document.documentElement.removeAttribute('dir');
    container.remove();
  });

  it('для null возвращает ltr', () => {
    expect(resolveInlineDirection(null)).toBe('ltr');
  });
});

describe('getInlineDirectionSign', () => {
  it('инвертирует физическую дельту в RTL', () => {
    expect(getInlineDirectionSign('ltr')).toBe(1);
    expect(getInlineDirectionSign('rtl')).toBe(-1);
  });
});
