export type Transaction = {
  id: number
  date: string
  description: string
  amount: number
  status: 'pending' | 'completed' | 'failed'
}
