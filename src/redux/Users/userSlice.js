import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const BASE_URL = 'https://dummyjson.com/users';

const initialState = {
  users: [],
  loading: false,
  error: null,
};

// ✅ Async Thunk
export const fetchUsers = createAsyncThunk('fetchUsers', async () => {
  const response = await fetch(BASE_URL);
  const data = await response.json();
  return data.users;
});

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default usersSlice.reducer;
