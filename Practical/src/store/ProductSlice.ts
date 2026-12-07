import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../api/client";


export type products={
    id:number,
    title:string,
    description:string,
    category:string,
    price:number,
    rating:number,
    images:string[],
    thumbnail:string,
}
type Product={
    product:products[],
    status: 'idle' | 'loading' | 'failed';
    error: string | null;
    searchResults:products[];
    searchStatus:"idle" | "loading" | "failed";
}

const initialState:Product={
    product:[],
    status:'idle',
    error:null,
    searchResults:[],
    searchStatus:"idle",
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

export const fetchProductById=createAsyncThunk<products,number,{rejectValue:string}>(
    '/fetch/product',async(id,{rejectWithValue})=>{
        try{
            const response=await api.get(`/products/${id}`);
            return response.data;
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
            state.status="loading";
            state.error=null;
         })
         .addCase(fetchProduct.fulfilled,(state,action)=>{
            state.product=action.payload;
            state.status="idle";
            state.error=null;
         })
         .addCase(fetchProduct.rejected,(state,action)=>{
            state.status="failed";
            state.error="Cannot fetch";
         })

         //product/id
         .addCase(fetchProductById.pending,(state)=>{
            state.status="loading";
            state.error=null;
         })
         .addCase(fetchProductById.fulfilled,(state,action)=>{
            state.status="idle";
            const index=state.product.findIndex(item=>item.id===action.payload.id);
            if(index!==-1){
                state.product[index]=action.payload;
            }
         })
         .addCase(fetchProductById.rejected,(state)=>{
            state.status="failed";
            state.error="Cannot fetch";
         })
    }
})

export default productSlice.reducer;