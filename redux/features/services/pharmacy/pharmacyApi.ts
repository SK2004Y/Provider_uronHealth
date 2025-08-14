import { apiSlice } from "../../api/apiSlice";

export const pharmacyApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    createPharmacyService: builder.mutation({
      query: (formData) => ({
        url: "clinic/pharmacy/create-service",
        method: "POST",
        body: formData,
        credentials: "include" as const,
      }),
    }),
    getPharmacyServices: builder.query({
      query: () => ({
        url: "pharmacy/services",
        method: "GET",
        credentials: "include" as const,
      }),
    }),
    getSinglePharmacyService: builder.query({
      query: (serviceId) => ({
        url: `pharmacy/service/${serviceId}`,
        method: "GET",
        credentials: "include" as const,
      }),
    }),
    updatePharmacyService: builder.mutation({
      query: ({ serviceId, formData }) => ({
        url: `pharmacy/service/${serviceId}`,
        method: "PUT",
        body: formData,
        credentials: "include" as const,
      }),
    }),
    deletePharmacyService: builder.mutation({
      query: (serviceId) => ({
        url: `pharmacy/service/${serviceId}`,
        method: "DELETE",
        credentials: "include" as const,
      }),
    }),
  }),
});

export const {
  useCreatePharmacyServiceMutation,
  useGetPharmacyServicesQuery,
  useGetSinglePharmacyServiceQuery,
  useUpdatePharmacyServiceMutation,
  useDeletePharmacyServiceMutation,
} = pharmacyApi;
