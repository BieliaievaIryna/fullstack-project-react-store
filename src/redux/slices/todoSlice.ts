import type { TodoInterface } from "../../types/Todo.interface"
import type { RootState } from "../store"
import createFetchSlice from "./createFetchSlice"

const initialState = {
  data: [] as TodoInterface[],
  totalCount: 0 as number,
  isLoading: false as boolean,
  error: null as string | null
}

const todoSlice = createFetchSlice<TodoInterface>('todos', initialState)

export const fetchAllTodos = todoSlice.fetchThunk
export const selectTodos = (state: RootState) => state.todos.data
export const selectTodosLoading = (state: RootState) => state.todos.isLoading
export const selectTodosError = (state: RootState) => state.todos.error

export default todoSlice.reducer