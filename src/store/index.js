import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import servicesReducer from './slices/servicesSlice';
import mastersReducer from './slices/mastersSlice';
import appointmentsReducer from './slices/appointmentsSlice';
import usersReducer from './slices/usersSlice';
import reviewsReducer from './slices/reviewsSlice';
import settingsReducer from './slices/settingsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    services: servicesReducer,
    masters: mastersReducer,
    appointments: appointmentsReducer,
    users: usersReducer,
    reviews: reviewsReducer,
    settings: settingsReducer,
  },
});

export default store;