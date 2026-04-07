import { createSlice } from "@reduxjs/toolkit";

const cartFromStorage = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems"))
  : [];

const cartSlice = createSlice({
  name: "cart",
  initialState:cartFromStorage,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.find(
        (i) => i.id === item.id
      );

      if (existingItem) {
        existingItem.quantity = 1; // ✅ quantity badhao
      } else {
        state.push({ ...item, quantity: 1 }); // ✅ new item
      } 
       localStorage.setItem("cartItems", JSON.stringify(state));
    },

    Quantity: (state, action) => {
      const { id, value } = action.payload;
      const item = state.find((i) => i.id === id);
      if (item) {
        item.quantity = value;
      }
    },
    Increase(state,action){
      const id=action.payload;
      const item=state.find((i)=>i.id===id);
      if(item){
        item.quantity+=1;
      }
    },
    Decrease(state,action){
      const id=action.payload;
      const item=state.find((i)=>i.id===id);
      if(item && item.quantity>1){
        item.quantity-=1;
      }
    },
    removeitems(state,action){
      const id=action.payload;
      return state.filter(item=>item.id!==id);
    },
    ClearAll(){
      return[];
    }
    
  },
});

export const { addToCart,Increase,Decrease,removeitems,ClearAll } = cartSlice.actions;
export default cartSlice.reducer; 
