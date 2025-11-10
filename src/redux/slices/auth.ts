import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
import { AuthStateInterface } from '../../interfaces/auth';

const initialState: AuthStateInterface = {
  isLoggedIn: false,
  userEmail: null,
  loading: false,
  error: null,
};

// ✅ Thunk untuk login
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const response = await api.post(
        '/login',
        { email, password },
        { headers: { 'Content-Type': 'application/json' } }
      );

      // response.data = { status: "success", message: "Data available.", ... }
      if (response.data?.status === 'success') {
        return { email };
      } else {
        return rejectWithValue('Login gagal. Periksa email dan password.');
      }
    } catch (err: any) {
      return rejectWithValue('Terjadi kesalahan koneksi ke server.');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.isLoggedIn = false;
      state.userEmail = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.userEmail = action.payload.email;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
