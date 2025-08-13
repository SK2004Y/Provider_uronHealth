import { apiSlice } from "../../api/apiSlice";

export const serviceProviderApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getServiceProviderStats: builder.query({
      query: ({ page = 1, limit = 10, startDate, endDate,search }) => {
        const params = new URLSearchParams({
          page: String(page),
          limit: String(limit),
          search:String(search || ""),
        });
        if (startDate && endDate) {
          params.append("startDate", startDate);
          params.append("endDate", endDate);
        }
        return {
          url: `admin/payment-summary?${params.toString()}`,
          method: "GET",
          credentials: "include" as const,
        };
      },
    }),

    getTotalServices: builder.query({
      query: () => ({
        url: "admin/total-service", // Replace with your actual endpoint
        method: "GET",
        credentials: "include",
      }),
    //   providesTags: ["Services"],
    }),
  }),
});

export const { useGetServiceProviderStatsQuery ,useGetTotalServicesQuery} = serviceProviderApi;
