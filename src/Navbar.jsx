import React, { useEffect } from "react"
import { Link, Outlet } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { addToCart } from "./ReduxSlices/cartSlice"
import { toggleTheme } from "./ReduxSlices/themeSlice"


const Navbar = () => {
  const links = [
    // { path: "/", label: "Home" },
    { path: "/", label: "Products" },
    // { path: "/cart", label: "Cart" },
    // { path: "/checkout", label: "Checkout" },
    // { path: "/productdetails", label: "Product Details" }
  ]

  const countcart = useSelector((state) => state.cart.length)

  const dispatch = useDispatch();

  const isDark = useSelector((state) => state.theme.isDark)


  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])


  return (
    <>
      {/* Navbar */}
      <nav className={`w-full bg-white  shadow-md ${isDark ? "text-white dark:bg-gray-900" : "text-gray-700"} sticky top-0 z-50`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16"> 

            {/* Logo */}
            <Link
              to="/"
              className="text-2xl font-bold text-indigo-600"
            >
              ShopEase
            </Link>

            {/* Links */}
            <div className="hidden md:flex   items-center gap-6">
              {links.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className={`font-medium  hover:text-indigo-600 transition ${isDark ? "text-white" : "text-gray-700"}`}
                >
                 
                  {item.label}
                </Link>
              ))}

              {/* Cart Button */}
              <Link
                to="/cart"
                // onchange={()=>addToCart()}
                onClick={() => dispatch(addToCart())}
                className="relative bg-indigo-600 text-white px-4 py-1.5 rounded-md hover:bg-indigo-700 transition"
              >
                Cart
                <span className="absolute -top-2 -right-2 bg-red-500 text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {countcart}
                </span>
              </Link>
              <div>
                <button
                  onClick={() => dispatch(toggleTheme())}
                  className="bg-gray-200 dark:bg-gray-700 dark:text-white px-3 py-1 rounded-md"
                >
                  {isDark ? "Dark Mode":"Light Mode"  } 
                </button>


              </div>  
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content */}
      <Outlet />
    </>
  )
}

export default Navbar
