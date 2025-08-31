import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { createUrl } from "../utils/mockapi"
import {
  fetchAllProducts,
  selectProducts,
  selectProductsError,
  selectProductsLoading,
  selectProductsTotalCount,
} from "../redux/slices/productsSlice"
import type { AppDispatch } from "../redux/store"

export const useProductsFetch = (
  page: number,
  name: string,
  sort: string,
  order: string,
  reload: string
) => {
  const dispatch = useDispatch<AppDispatch>()

  const products = useSelector(selectProducts)
  const error = useSelector(selectProductsError)
  const isLoading = useSelector(selectProductsLoading)
  const totalProducts = useSelector(selectProductsTotalCount)

  useEffect(() => {
    const url = createUrl(page, name, sort, order)
    dispatch(fetchAllProducts(url))
  }, [dispatch, page, name, sort, order, reload])

  return { products, error, isLoading, totalProducts }
}