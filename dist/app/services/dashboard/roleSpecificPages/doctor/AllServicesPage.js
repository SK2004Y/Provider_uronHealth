"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
import { useGetAllDoctorServicesQuery, useDeleteDoctorServiceMutation, } from "../../../../../redux/features/services/dprofile/ServiceApi";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Eye } from "lucide-react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import AddService from "./AddService";
import { ArrowLeft } from "lucide-react";
import { SlidersHorizontal } from "lucide-react";
import Loader from "../../../../component/Loader/Loader";
// Simple AddService component placeholder
const AddServices = ({ onCancel }) => {
    // Here add your form logic for adding a new service
    return (_jsxs("div", { children: [_jsx(Button, { onClick: onCancel, variant: "outline", className: "flex items-center gap-2", children: _jsx(ArrowLeft, { className: "w-4 h-4" }) }), _jsx(AddService, { onCancel: function () {
                    throw new Error("Function not implemented.");
                } })] }));
};
const ServicesPage = () => {
    const router = useRouter();
    const [showFiltersMobile, setShowFiltersMobile] = useState(false);
    // Pagination state
    const [page, setPage] = useState(1);
    // Show Add Service form or service list
    const [showAddService, setShowAddService] = useState(false);
    // Search and sort state
    const [searchTerm, setSearchTerm] = useState("");
    const [sortBy, setSortBy] = useState("createdAt");
    const [sortOrder, setSortOrder] = useState("desc");
    // Fetch services with page, search, and sort parameters
    // Adjust your API hook to accept these params if not already
    const { data, isError, isLoading, isFetching, refetch } = useGetAllDoctorServicesQuery({
        page,
        search: searchTerm,
        sortBy,
        order: sortOrder,
    }, // optional
    {
        refetchOnMountOrArgChange: true,
    });
    console.log(`isError and data ${isError.message} and data is ${data} `, isError, data);
    const [deleteService] = useDeleteDoctorServiceMutation();
    // Handle delete with confirmation and refetch
    const handleDelete = async (id) => {
        if (confirm("Are you sure you want to delete this service?")) {
            try {
                await deleteService(id).unwrap();
                toast.success("Deleted Successfully");
                refetch(); // Refresh list
            }
            catch (error) {
                toast.error("Failed to delete");
            }
        }
    };
    // Handle "Add New Service" click to toggle UI
    const handleAddNewClick = () => {
        setShowAddService(true);
    };
    // Handle cancel from AddService component
    const handleCancelAddService = () => {
        setShowAddService(false);
        refetch();
    };
    // Handle search input change
    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setPage(1); // Reset page when searching
    };
    // Handle sort order change
    const handleSortChange = (e) => {
        setSortOrder(e.target.value);
        setPage(1); // Reset page when sorting
    };
    if (isLoading)
        return _jsx("p", { className: "text-center", children: _jsx(Loader, {}) });
    return (_jsx("div", { className: "max-w-6xl mx-auto p-6", children: showAddService ? (_jsx(AddServices, { onCancel: handleCancelAddService })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "flex justify-between items-center mb-6", children: [_jsx("h1", { className: "text-3xl font-bold", children: "All Services" }), _jsx(Button, { onClick: handleAddNewClick, children: "Add New Service" })] }), _jsx("div", { className: "md:hidden mb-4", children: _jsxs("button", { onClick: () => setShowFiltersMobile(!showFiltersMobile), className: "flex items-center gap-2 border px-3 py-2 rounded", children: [_jsx(SlidersHorizontal, { className: "w-4 h-4" }), _jsx("span", { className: "text-sm", children: "Filters" })] }) }), _jsxs("div", { className: `flex flex-col md:flex-row gap-4 mb-6 transition-all duration-300 ${showFiltersMobile ? "block" : "hidden"} md:flex`, children: [_jsx("input", { type: "text", placeholder: "Search services...", value: searchTerm, onChange: handleSearchChange, className: "border rounded px-3 py-2 w-full md:w-64" }), _jsxs("select", { value: sortBy, onChange: (e) => setSortBy(e.target.value), className: "border rounded px-3 py-2 w-full md:w-48", children: [_jsx("option", { value: "serviceName", children: "Sort by Name" }), _jsx("option", { value: "createdAt", children: "Sort by Date Created" }), _jsx("option", { value: "professional", children: "Sort by Professional" }), _jsx("option", { value: "month", children: "Sort by Month" }), _jsx("option", { value: "year", children: "Sort by Year" })] }), _jsxs("select", { value: sortOrder, onChange: (e) => setSortOrder(e.target.value), className: "border rounded px-3 py-2 w-full md:w-48", children: [_jsx("option", { value: "asc", children: "Ascending" }), _jsx("option", { value: "desc", children: "Descending" })] })] }), _jsx("div", { className: "grid gap-4", children: data?.services?.length ? (data.services.map((service) => (_jsx("div", { className: "border rounded-xl p-4 shadow-sm hover:shadow-md transition", children: _jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-xl font-semibold", children: service.serviceName }), _jsx("p", { className: "text-gray-500", children: service.description })] }), _jsxs("div", { className: "flex gap-3", children: [_jsx(Link, { href: `/services/component/AllServices/${service._id}`, children: _jsx(Button, { variant: "ghost", size: "icon", children: _jsx(Eye, { className: "w-5 h-5" }) }) }), _jsx(Link, { href: `/services/component/AllServices/edit/${service._id}`, children: _jsx(Button, { variant: "ghost", size: "icon", children: _jsx(Pencil, { className: "w-5 h-5 cursor-pointer" }) }) }), _jsx(Button, { onClick: () => handleDelete(service._id), variant: "ghost", size: "icon", children: _jsx(Trash2, { className: "w-5 h-5 text-red-500 cursor-pointer" }) })] })] }) }, service._id)))) : (_jsx("p", { children: "No services found." })) }), _jsx("div", { className: "flex justify-center mt-6 sm:hidden", children: _jsxs("div", { className: "flex items-center gap-1", children: [_jsx(Button, { onClick: () => setPage((p) => Math.max(1, p - 1)), disabled: page === 1, children: "<" }), (() => {
                                const total = data?.totalPages || 1;
                                const buttons = [];
                                buttons.push(1);
                                if (page > 2 && page < total - 1) {
                                    buttons.push("...", page, "...");
                                }
                                else if (page === 3) {
                                    buttons.push(2, 3, "...");
                                }
                                else if (page === total - 2) {
                                    buttons.push("...", total - 2, total - 1);
                                }
                                else {
                                    if (total > 1)
                                        buttons.push("...", total);
                                }
                                if (!buttons.includes(total) && total !== 1) {
                                    buttons.push(total);
                                }
                                return buttons.map((p, i) => p === "..." ? (_jsx("span", { className: "px-1 text-gray-400", children: "..." }, `mobile-ellipsis-${i}`)) : (_jsx(Button, { onClick: () => setPage(p), className: `px-3 py-1 ${p === page ? "bg-green-600 text-white" : ""}`, variant: p === page ? "default" : "outline", children: p }, `mobile-page-${p}`)));
                            })(), _jsx(Button, { onClick: () => setPage((p) => Math.min(data?.totalPages || 1, p + 1)), disabled: page === data?.totalPages, children: ">" })] }) }), _jsx("div", { className: "justify-center mt-6 hidden sm:flex", children: _jsxs("div", { className: "flex items-center gap-1", children: [_jsx(Button, { onClick: () => setPage((p) => Math.max(1, p - 1)), disabled: page === 1, children: "<" }), (() => {
                                const total = data?.totalPages || 1;
                                const buttons = [];
                                if (total <= 7) {
                                    for (let i = 1; i <= total; i++)
                                        buttons.push(i);
                                }
                                else {
                                    if (page <= 3) {
                                        buttons.push(1, 2, 3, 4, "...", total);
                                    }
                                    else if (page >= total - 2) {
                                        buttons.push(1, "...", total - 3, total - 2, total - 1, total);
                                    }
                                    else {
                                        buttons.push(1, "...", page - 1, page, page + 1, "...", total);
                                    }
                                }
                                return buttons.map((p, i) => p === "..." ? (_jsx("span", { className: "px-2 text-gray-400", children: "..." }, `desktop-ellipsis-${i}`)) : (_jsx(Button, { onClick: () => setPage(p), className: `px-3 py-1 ${p === page ? "bg-green-600 text-white" : ""}`, variant: p === page ? "default" : "outline", children: p }, `desktop-page-${p}`)));
                            })(), _jsx(Button, { onClick: () => setPage((p) => Math.min(data?.totalPages || 1, p + 1)), disabled: page === data?.totalPages, children: ">" })] }) })] })) }));
};
export default ServicesPage;
