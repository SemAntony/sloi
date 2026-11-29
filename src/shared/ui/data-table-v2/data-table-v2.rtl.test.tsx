import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { DataTableV2 } from './index';

// ROADMAP D42: изменение ширины колонки должно следовать направлению текста. Ручка стоит у inline-end
// заголовка (в RTL это левый край), поэтому «вперёд по тексту» = влево.

type Row = { id: string; customer: string };

const rows: Row[] = [{ id: 'INV-1', customer: 'Acme' }];
const columns = [
  { id: 'id', header: 'Invoice', accessor: 'id' as const, width: 160 },
  { id: 'customer', header: 'Customer', accessor: 'customer' as const }
];

const renderTable = (dir: 'ltr' | 'rtl') =>
  render(
    <div dir={dir}>
      <DataTableV2
        data={rows}
        rowKey='id'
        columns={columns}
        enableColumnResize
        defaultColumnSizes={{ customer: 200 }}
        minColumnWidth={100}
        maxColumnWidth={400}
      />
    </div>
  );

describe('DataTableV2: изменение ширины колонки в зависимости от направления', () => {
  it('LTR: ArrowRight расширяет колонку, ArrowLeft сужает', async () => {
    const user = userEvent.setup();
    renderTable('ltr');
    const header = screen.getByRole('columnheader', { name: 'Customer' });
    screen.getByRole('button', { name: 'Resize column Customer' }).focus();

    await user.keyboard('{ArrowRight}');
    expect(header).toHaveStyle({ width: '212px' });

    await user.keyboard('{ArrowLeft}{ArrowLeft}');
    expect(header).toHaveStyle({ width: '188px' });
  });

  it('RTL: ArrowLeft расширяет колонку, ArrowRight сужает', async () => {
    const user = userEvent.setup();
    renderTable('rtl');
    const header = screen.getByRole('columnheader', { name: 'Customer' });
    screen.getByRole('button', { name: 'Resize column Customer' }).focus();

    await user.keyboard('{ArrowLeft}');
    expect(header).toHaveStyle({ width: '212px' });

    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(header).toHaveStyle({ width: '188px' });
  });

  it('LTR: движение указателя вправо расширяет колонку', () => {
    renderTable('ltr');
    const header = screen.getByRole('columnheader', { name: 'Customer' });
    const handle = screen.getByRole('button', { name: 'Resize column Customer' });

    fireEvent.pointerDown(handle, { button: 0, clientX: 300 });
    fireEvent.pointerMove(window, { clientX: 340 });
    fireEvent.pointerUp(window);

    expect(header).toHaveStyle({ width: '240px' });
  });

  it('RTL: движение указателя влево расширяет колонку, вправо сужает', () => {
    renderTable('rtl');
    const header = screen.getByRole('columnheader', { name: 'Customer' });
    const handle = screen.getByRole('button', { name: 'Resize column Customer' });

    fireEvent.pointerDown(handle, { button: 0, clientX: 300 });
    fireEvent.pointerMove(window, { clientX: 260 });
    expect(header).toHaveStyle({ width: '240px' });

    fireEvent.pointerMove(window, { clientX: 330 });
    fireEvent.pointerUp(window);
    expect(header).toHaveStyle({ width: '170px' });
  });

  it('Home и End одинаково задают минимум и максимум в обоих направлениях', async () => {
    const user = userEvent.setup();
    renderTable('rtl');
    const header = screen.getByRole('columnheader', { name: 'Customer' });
    screen.getByRole('button', { name: 'Resize column Customer' }).focus();

    await user.keyboard('{End}');
    expect(header).toHaveStyle({ width: '400px' });

    await user.keyboard('{Home}');
    expect(header).toHaveStyle({ width: '100px' });
  });
});
