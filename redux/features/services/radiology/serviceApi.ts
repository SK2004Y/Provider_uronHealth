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

export const {useCreateRadiologyServiceMutation,useCreatePathologyServiceMutation} =profileApi