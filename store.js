import { configureStore, createSlice } from '@reduxjs/toolkit';

const inputSlice = createSlice({
  name: 'input',
  initialState: { value: '' },
  reducers: {
    setValue: (state, action) => {
      state.value = action.payload;
    }
  }
});

export const { setValue } = inputSlice.actions;

const store = configureStore({
  reducer: {
    input: inputSlice.reducer
  }
});

export default store;
