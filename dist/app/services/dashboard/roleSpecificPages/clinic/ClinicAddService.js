"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useCreateClinicServiceMutation } from "../../../../../redux/features/services/clinic/serviceApi";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
// import styles from "../../../../styles/Service.styles/styles"; // CSS module exported as TS
import styles from "../../../../styles/Service.styles";
// Define static options
const CATEGORIES = [
    { value: "Consultancy", label: "Consultancy" },
    { value: "Procedure", label: "Procedure" },
    { value: "Ancillary", label: "Ancillary" },
];
const MODES = [
    { value: "Online", label: "Online" },
    { value: "Inhome", label: "Inhome" },
    { value: "Hybrid", label: "Hybrid" },
    { value: "e_clinic", label: "e-clinic" },
];
const ClinicServiceForm = () => {
    // Geolocation state
    const [geo, setGeo] = useState({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    });
    // Image upload state
    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [createClinicService, { isLoading }] = useCreateClinicServiceMutation();
    const user = useSelector((state) => state.auth.user);
    const router = useRouter();
    const [action, setAction] = useState("save");
    // Fetch location
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            const res = await fetch(`https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}`);
            const data = await res.json();
            setGeo({
                lat: latitude.toString(),
                lon: longitude.toString(),
                city: data.address.city || "",
                state: data.address.state || "",
                pincode: data.address.postcode || "",
                address: data.display_name || "",
                landmark: data.address.suburb || "",
            });
        });
    }, []);
    // Handle multiple image selection
    const handleImageChange = (e) => {
        if (!e.target.files)
            return;
        const selected = Array.from(e.target.files);
        const total = [...images, ...selected].slice(0, 5); // limit to max 5 images
        setImages(total);
        const totalPreviews = total.map((file) => URL.createObjectURL(file));
        setPreviews(totalPreviews);
    };
    const removeImage = (index) => {
        const imgs = [...images];
        imgs.splice(index, 1);
        setImages(imgs);
        const prev = imgs.map((file) => URL.createObjectURL(file));
        setPreviews(prev);
    };
    // Initial form values
    const initialValues = {
        userId: user?._id || "",
        category: "",
        modes: [],
        serviceName: "",
        description: "",
        offlinePrice: "",
        onlinePrice: "",
        estimatedPrice: "",
        homeServicePrice: "",
        hybridServicePrice: "",
        e_clinicServicePrice: "",
        address: geo.address,
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            landmark: geo.landmark,
        },
    };
    // Validation schema
    const validationSchema = Yup.object({
        category: Yup.string().required("Select a category"),
        modes: Yup.array().min(1, "Select at least one mode"),
        serviceName: Yup.string().required("Service name required"),
        description: Yup.string().required("Description required"),
        estimatedPrice: Yup.string(),
        homeServicePrice: Yup.number().when("modes", {
            is: (m) => m.includes("Inhome"),
            then: (s) => s.required().min(1),
        }),
        hybridServicePrice: Yup.number().when("modes", {
            is: (m) => m.includes("Hybrid"),
            then: (s) => s.required().min(1),
        }),
        e_clinicServicePrice: Yup.number().when("modes", {
            is: (m) => m.includes("e-clinic"),
            then: (s) => s.required().min(1),
        }),
        onlinePrice: Yup.number().when("modes", {
            is: (m) => m.includes("Online"),
            then: (s) => s.required().min(0),
        }),
        offlinePrice: Yup.number().when("modes", {
            is: (m) => m.includes("Online"),
            then: (s) => s.required().min(0),
        }),
    });
    // Submit logic
    const handleSubmit = async (values, formikHelpers) => {
        const formData = new FormData();
        formData.append("userId", values.userId);
        formData.append("category", values.category);
        values.modes.forEach((m, i) => formData.append(`modes[${i}]`, m));
        formData.append("serviceName", values.serviceName);
        formData.append("description", values.description);
        formData.append("onlinePrice", values.onlinePrice);
        formData.append("estimatedPrice", values.estimatedPrice);
        formData.append("offlinePrice", values.offlinePrice);
        formData.append("onlinePrice", values.onlinePrice);
        formData.append("homeServicePrice", values.homeServicePrice);
        formData.append("hybridServicePrice", values.hybridServicePrice);
        formData.append("e_clinicServicePrice", values.e_clinicServicePrice);
        formData.append("location", JSON.stringify(values.location));
        images.forEach((img, idx) => formData.append(`serviceImages`, img));
        try {
            const res = await createClinicService(formData).unwrap();
            console.log(`response of clinic`, res);
            toast.success("Service created successfully");
            action === "save_new"
                ? formikHelpers.resetForm()
                : router.push("/services/dashboard");
        }
        catch (err) {
            toast.error(err?.data?.message || "Submission failed");
        }
    };
    return (_jsxs("div", { className: styles.container, children: [_jsx("h2", { className: "text-2xl font-bold text-gray-800 mb-4 text-center", children: "Add Clinic Service" }), _jsx(Formik, { initialValues: initialValues, enableReinitialize: true, validationSchema: validationSchema, onSubmit: handleSubmit, children: ({ values, submitForm }) => (_jsxs(Form, { className: styles.formGrid, children: [_jsxs("div", { className: styles.fullWidth, children: [_jsx("label", { className: styles.label, children: "Category" }), _jsx("div", { className: styles.optionGroup, children: CATEGORIES.map((opt) => (_jsxs("label", { className: styles.optionLabel, children: [_jsx(Field, { type: "radio", name: "category", value: opt.value, className: "form-radio text-blue-600" }), _jsx("span", { children: opt.label })] }, opt.value))) }), _jsx(ErrorMessage, { name: "category", component: "div", className: styles.error })] }), _jsxs("div", { className: styles.fieldWrapper, children: [_jsx("label", { className: styles.label, children: "Service Name" }), _jsx(Field, { name: "serviceName", className: styles.input }), _jsx(ErrorMessage, { name: "serviceName", component: "div", className: styles.error })] }), _jsxs("div", { className: styles.fullWidth, children: [_jsx("label", { className: styles.label, children: "Description" }), _jsx(Field, { as: "textarea", name: "description", className: styles.textarea, rows: 6 }), _jsx(ErrorMessage, { name: "description", component: "div", className: styles.error })] }), _jsxs("div", { className: styles.fieldWrapper, children: [_jsx("label", { className: styles.label, children: "Can Be Served" }), _jsx("div", { className: styles.optionGroup, children: MODES.map((opt) => (_jsxs("label", { className: styles.optionLabel, children: [_jsx(Field, { type: "checkbox", name: "modes", value: opt.value, className: "form-checkbox text-blue-600" }), _jsx("span", { children: opt.label })] }, opt.value))) }), _jsx(ErrorMessage, { name: "modes", component: "div", className: styles.error })] }), values.modes.includes("Online") && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Online Service Price" }), _jsx(Field, { name: "onlinePrice", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "onlinePrice", component: "div", className: "text-red-500 text-sm mt-1" })] })), values.modes.includes("Inhome") && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "In-Home Service Price" }), _jsx(Field, { name: "homeServicePrice", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "homeServicePrice", component: "div", className: "text-red-500 text-sm mt-1" })] })), values.modes.includes("Hybrid") && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "Hybrid Service Price" }), _jsx(Field, { name: "hybridServicePrice", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "hybridServicePrice", component: "div", className: "text-red-500 text-sm mt-1" })] })), values.modes.includes("e_clinic") && (_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700", children: "e-clinic Service Price" }), _jsx(Field, { name: "e_clinicServicePrice", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-blue-300" }), _jsx(ErrorMessage, { name: "e_clinicServicePrice", component: "div", className: "text-red-500 text-sm mt-1" })] })), _jsxs("div", { className: styles.fullWidth, children: [_jsx("label", { className: styles.label, children: "Service Images (max 5)" }), _jsx("input", { type: "file", multiple: true, accept: "image/*", onChange: handleImageChange, className: "mt-1" }), _jsx("div", { className: "flex flex-wrap gap-4 mt-2", children: previews.map((src, idx) => (_jsxs("div", { className: "relative w-24 h-24 border rounded overflow-hidden", children: [_jsx("img", { src: src, alt: `preview-${idx}`, className: "object-cover w-full h-full" }), _jsx("button", { type: "button", onClick: () => removeImage(idx), className: "absolute top-1 right-1 bg-red-600 text-white rounded-full p-1 text-xs", children: "\u00D7" })] }, idx))) })] }), _jsxs("div", { className: styles.buttonGroup, children: [_jsx("button", { type: "button", onClick: () => {
                                        setAction("save");
                                        submitForm();
                                    }, disabled: isLoading, className: `${styles.button} ${styles.save}`, children: "Save" }), _jsx("button", { type: "button", onClick: () => {
                                        setAction("save_new");
                                        submitForm();
                                    }, disabled: isLoading, className: `${styles.button} ${styles.saveNew}`, children: "Save & New" })] })] })) })] }));
};
export default ClinicServiceForm;
