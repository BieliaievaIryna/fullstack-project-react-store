import { useState } from "react"
import { API_ITEMS_PER_PAGE_LIMIT } from "../../utils/mockapi"
import { selectIsLoggedIn } from "../../redux/slices/authSlice"
import { useSelector } from "react-redux"

import ProductsFilter from "../products/ProductsFilter"
import ProductsList from "../products/ProductsList"
import AddProduct from "../products/AddProduct"
import Pagination from "../products/Pagination"
import Loading from "../../ui/Loading"
import { useProductsFetch } from "../../hooks/useProductsFetch"
import ErrorMessage from "../../ui/ErrorMessage"

const Products = () => {
  const [page, setPage] = useState(1)
  const [reload, setReload] = useState("0")
  const [name, setName] = useState("")
  const [sort, setSort] = useState("")
  const [order, setOrder] = useState("asc")

  const { products, error, isLoading, totalProducts } =
    useProductsFetch(page, name, sort, order, reload)

  const isLoggedIn = useSelector(selectIsLoggedIn)
  const totalPages = Math.ceil(totalProducts / API_ITEMS_PER_PAGE_LIMIT)

  const resetFilters = () => {
    setName("")
    setSort("")
    setOrder("asc")
    setPage(1)
  }

  return (
    <div>
      <h1 className="container__title">Our Products</h1>

      <ProductsFilter
        sort={sort}
        order={order}
        onSortChange={setSort}
        onOrderChange={setOrder}
        onNameChange={setName}
        onReset={resetFilters}
      />

      {isLoading && <Loading />}
      <ErrorMessage message={error} />
      {!isLoading && !error && (
        <div className="content">
          <div className="buttons-group">
            {isLoggedIn && <AddProduct />}
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>

          <ProductsList
            products={products}
            onReload={(id) => setReload(id)}
          />
        </div>
      )}
    </div>
  )
}

export default Products