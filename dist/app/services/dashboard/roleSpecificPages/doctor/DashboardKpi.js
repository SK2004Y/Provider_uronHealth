"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { BarChart2, DollarSign } from "lucide-react";
import axios from "axios";
const DoctorServiceStats = () => {
    const [stats, setStats] = useState({
        totalServices: 0,
        averageFee: 0,
    });
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await axios.get("/api/doctor-service/stats");
                setStats(response.data.stats);
            }
            catch (error) {
                console.error("Failed to fetch stats", error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);
    if (loading) {
        return _jsx("p", { className: "text-center text-gray-500", children: "Loading stats..." });
    }
    return (_jsxs("div", { className: "max-w-5xl mx-auto px-4 py-8", children: [_jsx("h2", { className: "text-2xl font-bold mb-6 text-center", children: "Service Overview" }), _jsxs("div", { className: "grid gap-6 sm:grid-cols-2", children: [_jsxs("div", { className: "bg-white rounded-2xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm text-gray-500 uppercase tracking-wide", children: "Total Services" }), _jsx("p", { className: "text-3xl font-bold text-blue-600 mt-1", children: stats.totalServices })] }), _jsx("div", { className: "bg-blue-100 text-blue-600 p-3 rounded-full", children: _jsx(BarChart2, { className: "w-6 h-6" }) })] }), _jsxs("div", { className: "bg-white rounded-2xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-sm text-gray-500 uppercase tracking-wide", children: "Average Fee" }), _jsxs("p", { className: "text-3xl font-bold text-green-600 mt-1", children: ["\u20B9", stats.averageFee.toFixed(2)] })] }), _jsx("div", { className: "bg-green-100 text-green-600 p-3 rounded-full", children: _jsx(DollarSign, { className: "w-6 h-6" }) })] })] })] }));
};
export default DoctorServiceStats;
