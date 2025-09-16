import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/user/store/authSlice";

export const store = configureStore({
    reducer:{
        auth: authReducer,
    },
});


