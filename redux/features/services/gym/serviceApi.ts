import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createGymService: builder.mutation({
      query: (formData) => ({
        url: "gym/create-service",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

    
  }),
});

export const {useCreateGymServiceMutation} =profileApi