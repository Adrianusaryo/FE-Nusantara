export interface IFoodOrigin {
  id: number
  region: string
  slug: string
  description: string
}

export interface IMenu {
  id: number
  food_name: string
  price: number
  image: string
  description: string
  region: string
}
