import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { DataTable } from './data-table';

type Row = { id: string; name: string };

const columns = [{ id: 'name', header: 'Name', accessor: 'name' as const }];
const first: Row[] = [{ id: '1', name: 'Anna' }];
const second: Row[] = [{ id: '2', name: 'Boris' }];

describe('DataTable: выбор в server-режиме', () => {
  it('сохраняет выбор и строки при переходе между страницами', async () => {
    const user = userEvent.setup();
    const onSelectedKeysChange = vi.fn();
    const table = (data: Row[], page: number) => (
      <DataTable<Row>
        data={data}
        columns={columns}
        rowKey='id'
        processingMode='server'
        totalItems={2}
        page={page}
        pageSize={1}
        rowSelection={{ onSelectedKeysChange }}
      />
    );
    const { rerender } = render(table(first, 1));
    const rowCheckbox = () => screen.getAllByRole('checkbox')[1];

    await user.click(rowCheckbox());
    rerender(table(second, 2));
    await user.click(rowCheckbox());

    expect(onSelectedKeysChange).toHaveBeenLastCalledWith(['1', '2'], [first[0], second[0]]);
    rerender(table(first, 1));
    expect(rowCheckbox()).toBeChecked();
  });
});

describe('DataTable: клавиатура в кликабельной строке', () => {
  it('Enter и Space на кнопке в строке нажимают кнопку, а не строку', async () => {
    const user = userEvent.setup();
    const onRowClick = vi.fn();
    const onEdit = vi.fn();
    render(
      <DataTable<Row>
        data={first}
        rowKey='id'
        onRowClick={onRowClick}
        columns={[
          {
            id: 'actions',
            header: 'Actions',
            accessor: 'name',
            cell: () => (
              <button
                type='button'
                onClick={(event) => {
                  event.stopPropagation();
                  onEdit();
                }}
              >
                Edit
              </button>
            )
          }
        ]}
      />
    );

    screen.getByRole('button', { name: 'Edit' }).focus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');

    expect(onEdit).toHaveBeenCalledTimes(2);
    expect(onRowClick).not.toHaveBeenCalled();
  });
});
