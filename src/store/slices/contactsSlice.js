import { createSlice } from '@reduxjs/toolkit';

import { INITIAL_FORM_STATE } from '../../constants/constants.js';
import { CONTACTS_SLICE_NAME } from '../../constants/constants.js';

const contactsSlice = createSlice({
  name: CONTACTS_SLICE_NAME,
  initialState: {
    currentContact: INITIAL_FORM_STATE,
  },
  reducers: {
    setCurrentContact: (state, { payload }) => {
      state.currentContact = payload;
    },
    resetCurrentContact: (state) => {
      state.currentContact = { ...INITIAL_FORM_STATE };
    },
  },
});

export const { setCurrentContact, resetCurrentContact } = contactsSlice.actions;
export default contactsSlice.reducer;
