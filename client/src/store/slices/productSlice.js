import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios.js'

export const fetchProducts = createAsyncThunk('product/fetchProducts', async (params, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/products', { params })
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const fetchProductById = createAsyncThunk('product/fetchProductById', async (id, { rejectWithValue }) => {
    try {
        const { data } = await api.get(`/products/${id}`)
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const fetchFeaturedProducts = createAsyncThunk('product/fetchFeatured', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/products/featured')
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const fetchCategories = createAsyncThunk('product/fetchCategories', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/products/categories')
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

const productSlice = createSlice({
    name: 'product',
    initialState: {
        products: [],
        product: null,
        featured: [],
        categories: [],
        pagination: { page: 1, pages: 1, total: 0 },
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.loading = false
                state.products = action.payload.products
                state.pagination = { page: action.payload.page, pages: action.payload.pages, total: action.payload.total }
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            .addCase(fetchProductById.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchProductById.fulfilled, (state, action) => {
                state.loading = false
                state.product = action.payload
            })
            .addCase(fetchProductById.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
                state.featured = action.payload
            })
            .addCase(fetchCategories.fulfilled, (state, action) => {
                state.categories = action.payload
            })
    },
})

export default productSlice.reducer

