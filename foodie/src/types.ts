export type Cuisine = 'North Indian' | 'South Indian' | 'Chinese' | 'Italian' | 'Mexican' | 'Thai' | 'Japanese' | 'American' | 'Bakery' | 'Cafe'

export interface Dish {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  veg: boolean
  spicyLevel?: 0 | 1 | 2 | 3
}

export interface RestaurantSummary {
  id: string
  name: string
  rating: number
  ratingCount: number
  deliveryTimeMins: number
  costForTwo: number
  cuisines: Cuisine[]
  area: string
  imageUrl: string
  isPro?: boolean
  isDelivery?: boolean
}

export interface RestaurantDetails extends RestaurantSummary {
  about: string
  menu: Dish[]
  address: string
  phone?: string
}

export interface CartItem {
  dishId: string
  restaurantId: string
  quantity: number
}