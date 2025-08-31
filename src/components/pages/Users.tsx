import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../redux/store";
import { fetchAllUsers, selectUsers, selectUsersError, selectUsersLoading } from "../../redux/slices/userSlice";
import { useEffect } from "react";
import ErrorMessage from "../../ui/ErrorMessage";
import Loading from "../../ui/Loading";

const Users = () => {
  const dispatch = useDispatch<AppDispatch>()
  const users = useSelector(selectUsers)
  const isLoading = useSelector(selectUsersLoading)
  const error = useSelector(selectUsersError)

  useEffect(() => {
    dispatch(fetchAllUsers('https://jsonplaceholder.typicode.com/users'))
  }, [dispatch])

  return (
    <div className="data-container">
      <h1>Customers</h1>
      {isLoading && <Loading />}
      {error && <ErrorMessage message={error} />}
      {!isLoading && !error && !!users.length && (
      <ul className="data-list">
        {users.map((user) => (
          <li key={user.id} className="data-item">
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.phone}</p>
          </li>
        ))}
      </ul>
      )}
    </div>
  );
};

export default Users