import { act, render, screen } from '@testing-library/react';
import { useLayoutEffect, type ComponentType } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DataTable, type DataTableProps } from '../../ui/data-table';
import { DataTableV2 } from '../../ui/data-table-v2';

// ROADMAP D10e: восстановление состояния из localStorage без эффекта и без расхождения при гидратации.

type Row = { id: string; customer: string; status: string };

const rows: Row[] = [
  { id: 'INV-1', customer: 'Acme', status: 'Paid' },
  { id: 'INV-2', customer: 'Globex', status: 'Open' }
];

const columns = [
  { id: 'id', header: 'Invoice', accessor: 'id' as const },
  { id: 'customer', header: 'Customer', accessor: 'customer' as const },
  { id: 'status', header: 'Status', accessor: 'status' as const }
];

const allVisible = ['id', 'customer', 'status'];
const storedVisible = ['id', 'customer'];

const implementations: Array<[string, ComponentType<DataTableProps<Row>>]> = [
  ['DataTable', DataTable as ComponentType<DataTableProps<Row>>],
  ['DataTableV2', DataTableV2 as ComponentType<DataTableProps<Row>>]
];

describe.each(implementations)('%s: восстановление состояния из localStorage', (_name, Table) => {
  const storageKey = `sloi-ui:test:restore:${_name}`;

  const seedStorage = () => {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({ version: 'v1', page: 1, pageSize: 10, visibleColumnIds: storedVisible })
    );
  };

  const renderTable = () => (
    <Table
      data={rows}
      rowKey='id'
      columns={columns}
      persistStateKey={storageKey}
      columnVisibility={{ defaultVisibleColumnIds: allVisible }}
    />
  );

  beforeEach(() => {
    window.localStorage.removeItem(storageKey);
  });

  afterEach(() => {
    window.localStorage.removeItem(storageKey);
    vi.restoreAllMocks();
  });

  it('применяет сохранённое состояние уже в первом коммите, без кадра со значениями по умолчанию', () => {
    seedStorage();
    const headersAtFirstCommit: string[][] = [];

    // Layout-эффект соседа выполняется в том же коммите, до пассивных эффектов таблицы.
    const Probe = () => {
      useLayoutEffect(() => {
        if (headersAtFirstCommit.length === 0) {
          headersAtFirstCommit.push(
            Array.from(document.querySelectorAll('th')).map((header) => header.textContent ?? '')
          );
        }
      }, []);
      return null;
    };

    render(
      <>
        {renderTable()}
        <Probe />
      </>
    );

    expect(headersAtFirstCommit[0]?.join(' ')).not.toContain('Status');
    expect(screen.queryByRole('columnheader', { name: 'Status' })).not.toBeInTheDocument();
  });

  it('без сохранённого состояния показывает значения по умолчанию и записывает их в хранилище', () => {
    render(renderTable());

    expect(screen.getByRole('columnheader', { name: 'Status' })).toBeInTheDocument();
    const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? '{}') as { visibleColumnIds?: string[] };
    expect(saved.visibleColumnIds).toEqual(allVisible);
  });

  it('игнорирует повреждённое значение и работает с состоянием по умолчанию', () => {
    window.localStorage.setItem(storageKey, '{ not-valid-json');

    render(renderTable());

    expect(screen.getByRole('columnheader', { name: 'Status' })).toBeInTheDocument();
  });

  it('при гидратации не расходится с серверной разметкой и не затирает сохранённое состояние', async () => {
    seedStorage();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    // Сервер не видит localStorage: разметка строится по значениям по умолчанию.
    const container = document.createElement('div');
    document.body.appendChild(container);
    container.innerHTML = renderToString(renderTable());
    expect(container.textContent).toContain('Status');

    await act(async () => {
      hydrateRoot(container, renderTable());
    });

    const mismatchWarnings = consoleError.mock.calls.filter((call) =>
      /hydrat|did not match|mismatch/i.test(String(call[0]))
    );
    expect(mismatchWarnings).toEqual([]);

    // после гидратации применено сохранённое состояние…
    expect(container.textContent).not.toContain('Status');
    // …и значения по умолчанию его не затёрли
    const saved = JSON.parse(window.localStorage.getItem(storageKey) ?? '{}') as { visibleColumnIds?: string[] };
    expect(saved.visibleColumnIds).toEqual(storedVisible);

    container.remove();
  });
});
