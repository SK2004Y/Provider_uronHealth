"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useParams, useRouter } from "next/navigation";
import { useGetDoctorServiceByIdQuery, useDeleteDoctorServiceMutation, useToggleDoctorServiceFieldMutation, } from "../../../../../redux/features/services/dprofile/ServiceApi";
import Image from "next/image";
import toast from "react-hot-toast";
import ToggleSwitch from "@/components/ui/ToggleSwitch"; // your custom switch
export default function ServiceDetailPage() {
    const { serviceId } = useParams();
    const id = serviceId;
    const router = useRouter();
    const { data, isLoading } = useGetDoctorServiceByIdQuery(id, {
        refetchOnMountOrArgChange: true,
    });
    console.log("Service data:", data);
    console.log("Service ID get :", id);
    const [deleteService] = useDeleteDoctorServiceMutation();
    const [toggleDoctorServiceField] = useToggleDoctorServiceFieldMutation();
    const handleDelete = async () => {
        try {
            await deleteService(id).unwrap();
            toast.success("Deleted successfully");
            router.push("/services/dashboard");
        }
        catch {
            toast.error("Failed to delete");
        }
    };
    const handleToggle = async (field, value) => {
        try {
            const respon = await toggleDoctorServiceField({ id, field, value }).unwrap();
            console.log(`respon data is ${respon}`, respon);
            toast.success(`${field === "isAvailable" ? "Availability" : "Lead"} updated`);
        }
        catch {
            toast.error("Failed to update");
        }
    };
    if (isLoading)
        return _jsx("p", { className: "text-center", children: "Loading..." });
    const { image, serviceName, fee, description, isAvailable, lead } = data?.service || {};
    return (_jsxs("div", { className: "max-w-3xl mx-auto p-6 space-y-6 container", children: [_jsx(Image, { src: image, alt: serviceName, width: 800, height: 300, className: "w-full h-64 object-cover rounded-md" }), _jsx("h1", { className: "text-3xl font-bold", children: serviceName }), _jsxs("p", { className: "text-xl text-green-600", children: ["\u20B9", fee] }), _jsx("p", { className: "text-gray-700", children: description }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between border rounded-md p-4 shadow-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "font-medium", children: "Availability" }), _jsx("p", { className: "text-sm text-gray-500", children: "Toggle to make the service available or unavailable." })] }), _jsx(ToggleSwitch, { id: "isAvailable", checked: !!isAvailable, onChange: (value) => handleToggle("isAvailable", value) })] }), _jsxs("div", { className: "flex items-center justify-between border rounded-md p-4 shadow-sm", children: [_jsxs("div", { children: [_jsx("p", { className: "font-medium", children: "Lead Generation" }), _jsx("p", { className: "text-sm text-gray-500", children: "Toggle to enable or disable lead generation." })] }), _jsx(ToggleSwitch, { id: "lead", checked: !!lead, onChange: (value) => handleToggle("lead", value) })] })] }), _jsxs("div", { className: "flex gap-4 mt-6", children: [_jsx("button", { onClick: () => router.push(`/services/component/AllServices/edit/${id}`), className: "bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition", children: "Edit" }), _jsx("button", { onClick: handleDelete, className: "bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition", children: "Delete" })] })] }));
}
