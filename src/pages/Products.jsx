import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { setProducts } from "../ReduxSlices/productSlice";
import { addToCart } from "../ReduxSlices/cartSlice";
import toast from "react-hot-toast";


const Product = () => {



  const dispatch = useDispatch();
  const products = useSelector((state) => state.products);

  const isDark = useSelector((state) => state.theme.isDark)

  console.log(products);

  const handle = (item) => {
    dispatch(addToCart(item)); // ✅ cart slice
    console.log(dispatch(addToCart(item)));
    toast.success("Added to cart");
  };




  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://api.escuelajs.co/api/v1/products"
        )
        const data = await response.json()
        dispatch(setProducts(data))
      } catch (error) {
        console.log("Error fetching products:", error)
      }
    }
    fetchData()
  }, [dispatch])

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800">
        Latest Products
      </h1> 


      <div 
        className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4
  ${isDark ? " text-white" : " text-black"}`}
      >  
        {products.slice(0, 48).map((item) => (
          <div
            key={item.id} 
            className={`rounded-xl overflow-hidden transition-all duration-300
      ${isDark
                ? "bg-gray-800 shadow-lg shadow-black/40 hover:shadow-black/70"
                : "bg-white shadow-md hover:shadow-xl"
              }`}
          >
            {/* Image */}
            <div
              className={`h-48 flex items-center justify-center
        ${isDark ? "bg-gray-700" : "bg-gray-100"}`}
            >
              <img
                src={item.images[0]}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="p-4">
              <h2
                className={`text-lg font-semibold truncate
          ${isDark ? "text-gray-100" : "text-gray-800"}`}
              >
                {item.title}
              </h2>

              <p
                className={`mt-2 font-bold
          ${isDark ? "text-indigo-400" : "text-indigo-600"}`}
              >
                $ {item.price}
              </p>

              <button
                onClick={() => handle(item)}
                className={`mt-4 w-full py-2 rounded-lg font-medium transition
          ${isDark
                    ? "bg-indigo-500 hover:bg-indigo-600 text-white"
                    : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>


    </div>

  )
}

export default Product
