"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
} from "recharts";

// Mock data generator (replace with real API calls)
const generateTimeSeries = (points = 12) => {
  const arr: any[] = [];
  const now = new Date();
  for (let i = points - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleDateString(undefined, {
      month: "short",
      year: "2-digit",
    });
    arr.push({
      month: label,
      revenue: Math.round(20000 + Math.random() * 80000),
      orders: Math.round(50 + Math.random() * 250),
      users: Math.round(20 + Math.random() * 400),
    });
  }
  return arr;
};

const kpiColors = ["#10B981", "#3B82F6", "#F59E0B", "#EF4444"];
const pieColors = ["#06B6D4", "#7C3AED", "#F97316", "#EF4444"];

export default function DashboardKPI() {
  const [range, setRange] = useState<string>("12M");
  const [loading, setLoading] = useState(false);
  const [timeSeries, setTimeSeries] = useState(generateTimeSeries(12));

  useEffect(() => {
    // Example: simulate fetching data when range changes
    setLoading(true);
    const timeout = setTimeout(() => {
      const points = range === "6M" ? 6 : range === "3M" ? 3 : 12;
      setTimeSeries(generateTimeSeries(points));
      setLoading(false);
    }, 600);

    return () => clearTimeout(timeout);
  }, [range]);

  const kpis = useMemo(() => {
    const revenue = timeSeries.reduce((s, t) => s + t.revenue, 0);
    const orders = timeSeries.reduce((s, t) => s + t.orders, 0);
    const users = timeSeries.reduce((s, t) => s + t.users, 0);
    const avgOrder = orders ? Math.round(revenue / orders) : 0;
    return [
      {
        label: "Revenue",
        value: revenue,
        prefix: "₹",
        color: kpiColors[0],
        delta: "+8.4%",
      },
      {
        label: "Orders",
        value: orders,
        prefix: "",
        color: kpiColors[1],
        delta: "+3.2%",
      },
      {
        label: "Active Users",
        value: users,
        prefix: "",
        color: kpiColors[2],
        delta: "-1.1%",
      },
      {
        label: "Avg Order",
        value: avgOrder,
        prefix: "₹",
        color: kpiColors[3],
        delta: "+2.0%",
      },
    ];
  }, [timeSeries]);

  const pieData = useMemo(() => {
    // example distribution by service
    return [
      { name: "Radiology", value: 45 },
      { name: "Pathology", value: 25 },
      { name: "Clinic", value: 18 },
      { name: "Other", value: 12 },
    ];
  }, []);

  return (
    <div className="min-h-screen p-4 md:p-8 lg:p-12 bg-gradient-to-br from-white to-gray-50">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Business Dashboard
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              Overview of KPIs, trends and service distribution
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-3 bg-white p-2 rounded-full shadow-sm border">
              <button
                onClick={() => setRange("3M")}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  range === "3M" ? "bg-blue-600 text-white" : "text-gray-700"
                }`}
              >
                3M
              </button>
              <button
                onClick={() => setRange("6M")}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  range === "6M" ? "bg-blue-600 text-white" : "text-gray-700"
                }`}
              >
                6M
              </button>
              <button
                onClick={() => setRange("12M")}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  range === "12M" ? "bg-blue-600 text-white" : "text-gray-700"
                }`}
              >
                12M
              </button>
            </div>

            <div className="bg-white p-2 rounded-full shadow-sm border">
              <button className="px-3 py-1 rounded-md text-sm font-medium text-gray-700">
                Export
              </button>
            </div>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {kpis.map((kpi, idx) => (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="bg-white rounded-2xl p-4 shadow-sm border flex items-start justify-between"
            >
              <div>
                <p className="text-xs text-gray-500">{kpi.label}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-xl md:text-2xl font-semibold text-gray-900">
                    {kpi.prefix}
                    {kpi.value.toLocaleString()}
                  </h3>
                  <span
                    className={`text-sm font-medium ${
                      kpi.delta.startsWith("+")
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {kpi.delta}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-1">vs previous period</p>
              </div>

              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: `${kpi.color}10` }}
              >
                <div
                  className="w-8 h-8 rounded-full"
                  style={{ background: kpi.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts & lists */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main area: Line + Bar */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-4 shadow-sm border">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold text-gray-800">
                Revenue & Orders
              </h4>
              <p className="text-sm text-gray-500">
                Trend for the selected period
              </p>
            </div>

            <div className="w-full h-60 md:h-72">
              {loading ? (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  Loading chart...
                </div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={timeSeries}
                    margin={{ top: 10, right: 30, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
                    <Tooltip
                      formatter={(value: any) =>
                        typeof value === "number"
                          ? value.toLocaleString()
                          : value
                      }
                    />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#10B981"
                      strokeWidth={3}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="orders"
                      stroke="#3B82F6"
                      strokeWidth={2}
                      dot={{ r: 3 }}
                      yAxisId={0}
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500">Top Region</p>
                <p className="font-semibold text-gray-800">Delhi</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-500">Conversion Rate</p>
                <p className="font-semibold text-gray-800">3.6%</p>
              </div>
            </div>
          </div>

          {/* Right column: Pie + Table */}
          <div className="bg-white rounded-2xl p-4 shadow-sm border flex flex-col gap-4">
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">
                Service Distribution
              </h4>
              <div className="w-full h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={4}
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={pieColors[index % pieColors.length]}
                        />
                      ))}
                    </Pie>
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="flex-1 overflow-auto">
              <h5 className="text-sm text-gray-500 mb-2">
                Recent Top Services
              </h5>
              <ul className="space-y-2">
                <li className="flex items-center justify-between bg-gray-50 p-2 rounded-md">
                  <div>
                    <p className="text-sm font-medium">Full Body Checkup</p>
                    <p className="text-xs text-gray-400">
                      Pathology · 120 orders
                    </p>
                  </div>
                  <div className="text-sm font-semibold">₹12,400</div>
                </li>
                <li className="flex items-center justify-between bg-gray-50 p-2 rounded-md">
                  <div>
                    <p className="text-sm font-medium">MRI Scan</p>
                    <p className="text-xs text-gray-400">
                      Radiology · 88 orders
                    </p>
                  </div>
                  <div className="text-sm font-semibold">₹22,800</div>
                </li>
                <li className="flex items-center justify-between bg-gray-50 p-2 rounded-md">
                  <div>
                    <p className="text-sm font-medium">Physician Visit</p>
                    <p className="text-xs text-gray-400">Clinic · 64 orders</p>
                  </div>
                  <div className="text-sm font-semibold">₹6,200</div>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom: activity timeline and table */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-4 shadow-sm border">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">
              Recent Activity
            </h4>
            <ol className="relative border-l border-gray-200">
              <li className="mb-10 ml-4">
                <div className="absolute w-3 h-3 bg-green-500 rounded-full -left-1.5 top-2 border border-white" />
                <p className="text-sm text-gray-800">
                  Profile verified for Radiology
                </p>
                <p className="text-xs text-gray-400">2 hours ago</p>
              </li>
              <li className="mb-10 ml-4">
                <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-1.5 top-2 border border-white" />
                <p className="text-sm text-gray-800">
                  New order placed: MRI Scan
                </p>
                <p className="text-xs text-gray-400">5 hours ago</p>
              </li>
              <li className="ml-4">
                <div className="absolute w-3 h-3 bg-yellow-400 rounded-full -left-1.5 top-2 border border-white" />
                <p className="text-sm text-gray-800">New provider registered</p>
                <p className="text-xs text-gray-400">1 day ago</p>
              </li>
            </ol>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border overflow-auto">
            <h4 className="text-lg font-semibold text-gray-800 mb-3">
              Recent Orders
            </h4>
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="text-gray-500 border-b">
                  <th className="py-2">Order</th>
                  <th className="py-2">Service</th>
                  <th className="py-2">Amount</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3">#10023</td>
                  <td className="py-3">MRI Scan</td>
                  <td className="py-3">₹22,800</td>
                  <td className="py-3">
                    <span className="text-green-600 font-medium">
                      Completed
                    </span>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">#10022</td>
                  <td className="py-3">Full Body Checkup</td>
                  <td className="py-3">₹12,400</td>
                  <td className="py-3">
                    <span className="text-yellow-500 font-medium">Pending</span>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3">#10021</td>
                  <td className="py-3">Physician Visit</td>
                  <td className="py-3">₹6,200</td>
                  <td className="py-3">
                    <span className="text-blue-600 font-medium">
                      In Progress
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-6">
          Tip: connect this dashboard to your backend endpoints and replace mock
          data with real responses. Use Redux for global state and caching.
        </p>
      </div>
    </div>
  );
}
