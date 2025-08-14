"use client";

import React, { useEffect, useState } from "react";
import { useGetServiceProviderStatsQuery } from "@/redux/features/services/booking/ServiceProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DateRangePicker from "@/components/ui/DatePicker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DashboardOverView from "./DashboardOverview";



const PaymentDetails = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, refetch } = useGetServiceProviderStatsQuery(
    { page, limit, startDate, endDate, search }
  );

  useEffect(() => {
    refetch();
  }, [page, limit, startDate, endDate, search, refetch]);

  const handleResetFilter = () => {
    setStartDate("");
    setEndDate("");
    setSearch("");
    setPage(1);
    refetch();
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
    
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        {/* <p className="text-2xl font-bold">Service Provider Dashboard</p> */}

     
        <div className="flex flex-wrap gap-2 items-center">
          <DateRangePicker
            startDate={startDate}
            endDate={endDate}
            onStartDateChange={setStartDate}
            onEndDateChange={setEndDate}
          />
          <Input
            placeholder="Search service name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-48"
          />
          <Button onClick={() => refetch()}>Filter</Button>
          <Button variant="secondary" onClick={handleResetFilter}>
            Reset Filter
          </Button>
        </div>
      </div>

      <>
        <DashboardOverView />
      </>

      <Card>
        <CardHeader>
          <CardTitle>Service Stats</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service Name</TableHead>
                  <TableHead>Total Booked</TableHead>
                  <TableHead>Pending Payments</TableHead>
                  <TableHead>Successful Payments</TableHead>
                  {/* <TableHead>Action</TableHead> */}
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">
                      Loading...
                    </TableCell>
                  </TableRow>
                ) : isError ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-red-500">
                      Error loading data
                    </TableCell>
                  </TableRow>
                ) : data?.services?.length ? (
                  data.services.map((service: any) => (
                    <TableRow key={service.id}>
                      <TableCell>{service.serviceName||service.type}</TableCell>
                      <TableCell>{service.totalBooked}</TableCell>
                      <TableCell>
                        <Badge variant="warning">
                          {service.paymentPending}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="success">
                          {service.paymentSuccess}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {/* <Button size="sm" onClick={}>View</Button> */}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center">
                      No data found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between mt-4">
            <Button
              variant="outline"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span>Page {page}</span>
            <Button
              variant="outline"
              onClick={() => setPage((p) => p + 1)}
              disabled={!data?.hasMore}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentDetails;





