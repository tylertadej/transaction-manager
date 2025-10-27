import React, { useEffect } from 'react'

import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  getKeyValue,
} from '@heroui/table'

import { useAsyncList } from '@react-stately/data'

// TODO fix types
export const TransactionsTable = ({  rows, statusFilter }: { rows: any[], statusFilter: string }) => {
  const [isLoading, setIsLoading] = React.useState(true)

  useEffect(() => {
    // This is some of the worst code I've written in a while.
    list.reload()
  }, [statusFilter])

  let list = useAsyncList({
    async load() {
      setIsLoading(false)

      return {
        items: [...rows],
      }
    },
    async sort({ items, sortDescriptor }) {
      return {
        items: items.sort((a, b) => {
          let first = a[sortDescriptor.column]
          let second = b[sortDescriptor.column]
          let cmp = (parseInt(first) || first) < (parseInt(second) || second) ? -1 : 1

          if (sortDescriptor.direction === 'descending') {
            cmp *= -1
          }

          return cmp
        }),
      }
    },
  })

  const columns = [
    { key: 'id', label: 'Id', allowsSorting: true },
    { key: 'date', label: 'Date', allowsSorting: true },
    { key: 'description', label: 'Description', allowsSorting: false },
    { key: 'amount', label: 'Amount', allowsSorting: true },
    { key: 'status', label: 'Status', allowsSorting: false },
  ]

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
        {column => (
          <TableColumn key={column.key} allowsSorting={column.allowsSorting}>
            {column.label}
          </TableColumn>
        )}
      </TableHeader>
      <TableBody isLoading={isLoading} items={list.items} loadingContent={<p>Loading...</p>}>
        {item => (
          <TableRow key={item.id.toString()}>
            {columnKey => <TableCell>{getKeyValue(item, columnKey)}</TableCell>}
          </TableRow>
        )}
      </TableBody>
    </Table>
  )
}
