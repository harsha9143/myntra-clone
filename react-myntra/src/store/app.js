import { configureStore } from "@reduxjs/toolkit";
import { itemSlice } from "./itemSlice";
import { fetchingSlice } from "./fetchingSlice";
import { bagSlice } from "./bagSlice";

export const myntraStore = configureStore({
  reducer: {
    items: itemSlice.reducer,
    fetchStatus: fetchingSlice.reducer,
    bag: bagSlice.reducer,
  },
});

export const itemAction = itemSlice.actions;
export const fetchAction = fetchingSlice.actions;
export const bagActions = bagSlice.actions;
