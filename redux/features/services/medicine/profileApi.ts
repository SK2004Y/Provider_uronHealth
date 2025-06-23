

import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
   
    createMedicine: builder.mutation({
      query: (formData) => ({
        url: "medicine/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

  
  }),
});

export const {useCreateMedicineMutation} =profileApi