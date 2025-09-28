import { createSlice } from "@reduxjs/toolkit";

export const fetchingSlice = createSlice({
  name: "fetchStatus",
  initialState: { fetchDone: false, currentlyFetching: false },
  reducers: {
    markFetchDone: (state) => {
      state.fetchDone = true;
    },
    markFetchStarted: (state) => {
      state.currentlyFetching = true;
    },
    markFetchFinished: (state) => {
      state.currentlyFetching = false;
    },
  },
});
