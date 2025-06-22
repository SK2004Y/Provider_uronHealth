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

    getAllServicesQuery: builder.query({
      query: ({
        page = 1,
        search = "",
        sortBy = "",
        order = "asc",
        userId = "",
        serviceType = "",
      }) => {
        const params = new URLSearchParams({
          userId,
          serviceType,
          page: page.toString(),
          search,
          sortBy,
          order,
        });

        return {
          url: `dashboard/allServices?${params.toString()}`,
          method: "GET",
          credentials: "include" as const,
        };
      },
    }),

    updateSingleService: builder.mutation<
      any, // response type
      {
        serviceId: string;
        serviceType: string;
        body: any;
      }
    >({
      query: ({ serviceId, serviceType, body }) => ({
        url: `dashboard/update/${serviceType}/${serviceId}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (result, error, { serviceId }) => [
        { type: "Service", id: serviceId },
        { type: "Service", id: "LIST" },
      ],
    }),

    // ✅ Get single service (example for tagging)
    getSingleServiceByIdandType: builder.query<
      any,
      { serviceId: string; serviceType: string }
    >({
      query: ({ serviceId, serviceType }) =>
        `dashboard/view/${serviceType}/${serviceId}`,
      providesTags: (result, error, { serviceId }) => [
        { type: "Service", id: serviceId },
      ],
    }),

    deleteServiceTypeAndId: builder.mutation<
      { message: string }, // ✅ Response type
      { serviceId: string; serviceType: string } // ✅ Argument type
    >({
      query: ({ serviceId, serviceType }) => ({
        url: `dashboard/delete/${serviceType}/${serviceId}`,
        method: "DELETE",
        credentials: "include",
      }),
      invalidatesTags: (result, error, { serviceId }) => [
        { type: "Service", id: serviceId },
        { type: "Service", id: "LIST" },
      ],
    }),

    toggleServiceField: builder.mutation<
      {
        success: boolean;
        message: string;
        serviceId: string;
        [key: string]: any;
      },
      {
        serviceId: string;
        serviceType: string;
        field: "isAvailable" | "lead";
      }
    >({
      query: ({ serviceId, serviceType, field }) => ({
        url: `dashboard/toggle/${serviceType}/${serviceId}/${field}`,
        method: "PUT",
      }),

      // Optimistic UI update
      async onQueryStarted(
        { serviceId, serviceType, field },
        { dispatch, queryFulfilled }
      ) {
        const patchResult = dispatch(
          profileApi.util.updateQueryData(
            "getSingleServiceByIdandType", // this must match your actual query name
            { serviceId, serviceType },
            (draft) => {
              if (draft?.service) {
                draft.service[field] = !draft.service[field]; // toggle value manually
              }
            }
          )
        );

        try {
          await queryFulfilled;
        } catch {
          patchResult.undo(); // rollback on failure
        }
      },

      invalidatesTags: (result, error, { serviceId }) => [
        { type: "Service", id: serviceId },
        { type: "Service", id: "LIST" },
      ],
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

export const {useFetchAllservicesQuery,useGetSingleServiceByIdandTypeQuery,useUpdateSingleServiceMutation,useGetAllServicesQueryQuery,useDeleteServiceTypeAndIdMutation,
  useToggleServiceFieldMutation,
} =profileApi



