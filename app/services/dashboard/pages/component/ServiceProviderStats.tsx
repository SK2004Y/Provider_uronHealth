"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";

export default function ServiceProviderStats({ data }) {
  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);

  const filteredServices = data.services.filter((service) =>
    service.serviceName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full px-4 md:px-8 lg:px-16 py-6 space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h1 className="text-2xl font-bold">Service Provider Dashboard</h1>
        <Badge
          variant={
            Number(data.growthPercentage) >= 0 ? "success" : "destructive"
          }
        >
          {Number(data.growthPercentage) >= 0
            ? `Growth +${data.growthPercentage}%`
            : `Decline ${data.growthPercentage}%`}
        </Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 items-center">
        <Input
          placeholder="Search by service name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3"
        />

        {/* Date Pickers */}
        <div className="flex gap-2 items-center">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-[150px] justify-start">
                {startDate ? format(startDate, "dd/MM/yyyy") : "Start Date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0">
              <Calendar
                mode="single"
                selected={startDate}
                onSelect={setStartDate}
              />
            </PopoverContent>
          </Popover>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-[150px] justify-start">
                {endDate ? format(endDate, "dd/MM/yyyy") : "End Date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-0">
              <Calendar
                mode="single"
                selected={endDate}
                onSelect={setEndDate}
              />
            </PopoverContent>
          </Popover>

          <Button variant="default">Filter</Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map((service) => (
          <Card
            key={service.serviceId}
            className="shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-800">
                {service.serviceName}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span>Total Booked</span>
                  <span className="font-medium">{service.totalBooked}</span>
                </div>
                <Progress
                  value={
                    (service.paymentSuccess / service.totalBooked) * 100 || 0
                  }
                  className="h-2"
                />
                <div className="flex justify-between text-sm text-green-600">
                  <span>Payment Success</span>
                  <span>{service.paymentSuccess}</span>
                </div>
                <div className="flex justify-between text-sm text-red-600">
                  <span>Payment Pending</span>
                  <span>{service.paymentPending}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Table Overview */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold mb-4">Detailed Overview</h2>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Service Name</TableHead>
                <TableHead>Total Booked</TableHead>
                <TableHead>Payment Success</TableHead>
                <TableHead>Payment Pending</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredServices.map((service) => (
                <TableRow key={service.serviceId}>
                  <TableCell>{service.serviceName}</TableCell>
                  <TableCell>{service.totalBooked}</TableCell>
                  <TableCell className="text-green-600">
                    {service.paymentSuccess}
                  </TableCell>
                  <TableCell className="text-red-600">
                    {service.paymentPending}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
