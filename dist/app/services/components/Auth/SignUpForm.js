"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { AiOutlineEye, AiOutlineEyeInvisible, } from "react-icons/ai";
import { styles } from "../../../../app/styles/Style";
import { useRegisterMutation } from "../../../../redux/features/auth/authApi";
import toast from "react-hot-toast";
const schema = Yup.object().shape({
    name: Yup.string().required("Please enter your name!"),
    email: Yup.string()
        .email("Invalid email!")
        .required("Please enter your email!"),
    password: Yup.string().required("Please enter your password!").min(6),
    role: Yup.string().required("Please select a role!"),
});
const SignUp = ({ setRoute }) => {
    const [show, setShow] = useState(false);
    const [register, { data, error, isSuccess }] = useRegisterMutation();
    useEffect(() => {
        if (isSuccess) {
            const message = data?.message || "Registration successful";
            toast.success(message);
            setRoute("Verification");
        }
        if (error && "data" in error) {
            const errorData = error;
            toast.error(errorData.data.message);
        }
    }, [isSuccess, error, data?.message, setRoute]);
    const formik = useFormik({
        initialValues: { name: "", email: "", password: "", role: "" },
        validationSchema: schema,
        onSubmit: async ({ name, email, password, role }) => {
            await register({ name, email, password, role });
        },
    });
    const { errors, touched, values, handleChange, handleSubmit } = formik;
    return (_jsxs("div", { className: "w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto px-4 sm:px-6 md:px-8 lg:px-10", children: [_jsx("h1", { className: `${styles.title}`, children: "Join to UronHealth" }), _jsxs("form", { onSubmit: handleSubmit, className: "w-full", children: [_jsxs("div", { className: "mb-3", children: [_jsx("label", { className: `${styles.label}`, htmlFor: "name", children: "Enter your Name" }), _jsx("input", { type: "text", name: "name", value: values.name, onChange: handleChange, id: "name", placeholder: "Rohit Kumar", className: `${errors.name && touched.name && "border-red-500"} ${styles.input}` }), errors.name && touched.name && (_jsx("span", { className: "text-red-500 pt-2 block", children: errors.name }))] }), _jsxs("div", { className: "mb-3", children: [_jsx("label", { className: `${styles.label}`, htmlFor: "email", children: "Enter your Email" }), _jsx("input", { type: "email", name: "email", value: values.email, onChange: handleChange, id: "email", placeholder: "Loginmail@gmail.com", className: `${errors.email && touched.email && "border-red-500"} ${styles.input}` }), errors.email && touched.email && (_jsx("span", { className: "text-red-500 pt-2 block", children: errors.email }))] }), _jsxs("div", { className: "w-full mt-5 relative mb-1", children: [_jsx("label", { className: `${styles.label}`, htmlFor: "password", children: "Enter your Password" }), _jsx("input", { type: !show ? "password" : "text", name: "password", value: values.password, onChange: handleChange, id: "password", placeholder: "Password!@%", className: `${errors.password && touched.password && "border-red-500"} ${styles.input}` }), !show ? (_jsx(AiOutlineEyeInvisible, { className: "absolute bottom-3 right-2 z-10 cursor-pointer", size: 20, onClick: () => setShow(true) })) : (_jsx(AiOutlineEye, { className: "absolute bottom-3 right-2 z-10 cursor-pointer", size: 20, onClick: () => setShow(false) })), errors.password && touched.password && (_jsx("span", { className: "text-red-500 pt-2 block", children: errors.password }))] }), _jsxs("div", { className: "mb-3 mt-5 ", children: [_jsx("label", { className: `${styles.label}`, htmlFor: "role", children: "Select your Role" }), _jsxs("select", { name: "role", id: "role", value: values.role, onChange: handleChange, className: `${errors.role && touched.role && "border-red-500"} ${styles.input} cursor-pointer text-gray-700`, children: [_jsx("option", { value: "", disabled: true, children: "-- Select Role --" }), _jsx("option", { value: "doctor", className: "text-black", children: "Doctor" }), _jsx("option", { value: "diagnosis", className: "text-black", children: "Diagnosis" }), _jsx("option", { value: "hospital", className: "text-black", children: "Hospital" }), _jsx("option", { value: "radiology", className: "text-black", children: "Radiology" }), _jsx("option", { value: "resort", className: "text-black", children: "Resort" }), _jsx("option", { value: "ambulance", className: "text-black", children: "Ambulance" }), _jsx("option", { value: "medicine", className: "text-black", children: "Pharmacy" }), _jsx("option", { value: "Gym", className: "text-black", children: "Gym" })] }), errors.role && touched.role && (_jsx("span", { className: "text-red-500 pt-2 block", children: errors.role }))] }), _jsx("div", { className: "w-full mt-5", children: _jsx("input", { type: "submit", value: "Sign Up", className: `${styles.button}` }) }), _jsx("h5", { className: "text-center pt-4 font-Poppins text-[14px] text-black dark:text-white", children: "or join with" }), _jsxs("h5", { className: "text-center pt-4 font-Poppins text-[14px]", children: ["Already have an account?", " ", _jsx("span", { className: "text-[#2190ff] pl-1 cursor-pointer", onClick: () => setRoute("Login"), children: "Sign in" })] })] }), _jsx("br", {})] }));
};
export default SignUp;
