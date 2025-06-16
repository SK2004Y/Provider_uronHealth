//5th
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useCreateRadiologyServiceMutation } from "../../../../../redux/features/services/radiology/serviceApi";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
// Define static options
const CATEGORIES = [
    { value: "X-Ray", label: "X-Ray" },
    { value: "MRI", label: "MRI" },
    { value: "CT-Scan", label: "CT-Scan" },
];
const MODES = [
    { value: "online", label: "Online" },
    { value: "inhome", label: "Inhome" },
];
const REPORTS = [
    { value: "center", label: "Collected from Center" },
    { value: "whatsapp", label: "Sent by WhatsApp" },
    { value: "courier", label: "Delivered by Courier" },
    { value: "person", label: "Delivered by Person" },
];
const RadiologyServiceForm = () => {
    // Local state for geolocation and preview
    const [geo, setGeo] = useState({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    });
    const [avatarPreview, setAvatarPreview] = useState(null);
    // Redux mutation hook + loading state
    const [createRadiologyService, { isLoading }] = useCreateRadiologyServiceMutation();
    const user = useSelector((state) => state.auth.user);
    const router = useRouter();
    const [action, setAction] = useState("save");
    // Fetch user address via geolocation
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            const res = await fetch(`https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}`);
            const data = await res.json();
            setGeo({
                lat: String(latitude),
                lon: String(longitude),
                city: data.address.city || "",
                state: data.address.state || "",
                pincode: data.address.postcode || "",
                address: data.display_name || "",
                landmark: data.address.suburb || "",
            });
        });
    }, []);
    // Initial form values
    const initialValues = {
        userId: user?._id || "",
        category: "",
        modes: [],
        reports: [],
        serviceName: "",
        description: "",
        fee: "",
        estimatedPrice: "",
        homeServicePrice: "",
        courierFee: "",
        personFee: "",
        address: geo.address,
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            landmark: geo.landmark,
        },
        avatar: null,
    };
    // Validation schema
    const validationSchema = Yup.object({
        category: Yup.string().required("Select a category"),
        modes: Yup.array().min(1, "Select at least one mode"),
        homeServicePrice: Yup.number().when("modes", {
            is: (m) => m.includes("inhome"),
            then: (s) => s.required("Required").min(1),
            otherwise: (s) => s.notRequired(),
        }),
        reports: Yup.array().min(1, "Select at least one report type"),
        serviceName: Yup.string().required("Service name required"),
        description: Yup.string().required("Description required"),
        fee: Yup.number().required("Fee required").min(0),
        estimatedPrice: Yup.string(),
        courierFee: Yup.number().when("reports", {
            is: (r) => r.includes("courier"),
            then: (s) => s.required("Required").min(0),
            otherwise: (s) => s.notRequired(),
        }),
        personFee: Yup.number().when("reports", {
            is: (r) => r.includes("person"),
            then: (s) => s.required("Required").min(0),
            otherwise: (s) => s.notRequired(),
        }),
    });
    // Handle image upload preview
    const handleAvatarChange = (e, setFieldValue) => {
        const file = e.target.files?.[0] || null;
        setFieldValue("avatar", file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setAvatarPreview(reader.result);
            reader.readAsDataURL(file);
        }
    };
    // Form submit logic
    const handleSubmit = async (values, formikHelpers) => {
        const formData = new FormData();
        if (values.avatar)
            formData.append("avatar", values.avatar);
        values.modes.forEach((m, i) => formData.append(`modes[${i}]`, m));
        // Construct reports array of objects as per backend schema
        const reportsPayload = values.reports.map((r) => ({
            reportsname: r,
            courierFee: values.courierFee || 0,
            personFee: values.personFee || 0,
        }));
        formData.append("reports", JSON.stringify(reportsPayload));
        if (values.modes.includes("inhome"))
            formData.append("homeServicePrice", values.homeServicePrice);
        [
            "category",
            "serviceName",
            "description",
            "fee",
            "estimatedPrice",
            "address",
            "userId",
        ].forEach((key) => {
            formData.append(key, values[key]);
        });
        formData.append("location", JSON.stringify(values.location));
        formData.append("courierFee", values.courierFee || "0");
        formData.append("personFee", values.personFee || "0");
        try {
            await createRadiologyService(formData).unwrap();
            toast.success("Service added!");
            action === "save_new"
                ? formikHelpers.resetForm()
                : router.push("/services/dashboard");
        }
        catch (err) {
            toast.error(err?.data?.message || "Failed");
        }
    };
    return (_jsxs("div", { className: "max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg", children: [_jsx("h2", { className: "text-2xl font-bold text-gray-800 mb-4 text-center", children: "Add Radiology Service" }), _jsx(Formik, { initialValues: initialValues, enableReinitialize: true, validationSchema: validationSchema, onSubmit: handleSubmit, children: ({ values, setFieldValue, submitForm }) => (_jsxs(Form, { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { className: "md:col-span-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-1", children: "Category" }), _jsx("div", { className: "flex gap-4", children: CATEGORIES.map((opt) => (_jsxs("label", { className: "flex items-center gap-2", children: [_jsx(Field, { type: "radio", name: "category", value: opt.value, className: "form-radio text-blue-600" }), _jsx("span", { children: opt.label })] }, opt.value))) }), _jsx(ErrorMessage, { name: "category", component: "div", className: "text-red-500 text-sm mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Service Name" }), _jsx(Field, { name: "serviceName", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "serviceName", component: "div", className: "text-red-500 text-sm mt-1" })] }), _jsxs("div", { className: "md:col-span-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Description" }), _jsx(Field, { as: "textarea", name: "description", rows: 6, className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "description", component: "div", className: "text-red-500 text-sm mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-1", children: "Can Be Served" }), _jsx("div", { className: "flex gap-4", children: MODES.map((opt) => (_jsxs("label", { className: "flex items-center gap-2", children: [_jsx(Field, { type: "checkbox", name: "modes", value: opt.value, className: "form-checkbox text-blue-600" }), _jsx("span", { children: opt.label })] }, opt.value))) }), _jsx(ErrorMessage, { name: "modes", component: "div", className: "text-red-500 text-sm mt-1" })] }), values.modes.includes("inhome") && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "In-Home Service Price" }), _jsx(Field, { name: "homeServicePrice", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "homeServicePrice", component: "div", className: "text-red-500 text-sm mt-1" })] })), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Fee (Rs)" }), _jsx(Field, { name: "fee", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "fee", component: "div", className: "text-red-500 text-sm mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Estimated Price" }), _jsx(Field, { name: "estimatedPrice", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "estimatedPrice", component: "div", className: "text-red-500 text-sm mt-1" })] }), _jsxs("div", { className: "md:col-span-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-1", children: "Reports" }), _jsx("div", { className: "flex flex-wrap gap-4", children: REPORTS.map((opt) => (_jsxs("label", { className: "flex items-center gap-2", children: [_jsx(Field, { type: "checkbox", name: "reports", value: opt.value, className: "form-checkbox text-blue-600" }), _jsx("span", { children: opt.label })] }, opt.value))) }), _jsx(ErrorMessage, { name: "reports", component: "div", className: "text-red-500 text-sm mt-1" })] }), values.reports.includes("courier") && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Courier Fee (Rs)" }), _jsx(Field, { name: "courierFee", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "courierFee", component: "div", className: "text-red-500 text-sm mt-1" })] })), values.reports.includes("person") && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Person Fee (Rs)" }), _jsx(Field, { name: "personFee", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "personFee", component: "div", className: "text-red-500 text-sm mt-1" })] })), _jsxs("div", { className: "md:col-span-2", children: [_jsx("div", { className: "flex items-center justify-between mb-2", children: _jsx("button", { type: "button", className: "text-blue-600 underline text-sm cursor-pointer", onClick: async () => {
                                            if (navigator.geolocation) {
                                                navigator.geolocation.getCurrentPosition(async (pos) => {
                                                    const { latitude, longitude } = pos.coords;
                                                    const res = await fetch(`https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}`);
                                                    const data = await res.json();
                                                    const locData = {
                                                        coordinates: [
                                                            longitude.toString(),
                                                            latitude.toString(),
                                                        ],
                                                        city: data.address.city || "",
                                                        state: data.address.state || "",
                                                        pincode: data.address.postcode || "",
                                                        address: data.display_name || "",
                                                        landmark: data.address.suburb ||
                                                            data.address.neighbourhood ||
                                                            "",
                                                    };
                                                    // Update Formik fields
                                                    setFieldValue("location", locData);
                                                    toast.success("Location fetched successfully!");
                                                });
                                            }
                                            else {
                                                toast.error("Geolocation is not supported by this browser.");
                                            }
                                        }, children: "\uD83D\uDCCDShare Location" }) }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" })] }), _jsxs("div", { className: "md:col-span-2 flex gap-4", children: [_jsx("button", { type: "button", onClick: () => {
                                        setAction("save");
                                        submitForm();
                                    }, disabled: isLoading, className: "flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700 transition", children: isLoading && action === "save" ? "Saving..." : "Save" }), _jsx("button", { type: "button", onClick: () => {
                                        setAction("save_new");
                                        submitForm();
                                    }, disabled: isLoading, className: "flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition", children: isLoading && action === "save_new"
                                        ? "Saving..."
                                        : "Save & New" })] })] })) })] }));
};
export default RadiologyServiceForm;
