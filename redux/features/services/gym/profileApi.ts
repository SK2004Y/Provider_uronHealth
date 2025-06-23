

import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createGym: builder.mutation({
      query: (formData) => ({
        url: "gym/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

  
  }),
});

export const {useCreateGymMutation} =profileApi