import { configureStore } from '@reduxjs/toolkit';

import { contactsApi } from '../api/contactApi.js';

import contactsReducer from './slices/contactsSlice.js';

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
    [contactsApi.reducerPath]: contactsApi.reducer,
  },
  middleware: (getDefaultMiddleware) => {
    getDefaultMiddleware().concat(contactsApi.middleware);
  },
});
