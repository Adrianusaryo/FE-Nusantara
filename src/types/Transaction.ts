export interface ITransactionDetail {
  transaction_id: string
  menu_id: number
  quantity: number
  price: number
  total_price: number
  menu?: {
    food_name: string
    price: number
    image: string
    description: string
    food_origin?: {
      region: string
    }
  }
}

export interface ITransaction {
  id: number
  table_number: number
  order_date: string
  order_time: string
  status: string
  total: number
  transaction_id: string
  notes?: string
  transaction_details: ITransactionDetail[]
}
