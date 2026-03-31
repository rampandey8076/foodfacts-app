import { configureStore } from "@reduxjs/toolkit";
import savedReducer from "./savedSlice";

export const store = configureStore({
  reducer: {
    saved: savedReducer,
  },
});

store.subscribe(() => {
  try {
    const data = store.getState().saved.items;
    localStorage.setItem(
      "foodfacts-saved",
      JSON.stringify(data)
    );
  } catch {}
});