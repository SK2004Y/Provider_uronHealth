"use client";
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { AiOutlineEye, AiOutlineEyeInvisible, AiFillGithub, } from "react-icons/ai";
import { FcGoogle } from "react-icons/fc";
import { styles } from "../../../app/styles/Style";
import { useRegisterMutation } from "@/redux/features/auth/authApi";
import toast from "react-hot-toast";
const schema = Yup.object().shape({
    name: Yup.string().required("Please enter your name!"),
    email: Yup.string()
        .email("Invalid email!")
        .required("Please enter your email!"),
    password: Yup.string().required("Please enter your password!").min(6),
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
        if (error) {
            if ("data" in error) {
                const errorData = error;
                toast.error(errorData.data.message);
            }
        }
    }, [isSuccess, error, data?.message, setRoute]);
    const formik = useFormik({
        initialValues: { name: "", email: "", password: "" },
        validationSchema: schema,
        onSubmit: async ({ name, email, password }) => {
            const data = {
                name,
                email,
                password,
            };
            await register(data);
        },
    });
    const { errors, touched, values, handleChange, handleSubmit } = formik;
    // function setRoute(string) {
    //     throw new Error("Function not implemented.");
    // }
    return (_jsxs("div", { className: "w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg mx-auto px-4 sm:px-6 md:px-8 lg:px-10", children: [_jsx("h1", { className: `${styles.title}`, children: "Join to ELearning" }), _jsxs("form", { onSubmit: handleSubmit, className: "w-full", children: [_jsxs("div", { className: "mb-3 ", children: [_jsx("label", { className: `${styles.label}`, htmlFor: "email", children: "Enter your Name" }), _jsx("input", { type: "text", name: "", value: values.name, onChange: handleChange, id: "name", placeholder: "Rohit kumar", className: `${errors.name && touched.name && "border-red-500"} ${styles.input}` }), errors.name && touched.name && (_jsx("span", { className: "text-red-500 pt-2 block", children: errors.name }))] }), _jsx("label", { className: `${styles.label}`, htmlFor: "email", children: "Enter your Email" }), _jsx("input", { type: "email", name: "email", value: values.email, onChange: handleChange, id: "email", placeholder: "Loginmail@gmail.com", className: `${errors.email && touched.email && "border-red-500"} ${styles.input}` }), errors.email && touched.email && (_jsx("span", { className: "text-red-500 pt-2 block", children: errors.email })), _jsxs("div", { className: "w-full mt-5 relative mb-1", children: [_jsx("label", { className: `${styles.label}`, htmlFor: "password", children: "Enter your Password" }), _jsx("input", { type: !show ? "password" : "text", name: "password", value: values.password, onChange: handleChange, id: "password", placeholder: "Password!@%", className: `${errors.password && touched.password && "border-red-500"} ${styles.input}` }), !show ? (_jsx(AiOutlineEyeInvisible, { className: "absolute bottom-3 right-2 z-10 cursor-pointer", size: 20, onClick: () => setShow(true) })) : (_jsx(AiOutlineEye, { className: "absolute bottom-3 right-2 z-10 cursor-pointer", size: 20, onClick: () => setShow(false) })), errors.password && touched.password && (_jsx("span", { className: "text-red-500 pt-2 block", children: errors.password }))] }), _jsx("div", { className: "w-full mt-5", children: _jsx("input", { type: "submit", value: "Sign Up", className: `${styles.button}` }) }), _jsx("br", {}), _jsx("h5", { className: "text-center pt-4 font-Poppins text-[14px] text-black dark:text-white", children: "or join with" }), _jsxs("div", { className: "flex items-center justify-center my-3", children: [_jsx(FcGoogle, { size: 30, className: "cursor-pointer mr-2" }), _jsx(AiFillGithub, { size: 30, className: "cursor-pointer mr-2" })] }), _jsxs("h5", { className: "text-center pt-4 font-Poppins text-[14px] text-gray-600", children: ["Already have an account?", " ", _jsx("span", { className: "text-[#2190ff] pl-1 cursor-pointer", onClick: () => setRoute("Login"), children: "Sign in" })] })] }), _jsx("br", {})] }));
};
export default SignUp;
