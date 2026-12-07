import { createSlice } from "@reduxjs/toolkit"
import { PayloadAction } from "@reduxjs/toolkit";

export type wishlist={
    id:number,
    title:string,
    description:string,
    category:string,
    price:number,
    rating:number,
    images:string[],
    thumbnail:string,
}

type WishlistState={
    wishlist:wishlist[],
    status:"idle" | "loading" | "failed",
    error:string | null
}

const initialState:WishlistState={
    wishlist:[],
    status:"idle",
    error:null,
}

const wishlistSlice=createSlice({
    name:"wishlist",
    initialState,
    reducers:{
        addToWishlist:(state,action:PayloadAction<wishlist>)=>{
            state.wishlist.push(action.payload);
        },
        removeFromWishlist:(state,action:PayloadAction<wishlist>)=>{
            const {id}=action.payload;
            const updatedList=state.wishlist.filter(item=>item.id!==id);
            state.wishlist=updatedList;
        }
    }
})

export const {addToWishlist,removeFromWishlist}=wishlistSlice.actions;
export default wishlistSlice.reducer;