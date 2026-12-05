import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import authReducer from "./authSlice";
import diaryReducer from "./diarySlice";
import type { RootState } from "./state";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    diary: diaryReducer,
  },
});

export type { RootState };
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
