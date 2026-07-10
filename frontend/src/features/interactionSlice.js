import { createSlice } from "@reduxjs/toolkit";

const interactionSlice = createSlice({
  name: "interaction",
  initialState: {
    interactions: [],
    loading: false,
  },
  reducers: {},
});

export default interactionSlice.reducer;
