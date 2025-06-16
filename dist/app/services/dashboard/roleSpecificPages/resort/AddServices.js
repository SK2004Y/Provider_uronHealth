//3rd
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useCreateResortServiceMutation } from "../../../../../redux/features/services/resort/serviceApi";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import styles from "../../../../styles/Service.styles";
// Predefined image categories
const IMAGE_CATEGORIES = [
    "Room Entrance",
    "Bed",
    "Bathroom",
    "Toilet Seat",
    "Sitting Space",
    "Balcony",
];
const CATEGORIES = [
    { value: "Room", label: "Room" },
    { value: "Service", label: "Service" },
    { value: "Package", label: "Package" },
];
const ResortServiceForm = () => {
    const [geo, setGeo] = useState({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    });
    // Manage images per category + custom
    const [categoryImages, setCategoryImages] = useState(IMAGE_CATEGORIES.reduce((acc, cat) => ({ ...acc, [cat]: [] }), {}));
    const [customImages, setCustomImages] = useState([]);
    // Video uploads (1-3)
    const [videos, setVideos] = useState([]);
    const [createResortService, { isLoading }] = useCreateResortServiceMutation();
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
    // Handle category image upload
    const handleCategoryImageChange = (category, files) => {
        if (!files)
            return;
        const selected = Array.from(files).slice(0, 5);
        setCategoryImages((prev) => ({ ...prev, [category]: selected }));
    };
    // Handle custom images
    const handleCustomImageChange = (e) => {
        if (!e.target.files)
            return;
        const selected = Array.from(e.target.files).slice(0, 5 - customImages.length);
        setCustomImages((prev) => [...prev, ...selected]);
    };
    const removeCustomImage = (idx) => {
        setCustomImages((prev) => prev.filter((_, i) => i !== idx));
    };
    // Handle video uploads
    const handleVideoChange = (e) => {
        if (!e.target.files)
            return;
        const selected = Array.from(e.target.files).slice(0, 3);
        setVideos(selected);
    };
    const removeVideo = (idx) => {
        setVideos((prev) => prev.filter((_, i) => i !== idx));
    };
    // Form values
    const initialValues = {
        userId: user?._id || "",
        category: "",
        serviceName: "",
        description: "",
        price: "",
        priceDays: "",
        address: geo.address,
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            landmark: geo.landmark,
        },
    };
    // Validation
    const validationSchema = Yup.object({
        category: Yup.string().required("Select a category"),
        serviceName: Yup.string().required("Required"),
        description: Yup.string().required("Required"),
        price: Yup.number().required("Required").min(0),
        priceDays: Yup.number().required("Enter days").min(1),
    });
    const handleSubmit = async (values, helpers) => {
        const formData = new FormData();
        formData.append("category", values.category);
        formData.append("userId", values.userId);
        formData.append("serviceName", values.serviceName);
        formData.append("description", values.description);
        formData.append("price", values.price);
        formData.append("priceDays", values.priceDays);
        formData.append("location", JSON.stringify(values.location));
        // append category images
        Object.entries(categoryImages).forEach(([cat, files]) => {
            files.forEach((file) => formData.append(`images[${cat}]`, file));
        });
        // append custom images
        customImages.forEach((file) => formData.append("customImages", file));
        // append videos
        videos.forEach((file) => formData.append("videos", file));
        try {
            await createResortService(formData).unwrap();
            toast.success("Service Created");
            action === "save_new"
                ? helpers.resetForm()
                : router.push("/services/dashboard");
        }
        catch (e) {
            toast.error(e?.data?.message || "Error");
        }
    };
    return (_jsxs("div", { className: styles.container, children: [_jsx("h2", { className: "text-2xl font-bold mb-6 text-center", children: "Add Resort Service" }), _jsx(Formik, { initialValues: initialValues, validationSchema: validationSchema, onSubmit: handleSubmit, children: ({ values, submitForm, setFieldValue }) => (_jsxs(Form, { className: styles.formGrid, children: [_jsxs("div", { className: "md:col-span-2", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-1", children: "Category" }), _jsx("div", { className: "flex gap-4", children: CATEGORIES.map((opt) => (_jsxs("label", { className: "flex items-center gap-2", children: [_jsx(Field, { type: "radio", name: "category", value: opt.value, className: "form-radio text-blue-600" }), _jsx("span", { children: opt.label })] }, opt.value))) }), _jsx(ErrorMessage, { name: "category", component: "div", className: "text-red-500 text-sm mt-1" })] }), _jsxs("div", { className: styles.fieldWrapper, children: [_jsx("label", { className: styles.label, children: "Service Name" }), _jsx(Field, { name: "serviceName", className: styles.input }), _jsx(ErrorMessage, { name: "serviceName", component: "div", className: styles.error })] }), _jsxs("div", { className: styles.fullWidth, children: [_jsx("label", { className: styles.label, children: "Description" }), _jsx(Field, { as: "textarea", name: "description", className: styles.textarea, rows: 4 }), _jsx(ErrorMessage, { name: "description", component: "div", className: styles.error })] }), _jsxs("div", { children: [_jsx("label", { className: styles.label, children: "Price (\u20B9)" }), _jsx(Field, { name: "price", type: "number", className: styles.input }), _jsx(ErrorMessage, { name: "price", component: "div", className: styles.error })] }), _jsxs("div", { children: [_jsx("label", { className: styles.label, children: "Valid For (Days)" }), _jsx(Field, { name: "priceDays", type: "number", className: styles.input }), _jsx(ErrorMessage, { name: "priceDays", component: "div", className: styles.error })] }), _jsx("div", { className: "md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4", children: IMAGE_CATEGORIES.map((cat) => (_jsxs("div", { className: "flex flex-col items-center justify-center border-2 border-dashed rounded-lg p-4 hover:border-blue-500 transition cursor-pointer", onClick: () => document.getElementById(`cat-upload-${cat}`)?.click(), children: [_jsx("input", { type: "file", id: `cat-upload-${cat}`, accept: "image/*", multiple: true, className: "hidden", onChange: (e) => handleCategoryImageChange(cat, e.target.files) }), categoryImages[cat]?.length ? (_jsx("img", { src: URL.createObjectURL(categoryImages[cat][0]), alt: cat, className: "w-24 h-24 object-cover rounded mb-2" })) : (_jsx("div", { className: "w-24 h-24 flex items-center justify-center bg-gray-100 rounded mb-2", children: _jsx("span", { className: "text-gray-500 text-sm text-center", children: cat }) })), _jsx("span", { className: "text-sm font-medium text-gray-700", children: cat })] }, cat))) }), _jsxs("div", { className: styles.fullWidth, children: [_jsx("label", { className: styles.label, children: "Custom Images" }), _jsx("input", { type: "file", multiple: true, accept: "image/*", onChange: handleCustomImageChange, className: "mt-1" }), _jsx("div", { className: "flex flex-wrap gap-3 mt-2", children: customImages.map((file, idx) => (_jsxs("div", { className: "relative w-24 h-24 border rounded overflow-hidden", children: [_jsx("img", { src: URL.createObjectURL(file), className: "object-cover w-full h-full" }), _jsx("button", { type: "button", onClick: () => removeCustomImage(idx), className: "absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs", children: "\u00D7" })] }, idx))) })] }), _jsxs("div", { className: styles.fullWidth, children: [_jsx("label", { className: styles.label, children: "Videos (max 3)" }), _jsx("input", { type: "file", multiple: true, accept: "video/*", onChange: handleVideoChange, className: "mt-1" }), _jsx("div", { className: "flex flex-wrap gap-3 mt-2", children: videos.map((file, idx) => (_jsxs("div", { className: "relative w-32 h-20 border rounded overflow-hidden flex items-center justify-center bg-black text-white text-xs", children: [_jsx("video", { src: URL.createObjectURL(file), className: "object-cover w-full h-full" }), _jsx("button", { type: "button", onClick: () => removeVideo(idx), className: "absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs", children: "\u00D7" })] }, idx))) })] }), _jsxs("div", { className: "md:col-span-2", children: [_jsx("div", { className: "flex items-center justify-between mb-2", children: _jsx("button", { type: "button", className: "text-blue-600 underline text-sm cursor-pointer", onClick: async () => {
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
                                        }, children: "\uD83D\uDCCDShare Location" }) }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4" })] }), _jsxs("div", { className: styles.buttonGroup, children: [_jsx("button", { type: "button", onClick: () => {
                                        setAction("save");
                                        submitForm();
                                    }, disabled: isLoading, className: `${styles.button} ${styles.save}`, children: "Save & Next" }), _jsx("button", { type: "button", onClick: () => {
                                        setAction("save_new");
                                        submitForm();
                                    }, disabled: isLoading, className: `${styles.button} ${styles.saveNew}`, children: "Save & New" })] })] })) })] }));
};
export default ResortServiceForm;
