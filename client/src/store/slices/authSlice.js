import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../api/axios.js'

export const login = createAsyncThunk('auth/login', async (credentials, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/auth/login', credentials)
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data))
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Login failed')
    }
})

export const register = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
    try {
        const { data } = await api.post('/auth/register', userData)
        localStorage.setItem('token', data.token)
        localStorage.setItem('user', JSON.stringify(data))
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Registration failed')
    }
})

export const getProfile = createAsyncThunk('auth/getProfile', async (_, { rejectWithValue }) => {
    try {
        const { data } = await api.get('/auth/profile')
        return data
    } catch (error) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch profile')
    }
})

const userFromStorage = localStorage.getItem('user')
    ? JSON.parse(localStorage.getItem('user'))
    : null

const authSlice = createSlice({
    name: 'auth',
    initialState: {
        user: userFromStorage,
        isAuthenticated: !!userFromStorage,
        loading: false,
        error: null,
    },
    reducers: {
        logout: (state) => {
            localStorage.removeItem('token')
            localStorage.removeItem('user')
            state.user = null
            state.isAuthenticated = false
            state.error = null
        },
        clearError: (state) => {
            state.error = null
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(login.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
                state.isAuthenticated = true
            })
            .addCase(login.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            .addCase(register.pending, (state) => {
                state.loading = true
                state.error = null
            })
            .addCase(register.fulfilled, (state, action) => {
                state.loading = false
                state.user = action.payload
                state.isAuthenticated = true
            })
            .addCase(register.rejected, (state, action) => {
                state.loading = false
                state.error = action.payload
            })
            .addCase(getProfile.fulfilled, (state, action) => {
                state.user = action.payload
            })
    },
})

export const { logout, clearError } = authSlice.actions
export default authSlice.reducer

