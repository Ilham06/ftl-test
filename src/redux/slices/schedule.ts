import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

const initialState: MeetingResponseInterface = {
  data: [],
  loading: false,
  error: null,
};

// 🧠 Langsung call API di sini
export const fetchMeetings = createAsyncThunk(
  'meeting/fetchMeetings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('jadwalruangan');

      if (response.data?.status === 'success' && Array.isArray(response.data.data)) {
        return response.data.data as MeetingInterface[];
      }

      return [];
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const scheduleSlice = createSlice({
  name: 'meeting',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMeetings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMeetings.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchMeetings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default scheduleSlice.reducer;
