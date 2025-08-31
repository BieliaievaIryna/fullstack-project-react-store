import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../redux/store";
import { fetchAllPosts, selectPosts, selectPostsError, selectPostsLoading } from "../../redux/slices/postSlice";
import { useEffect } from "react";
import ErrorMessage from "../../ui/ErrorMessage";
import Loading from "../../ui/Loading";

const Posts = () => {
  const dispatch = useDispatch<AppDispatch>()
  const posts = useSelector(selectPosts)
  const isLoading = useSelector(selectPostsLoading)
  const error = useSelector(selectPostsError)

  useEffect(() => {
    dispatch(fetchAllPosts('https://jsonplaceholder.typicode.com/posts'))
  }, [dispatch])

  
  return (
    <div className="data-container">
      <h1>Articles</h1>
      {isLoading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && !!posts.length && (
      <ul className="data-list">
        {posts.map((post) => (
          <li key={post.id} className="data-item">
            <h2>{post.title}</h2>
            <p>{post.body}</p>
            <p>{post.userId}</p>
          </li>
        ))}
      </ul>
      )}
    </div>
  );
};

export default Posts