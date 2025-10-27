import React, { useMemo } from 'react'

import { TransactionsTable } from '@/components/transactions-table'
import { StatusFilter } from '@/components/status-filter'

import DefaultLayout from '@/layouts/default'

import mockdata from '@/mockdata'
import { Transaction } from '@/types'

export default function IndexPage() {
  const [statusFilter, setStatusFilter] = React.useState('')

  const columns = [
    { key: 'id', label: 'Id', allowsSorting: true },
    { key: 'date', label: 'Date', allowsSorting: true },
    { key: 'description', label: 'Description', allowsSorting: false },
    { key: 'amount', label: 'Amount', allowsSorting: true },
    { key: 'status', label: 'Status', allowsSorting: false },
  ]

  const rows = useMemo(
    () =>
      (mockdata as Transaction[]).map(transaction => ({
        id: transaction.id,
        date: transaction.date,
        description: transaction.description,
        // TODO: Would be better to format this in rendering instead of here
        amount: transaction.amount.toFixed(2),
        status: transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1),
      })),
    [mockdata],
  )

  const filteredRows = useMemo(() => {
    if (statusFilter === '') {
      return rows
    }

    return rows.filter(row => row.status.toLowerCase() === statusFilter.toLowerCase())
  }, [rows, statusFilter])

  return (
    <DefaultLayout>
      <h1 className="mb-4 text-2xl">Transactions</h1>
      <StatusFilter setStatusFilter={setStatusFilter} />
      <TransactionsTable columns={columns} rows={filteredRows} />
    </DefaultLayout>
  )
}
