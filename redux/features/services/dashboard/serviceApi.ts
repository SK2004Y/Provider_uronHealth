import { apiSlice } from "../../api/apiSlice";



export const profileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    //all resort services fetch
    fetchAllservices: builder.query<
      any[],
      {
        q?: string;
        lat?: number;
        lng?: number;
        userId: string;
        serviceType: string;
      }
    >({
      // 2. Build the URL with query-string params
      query: ({ q, lat, lng, userId, serviceType }) => {
        const params = new URLSearchParams();
        if (userId) params.append("userId", userId);
        if (serviceType) params.append("serviceType", serviceType);
        if (q) params.append("q", q);
        if (lat != null && lng != null) {
          params.append("lat", lat.toString());
          params.append("lng", lng.toString());
        }
        return `dashboard/all/?${params.toString()}`;
      },
      // you can transformResponse here if you want to pluck out `data`
      //   transformResponse: (raw: { data: any[] }) => raw.data,
      transformResponse: (response: { services: any[] }) => response.services,
    }),

    // createProfessionalService: builder.mutation({
    //   query: (formData) => ({
    //     url: "clinic/create-service-professional",
    //     method: "POST",
    //     body: formData,
    //     credentials: "include",
    //     // formData:true,
    //   }),
    // }),

    // createHospitalServices: builder.mutation({
    //   query: (formData) => ({
    //     url: "clinic/create-service-hospital",
    //     method: "POST",
    //     body: formData,
    //     credentials: "include",
    //     // formData:true,
    //   }),
    // }),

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

export const {useFetchAllservicesQuery} =profileApi



