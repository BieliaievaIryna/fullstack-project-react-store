import Home from "../components/pages/Home"
import Posts from "../components/pages/Posts"
import Products from "../components/pages/Products"
import Todos from "../components/pages/Todos"
import Users from "../components/pages/Users"
import type { ReactElement } from "react"

export interface RouteConfig {
  id: string
  path: string
  element: ReactElement
  label?: string
  showInNavigation?: boolean
}

export const routesConfig: RouteConfig[] = [
  {
    id: 'home',
    path: '/',
    element: <Home />,
    label: 'Home',
    showInNavigation: true
  },
  {
    id: 'products',
    path: '/products',
    element: <Products />,
    label: 'Products',
    showInNavigation: true
  },
  {
    id: 'posts',
    path: '/posts',
    element: <Posts />,
    label: 'Articles',
    showInNavigation: true
  }, 
  {
    id: 'users',
    path: '/users',
    element: <Users />,
    label: 'Customers',
    showInNavigation: true
  },
  {
    id: 'todos',
    path: '/todos',
    element: <Todos />,
    label: 'Tasks',
    showInNavigation: true
  },
]

export const navigationRoutes = routesConfig.filter(route => route.showInNavigation)