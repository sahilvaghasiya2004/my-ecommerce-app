import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post('https://dummyjson.com/auth/login', credentials);
      const token = response.data.token;
      
      localStorage.setItem('userToken', token); 
      
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message || 'Login failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: localStorage.getItem('userToken') || null,
    user: null,
    loading: false,
    error: null,
    users: [],
    registrationSuccess: false,
  },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
      localStorage.removeItem('userToken');
    },
    registerUser: (state, action) => {
      const newUser = action.payload;
      const isDuplicate = state.users.some(u => u.username === newUser.username);
      if (isDuplicate) {
        state.error = 'User already exists with this username.';
        state.registrationSuccess = false;
      } else {
        state.users.push(newUser); 
        state.registrationSuccess = true;
        state.error = null;
      }
    },
    clearRegistrationStatus: (state) => {
      state.registrationSuccess = false;
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.token = action.payload.token;
        state.user = action.payload; 
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload; 
      });
  },
});

export const { logout, registerUser, clearRegistrationStatus } = authSlice.actions;
export default authSlice.reducer;
