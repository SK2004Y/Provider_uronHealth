


import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    checkProfile: builder.query({
      query: ({ userId, role }) => ({
        url: `check-profile?userIds=${userId}&role=${role}`,
        method: "GET",
        credentials: "include" as const,
      }),
    }),
    createDoctor: builder.mutation({
      query: (formData) => ({
        url: "d-create-profile",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

    getDoctors: builder.query<any[], void>({
      query: () => "/Alldoctors",
    }),

    // Fetch a single doctor by ID
    getDoctorById: builder.query<any, string>({
      query: (id) => `/single/${id}`,
    }),

    // deleteDoctor: builder.mutation({
    //   query: (id) => ({
    //     url: `delete/${id}`,
    //     method: "DELETE",
    //     body: { id },
    //     overrideExisting:true,
    //   }),
    // }),
  }),
});

export const {useCreateDoctorMutation,useGetDoctorByIdQuery,useGetDoctorsQuery,useCheckProfileQuery} =profileApi