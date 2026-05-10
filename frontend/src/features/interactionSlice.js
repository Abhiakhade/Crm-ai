import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  hcp_name: "",
  interaction_type: "",
  date: "",
  discussion_notes: "",
  product_discussed: "",
  sentiment: "",
  follow_up: "",
};

const interactionSlice = createSlice({
  name: "interaction",
  initialState,
  reducers: {
    updateForm: (state, action) => {
      return { ...state, ...action.payload };
    },
  },
});

export const { updateForm } = interactionSlice.actions;
export default interactionSlice.reducer;