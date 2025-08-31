import type { SelectOptionInterface } from "../types/common"
import type { ProductInterface } from "../types/Product.interface"

export const PRODUCT_CATEGORIES: SelectOptionInterface[] = [
  { 
    value: "Furniture", 
    text: "Furniture" 
  },
  { 
    value: "Lighting", 
    text: "Lighting" 
  },
  { 
    value: "Kitchenware", 
    text: "Kitchenware" 
  },
  { 
    value: "Home Decor", 
    text: "Home Decor" 
  },
  { 
    value: "Bedding", 
    text: "Bedding" 
  }
]

export const INITIAL_PRODUCT: Partial<ProductInterface> = {
  name: 'Industrial Coffee Table',
  description: 'Rustic coffee table with a metal frame and reclaimed wood top for a modern loft look.',
  price: 249.99,
  image: 'https://picsum.photos/640/480?random=table1',
  category: 'Furniture'
}

export const SORT_BY_LIST: SelectOptionInterface[] = [
  { value: '', text: 'Default order' },
  { value: 'price', text: 'Price' },
  { value: 'name', text: 'Name' },
  { value: 'category', text: 'Category' }
]

export const ORDER_LIST: SelectOptionInterface[] = [
  { value: 'asc', text: 'Ascending' },
  { value: 'desc', text: 'Descending' }
]