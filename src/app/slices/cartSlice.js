import { createSlice } from '@reduxjs/toolkit'

const loadCart = () => {
    try {
        const raw = localStorage.getItem('cart')
        const parsed = raw ? JSON.parse(raw) : []
        return Array.isArray(parsed) ? parsed : []
    } catch {
        return []
    }
}

const initialState = {
    cart: loadCart(),
}

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        setCart: (state, action) => {
            state.cart = action.payload
        },
        addToCart: (state, action) => {
            const incoming = action.payload
            const existing = state.cart.find((item) => item.id == incoming.id)
            if (existing) {
                existing.quantity += 1
            } else {
                state.cart = [...state.cart, { ...incoming, quantity: 1 }]
            }

        },
        removeFromCart: (state, action) => {
            state.cart = state.cart.filter(item => item.id !== action.payload);
        },
        incrementQuantity: (state, action) => {
            const item = state.cart.find(item => item.id == action.payload);
            if (item) {
                item.quantity += 1;
            }
        },
        decrementQuantity: (state, action) => {
            const item = state.cart.find(item => item.id == action.payload);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        }
    },
})

export const { setCart, addToCart, removeFromCart, incrementQuantity, decrementQuantity } = cartSlice.actions

export default cartSlice.reducer
