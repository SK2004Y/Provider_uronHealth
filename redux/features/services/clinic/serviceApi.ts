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


    //E_Clinic Service
      createE_ClinicService: builder.mutation({
      query: (formData) => ({
        url: "clinic/create-service/E_Clinic",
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

export const {useCreateClinicServiceMutation,useCreateE_ClinicServiceMutation,useCreateProfessionalServiceMutation,useCreateHospitalServicesMutation} =profileApi



