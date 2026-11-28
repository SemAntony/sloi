import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import {
  DataTableV2,
  type DataTableV2ColumnPinningState,
  type DataTableV2ColumnSizeState
} from './index';

// Характеризационные тесты для ROADMAP D10e: нормализация pinned/column sizes и уведомление родителя
// (`onPinnedColumnsChange` / `onColumnSizesChange`) в неуправляемом режиме. Они фиксируют текущее
// поведение до рефакторинга, чтобы уход от setState в эффекте его не изменил.

type Row = { id: string; customer: string; amount: string };

const rows: Row[] = [
  { id: 'INV-1', customer: 'Acme', amount: '10' },
  { id: 'INV-2', customer: 'Globex', amount: '20' }
];

const allColumns = [
  { id: 'id', header: 'Invoice', accessor: 'id' as const },
  { id: 'customer', header: 'Customer', accessor: 'customer' as const },
  { id: 'amount', header: 'Amount', accessor: 'amount' as const }
];

const withoutAmount = allColumns.filter((column) => column.id !== 'amount');
const withoutCustomer = allColumns.filter((column) => column.id !== 'customer');

describe('DataTableV2: нормализация pinned columns (неуправляемый режим)', () => {
  const renderPinned = (
    columns: typeof allColumns,
    onPinnedColumnsChange: (state: DataTableV2ColumnPinningState) => void,
    defaultPinnedColumns: DataTableV2ColumnPinningState = { left: ['id'], right: ['amount'] }
  ) => (
    <DataTableV2
      data={rows}
      rowKey='id'
      columns={columns}
      enableColumnPinning
      defaultPinnedColumns={defaultPinnedColumns}
      onPinnedColumnsChange={onPinnedColumnsChange}
    />
  );

  it('не уведомляет родителя при монтировании с корректным состоянием', () => {
    const onChange = vi.fn();
    render(renderPinned(allColumns, onChange));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('не уведомляет, если после смены columns нормализовать нечего', () => {
    const onChange = vi.fn();
    const { rerender } = render(renderPinned(allColumns, onChange));

    rerender(renderPinned([...allColumns], onChange));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('один раз уведомляет родителя, когда закреплённая колонка исчезла из columns', () => {
    const onChange = vi.fn();
    const { rerender } = render(renderPinned(allColumns, onChange));

    rerender(renderPinned(withoutAmount, onChange));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith({ left: ['id'], right: [] });
  });

  it('не закрепляет колонку заново, когда она вернулась в columns (устаревший id сброшен из состояния)', () => {
    const onChange = vi.fn();
    const { rerender } = render(renderPinned(allColumns, onChange));

    rerender(renderPinned(withoutAmount, onChange));
    rerender(renderPinned(allColumns, onChange));

    // уведомление было только про исчезновение, возврат колонки ничего не меняет
    expect(onChange).toHaveBeenCalledTimes(1);
    const amountHeader = screen.getByRole('columnheader', { name: 'Amount' });
    expect(amountHeader.className).not.toMatch(/pinned/i);
  });

  it('действие пользователя уведомляет родителя ровно один раз', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(renderPinned(allColumns, onChange, { left: [], right: [] }));

    await user.click(screen.getByRole('button', { name: 'Pin columns' }));
    await user.click(await screen.findByRole('button', { name: 'Pin column Customer left' }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith({ left: ['customer'], right: [] });
  });

  it('в управляемом режиме не уведомляет родителя при смене columns (состоянием владеет родитель)', () => {
    const onChange = vi.fn();
    const controlled = (columns: typeof allColumns) => (
      <DataTableV2
        data={rows}
        rowKey='id'
        columns={columns}
        enableColumnPinning
        pinnedColumns={{ left: ['id'], right: ['amount'] }}
        onPinnedColumnsChange={onChange}
      />
    );
    const { rerender } = render(controlled(allColumns));

    rerender(controlled(withoutAmount));

    expect(onChange).not.toHaveBeenCalled();
  });
});

describe('DataTableV2: нормализация column sizes (неуправляемый режим)', () => {
  const renderSized = (
    columns: typeof allColumns,
    onColumnSizesChange: (state: DataTableV2ColumnSizeState) => void,
    options: { minColumnWidth?: number; maxColumnWidth?: number } = {}
  ) => (
    <DataTableV2
      data={rows}
      rowKey='id'
      columns={columns}
      enableColumnResize
      defaultColumnSizes={{ customer: 200, amount: 300 }}
      minColumnWidth={options.minColumnWidth ?? 100}
      maxColumnWidth={options.maxColumnWidth ?? 400}
      onColumnSizesChange={onColumnSizesChange}
    />
  );

  it('не уведомляет родителя при монтировании с корректными размерами', () => {
    const onChange = vi.fn();
    render(renderSized(allColumns, onChange));

    expect(onChange).not.toHaveBeenCalled();
  });

  it('один раз уведомляет родителя с размерами, зажатыми в новые границы', () => {
    const onChange = vi.fn();
    const { rerender } = render(renderSized(allColumns, onChange));

    rerender(renderSized(allColumns, onChange, { maxColumnWidth: 250 }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith({ customer: 200, amount: 250 });
    expect(screen.getByRole('columnheader', { name: 'Amount' })).toHaveStyle({ width: '250px' });
  });

  it('один раз уведомляет родителя, когда колонка с сохранённым размером исчезла', () => {
    const onChange = vi.fn();
    const { rerender } = render(renderSized(allColumns, onChange));

    rerender(renderSized(withoutAmount, onChange));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith({ customer: 200 });
  });

  it('не возвращает старый размер, когда колонка вернулась (устаревший id сброшен из состояния)', () => {
    const onChange = vi.fn();
    const { rerender } = render(renderSized(allColumns, onChange));

    rerender(renderSized(withoutAmount, onChange));
    rerender(renderSized(allColumns, onChange));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('columnheader', { name: 'Amount' })).not.toHaveStyle({ width: '300px' });
  });

  it('изменение размера пользователем уведомляет родителя ровно один раз за действие', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(renderSized(allColumns, onChange));

    screen.getByRole('button', { name: 'Resize column Customer' }).focus();
    await user.keyboard('{End}');

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenLastCalledWith({ customer: 400, amount: 300 });
  });

  it('в управляемом режиме не уведомляет родителя при смене columns и границ', () => {
    const onChange = vi.fn();
    const controlled = (columns: typeof allColumns, maxColumnWidth: number) => (
      <DataTableV2
        data={rows}
        rowKey='id'
        columns={columns}
        enableColumnResize
        columnSizes={{ customer: 200, amount: 300 }}
        minColumnWidth={100}
        maxColumnWidth={maxColumnWidth}
        onColumnSizesChange={onChange}
      />
    );
    const { rerender } = render(controlled(allColumns, 400));

    rerender(controlled(withoutCustomer, 250));

    expect(onChange).not.toHaveBeenCalled();
  });
});
