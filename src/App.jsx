import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import Productdetails from './pages/Productdetails'
import Checkout from './pages/Checkout'
import Navbar from './Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

function App() {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <Navbar />,
      children: [
        {
          index: true,
          // element: <Home />
           element: <Products />
        },
        {
          path: "",
          // element: <Products />
        },
        {
          path: "cart",
          element: <Cart />
        },
        {
          path: "productdetails",
          // element: <Productdetails />
        },
        {
          path: "checkout",
          // element: <Checkout />
        },
      ]
    },
  ])

  return (
    <RouterProvider router={appRouter} />
  )
}

export default App
