import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import api from '../../api/api.js';
import { INITIAL_FORM_STATE } from '../../constants/constants.js';
import { handlePending, handleRejected } from '../../helpers/asyncHandler.js';

const CONTACTS_SLICE_NAME = 'contacts';

// export const getContacts = createAsyncThunk(
//   `${CONTACTS_SLICE_NAME}/getContacts`,
//   async (_, { rejectWithValue }) => {
//     try {
//       const { data } = await api.get(`/${CONTACTS_SLICE_NAME}`);
//       return data;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   },
// );
//
// export const addContact = createAsyncThunk(
//   `${CONTACTS_SLICE_NAME}/addContact`,
//   async (contact, { rejectWithValue }) => {
//     try {
//       const { data } = await api.post(`/${CONTACTS_SLICE_NAME}`, contact);
//       return data;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   },
// );
//
// export const deleteContact = createAsyncThunk(
//   `${CONTACTS_SLICE_NAME}/deleteContact`,
//   async (contact, { rejectWithValue }) => {
//     try {
//       await api.delete(`/${CONTACTS_SLICE_NAME}/${contact.id}`);
//       return contact;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   },
// );
//
// export const updateContact = createAsyncThunk(
//   `${CONTACTS_SLICE_NAME}/updateContact`,
//   async (contact, { rejectWithValue }) => {
//     try {
//       const { data } = await api.patch(
//         `/${CONTACTS_SLICE_NAME}/${contact.id}`,
//         contact,
//       );
//       return data;
//     } catch (error) {
//       return rejectWithValue(error.message);
//     }
//   },
// );

const contactsSlice = createSlice({
  name: CONTACTS_SLICE_NAME,
  initialState: {
    // items: [],
    currentContact: INITIAL_FORM_STATE,
    // isLoading: false,
    // error: null,
  },
  reducers: {
    setCurrentContact: (state, { payload }) => {
      state.currentContact = payload;
    },
    resetCurrentContact: (state) => {
      state.currentContact = { ...INITIAL_FORM_STATE };
    },
  },
  // extraReducers: (builder) => {
  //   //get
  //   builder.addCase(getContacts.fulfilled, (state, { payload }) => {
  //     state.items = payload;
  //   });
  //   //create
  //   builder.addCase(addContact.fulfilled, (state, { payload }) => {
  //     state.items.push(payload);
  //     state.currentContact = { ...INITIAL_FORM_STATE };
  //   });
  //   //update
  //   builder.addCase(updateContact.fulfilled, (state, { payload }) => {
  //     state.items = state.items.map((item) =>
  //       item.id === payload.id ? payload : item,
  //     );
  //     state.currentContact = payload;
  //   });
  //   //delete
  //   builder.addCase(deleteContact.fulfilled, (state, { payload }) => {
  //     state.items = state.items.filter((item) => item.id !== payload.id);
  //     if (state.currentContact.id === payload.id) {
  //       state.currentContact = { ...INITIAL_FORM_STATE };
  //     }
  //   });
  //
  //   // Matchers
  //   builder.addMatcher(
  //     ({ type }) => type.endsWith('/rejected'),
  //     handleRejected,
  //   );
  //   builder.addMatcher(({ type }) => type.endsWith('/pending'), handlePending);
  //   builder.addMatcher(
  //     ({ type }) => type.endsWith('/fulfilled'),
  //     (state) => {
  //       state.isLoading = false;
  //     },
  //   );
  // },
});

export const { setCurrentContact, resetCurrentContact } = contactsSlice.actions;
export default contactsSlice.reducer;
