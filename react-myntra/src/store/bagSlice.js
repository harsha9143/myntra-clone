import { createSlice } from "@reduxjs/toolkit";

export const bagSlice = createSlice({
  name: "bag",
  initialState: [],
  reducers: {
    addToBag: (store, action) => {
      if (store.includes(action.payLoad)) {
        return;
      }
      store.push(action.payload);
    },
    removeFromBag: (store, action) => {
      return store.filter((item) => item != action.payload);
    },
  },
});
