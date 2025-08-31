import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { fetchAllUsers, selectUsers } from '../../redux/slices/userSlice';
import { fetchAllProducts, selectProducts } from '../../redux/slices/productsSlice';
import { fetchAllPosts, selectPosts } from '../../redux/slices/postSlice';
import { fetchAllTodos, selectTodos } from '../../redux/slices/todoSlice';
import type { AppDispatch } from '../../redux/store';

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const users = useSelector(selectUsers);
  const products = useSelector(selectProducts);
  const posts = useSelector(selectPosts);
  const todos = useSelector(selectTodos);

  useEffect(() => {
    dispatch(fetchAllUsers('https://jsonplaceholder.typicode.com/users'));
    dispatch(fetchAllProducts('https://68b32c5cc28940c9e69e57c4.mockapi.io/api/v1/products'));
    dispatch(fetchAllPosts('https://jsonplaceholder.typicode.com/posts'));
    dispatch(fetchAllTodos('https://jsonplaceholder.typicode.com/todos'));
  }, [dispatch]);

  const cards = [
    { title: 'Users', count: users.length, route: '/users' },
    { title: 'Products', count: products.length, route: '/products' },
    { title: 'Posts', count: posts.length, route: '/posts' },
    { title: 'Todos', count: todos.length, route: '/todos' },
  ];

  return (
    <div className="home-container">
      <h1 className="home__title">Dashboard</h1>
      <div className="home__cards">
        {cards.map((card) => (
          <div
            key={card.title}
            className={`home__card home__card--${card.title.toLowerCase()}`}
            onClick={() => navigate(card.route)}
          >
            <h2 className="home__card-title">{card.title}</h2>
            <p className="home__card-count">{card.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home
