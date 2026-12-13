import { createApi } from '@reduxjs/toolkit/query/react';
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import {BASE_URL} from "../constants/constants.js";


export const contactsApi = createApi({
  reducerPath: 'contactsApi',
  baseQuery: fetchBaseQuery({baseUrl: BASE_URL}),
  tagTypes: ['Contacts'],
  endpoints(build) {
    getContacts: builder.query({

    }),
    addContact: builder.mutation({

    }),
    updateContact: builder.mutation({

    }),
    deleteContact: builder.mutation({

    }),
})
})
