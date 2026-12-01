import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/client";


export type products={
    id:number,
    title:string,
    description:string,
    category:string,
    price:number,
    rating:number,
    image:string[],
    thumbnail:string,
}
type Product={
    product:products[],
    status: 'idle' | 'loading' | 'failed';
    error: string | null;
}

const initialState:Product={
    product:[],
    status:'idle',
    error:null,
}
export const fetchProduct=createAsyncThunk<products[],void,{rejectValue:string}>(
    '/fetch/products',async(_,{rejectWithValue})=>{
        try{
            const response=await api.get("/products?limit=20&skip=0");
            return response.data.products;
        }
        catch(error){
            return rejectWithValue("Cannot fetch");
        }
    }
)

const productSlice=createSlice({
    name:"product",
    initialState,
    reducers:{},
    extraReducers:builder=>{
        builder.
         addCase(fetchProduct.pending,(state)=>{
            state.status="loading",
            state.error=null
         })
         .addCase(fetchProduct.fulfilled,(state,action)=>{
            state.product=action.payload,
            state.status="idle"
            state.error=null
         })
         .addCase(fetchProduct.rejected,(state,action)=>{
            state.status="failed",
            state.error="Cannot fetch"
         })
    }
})

export default productSlice.reducer;