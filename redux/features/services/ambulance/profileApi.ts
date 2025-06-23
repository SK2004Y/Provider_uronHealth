

import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
  
    createAmbulance: builder.mutation({
      query: (formData) => ({
        url: "ambulance/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

   
  }),
});

export const {useCreateAmbulanceMutation} =profileApi