import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
    name: 'ui',
    initialState: {
        darkMode: localStorage.getItem('darkMode') === 'true',
        sidebarOpen: false,
    },
    reducers: {
        toggleDarkMode: (state) => {
            state.darkMode = !state.darkMode
            localStorage.setItem('darkMode', state.darkMode)
            if (state.darkMode) {
                document.documentElement.classList.add('dark')
            } else {
                document.documentElement.classList.remove('dark')
            }
        },
        setDarkMode: (state, action) => {
            state.darkMode = action.payload
            localStorage.setItem('darkMode', action.payload)
            if (action.payload) {
                document.documentElement.classList.add('dark')
            } else {
                document.documentElement.classList.remove('dark')
            }
        },
        toggleSidebar: (state) => {
            state.sidebarOpen = !state.sidebarOpen
        },
    },
})

export const { toggleDarkMode, setDarkMode, toggleSidebar } = uiSlice.actions
export default uiSlice.reducer

