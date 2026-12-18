import {createSlice} from "@reduxjs/toolkit"
const initialState= {cartItems:[], itemQuantity:0};

const cartSlice=createSlice({
        name: "cart",
        initialState,

        reducers:{
            // action.payload is the item: {name, desc, emoji}
            addToCart:(state,action)=>{
                state.cartItems.push(action.payload);
                state.itemQuantity = state.cartItems.length;
            },
            // action.payload is the item to remove; matched by name
            removeFromCart:(state,action)=>{
                state.cartItems = state.cartItems.filter((item) => item.name !== action.payload.name);
                state.itemQuantity = state.cartItems.length;
            },
            emptyCart:(state)=>{
                state.cartItems=[];
                state.itemQuantity =0;
            }
        }
    })


export default cartSlice.reducer;

export const {addToCart,removeFromCart, emptyCart} = cartSlice.actions;