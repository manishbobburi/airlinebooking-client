import { createSlice } from "@reduxjs/toolkit";

const storedAuth = localStorage.getItem("auth");

const initialState = storedAuth ? JSON.parse(storedAuth) : {user: null, token: null};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload.user,
            state.token = action.payload.token,
            localStorage.setItem("auth", JSON.stringify(action.payload));
        },        
        logout: (state) => {
            state.user = null,
            state.token = null,
            localStorage.removeItem("auth");
        },
    },
});

export const { loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;