import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Table } from './Table';
import type { Column } from './types';

type Row = { name: string };
const columns: Column<Row>[] = [{ key: 'name', dataIndex: 'name', title: 'Name' }];

describe('Table filtering and pagination', () => {
  const rows = [
    { name: 'Ocean Alpha' },
    { name: 'Forest Beta' },
    { name: 'OCEAN Gamma' },
  ];

  it('filters without regard to case', () => {
    const markup = renderToStaticMarkup(
      <Table columns={columns} data={rows} filterConfig={{ key: 'name', value: 'oCeAn' }} />,
    );
    expect(markup).toContain('Ocean Alpha');
    expect(markup).toContain('OCEAN Gamma');
    expect(markup).not.toContain('Forest Beta');
  });

  it('applies the filter before slicing the requested page', () => {
    const markup = renderToStaticMarkup(
      <Table columns={columns} data={rows}
        filterConfig={{ key: 'name', value: 'ocean' }}
        paginationConfig={{ current: 2, pageSize: 1, total: 2 }} />,
    );
    expect(markup).toContain('OCEAN Gamma');
    expect(markup).not.toContain('Ocean Alpha');
    expect(markup).not.toContain('Forest Beta');
    expect(rows.map(row => row.name)).toEqual(['Ocean Alpha', 'Forest Beta', 'OCEAN Gamma']);
  });

  it('does not render rows when no values match', () => {
    const markup = renderToStaticMarkup(
      <Table columns={columns} data={rows} filterConfig={{ key: 'name', value: 'desert' }} />,
    );
    for (const row of rows) expect(markup).not.toContain(row.name);
  });
});
