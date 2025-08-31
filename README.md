React Store & Products Management
=====================================

Цей проєкт демонструє **React-додаток Store** з використанням **Redux Toolkit**, **React Router**, кастомних хуків і CRUD-операцій для продуктів через модальні форми.



Стек технологій
---------------

-   **React 19.1** (функціональні компоненти)

-   **Redux Toolkit** (асинхронні дії через `createAsyncThunk`)

-   **React Router v6** (`createBrowserRouter`)

-   **React Icons** (іконки для кнопок дій)

-   **CSS** (стилізація компонентів)

-   **Axios** (HTTP-запити)

-   **TypeScript** (типізація)

-   **Mock API / JSONPlaceholder / MockAPI** (тестові дані)


Структура проєкту
-----------------
```text
src/
├─ components/
│  ├─ common/          # Layout, Navbar
│  ├─ form/            # InputField, SelectField, ProductForm
│  ├─ modals/          # Modal
│  ├─ pages/           # Home, Users, Products, Posts, Todos
│  └─ products/        # Product, ProductsList, AddProduct, EditProduct, ProductsFilter, Pagination
├─ data/               # Константи: категорії продуктів, сортування, початкові дані
├─ hooks/              # Кастомні хуки: useAdd, useUpdate, useDelete, useProductsFetch
├─ redux/
│  ├─ slices/          # authSlice, userSlice, productsSlice, postSlice, todoSlice, createFetchSlice, createFetchThunk
│  └─ store.ts         # Redux store
├─ router/             # Налаштування маршрутів, RouteConfig, RouterProvider
├─ types/              # Інтерфейси: ProductInterface, UserInterface, PostInterface, TodoInterface, SelectOptionInterface
├─ ui/                 # Loading, ErrorMessage
├─ utils/              # debounce, createUrl, константи API
├─ main.tsx           # Точка входу з ReactDOM та Provider
├─ App.tsx             # RouterProvider`
```


Основні функціональні блоки
---------------------------

### Layout & Navbar

-   **Layout** --- обгортка для сторінок із `Navbar` та `Outlet`.

-   **Navbar** --- меню навігації, відображає маршрути, доступні для користувача. Підтримує авторизацію (`Login / Logout`).

### Сторінки (Pages)

-   **Home** --- Dashboard із картками Users, Products, Posts, Todos. Дані підвантажуються через Redux.

-   **Users / Posts / Todos** --- списки з асинхронним завантаженням через Redux Thunks, індикатор `Loading` і обробка помилок через `ErrorMessage`.

-   **Products** --- сторінка продуктів із:

    -   Фільтрацією та сортуванням (`ProductsFilter`)

    -   Пагінацією (`Pagination`)

    -   Додаванням продуктів (`AddProduct`)

    -   Редагуванням продуктів (`EditProduct`)

    -   Видаленням продуктів (`useDelete`)

### Компоненти форм

-   **InputField / SelectField** --- універсальні компоненти для форм.

-   **ProductForm** --- форма для створення або редагування продукту.

### Модальні вікна

-   **Modal** --- портал для відображення форм `AddProduct` та `EditProduct`.

### Redux & State Management

-   **authSlice** --- стан авторизації (`isLoggedIn`).

-   **userSlice / postSlice / todoSlice / productsSlice** --- асинхронне завантаження даних через `createAsyncThunk`, підтримка Loading/Error.

-   **store** --- централізований Redux store.

### Хуки

-   `useProductsFetch` --- кастомний хук для Products із фільтрацією, сортуванням та пагінацією.

-   `useAdd / useUpdate / useDelete` --- CRUD-операції для продуктів.

### Роутинг

-   Налаштований через **React Router v6**:

    -   `/` → Home

    -   `/products` → Products

    -   `/posts` → Posts

    -   `/users` → Users

    -   `/todos` → Todos

-   `RouteConfig` включає параметри `id`, `path`, `element`, `label`, `showInNavigation`.



Конфігурація та запуск
----------------------

### 1. Клонувати репозиторій

```bash
git clone https://github.com/BieliaievaIryna/fullstack-project-react-store
```

### 2. Встановити залежності
```bash
npm install
```

### 3. Запустити проєкт
```bash
npm run dev
```

## Демо

Розгорнуто на [Vercel](https://fullstack-project-react-store.vercel.app/)


Особливості
-----------

-   Повністю типізований TypeScript-код.

-   Асинхронні дії через Redux Toolkit із підтримкою Loading та Error.

-   CRUD-операції для продуктів із модальними формами.

-   Динамічна фільтрація, сортування та пагінація продуктів.

-   Адаптивна структура компонентів і сторінок.

-   Використання кастомних хуків для спрощення роботи з API.

-   Стилізація через CSS.