// src/store/slices/settingsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

// Асинхронный thunk для загрузки настроек (id=1 — единственная запись в db.json)
export const fetchSettings = createAsyncThunk(
  'settings/fetchSettings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/settings/1');
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Ошибка загрузки настроек');
    }
  }
);

// Асинхронный thunk для обновления настроек
export const updateSettings = createAsyncThunk(
  'settings/updateSettings',
  async (settingsData, { rejectWithValue }) => {
    try {
      const response = await api.put('/settings/1', settingsData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || 'Ошибка обновления настроек');
    }
  }
);

const initialState = {
  data: {
    workStart: '09:00',
    workEnd: '20:00',
    slotInterval: 30,           // минут
    blockedDates: [],           // массив строк в формате YYYY-MM-DD
    // можно добавить другие настройки позже: holidays, maxAppointmentsPerDay и т.д.
  },
  loading: false,
  error: null,
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    // Синхронное обновление (на случай, если нужно обновить локально без сервера)
    setSettings: (state, action) => {
      state.data = { ...state.data, ...action.payload };
      state.error = null;
    },

    // Очистка при выходе (опционально)
    clearSettings: (state) => {
      state.data = initialState.data;
      state.loading = false;
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    // fetchSettings
    builder
      .addCase(fetchSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // updateSettings
    builder
      .addCase(updateSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(updateSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSettings, clearSettings } = settingsSlice.actions;

export default settingsSlice.reducer;