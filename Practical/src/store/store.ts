import { configureStore } from "@reduxjs/toolkit";
import productReducer from './ProductSlice'
import cartReducer from './CartSlice'
import wishlistReducer from './WishlistSlice'

export const store=configureStore({
    reducer:{
        product:productReducer,
        cart:cartReducer,
        wishlist:wishlistReducer,
    }
});

export type RootState=ReturnType<typeof store.getState>;
export type AppDispatch=typeof store.dispatch;