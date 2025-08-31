import { useDispatch, useSelector } from "react-redux";
import { fetchAllTodos, selectTodos, selectTodosError, selectTodosLoading } from "../../redux/slices/todoSlice";
import ErrorMessage from "../../ui/ErrorMessage";
import type { AppDispatch } from "../../redux/store";
import { useEffect } from "react";
import Loading from "../../ui/Loading";

const Todos = () => {
  const dispatch = useDispatch<AppDispatch>()
  const todos = useSelector(selectTodos)
  const isLoading = useSelector(selectTodosLoading)
  const error = useSelector(selectTodosError)

  useEffect(() => {
    dispatch(fetchAllTodos('https://jsonplaceholder.typicode.com/todos'))
  }, [dispatch])
  
  return (
    <div className="data-container">
      <h1>Tasks</h1>
      {isLoading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && !!todos.length && (
      <ul className="data-list">
        {todos.map((todo) => (
          <li key={todo.id} className="data-item">
            <h2>{todo.title}</h2>
            <p>{todo.completed ? 'Completed' : 'Not Completed'}</p>
          </li>
        ))}
      </ul>
      )}
    </div>
  );
};

export default Todos