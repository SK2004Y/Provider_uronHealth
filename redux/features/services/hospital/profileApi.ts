

import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    //create hospital profile
    createHospital: builder.mutation({
      query: (formData) => ({
        url: "hospital/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

    //create clinic profile
    createClinic: builder.mutation({
      query: (formData) => ({
        url: "clinic/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

    //create practitioner profile
    createPractitioner: builder.mutation({
      query: (formData) => ({
        url: "practitioner/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

    //create E_Clinic profile
    createE_Clinic: builder.mutation({
      query: (formData) => ({
        url: "E_Clinic/create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),
  }),
});


export const {useCreateHospitalMutation,useCreateClinicMutation,useCreatePractitionerMutation,useCreateE_ClinicMutation} =profileApi