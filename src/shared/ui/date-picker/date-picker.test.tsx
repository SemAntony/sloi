import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DatePicker } from './date-picker';

describe('DatePicker', () => {
  it('serializes single mode value for form submit', () => {
    render(<DatePicker mode='single' name='birthday' value={new Date(2026, 0, 14)} />);

    const input = screen.getByDisplayValue('2026-01-14');
    expect(input).toHaveAttribute('name', 'birthday');
  });

  it('serializes multiple mode values as array fields', () => {
    render(
      <DatePicker
        mode='multiple'
        name='holidays'
        value={[new Date(2026, 4, 10), new Date(2026, 4, 12)]}
      />
    );

    expect(screen.getByDisplayValue('2026-05-10')).toHaveAttribute('name', 'holidays[]');
    expect(screen.getByDisplayValue('2026-05-12')).toHaveAttribute('name', 'holidays[]');
  });

  it('serializes range mode values as from/to fields', () => {
    render(
      <DatePicker
        mode='range'
        name='period'
        value={{ from: new Date(2026, 1, 1), to: new Date(2026, 1, 5) }}
      />
    );

    expect(screen.getByDisplayValue('2026-02-01')).toHaveAttribute('name', 'period[from]');
    expect(screen.getByDisplayValue('2026-02-05')).toHaveAttribute('name', 'period[to]');
  });

  it('opens calendar popover from trigger', async () => {
    const user = userEvent.setup();
    render(<DatePicker mode='single' placeholder='Pick a day' />);

    await user.click(screen.getByRole('button', { name: 'Pick a day' }));
    expect(screen.getByRole('grid')).toBeInTheDocument();
  });
});

describe('DatePicker: range, locale, required', () => {
  const day = (n: number) => screen.getByRole('button', { name: new RegExp(`January ${n}(st|nd|rd|th)`) });

  it('не закрывает календарь после первого клика в range', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DatePicker mode='range' min={new Date(2026, 0, 1)} max={new Date(2026, 0, 31)} onValueChange={onValueChange} />);

    await user.click(screen.getByRole('button', { name: 'Pick a date' }));
    await user.click(day(10));

    expect(screen.getByRole('grid')).toBeInTheDocument();
    await user.click(day(15));
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
    expect(onValueChange).toHaveBeenLastCalledWith({ from: new Date(2026, 0, 10), to: new Date(2026, 0, 15) });
  });

  it('locale переводит календарь', async () => {
    const user = userEvent.setup();
    render(<DatePicker locale='ru-RU' min={new Date(2026, 0, 1)} max={new Date(2026, 0, 31)} />);

    await user.click(screen.getByRole('button', { name: 'Pick a date' }));

    expect(screen.getByRole('grid').getAttribute('aria-label')).toMatch(/январь/i);
  });

  it('required не даёт отправить форму без даты', () => {
    const { container, rerender } = render(
      <form>
        <DatePicker required value={undefined} />
      </form>
    );
    const form = container.querySelector('form')!;
    expect(form.checkValidity()).toBe(false);

    rerender(
      <form>
        <DatePicker required value={new Date(2026, 0, 10)} />
      </form>
    );
    expect(form.checkValidity()).toBe(true);
  });
});
