import React from 'react'

import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  getKeyValue,
} from '@heroui/table'

import {useAsyncList} from "@react-stately/data";


// TODO fix types
export const TransactionsTable = ({ columns, rows }: { columns: any[]; rows: any[] }) => {
  const [isLoading, setIsLoading] = React.useState(true);

  let list = useAsyncList({
    async load() {
      // let res = await fetch("https://swapi.py4e.com/api/people/?search", {
      //   signal,
      // });
      // let json = await res.json();

      setIsLoading(false);

      return {
        items: rows,
      };
    },
    async sort({items, sortDescriptor}) {
      return {
        items: items.sort((a, b) => {
          let first = a[sortDescriptor.column];
          let second = b[sortDescriptor.column];
          let cmp = (parseInt(first) || first) < (parseInt(second) || second) ? -1 : 1;

          if (sortDescriptor.direction === "descending") {
            cmp *= -1;
          }

          return cmp;
        }),
      };
    },
  });

  return (
    <Table
      aria-label="Transactions table"
      shadow="none"
      isStriped
      classNames={{
        base: 'border border-default-200 rounded-large',
      }}
      sortDescriptor={list.sortDescriptor}
      onSortChange={list.sort}
    >
      <TableHeader columns={columns}>
        {column => <TableColumn key={column.key} allowsSorting={column.allowsSorting}>{column.label}</TableColumn>}
      </TableHeader>
      <TableBody  isLoading={isLoading}
        items={list.items}
        loadingContent={<p>Loading...</p>}>
        {item => (
          <TableRow key={item.id.toString()}>
            {columnKey => <TableCell>{getKeyValue(item, columnKey)}</TableCell>}
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
