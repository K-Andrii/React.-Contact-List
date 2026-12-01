import { createSlice } from '@reduxjs/toolkit';

import { INITIAL_FORM_STATE } from '../../constants/constants.js';

const contactsSlice = createSlice({
  name: 'contacts',
  initialState: {
    items: [],
    currentContact: INITIAL_FORM_STATE,
  },
  reducers: {
    setContacts: (state, action) => {
      state.items = action.payload;
    },
    addContact: (state, action) => {
      state.items.push(action.payload);
    },
    deleteContact: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      if (state.currentContact.id === action.payload) {
        state.currentContact = INITIAL_FORM_STATE;
      }
    },
    updateContact: (state, action) => {
      state.items = state.items.map((item) =>
        item.id === action.payload.id ? action.payload : item,
      );
    },
    setCurrentContact: (state, action) => {
      state.currentContact = action.payload;
    },
    resetCurrentContact: (state) => {
      state.currentContact = INITIAL_FORM_STATE;
    },
  },
});

// prettier-ignore
export const {
  setContacts,
  addContact,
  deleteContact,
  updateContact,
  setCurrentContact,
  resetCurrentContact,
} = contactsSlice.actions;
export default contactsSlice.reducer;
