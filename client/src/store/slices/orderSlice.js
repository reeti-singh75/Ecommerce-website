import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios.js'

export const createOrder = createAsyncThunk('order/createOrder', async (orderData, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/orders', orderData)
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const fetchMyOrders = createAsyncThunk('order/fetchMyOrders', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/orders/my-orders')
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const fetchOrderById = createAsyncThunk('order/fetchOrderById', async (id, { rejectWithValue }) => {
    try {
        const { data } = await api.get(`/orders/${id}`)
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const fetchAllOrders = createAsyncThunk('order/fetchAllOrders', async (params, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/orders/all', { params })
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

export const updateOrderStatus = createAsyncThunk('order/updateStatus', async ({ id, status }, { rejectWithValue }) => {
    try {
        const { data } = await api.put(`/orders/${id}/status`, { status })
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message)
    }
})

const orderSlice = createSlice({
    name: 'order',
    initialState: {
        orders: [],
        order: null,
        allOrders: [],
        loading: false,
        error: null,
        success: false,
    },
    reducers: {
        clearOrderSuccess: (state) => {
            state.success = false
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOrder.pending, (state) => {
                state.loading = true
                state.success = false
            })
            .addCase(createOrder.fulfilled, (state, action) => {
                state.loading = false
                state.order = action.payload
                state.success = true
            })
            .addCase(createOrder.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            .addCase(fetchMyOrders.fulfilled, (state, action) => {
                state.orders = action.payload
            })
            .addCase(fetchOrderById.fulfilled, (state, action) => {
                state.order = action.payload
            })
            .addCase(fetchAllOrders.fulfilled, (state, action) => {
                state.allOrders = action.payload
            })
    },
})

export const { clearOrderSuccess } = orderSlice.actions
export default orderSlice.reducer

