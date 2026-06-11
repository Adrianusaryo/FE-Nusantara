export interface ICartStore {
  table_number: number
  total: number
  name: string
  email: string
  items: ICartItems[]
}

export interface ICartItems {
  id: number
  price: number
  quantity: number
  name: string
}

export interface ICart {
  id: number
  price: number
  food_name: string
  image: string
  food_origin: string
  desc: string
  qty: number
}
