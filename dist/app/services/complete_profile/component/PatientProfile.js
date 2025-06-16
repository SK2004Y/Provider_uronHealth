"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Formik, Form, Field, ErrorMessage, FieldArray } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Select from "react-select";
import { useCreatePatientMutation } from "@/redux/features/patients/patientApi";
// Blood group options for dropdown
const bloodGroupOptions = [
    { value: "A+", label: "A+" },
    { value: "A-", label: "A-" },
    { value: "B+", label: "B+" },
    { value: "B-", label: "B-" },
    { value: "AB+", label: "AB+" },
    { value: "AB-", label: "AB-" },
    { value: "O+", label: "O+" },
    { value: "O-", label: "O-" },
];
// Reusable form field component
export const FormField = ({ label, name, type = "text", as = "input" }) => (_jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("label", { htmlFor: name, className: "text-sm font-semibold text-gray-700", children: label }), _jsx(Field, { id: name, name: name, type: type, as: as, className: "border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" }), _jsx(ErrorMessage, { name: name, component: "div", className: "text-red-500 text-sm" })] }));
const PatientProfileForm = () => {
    // Avatar preview state
    const [avatarPreview, setAvatarPreview] = useState(null);
    // RTK Query mutation hook
    const [createPatient, { isLoading, isSuccess }] = useCreatePatientMutation();
    // Get current user from Redux
    const user = useSelector((state) => state.auth.user);
    const router = useRouter();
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
    // Fetch geolocation on mount
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            const resp = await fetch(`https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}`);
            const data = await resp.json();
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
    // Redirect after successful creation
    useEffect(() => {
        if (isSuccess) {
            toast.success("Patient profile created successfully!");
            router.push("/");
        }
    }, [isSuccess, router]);
    // Initial form values
    const initialValues = {
        userId: user?._id || "",
        name: "",
        bloodGroup: "",
        dob: "",
        allergies: "",
        // emergencyContacts: one or more entries
        emergencyContacts: [{ name: "", phone: "", relation: "" }],
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            address: geo.address,
            landmark: geo.landmark,
        },
        avatar: null,
    };
    // Validation schema
    const validationSchema = Yup.object().shape({
        name: Yup.string().required("Name is required"),
        bloodGroup: Yup.string().required("Blood group is required"),
        dob: Yup.date().required("Date of birth is required"),
        emergencyContacts: Yup.array()
            .of(Yup.object().shape({
            name: Yup.string().required("Contact name required"),
            phone: Yup.string().required("Phone number required"),
            relation: Yup.string(),
        }))
            .min(1, "Add at least one contact"),
        location: Yup.object().shape({
            coordinates: Yup.array().of(Yup.string().required()).length(2),
            city: Yup.string(),
            state: Yup.string(),
            pincode: Yup.string(),
            address: Yup.string(),
            landmark: Yup.string(),
        }),
    });
    // Avatar change handler
    const handleAvatarChange = (e, setFieldValue) => {
        const file = e.currentTarget.files?.[0] ?? null;
        setFieldValue("avatar", file);
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => setAvatarPreview(reader.result);
            reader.readAsDataURL(file);
        }
        else {
            setAvatarPreview(null);
        }
    };
    // Form submit handler
    const handleSubmit = async (values) => {
        const formData = new FormData();
        if (values.avatar)
            formData.append("avatar", values.avatar);
        formData.append("location", JSON.stringify({
            coordinates: values.location.coordinates,
            city: values.location.city,
            state: values.location.state,
            pincode: values.location.pincode,
            address: values.location.address,
            landmark: values.location.landmark,
        }));
        formData.append("userId", values.userId);
        formData.append("name", values.name);
        formData.append("bloodGroup", values.bloodGroup);
        formData.append("dob", values.dob);
        formData.append("allergies", values.allergies);
        // Append each emergency contact
        values.emergencyContacts.forEach((contact, idx) => {
            formData.append(`emergencyContacts[${idx}][name]`, contact.name);
            formData.append(`emergencyContacts[${idx}][phone]`, contact.phone);
            formData.append(`emergencyContacts[${idx}][relation]`, contact.relation);
        });
        try {
            await createPatient(formData).unwrap();
        }
        catch (err) {
            // console.error("Submission error:", err);
            toast.error(err.data?.message || "Failed to submit");
        }
    };
    return (_jsxs("div", { className: "max-w-4xl mx-auto p-8 bg-white shadow-lg rounded-2xl my-10", children: [_jsx("h1", { className: "text-3xl font-bold text-blue-600 mb-6 text-center", children: "Create Patient Profile" }), _jsx(Formik, { initialValues: initialValues, enableReinitialize: true, validationSchema: validationSchema, onSubmit: handleSubmit, children: ({ setFieldValue, values }) => (_jsxs(Form, { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsx(FormField, { label: "Full Name", name: "name" }), _jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("label", { htmlFor: "bloodGroup", className: "text-sm font-semibold text-gray-700", children: "Blood Group" }), _jsx(Select, { inputId: "bloodGroup", options: bloodGroupOptions, value: bloodGroupOptions.find((opt) => opt.value === values.bloodGroup), onChange: (opt) => setFieldValue("bloodGroup", opt?.value) }), _jsx(ErrorMessage, { name: "bloodGroup", component: "div", className: "text-red-500 text-sm" })] }), _jsx(FormField, { label: "Date of Birth", name: "dob", type: "date" }), _jsx(FormField, { label: "Allergies (if any)", name: "allergies" }), _jsxs("div", { className: "md:col-span-2", children: [_jsx("h2", { className: "text-xl font-semibold text-gray-800 mb-2", children: "Emergency Contacts" }), _jsx(FieldArray, { name: "emergencyContacts", children: (arrayHelpers) => (_jsxs("div", { className: "space-y-4", children: [values.emergencyContacts.map((_, idx) => (_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4 items-end", children: [_jsxs("div", { children: [_jsx("label", { className: "text-sm font-medium text-gray-700", children: "Name" }), _jsx(Field, { name: `emergencyContacts[${idx}].name`, className: "w-full border px-3 py-2 rounded" }), _jsx(ErrorMessage, { name: `emergencyContacts[${idx}].name`, component: "div", className: "text-red-500 text-xs" })] }), _jsxs("div", { children: [_jsx("label", { className: "text-sm font-medium text-gray-700", children: "Phone" }), _jsx(Field, { name: `emergencyContacts[${idx}].phone`, className: "w-full border px-3 py-2 rounded" }), _jsx(ErrorMessage, { name: `emergencyContacts[${idx}].phone`, component: "div", className: "text-red-500 text-xs" })] }), _jsxs("div", { children: [_jsx("label", { className: "text-sm font-medium text-gray-700", children: "Relation" }), _jsx(Field, { name: `emergencyContacts[${idx}].relation`, className: "w-full border px-3 py-2 rounded" })] }), _jsx("button", { type: "button", onClick: () => arrayHelpers.remove(idx), className: "text-red-600 hover:text-red-800", children: "Remove" })] }, idx))), _jsx("button", { type: "button", onClick: () => arrayHelpers.push({ name: "", phone: "", relation: "" }), className: "mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600", children: "+ Add Contact" })] })) })] }), _jsxs("div", { className: "md:col-span-2", children: [_jsx("button", { type: "button", className: "text-blue-600 underline text-sm mb-2", onClick: async () => {
                                        if (!navigator.geolocation) {
                                            return toast.error("Geolocation not supported");
                                        }
                                        navigator.geolocation.getCurrentPosition(async (pos) => {
                                            const { latitude, longitude } = pos.coords;
                                            const resp = await fetch(`https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}`);
                                            const data = await resp.json();
                                            const loc = {
                                                coordinates: [longitude.toString(), latitude.toString()],
                                                city: data.address.city || "",
                                                state: data.address.state || "",
                                                pincode: data.address.postcode || "",
                                                address: data.display_name || "",
                                                landmark: data.address.suburb || "",
                                            };
                                            setFieldValue("location", loc);
                                            toast.success("Location updated");
                                        });
                                    }, children: "\uD83D\uDCCD Share Current Location" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [_jsx(FormField, { label: "City", name: "location.city" }), _jsx(FormField, { label: "State", name: "location.state" }), _jsx(FormField, { label: "Pincode", name: "location.pincode" }), _jsx(FormField, { label: "Address", name: "location.address" })] })] }), _jsxs("div", { className: "md:col-span-2 bg-gray-50 rounded-2xl shadow-inner p-6", children: [_jsxs("h2", { className: "text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2", children: [_jsx("span", { className: "text-2xl", children: "\uD83D\uDDBC\uFE0F" }), " Profile Avatar"] }), _jsxs("div", { className: "flex flex-col md:flex-row items-center gap-6", children: [_jsx("input", { type: "file", accept: "image/*", onChange: (e) => handleAvatarChange(e, setFieldValue) }), avatarPreview && (_jsx("img", { src: avatarPreview, alt: "Preview", className: "w-24 h-24 rounded-full object-cover border-2 border-gray-300" }))] })] }), _jsx("div", { className: "md:col-span-2", children: _jsx("button", { type: "submit", disabled: isLoading, className: "w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition", children: isLoading ? "Submitting..." : "Submit Profile" }) })] })) })] }));
};
export default PatientProfileForm;
