import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createRadiologyService: builder.mutation({
      query: (formData) => ({
        url: "radiology/create-service",
        method: "POST",
        body: formData,
        credentials: "include",
        formData: true,
      }),
    }),

    createPathologyService: builder.mutation({
      query: (formData) => ({
        url: "radiology/create-service-pathology",
        method: "POST",
        body: formData,
        credentials: "include",
        formData: true,
      }),
    }),

   
  }),
});

export const {useCreateRadiologyServiceMutation,useCreatePathologyServiceMutation} =profileApi