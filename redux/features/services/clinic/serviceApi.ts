import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createClinicService: builder.mutation({
      query: (formData) => ({
        url: "clinic/create-service",
        method: "POST",
        body: formData,
        credentials: "include",
        // formData:true,
      }),
    }),

    createProfessionalService: builder.mutation({
      query: (formData) => ({
        url: "clinic/create-service-professional",
        method: "POST",
        body: formData,
        credentials: "include",
        // formData:true,
      }),
    }),

    createHospitalServices: builder.mutation({
      query: (formData) => ({
        url: "clinic/create-service-hospital",
        method: "POST",
        body: formData,
        credentials: "include",
        // formData:true,
      }),
    }),

 
  }),
});

export const {useCreateClinicServiceMutation,useCreateProfessionalServiceMutation,useCreateHospitalServicesMutation} =profileApi



