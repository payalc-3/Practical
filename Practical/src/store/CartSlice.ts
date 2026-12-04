import { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { useEffect, useMemo } from "react";

export type cart={
    id:number,
    title:string,
    description:string,
    category:string,
    price:number,
    rating:number,
    image:string[],
    thumbnail:string,
}
type CartState={
    cart:cart[],
    status: 'idle' | 'loading' | 'failed';
    error: string | null;
}

const initialState:CartState={
    cart:[],
    status:'idle',
    error:null,
}

const cartSlice=createSlice({
    name:"cart",
    initialState,
    reducers:{
        addToCart:(state,action: PayloadAction<cart>)=>{
            state.cart.push(action.payload);
        },
        removeFromCart:(state,action:PayloadAction<cart>)=>{
            const {id} = action.payload;
            const updatedList =   state.cart.filter(item => item.id !==id);
        state.cart = updatedList;
        },
        clearCart:(state)=>{
            state.cart=[]
        }
    }
})

export const {addToCart, removeFromCart,clearCart}=cartSlice.actions
export default cartSlice.reducer
