import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createAmbulanceService: builder.mutation({
      query: (formData) => ({
        url: "create-service",
        method: "POST",
        body: formData,
        credentials: "include" as const,
        // formData:true,
      }),
    }),

    sendotp: builder.mutation({
      query: (formData) => ({
        url: "ambulance/sendotp", // ✅ for sending OTP
        method: "POST",
        body: formData,
        credentials: "include" as const,
      }),
    }),

    verifyotp: builder.mutation({
      query: (formData) => ({
        url: "ambulance/verify", // ✅ for verifying OTP (changed from sendotp)
        method: "POST",
        body: formData,
        credentials: "include" as const,
      }),
    }),

    ambulanceService: builder.mutation({
      query: (formData) => ({
        url: "ambulance/create-service", // ✅ typo fixed: 'create-servie' => 'create-service'
        method: "POST",
        body: formData,
        credentials: "include" as const,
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

export const {useCreateAmbulanceServiceMutation,useAmbulanceServiceMutation,useSendotpMutation,useVerifyotpMutation} =profileApi