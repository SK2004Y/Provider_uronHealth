

import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createResort: builder.mutation({
      query: (formData) => ({
        url: "resort/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

    //create Wellness profile

    createWellness: builder.mutation({
      query: (formData) => ({
        url: "wellness/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),
  }),
});

export const {useCreateResortMutation,useCreateWellnessMutation} =profileApi