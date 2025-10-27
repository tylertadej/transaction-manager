import { TransactionsTable } from '@/components/transactions-table'

import DefaultLayout from '@/layouts/default'

import mockdata from '@/mockdata'
import { Transaction } from '@/types'

export default function IndexPage() {
  const columns = [
    { key: 'id', label: 'Id', allowsSorting: true },
    { key: 'date', label: 'Date', allowsSorting: true },
    { key: 'description', label: 'Description', allowsSorting: false },
    { key: 'amount', label: 'Amount', allowsSorting: true },
    { key: 'status', label: 'Status', allowsSorting: false },
  ]

  const rows: Transaction[] = mockdata.map(transaction => ({
    id: transaction.id,
    date: transaction.date,
    description: transaction.description,
    amount: transaction.amount,
    status: transaction.status,
  }))

  return (
    <DefaultLayout>
      <h1 className="mb-4 text-2xl">Transactions</h1>
      <TransactionsTable columns={columns} rows={rows} />

    </DefaultLayout>
  )
}
