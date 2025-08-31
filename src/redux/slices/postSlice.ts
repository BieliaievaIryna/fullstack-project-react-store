import type { PostInterface } from "../../types/Post.interface"
import type { RootState } from "../store"
import createFetchSlice from "./createFetchSlice"

const initialState = {
  data: [] as PostInterface[],
  totalCount: 0 as number,
  isLoading: false as boolean,
  error: null as string | null 
}

const postSlice = createFetchSlice<PostInterface>('posts', initialState)

export const fetchAllPosts = postSlice.fetchThunk
export const selectPosts = (state: RootState) => state.posts.data
export const selectPostsLoading = (state: RootState) => state.posts.isLoading
export const selectPostsError = (state: RootState) => state.posts.error

export default postSlice.reducer