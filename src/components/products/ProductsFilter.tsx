import { MdRefresh } from "react-icons/md"
import SelectField from "../form/SelectField"
import { ORDER_LIST, SORT_BY_LIST } from "../../data/mockData"
import { debounce } from "../../utils/debounce"
import { useRef } from "react"

type ProductsFilterProps = {
  sort: string
  order: string
  onSortChange: (value: string) => void
  onOrderChange: (value: string) => void
  onNameChange: (value: string) => void
  onReset: () => void
}

const ProductsFilter = ({ sort, order, onSortChange, onOrderChange, onNameChange, onReset }: ProductsFilterProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const debouncedOnNameChange = debounce(onNameChange, 1000)

  const reset = () => {
    if (inputRef.current) inputRef.current.value = ""
    onReset()
  }

  return (
    <div className="products-filter">
      <div className="form-group">
        <label className="form-label" htmlFor="filter">Filter</label>
        <input
        className="form-control"
          ref={inputRef}
          id="filter"
          type="text"
          placeholder="Filter products by name..."
          onChange={(e) => debouncedOnNameChange(e.target.value)}
        />
      </div>

      <SelectField
        id="sort"
        value={sort}
        label="Sort by"
        options={SORT_BY_LIST}
        onChangeSelect={(e) => onSortChange(e.target.value)}
      />
      <SelectField
        id="order"
        value={order}
        label="Order"
        options={ORDER_LIST}
        onChangeSelect={(e) => onOrderChange(e.target.value)}
      />

      <button onClick={reset}>
        <MdRefresh />
      </button>
    </div>
  )
}

export default ProductsFilter