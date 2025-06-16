"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams, useRouter } from "next/navigation";
import { useDoctorByIdQuery } from "@/redux/features/patients/patientApi";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function ServiceDetailPage() {
    const { serviceId } = useParams();
    const id = serviceId;
    const router = useRouter();
    const { data, isLoading } = useDoctorByIdQuery(id);
    const [userCoords, setUserCoords] = useState(null);
    const [distance, setDistance] = useState(null);
    const service = data?.service;
    useEffect(() => {
        if (typeof window !== "undefined" && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                const { latitude, longitude } = pos.coords;
                setUserCoords([longitude, latitude]); // [lng, lat]
            }, (err) => console.error("Location fetch failed", err));
        }
    }, []);
    useEffect(() => {
        if (userCoords && service?.location?.coordinates) {
            const dist = calculateDistance(userCoords[1], userCoords[0], service.location.coordinates[1], service.location.coordinates[0]);
            setDistance(`${dist.toFixed(2)} km`);
        }
    }, [userCoords, service]);
    if (isLoading || !service)
        return _jsx("p", { className: "text-center", children: "Loading..." });
    const { image, serviceName, fee, estimatedPrice, description } = service;
    const percentageOff = estimatedPrice && fee && estimatedPrice > fee
        ? Math.round(((estimatedPrice - fee) / estimatedPrice) * 100)
        : 0;
    return (_jsxs("div", { className: "max-w-3xl mx-auto p-6 space-y-6 container", children: [_jsx(Image, { src: image, alt: serviceName, width: 800, height: 300, className: "w-full h-64 object-cover rounded-md" }), _jsx("h1", { className: "text-3xl font-bold", children: serviceName }), _jsxs("div", { className: "flex items-center gap-4 mt-2", children: [_jsxs("p", { className: "text-2xl font-bold text-green-600", children: ["\u20B9", fee?.toLocaleString()] }), estimatedPrice !== fee && (_jsxs("p", { className: "text-lg text-gray-500 line-through", children: ["\u20B9", estimatedPrice?.toLocaleString()] })), percentageOff > 0 && (_jsxs("span", { className: "text-sm bg-red-100 text-red-600 px-2 py-1 rounded-full", children: ["Save \u20B9", (estimatedPrice - fee).toLocaleString(), " (", percentageOff, "% OFF)"] }))] }), distance && (_jsxs("p", { className: "text-sm text-blue-600 mt-1", children: ["\uD83D\uDCCD Approx. distance from you: ", _jsx("strong", { children: distance })] })), _jsx("p", { className: "text-gray-700 mt-4", children: description }), _jsx("div", { className: "flex gap-4 mt-6", children: _jsx("button", { onClick: () => router.push(`/AllServices/Patient/book/${id}`), className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition", children: "Book Service" }) })] }));
}
// Haversine Distance Formula (Earth radius = 6371 km)
function calculateDistance(lat1, lon1, lat2, lon2) {
    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
