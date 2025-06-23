

import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
   
    createHospital: builder.mutation({
      query: (formData) => ({
        url: "hospital/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

   
  }),
});

export const {useCreateHospitalMutation} =profileApi