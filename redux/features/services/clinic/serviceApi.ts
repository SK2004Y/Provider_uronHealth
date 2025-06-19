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

    // getDoctors: builder.query<any[], void>({
    //   query: () => "/Alldoctors",
    // }),

    // // Fetch a single doctor by ID
    // getDoctorById: builder.query<any, string>({
    //   query: (id) => `/single/${id}`,
    // }),

    // deleteDoctor: builder.mutation({
    //   query: (id) => ({
    //     url: `delete/${id}`,
    //     method: "DELETE",
    //     body: { id },
    //   }),
    // }),
  }),
});

export const {useCreateClinicServiceMutation,useCreateProfessionalServiceMutation,useCreateHospitalServicesMutation} =profileApi



