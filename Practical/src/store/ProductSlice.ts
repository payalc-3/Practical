import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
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
    lastSearchId: string | null;
    categories:string[];
    selectedCategory:string;
    lastProductId:string|null;
    selectedProduct:products|null;
    detailStatus:"idle" | "loading" | "failed";
}

const initialState:Product={
    product:[],
    status:'idle',
    error:null,
    searchResults:[],
    searchStatus:"idle",
    lastSearchId:null,
    categories:[],
    selectedCategory:"all",
    lastProductId:null,
    selectedProduct:null,
    detailStatus:"idle",
}
export const fetchProduct=createAsyncThunk<products[],string,{rejectValue:string}>(
    '/fetch/products',async(category,{rejectWithValue})=>{
        try{
            const url=category==="all"?"/products":`/products/category/${category}`;
            const response=await api.get(url,{
                params:{limit:20,skip:0},
            });
            return response.data.products;
        }
        catch(error){
            return rejectWithValue("Cannot fetch");
        }
    }
)

export const fetchCategories=createAsyncThunk<string[],void,{rejectValue:string}>(
    '/fetch/categories',async(_,{rejectWithValue})=>{
        try{
            const response=await api.get("/products/category-list");
            return response.data;
        }
        catch(error){
            return rejectWithValue("Cannot fetch categories");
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

export const searchProducts=createAsyncThunk<products[],string,{rejectValue:string}>(
    '/search/products',
    async (query, {rejectWithValue})=>{
        try{
            const response= await api.get('products/search',{
                params:{q:query},
            });
            return response.data.products;
        }
        catch(error){
            return rejectWithValue("Cannot search");
        }
    }
)

const productSlice=createSlice({
    name:"product",
    initialState,
    reducers:{
        clearSearch:(state)=>{
            state.searchResults=[];
            state.searchStatus="idle";
            state.lastSearchId=null;
        },
        setCategory:(state,action:PayloadAction<string>)=>{
            state.selectedCategory=action.payload;
        }
    },
    extraReducers:builder=>{
        builder.
         addCase(fetchProduct.pending,(state,action)=>{
            state.status="loading";
            state.error=null;
            state.lastProductId=action.meta.requestId;
         })
         .addCase(fetchProduct.fulfilled,(state,action)=>{
            if(action.meta.requestId!==state.lastProductId)return;
            state.product=action.payload;
            state.status="idle";
         })
         .addCase(fetchProduct.rejected,(state,action)=>{
            if(action.meta.requestId!==state.lastProductId)return;
            state.status="failed";
            state.error="Cannot fetch";
         })

         //product/id
         .addCase(fetchProductById.pending,(state)=>{
            state.detailStatus="loading";
         })
         .addCase(fetchProductById.fulfilled,(state,action)=>{
            state.detailStatus="idle";
            state.selectedProduct=action.payload;
         })
         .addCase(fetchProductById.rejected,(state)=>{
            state.detailStatus="failed";
         })

         .addCase(searchProducts.pending,(state,action)=>{
            state.searchStatus="loading";
            state.lastSearchId=action.meta.requestId;
         })
         .addCase(searchProducts.fulfilled,(state,action)=>{
            if(action.meta.requestId!==state.lastSearchId)return;
            state.searchStatus="idle";
            state.searchResults=action.payload;
         })
         .addCase(searchProducts.rejected,(state,action)=>{
            if(action.meta.requestId!==state.lastSearchId)return;
            state.searchStatus="failed";
         })

         .addCase(fetchCategories.fulfilled,(state,action)=>{
            state.categories=action.payload;
         })
    }
})


export const {clearSearch,setCategory}=productSlice.actions;
export default productSlice.reducer;