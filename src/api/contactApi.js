import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import {BASE_URL} from "../constants/constants.js";


export const contactsApi = createApi({
  reducerPath: 'contactsApi',
  baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
  tagTypes: ['Contacts'],
  endpoints: (builder)=> ({
    getContacts: builder.query({
      query: () => '/contacts',
      providesTags: ['Contacts'],
    }),
    addContact: builder.mutation({
      query : (contact) => ({
        url: `/${contact}`,
        method: 'POST',
        body: contact,
      }),
      invalidatesTags: ['Contacts'],
    }),
    updateContact: builder.mutation({
      query : (contact) => ({
        url: `/${contact}`,
          method: 'PATCH',
          body: contact,
      }),
      invalidatesTags: ['Contacts'],
    }),
    deleteContact: builder.mutation({
      query : (contact) => ({
        url: `/${contact}`,
          method: 'DELETE',
      }),
      invalidatesTags: ['Contacts'],
    }),
  })
}

export const {
  useGetContactsQuery,
  useAddContactMutation,
  useUpdateContactMutation,
  useDeleteContactMutation,
} = contactsApi;
