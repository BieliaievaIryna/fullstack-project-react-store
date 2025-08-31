import type { ProductInterface } from "../../types/Product.interface"
import Product from "./Product"

type ProductsListProps = {
  products: ProductInterface[]
  onReload: (id: string) => void
}

const ProductsList = ({ products, onReload }: ProductsListProps) => {
  if (!products.length) {
    return <p className="products-empty">No products found</p>
  }

  return (
    <ul className="products-list">
      {products.map((product) => (
        <Product
          key={product.id}
          product={product}
          reload={() => onReload(product.id.toString())}
        />
      ))}
    </ul>
  )
}

export default ProductsList