import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Increase, Decrease, removeitems, ClearAll } from "../ReduxSlices/cartSlice";
import toast from "react-hot-toast";


const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart || []);

  const isDark = useSelector((state) => state.theme.isDark)


  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    1
  );

  const increase = (id) => {
    dispatch(Increase(id));

  }
  const decrease = (id) => {

    dispatch(Decrease(id));
  }
  const Remove = (id) => {
    dispatch(removeitems(id));
    toast.success("Removed from items cart");
  }
  const clearAll = () => {
    dispatch(ClearAll());
    toast.success("All Items Removed from cart");
  }

  return (
    <div
      className={`max-w-6xl mx-auto px-4 py-10
  ${isDark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"}`}
    >
      <h1
        className={`text-3xl font-bold mb-8
    ${isDark ? "text-gray-100" : "text-gray-800"}`}
      >
        Shopping Cart
      </h1>


      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-lg">
          Your cart is empty 🛒
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* LEFT SIDE – CART ITEMS */}
          <div className={`md:col-span-2 space-y-6 ${isDark ? "bg-gray-800" : "bg-white"} rounded-lg shadow p-4`}>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className={`flex gap-4 ${isDark ? "bg-gray-700" : "bg-white"} rounded-lg shadow p-4`}
              >
                {/* <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="w-28 h-28 object-cover rounded"
                /> */}

                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  className="w-28 h-28 object-cover rounded-lg border
  border-gray-200 dark:border-transparent"
                />


                <div className="flex-1">
                  <h2 className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-800"}`}>
                    {item.title}
                  </h2>

                  <p className={`text-lg font-semibold ${isDark ? "text-white" : "text-gray-800"}`}>
                    Price: ${item.price}
                  </p>

                  <p className={`text-md font-semibold ${isDark ? "text-white" : "text-gray-800"}`}>
                    Quantity: {item.quantity}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => increase(item.id)}
                    className={`px-3 py-1 rounded-md font-bold transition
    ${isDark
                        ? "bg-gray-600 hover:bg-gray-500 text-white"
                        : "bg-gray-200 hover:bg-gray-300 text-black"
                      }`}
                  >
                    +
                  </button>

                  <span className="font-semibold">{item.quantity}</span>

                  <button
                    onClick={() => decrease(item.id)}
                    className={`px-3 py-1 rounded-md font-bold transition
    ${isDark
                        ? "bg-gray-600 hover:bg-gray-500 text-white"
                        : "bg-gray-200 hover:bg-gray-300 text-black"
                      }`}
                  >
                    -
                  </button>
                </div>

                <p className={`font-bold ${isDark ? "text-indigo-400" : "text-indigo-600"}`}>
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => Remove(item.id)}
                  className="text-red-500 hover:text-red-600 font-medium transition"
                >
                  Remove
                </button>

              </div>
            ))}
          </div>

          {/* RIGHT SIDE – SUMMARY */}
          <div
            className={`rounded-xl p-6 h-fit
  ${isDark ? "bg-gray-800 shadow shadow-black/40" : "bg-white shadow"}`}
          >

            <h2 className="text-xl font-semibold mb-4">
              Order Summary
            </h2>

            <div className={`flex justify-between mb-2 ${isDark ? "text-gray-300" : "text-gray-600"}`}>
              <span>Total Items</span>
              <span>{cartItems.length}</span>
            </div>

            <div className="flex justify-between mb-4 font-bold">
              <span>Total Price</span>
              <span className={isDark ? "text-indigo-400" : "text-indigo-600"}>
                ${totalPrice.toFixed(2)}
              </span>
            </div>


            <button
              className={`w-full mb-4 py-3 rounded-lg font-semibold transition
  ${isDark
                  ? "bg-indigo-500 hover:bg-indigo-600 text-white"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
                }`}
            >
              Proceed to Checkout
            </button>

            <button
              onClick={clearAll}
              className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg font-semibold transition"
            >
              Clear All
            </button>

          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
