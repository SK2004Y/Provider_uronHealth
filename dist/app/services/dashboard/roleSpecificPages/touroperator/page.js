"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useCreateTourServiceMutation } from "../../../../../redux/features/services/resort/serviceApi";
import { useRouter } from "next/navigation";
import { Calendar, Clock, MapPin } from "lucide-react";
const MOTIVES = ["Sightseeing", "Relaxation", "Adventure", "Medical", "Other"];
const INCLUDES = [
    "Breakfast",
    "Lunch",
    "Dinner",
    "Transport",
    "Guide",
    "Insurance",
];
const CATEGORIES = ["Package", "Group", "Private"];
const TourOperatorServiceForm = () => {
    const user = useSelector((state) => state.auth.user);
    //   const [createTourService] = useCreateTourOperatorServiceMutation();
    const [createTourService, { isLoading }] = useCreateTourServiceMutation();
    const router = useRouter();
    if (!user?._id)
        return _jsx("div", { children: "Loading..." });
    console.log(`user is ${user._id} and user `, user);
    const initialValues = {
        userId: user?._id || "",
        category: "",
        serviceName: "",
        details: [
            {
                place: "",
                nights: 1,
                activities: "",
                meals: "",
                hotel: "",
            },
        ],
        maxSize: 0,
        ageRange: { min: 0, max: 0 },
        gender: { female: false, male: false, both: true },
        reporting: { date: "", time: "", place: "" },
        ending: { date: "", time: "", place: "" },
        motive: "sightseeing",
        includes: [],
        totalDays: 1,
        totalNights: 0,
        price: 0,
        optionalServices: [],
        description: "",
    };
    const validationSchema = Yup.object({
        userId: Yup.string(),
        category: Yup.string().required(),
        serviceName: Yup.string().required("Service name is required"),
        details: Yup.array().of(Yup.object({
            place: Yup.string().required("Place is required"),
            nights: Yup.number().min(1).required("Nights required"),
            activities: Yup.string().required(),
            meals: Yup.string().required(),
            hotel: Yup.string().required(),
        })),
        maxSize: Yup.number().min(1).required("Enter group size"),
        ageRange: Yup.object({
            min: Yup.number().min(1).required(),
            max: Yup.number().moreThan(Yup.ref("min")).required(),
        }),
        gender: Yup.object({
            female: Yup.boolean(),
            male: Yup.boolean(),
            both: Yup.boolean(),
        }),
        reporting: Yup.object({
            date: Yup.string().required(),
            time: Yup.string().required(),
            place: Yup.string().required(),
        }),
        ending: Yup.object({
            date: Yup.string().required(),
            time: Yup.string().required(),
            place: Yup.string().required(),
        }),
        motive: Yup.string().required(),
        includes: Yup.array().of(Yup.string()),
        totalDays: Yup.number().min(1).required(),
        totalNights: Yup.number().min(0).required(),
        price: Yup.number().min(0).required(),
        optionalServices: Yup.array().of(Yup.object({
            name: Yup.string(),
            charge: Yup.number().min(0),
        })),
        description: Yup.string().required(),
    });
    const handleSubmit = async (values) => {
        console.log("Submit function called");
        try {
            console.log("Form values:", values); // ✅ Make sure this logs
            const res = await createTourService(values);
            console.log(`response of tour creation`, res);
            console.log(`new formdata`, values);
            toast.success("Tour Service Created");
            router.push("/services/dashboard");
        }
        catch (error) {
            console.log(`error tourservices provider `, error);
        }
    };
    return (_jsxs("div", { className: "max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden", children: [_jsx("div", { className: "bg-gradient-to-r from-green-400 to-blue-500 p-6", children: _jsx("h2", { className: "text-2xl font-bold text-white text-center", children: "Create Tour Service" }) }), _jsx(Formik, { initialValues: initialValues, validationSchema: validationSchema, onSubmit: handleSubmit, children: ({ values }) => (_jsxs(Form, { className: "p-6 space-y-8", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: "Category" }), _jsx(Field, { name: "category", as: "select", className: "w-full border px-3 py-2 rounded", children: CATEGORIES.map((c) => (_jsx("option", { value: c, children: c }, c))) }), _jsx(ErrorMessage, { name: "category", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: "Service Name" }), _jsx(Field, { name: "serviceName", className: "w-full border border-gray-300 rounded px-3 py-2 focus:ring focus:ring-indigo-200" }), _jsx(ErrorMessage, { name: "serviceName", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: "Max Group Size" }), _jsx(Field, { name: "maxSize", type: "number", className: "w-full border px-3 py-2 rounded" }), _jsx(ErrorMessage, { name: "maxSize", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: "Age Min" }), _jsx(Field, { name: "ageRange.min", type: "number", className: "w-full border px-3 py-2 rounded" }), _jsx(ErrorMessage, { name: "ageRange.min", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: "Age Max" }), _jsx(Field, { name: "ageRange.max", type: "number", className: "w-full border px-3 py-2 rounded" }), _jsx(ErrorMessage, { name: "ageRange.max", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-sm font-semibold text-gray-700 mb-2", children: "Gender" }), _jsxs("div", { className: "flex gap-2", children: [_jsxs("label", { className: "flex items-center gap-1", children: [_jsx(Field, { type: "checkbox", name: "gender.female", className: "form-checkbox" }), " ", "Female"] }), _jsxs("label", { className: "flex items-center gap-1", children: [_jsx(Field, { type: "checkbox", name: "gender.male", className: "form-checkbox" }), " ", "Male"] }), _jsxs("label", { className: "flex items-center gap-1", children: [_jsx(Field, { type: "checkbox", name: "gender.both", className: "form-checkbox" }), " ", "Both"] })] }), _jsx(ErrorMessage, { name: "gender", component: "div", className: "text-red-500 text-xs mt-1" })] })] }), _jsx(FieldArray, { name: "details", children: ({ push, remove }) => (_jsxs("div", { className: "space-y-4", children: [_jsx("h3", { className: "text-lg font-medium text-gray-800", children: "Tour Details" }), values.details.map((_, idx) => (_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded", children: [_jsx(Field, { name: `details[${idx}].place`, placeholder: "Place", className: "border px-3 py-2 rounded w-full" }), _jsx(Field, { name: `details[${idx}].nights`, type: "number", placeholder: "Nights", className: "border px-3 py-2 rounded w-full" }), _jsx(Field, { name: `details[${idx}].activities`, placeholder: "Activities", className: "border px-3 py-2 rounded w-full md:col-span-2" }), _jsx(Field, { name: `details[${idx}].meals`, placeholder: "Meals", className: "border px-3 py-2 rounded w-full md:col-span-2" }), _jsx(Field, { name: `details[${idx}].hotel`, placeholder: "Hotel", className: "border px-3 py-2 rounded w-full md:col-span-2" }), _jsx("button", { type: "button", onClick: () => remove(idx), className: "text-red-600 hover:underline", children: "Remove" })] }, idx))), _jsx("button", { type: "button", onClick: () => push({
                                            place: "",
                                            nights: 1,
                                            activities: "",
                                            meals: "",
                                            hotel: "",
                                        }), className: "bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600", children: "Add Detail" })] })) }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [_jsxs("div", { className: "bg-white shadow rounded-lg overflow-hidden", children: [_jsx("div", { className: "bg-indigo-50 p-4 border-b", children: _jsxs("h3", { className: "flex items-center gap-2 text-indigo-600 font-semibold", children: [_jsx(Calendar, { size: 20 }), "Reporting"] }) }), _jsxs("div", { className: "p-4 space-y-4", children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [_jsxs("div", { className: "flex flex-col", children: [_jsxs("label", { className: "mb-1 text-gray-700 flex items-center gap-1", children: [_jsx(Calendar, { size: 16 }), "Date"] }), _jsx(Field, { name: "reporting.date", type: "date", className: "border px-3 py-2 rounded focus:ring focus:ring-indigo-200" }), _jsx(ErrorMessage, { name: "reporting.date", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { className: "flex flex-col", children: [_jsxs("label", { className: "mb-1 text-gray-700 flex items-center gap-1", children: [_jsx(Clock, { size: 16 }), "Time"] }), _jsx(Field, { name: "reporting.time", type: "time", className: "border px-3 py-2 rounded focus:ring focus:ring-indigo-200" }), _jsx(ErrorMessage, { name: "reporting.time", component: "div", className: "text-red-500 text-xs mt-1" })] })] }), _jsxs("div", { className: "flex flex-col", children: [_jsxs("label", { className: "mb-1 text-gray-700 flex items-center gap-1", children: [_jsx(MapPin, { size: 16 }), "Place"] }), _jsx(Field, { name: "reporting.place", className: "border px-3 py-2 rounded focus:ring focus:ring-indigo-200 w-full" }), _jsx(ErrorMessage, { name: "reporting.place", component: "div", className: "text-red-500 text-xs mt-1" })] })] })] }), _jsxs("div", { className: "bg-white shadow rounded-lg overflow-hidden", children: [_jsx("div", { className: "bg-green-50 p-4 border-b", children: _jsxs("h3", { className: "flex items-center gap-2 text-green-600 font-semibold", children: [_jsx(Calendar, { size: 20 }), "Ending"] }) }), _jsxs("div", { className: "p-4 space-y-4", children: [_jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [_jsxs("div", { className: "flex flex-col", children: [_jsxs("label", { className: "mb-1 text-gray-700 flex items-center gap-1", children: [_jsx(Calendar, { size: 16 }), "Date"] }), _jsx(Field, { name: "ending.date", type: "date", className: "border px-3 py-2 rounded focus:ring focus:ring-green-200" }), _jsx(ErrorMessage, { name: "ending.date", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { className: "flex flex-col", children: [_jsxs("label", { className: "mb-1 text-gray-700 flex items-center gap-1", children: [_jsx(Clock, { size: 16 }), "Time"] }), _jsx(Field, { name: "ending.time", type: "time", className: "border px-3 py-2 rounded focus:ring focus:ring-green-200" }), _jsx(ErrorMessage, { name: "ending.time", component: "div", className: "text-red-500 text-xs mt-1" })] })] }), _jsxs("div", { className: "flex flex-col", children: [_jsxs("label", { className: "mb-1 text-gray-700 flex items-center gap-1", children: [_jsx(MapPin, { size: 16 }), "Place"] }), _jsx(Field, { name: "ending.place", className: "border px-3 py-2 rounded focus:ring focus:ring-green-200 w-full" }), _jsx(ErrorMessage, { name: "ending.place", component: "div", className: "text-red-500 text-xs mt-1" })] })] })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-gray-700 font-medium mb-2", children: "Motive" }), _jsx("div", { className: "flex flex-wrap gap-4", children: MOTIVES.map((m) => (_jsxs("label", { className: "flex items-center gap-2", children: [_jsx(Field, { type: "radio", name: "motive", value: m, className: "form-radio text-indigo-600" }), _jsx("span", { className: "capitalize", children: m })] }, m))) }), _jsx(ErrorMessage, { name: "motive", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-gray-700 font-medium mb-2", children: "Includes" }), _jsx("div", { className: "flex flex-wrap gap-4", children: INCLUDES.map((item) => (_jsxs("label", { className: "flex items-center gap-2", children: [_jsx(Field, { type: "checkbox", name: "includes", value: item, className: "form-checkbox text-indigo-600" }), _jsx("span", { children: item })] }, item))) })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx("label", { className: "block text-gray-700 font-medium mb-1", children: "Total Days" }), _jsx(Field, { name: "totalDays", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-indigo-200" }), _jsx(ErrorMessage, { name: "totalDays", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-gray-700 font-medium mb-1", children: "Total Nights" }), _jsx(Field, { name: "totalNights", type: "number", className: "w-full border px-3 py-2 rounded focus:ring focus:ring-indigo-200" }), _jsx(ErrorMessage, { name: "totalNights", component: "div", className: "text-red-500 text-xs mt-1" })] })] }), _jsxs("div", { children: [_jsx("label", { className: "block text-gray-700 font-medium mb-1 ", children: "Price (\u20B9)" }), _jsx(Field, { name: "price", type: "number", className: "sm:w-[50%] md:w-[50%] lg:w-[50%] w-full border px-3 py-2 rounded focus:ring focus:ring-indigo-200" }), _jsx(ErrorMessage, { name: "price", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsx(FieldArray, { name: "optionalServices", children: ({ push, remove }) => (_jsxs("div", { className: "space-y-4", children: [_jsx("h3", { className: "text-lg font-medium text-gray-800", children: "Optional Services" }), values.optionalServices.map((_, idx) => (_jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4 items-end", children: [_jsx(Field, { name: `optionalServices[${idx}].name`, placeholder: "Service Name", className: "border px-3 py-2 rounded w-full" }), _jsx(Field, { name: `optionalServices[${idx}].charge`, type: "number", placeholder: "Charge", className: "border px-3 py-2 rounded w-full" }), _jsx("button", { type: "button", onClick: () => remove(idx), className: "text-red-600 hover:underline", children: "Remove" })] }, idx))), _jsx("button", { type: "button", onClick: () => push({ name: "", charge: 0 }), className: "bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600", children: "Add Service" })] })) }), _jsxs("div", { children: [_jsx("label", { className: "block text-gray-700 font-medium mb-1", children: "Description" }), _jsx(Field, { name: "description", as: "textarea", rows: 4, className: "w-full border px-3 py-2 rounded focus:ring focus:ring-indigo-200" }), _jsx(ErrorMessage, { name: "description", component: "div", className: "text-red-500 text-xs mt-1" })] }), _jsx("div", { className: "text-center", children: _jsx("button", { type: "submit", 
                                // disabled={isLoading}
                                className: "bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition", children: isLoading ? "Submitting..." : "Create Service" }) })] })) })] }));
};
export default TourOperatorServiceForm;
