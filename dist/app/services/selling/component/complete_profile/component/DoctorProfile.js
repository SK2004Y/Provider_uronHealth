"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useCreateDoctorMutation } from "../../../../../../redux/features/services/dprofile/profileApi";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Select from "react-select";
import { setCurrentStep } from "../../../../../../redux/features/onboarding/onboardingSlice";
import { useDispatch } from "react-redux";
// Reusable Form Field Component
export const FormField = ({ label, name, type = "text" }) => (_jsxs("div", { className: "flex flex-col gap-1", children: [_jsx("label", { className: "text-sm font-semibold text-gray-700", children: label }), _jsx(Field, { name: name, type: type, className: "border border-gray-300 px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400" }), _jsx(ErrorMessage, { name: name, component: "div", className: "text-red-500 text-sm" })] }));
const specializationOptions = [
    { value: "Cardiologist", label: "Cardiologist" },
    { value: "Dermatologist", label: "Dermatologist" },
    { value: "Neurologist", label: "Neurologist" },
    { value: "Orthopedic", label: "Orthopedic" },
    { value: "Pediatrician", label: "Pediatrician" },
    // add more as needed
];
const DoctorProfileForm = () => {
    const [avatarPreview, setAvatarPreview] = useState(null);
    const [createDoctor, { isLoading, isSuccess }] = useCreateDoctorMutation();
    const user = useSelector((state) => state.auth.user);
    const router = useRouter();
    const dispatch = useDispatch();
    const [geo, setGeo] = useState({
        lat: "",
        lon: "",
        city: "",
        state: "",
        pincode: "",
        address: "",
        landmark: "",
    });
    useEffect(() => {
        navigator.geolocation.getCurrentPosition(async (pos) => {
            const { latitude, longitude } = pos.coords;
            const response = await fetch(`https://geocode.maps.co/reverse?lat=${latitude}&lon=${longitude}`);
            const data = await response.json();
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
    useEffect(() => {
        if (isSuccess) {
            dispatch(setCurrentStep(3));
            router.push("/services/selling/profile");
        }
    }, [isSuccess, router]);
    const initialValues = {
        userId: user?._id,
        specialization: [""],
        registrationNumber: "",
        experience: "",
        gstNumber: "",
        licenceNumber: "",
        address: "",
        location: {
            coordinates: [geo.lon, geo.lat],
            city: geo.city,
            state: geo.state,
            pincode: geo.pincode,
            address: geo.address,
            landmark: geo.landmark,
        },
        accountDetails: {
            HolderName: "",
            Ifsc: "",
            accountNumber: "",
            bankName: "",
        },
        avatar: null,
    };
    const validationSchema = Yup.object().shape({
        userId: Yup.string(),
        specialization: Yup.array().of(Yup.string().required("Required")),
        experience: Yup.number().min(0),
        gstNumber: Yup.string()
            .matches(/^([0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1})$/, "Invalid GST Number")
            .required("GST Number is required"),
        licenceNumber: Yup.string(),
        address: Yup.string(),
        location: Yup.object().shape({
            coordinates: Yup.array().of(Yup.string().required("Required")).length(2),
            city: Yup.string(),
            state: Yup.string(),
            pincode: Yup.string(),
            address: Yup.string(),
            landmark: Yup.string(),
        }),
        accountDetails: Yup.object().shape({
            HolderName: Yup.string().required("Required"),
            Ifsc: Yup.string()
                .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code")
                .required("Required"),
            accountNumber: Yup.string().required("Account Number is required"),
            bankName: Yup.string().required("Required"),
        }),
    });
    const handleAvatarChange = (e, setFieldValue) => {
        const file = e.currentTarget.files?.[0];
        if (file) {
            setFieldValue("avatar", file);
            const reader = new FileReader();
            reader.onloadend = () => setAvatarPreview(reader.result);
            reader.readAsDataURL(file);
        }
        else {
            setFieldValue("avatar", null);
        }
    };
    const handleSubmit = async (values) => {
        const formData = new FormData();
        if (values.avatar)
            formData.append("avatar", values.avatar);
        values.specialization.forEach((spec, i) => formData.append(`specialization[${i}]`, spec));
        formData.append("location", JSON.stringify(values.location));
        formData.append("accountDetails", JSON.stringify(values.accountDetails));
        const exclude = ["avatar", "specialization", "location", "accountDetails"];
        Object.keys(values).forEach((key) => {
            if (!exclude.includes(key))
                formData.append(key, values[key]);
        });
        try {
            const res = await createDoctor(formData).unwrap();
            toast.success("Thanks  for completing your profile!");
            console.log("Submitted:", res);
        }
        catch (err) {
            console.error("Error:", err);
            toast.error(err?.data?.message || "Failed to submit profile.");
        }
    };
    return (_jsx(_Fragment, { children: _jsxs("div", { className: "max-w-5xl mx-auto p-8 bg-white shadow-xl rounded-2xl my-10", children: [_jsx("h3", { className: "text-3xl font-bold text-blue-400 mb-6 text-center", children: "Complete Your Doctor Profile" }), _jsx(Formik, { initialValues: initialValues, enableReinitialize: true, validationSchema: validationSchema, onSubmit: handleSubmit, children: ({ setFieldValue, values }) => (_jsxs(Form, { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { className: "md:col-span-1", children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-1", children: "Specializations" }), _jsx(Select, { isMulti: true, name: "specialization", options: specializationOptions, className: "basic-multi-select", classNamePrefix: "select", onChange: (selectedOptions) => setFieldValue("specialization", selectedOptions.map((opt) => opt.value)), value: specializationOptions.filter((opt) => values.specialization.includes(opt.value)) }), _jsx(ErrorMessage, { name: "specialization", component: "div", className: "text-red-500 text-sm mt-1" })] }), _jsx(FormField, { label: "Licence Number", name: "registrationNumber" }), _jsx(FormField, { label: "Experience (in years)", name: "experience", type: "number" }), _jsx(FormField, { label: "GST Number", name: "gstNumber" }), _jsxs("div", { className: "md:col-span-2", children: [_jsx("div", { className: "flex items-center justify-between mb-2", children: _jsx("button", { type: "button", className: "text-blue-600 underline text-sm cursor-pointer", onClick: async () => {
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
                                            }, children: "\uD83D\uDCCDShare Location" }) }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: [_jsx(FormField, { label: "City", name: "location.city" }), _jsx(FormField, { label: "State", name: "location.state" }), _jsx(FormField, { label: "Pincode", name: "location.pincode" }), _jsx(FormField, { label: "Full Address", name: "location.address" })] })] }), _jsxs("div", { className: "md:col-span-2 bg-white rounded-2xl shadow-md px-8 py-6 mb-5 w-full", children: [_jsxs("h2", { className: "text-xl font-semibold text-gray-800 flex items-center gap-2 mb-6 border-b-2 border-gray-300 pb-3", children: [_jsx("span", { className: "text-2xl", children: "\uD83D\uDCB3" }), _jsx("span", { children: "Account Details" })] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-x-8 gap-y-6", children: [_jsx(FormField, { label: "Account Holder Name", name: "accountDetails.HolderName" }), _jsx(FormField, { label: "Bank Name", name: "accountDetails.bankName" }), _jsx(FormField, { label: "IFSC Code", name: "accountDetails.Ifsc" }), _jsx(FormField, { label: "Account Number", name: "accountDetails.accountNumber", value: values.accountDetails.accountNumber, onChange: setFieldValue })] })] }), _jsxs("div", { className: "md:col-span-2 bg-white rounded-2xl shadow-md px-8 py-6 w-full", children: [_jsxs("h2", { className: "text-xl font-semibold text-gray-800 flex items-center gap-2 mb-6 border-b-2 border-gray-300 pb-3", children: [_jsx("span", { className: "text-2xl", children: "\uD83D\uDDBC\uFE0F" }), _jsx("span", { children: "Profile Avatar" })] }), _jsxs("div", { className: "flex flex-col md:flex-row items-center md:items-start gap-8", children: [_jsx("div", { className: "w-full md:w-1/2", children: _jsx("input", { type: "file", accept: "image/*", onChange: (e) => handleAvatarChange(e, setFieldValue), className: "file-input file-input-bordered w-full" }) }), avatarPreview && (_jsx("div", { className: "flex justify-center md:justify-start", children: _jsx("img", { src: avatarPreview, alt: "Avatar Preview", className: "w-32 h-32 rounded-full object-cover border-2 border-gray-300 shadow" }) }))] })] }), _jsx("div", { className: "md:col-span-2", children: _jsx("button", { type: "submit", className: "bg-blue-600 text-white px-6 py-3 rounded-lg w-full hover:bg-blue-700 transition", disabled: isLoading, children: isLoading ? "Submitting..." : "Submit Profile" }) })] })) })] }) }));
};
export default DoctorProfileForm;
