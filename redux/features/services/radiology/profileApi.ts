

import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
   
    createRadiology: builder.mutation({
      query: (formData) => ({
        url: "radiology/create-profile",
        method: "POST",
        body: formData,
        credentials: "include",
        // formData:true,
      }),
    }),

   
  }),
});

export const {useCreateRadiologyMutation} =profileApi