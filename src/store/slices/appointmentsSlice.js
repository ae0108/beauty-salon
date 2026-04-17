// src/store/slices/appointmentsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],           // массив всех записей
  userAppointments: [], // записи текущего пользователя (опционально, для удобства)
  loading: false,
  error: null,
};

const appointmentsSlice = createSlice({
  name: 'appointments',
  initialState,
  reducers: {
    // Загрузка всех записей (для админа)
    setAppointments: (state, action) => {
      state.list = action.payload;
      state.loading = false;
      state.error = null;
    },

    // Добавление новой записи
    addAppointment: (state, action) => {
      state.list.push(action.payload);
      // Если это запись текущего пользователя — можно также добавить в userAppointments
      // state.userAppointments.push(action.payload);
    },

    // Обновление существующей записи (статус, время и т.д.)
    updateAppointment: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.list.findIndex(app => app.id === id);
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...updates };
      }
      // Если есть userAppointments — тоже обновить
      // const userIndex = state.userAppointments.findIndex(app => app.id === id);
      // if (userIndex !== -1) {
      //   state.userAppointments[userIndex] = { ...state.userAppointments[userIndex], ...updates };
      // }
    },

    // Удаление записи (редко используется, но на всякий случай)
    deleteAppointment: (state, action) => {
      state.list = state.list.filter(app => app.id !== action.payload);
      // state.userAppointments = state.userAppointments.filter(app => app.id !== action.payload);
    },

    // Специально для пользователя — загрузка только своих записей
    setUserAppointments: (state, action) => {
      state.userAppointments = action.payload;
    },

    // Сброс состояния (например при logout)
    clearAppointments: (state) => {
      state.list = [];
      state.userAppointments = [];
      state.loading = false;
      state.error = null;
    },

    // Состояние загрузки
    setLoading: (state, action) => {
      state.loading = action.payload;
    },

    // Ошибка
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
  },
});

export const {
  setAppointments,
  addAppointment,
  updateAppointment,
  deleteAppointment,
  setUserAppointments,
  clearAppointments,
  setLoading,
  setError,
} = appointmentsSlice.actions;

export default appointmentsSlice.reducer;