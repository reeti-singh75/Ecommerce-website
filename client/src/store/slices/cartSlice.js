import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios.js'

export const fetchCart = createAsyncThunk('cart/fetchCart', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/cart')
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const addToCart = createAsyncThunk('cart/addToCart', async ({ productId, quantity }, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/cart', { productId, quantity })
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const updateCartItem = createAsyncThunk('cart/updateCartItem', async ({ itemId, quantity }, { rejectWithValue }) => {
    try {
        const { data } = await api.put(`/cart/${itemId}`, { quantity })
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const removeFromCart = createAsyncThunk('cart/removeFromCart', async (itemId, { rejectWithValue }) => {
    try {
        const { data } = await api.delete(`/cart/${itemId}`)
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const clearCart = createAsyncThunk('cart/clearCart', async (_, { rejectWithValue }) => {
    try {
        await api.delete('/cart')
        return { items: [] }
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

const getLocalCart = () => {
    const cart = localStorage.getItem('cart')
    return cart ? JSON.parse(cart) : { items: [] }
}

const cartSlice = createSlice({
    name: 'cart',
    initialState: {
        cart: getLocalCart(),
        loading: false,
        error: null,
    },
    reducers: {
        addToLocalCart: (state, action) => {
            const { product, quantity } = action.payload
            const existing = state.cart.items.find(item => item.product._id === product._id)
            if (existing) {
                existing.quantity += quantity
            } else {
                state.cart.items.push({ product, quantity })
            }
            localStorage.setItem('cart', JSON.stringify(state.cart))
        },
        removeFromLocalCart: (state, action) => {
            state.cart.items = state.cart.items.filter(item => item.product._id !== action.payload)
            localStorage.setItem('cart', JSON.stringify(state.cart))
        },
        updateLocalCartItem: (state, action) => {
            const { productId, quantity } = action.payload
            const item = state.cart.items.find(item => item.product._id === productId)
            if (item) {
                item.quantity = quantity
            }
            localStorage.setItem('cart', JSON.stringify(state.cart))
        },
        clearLocalCart: (state) => {
            state.cart = { items: [] }
            localStorage.removeItem('cart')
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchCart.fulfilled, (state, action) => {
                state.cart = action.payload
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.cart = action.payload
            })
            .addCase(updateCartItem.fulfilled, (state, action) => {
                state.cart = action.payload
            })
            .addCase(removeFromCart.fulfilled, (state, action) => {
                state.cart = action.payload
            })
            .addCase(clearCart.fulfilled, (state, action) => {
                state.cart = action.payload
            })
    },
})

export const { addToLocalCart, removeFromLocalCart, updateLocalCartItem, clearLocalCart } = cartSlice.actions
export default cartSlice.reducer

