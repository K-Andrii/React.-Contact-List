import { configureStore } from '@reduxjs/toolkit';

import contactsReducer from './slices/contactsSlice.js';

export const store = configureStore({
  reducer: {
    contacts: contactsReducer,
  },
});
