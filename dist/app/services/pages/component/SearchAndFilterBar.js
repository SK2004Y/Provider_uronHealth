// components/SearchAndFilterBar.tsx
"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect, useRef } from "react";
import { FaSearch, FaFilter, FaMapMarkerAlt, FaMicrophone, } from "react-icons/fa";
export default function SearchAndFilterBar({ onSearch, specialties, locations, }) {
    // Controlled state for inputs
    const [query, setQuery] = useState("");
    const [specialty, setSpecialty] = useState("");
    const [location, setLocation] = useState("");
    const [latitude, setLatitude] = useState();
    const [longitude, setLongitude] = useState();
    const [showMobileForm, setShowMobileForm] = useState(false);
    const formRef = useRef(null);
    /**
     * Attempt geolocation capture; update state and notify user
     */
    const handleUseMyLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation not supported by your browser.");
            return;
        }
        navigator.geolocation.getCurrentPosition(({ coords }) => {
            setLatitude(coords.latitude);
            setLongitude(coords.longitude);
            alert(`Location: (${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)})`);
        }, (err) => {
            console.error(err);
            alert("Unable to retrieve location.");
        });
    };
    // Debounced values to avoid excessive API calls
    const [debouncedQuery, setDebouncedQuery] = useState(query);
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedQuery(query);
        }, 500); // 500ms delay
        return () => clearTimeout(handler); // cancel if input changes again
    }, [query]);
    useEffect(() => {
        onSearch({
            query: debouncedQuery,
            specialty,
            location,
            latitude,
            longitude,
        });
    }, [debouncedQuery, specialty, location, latitude, longitude]);
    /**
     * Handle form submission and propagate search criteria
     */
    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch({ query, specialty, location, latitude, longitude });
    };
    /**
     * Close mobile form when clicking outside of it
     */
    useEffect(() => {
        if (!showMobileForm)
            return;
        const handleClickOutside = (e) => {
            if (formRef.current && !formRef.current.contains(e.target)) {
                setShowMobileForm(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [showMobileForm]);
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "md:hidden fixed bottom-4 right-4 flex space-x-3 z-50", children: [_jsx("button", { onClick: () => setShowMobileForm((p) => !p), className: "bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition", "aria-label": "Toggle Search", children: _jsx(FaSearch, {}) }), _jsx("button", { onClick: () => setShowMobileForm((p) => !p), className: "bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition", "aria-label": "Toggle Filters", children: _jsx(FaFilter, {}) }), _jsx("button", { onClick: () => console.log("Voice search not implemented"), className: "bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition", "aria-label": "Voice Search", children: _jsx(FaMicrophone, {}) })] }), _jsxs("form", { ref: formRef, onSubmit: handleSubmit, className: `
          bg-white p-6 rounded-2xl shadow-md
          transition-transform duration-300
          max-w-4xl mx-auto mb-8
          flex flex-col md:flex-row items-center gap-4
          ${showMobileForm
                    ? "translate-y-0 opacity-100 pointer-events-auto"
                    : "-translate-y-full opacity-0 pointer-events-none"}
          md:translate-y-0 md:opacity-100 md:pointer-events-auto
        `, style: {
                    position: showMobileForm && window.innerWidth < 768 ? "fixed" : "static",
                    top: showMobileForm && window.innerWidth < 768 ? "1rem" : undefined,
                    left: showMobileForm && window.innerWidth < 768 ? "50%" : undefined,
                    transform: showMobileForm && window.innerWidth < 768
                        ? "translateX(-50%)"
                        : undefined,
                    width: showMobileForm && window.innerWidth < 768 ? "90%" : undefined,
                    zIndex: showMobileForm && window.innerWidth < 768 ? "50" : undefined,
                }, children: [_jsxs("div", { className: "relative flex-1 w-full md:w-auto", children: [_jsx(FaSearch, { className: "absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" }), _jsx("input", { type: "text", placeholder: "Search doctors, services...", value: query, onChange: (e) => setQuery(e.target.value), className: "w-full md:w-[250px] pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" })] }), _jsx("select", { value: specialty, onChange: (e) => setSpecialty(e.target.value), className: "w-full md:w-[180px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500", children: _jsx("option", { value: "", children: "All Specialties" }) }), _jsxs("div", { className: "relative flex-1 w-full md:w-auto", children: [_jsx("select", { value: location, onChange: (e) => setLocation(e.target.value), className: "w-full md:w-[180px] px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500", children: _jsx("option", { value: "", children: "All Locations" }) }), _jsx("button", { type: "button", onClick: handleUseMyLocation, className: "absolute top-2 right-2 text-gray-500 hover:text-indigo-600 transition", "aria-label": "Use My Location", children: _jsx(FaMapMarkerAlt, {}) })] }), _jsx("button", { type: "submit", className: "bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition flex-shrink-0", children: "Search" })] })] }));
}
