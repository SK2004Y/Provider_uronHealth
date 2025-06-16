"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import RazorpayButton from "../components/RazorpayButton"; // Adjust the import path as necessary
import axios from "axios";
export default function BookServicePage() {
    const params = useSearchParams();
    const serviceId = params.get("serviceId");
    const [service, setService] = useState(null);
    useEffect(() => {
        // Fetch service details
        axios.get(`/api/services/${serviceId}`).then((res) => {
            setService(res.data);
        });
    }, [serviceId]);
    if (!service)
        return _jsx("p", { children: "Loading service..." });
    return (_jsxs("div", { className: "max-w-lg mx-auto p-4", children: [_jsx("h1", { className: "text-2xl font-bold mb-4", children: service.name }), _jsxs("p", { className: "mb-6", children: ["Fee: \u20B9", service.fee] }), _jsx(RazorpayButton, { serviceId: serviceId, amount: service.fee, name: service.name })] }));
}
