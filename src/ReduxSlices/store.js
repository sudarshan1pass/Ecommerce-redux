import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import productsReducer from './productSlice'
import themeReducer from './themeSlice'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    theme:themeReducer 
  },
})