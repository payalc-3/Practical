import { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";
import { useEffect, useMemo } from "react";
import { RootState } from "./store";

export type cart={
    id:number,
    title:string,
    description:string,
    category:string,
    price:number,
    rating:number,
    images:string[],
    thumbnail:string,
}
export type CartItem=cart & { quantity:number};
type CartState={
    cart:CartItem[],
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
            const existing=state.cart.find(i=>i.id===action.payload.id);
            if(existing) existing.quantity+=1;
            else state.cart.push({...action.payload,quantity:1});
        },
        increment:(state,action:PayloadAction<number>)=>{
            const item=state.cart.find(i=>i.id===action.payload);
            if(item)item.quantity+=1;
        },
        decrement:(state,action:PayloadAction<number>)=>{
            const item=state.cart.find(i=>i.id===action.payload);
            if(!item) return;
            if(item.quantity>1)item.quantity-=1;
            else state.cart=state.cart.filter(i=>i.id!==action.payload);
        },
        removeFromCart:(state,action:PayloadAction<number>)=>{
        state.cart = state.cart.filter(i => i.id !==action.payload);
        },
        clearCart:(state)=>{
            state.cart=[]
        }
    }
})

export const selectedCartCount=(s:RootState)=>
    s.cart.cart.reduce((sum,i)=>sum+i.quantity,0);
export const selectedCartTotal=(s:RootState)=>
    s.cart.cart.reduce((sum,i)=>sum+i.price*i.quantity,0);
export const {addToCart, removeFromCart,clearCart,increment,decrement}=cartSlice.actions
export default cartSlice.reducer
