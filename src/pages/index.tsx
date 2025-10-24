import { Table, TableHeader, TableColumn, TableBody, TableRow, TableCell } from '@heroui/table'

import DefaultLayout from '@/layouts/default'

export default function IndexPage() {
  return (
    <DefaultLayout>
      <h1 className="mb-4 text-2xl">Transactions</h1>
      <Table
        aria-label="Example static table"
        shadow="none"
        isStriped
        classNames={{
          base: 'border border-default-200 rounded-large',
        }}
      >
        <TableHeader>
          <TableColumn>Id</TableColumn>
          <TableColumn>Date</TableColumn>
          <TableColumn>Descripition</TableColumn>
          <TableColumn>Amount</TableColumn>
          <TableColumn>Status</TableColumn>
        </TableHeader>
        <TableBody>
          <TableRow key="1">
            <TableCell>1</TableCell>
            <TableCell>2024-10-15</TableCell>
            <TableCell>Grocery Store Purchase</TableCell>
            <TableCell>$45.50</TableCell>
            <TableCell>Completed</TableCell>
          </TableRow>
          <TableRow key="2">
            <TableCell>2</TableCell>
            <TableCell>2024-10-16</TableCell>
            <TableCell>Monthly Subscription</TableCell>
            <TableCell>$12.99</TableCell>
            <TableCell>Pending</TableCell>
          </TableRow>
          <TableRow key="3">
            <TableCell>3</TableCell>
            <TableCell>2024-10-17</TableCell>
            <TableCell>Restaurant Dinner</TableCell>
            <TableCell>$78.25</TableCell>
            <TableCell>Completed</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </DefaultLayout>
  )
}
