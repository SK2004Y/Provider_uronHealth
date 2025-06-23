import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
  
    createResortService: builder.mutation({
      query: (formData) => ({
        url: "resort/create-service",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),


//tour services

createTourService: builder.mutation({
  query: (formData) => ({
    url: "resort/tour/create-service",
    method: "POST",
    body: formData,
    credentials: "include" as const,
    // formData:true,
  }),
}),








  
  }),
});

export const {useCreateResortServiceMutation,useCreateTourServiceMutation} =profileApi