"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { styles } from "../../../../../app/styles/Style";
import { useRegisterMutation } from "../../../../../redux/features/auth/authApi";
import toast from "react-hot-toast";
// import { useSearchParams } from "next/navigation";
import { useParams } from "next/navigation";
import Verification from "../component/Verification";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
const schema = Yup.object().shape({
    phone: Yup.string()
        .required("Please enter your mobile number!")
        .matches(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"),
    email: Yup.string()
        .email("Invalid email!")
        .required("Please enter your email!"),
    password: Yup.string().required("Please enter your password!").min(6),
});
const SignUp = ({ setRoute }) => {
    const [show, setShow] = useState(false);
    const [routes, setRoutes] = useState("SignUp");
    const [register, { data, error, isSuccess }] = useRegisterMutation();
    //   const searchParams = useSearchParams();
    //   const role = searchParams.get("role") || ""; // fetch role from query param
    const params = useParams();
    const router = useRouter();
    const role = params?.role;
    console.log(`Role from URL: ${role}`, role);
    const emailRef = useRef("");
    const passwordRef = useRef("");
    const step = useSelector((state) => state.onboarding.currentStep);
    useEffect(() => {
        if (isSuccess) {
            toast.success(data?.message || "Registration successful");
            setRoutes("Verification");
        }
        if (error && "data" in error) {
            const err = error;
            toast.error(err.data.message);
        }
    }, [isSuccess, error, data?.message, setRoute]);
    const formik = useFormik({
        initialValues: { phone: "", email: "", password: "" },
        validationSchema: schema,
        onSubmit: async ({ phone, email, password }) => {
            if (!role) {
                toast.error("Role is missing from URL params");
                return;
            }
            await register({ phone, email, password, role });
            emailRef.current = email;
            passwordRef.current = password;
        },
    });
    const { errors, touched, values, handleChange, handleSubmit } = formik;
    return (_jsxs(_Fragment, { children: [step === 1 && (_jsxs(_Fragment, { children: [routes === "SignUp" && (_jsxs("div", { className: "w-full max-w-lg mx-auto px-4 start-left mb-10", children: [_jsx("h1", { className: `${styles.title} mb-2`, children: "Create your account to continue" }), _jsx("p", { className: "text-gray-500 text-sm mb-6" }), _jsxs("form", { onSubmit: handleSubmit, className: "space-y-4", children: [_jsxs("div", { children: [_jsx("label", { className: styles.label, htmlFor: "name", children: "Phone Number" }), _jsx("input", { type: "text", name: "phone", id: "phone", value: values.phone, onChange: handleChange, placeholder: "Enter your phone number", className: `${errors.phone && touched.phone ? "border-red-500" : ""} ${styles.input}` }), errors.phone && touched.phone && (_jsx("p", { className: "text-red-500 text-sm", children: errors.phone }))] }), _jsxs("div", { children: [_jsx("label", { className: styles.label, htmlFor: "email", children: "Email Address" }), _jsx("input", { type: "email", name: "email", id: "email", value: values.email, onChange: handleChange, placeholder: "example@gmail.com", className: `${errors.email && touched.email ? "border-red-500" : ""} ${styles.input}` }), errors.email && touched.email && (_jsx("p", { className: "text-red-500 text-sm", children: errors.email }))] }), _jsxs("div", { className: "relative", children: [_jsx("label", { className: styles.label, htmlFor: "password", children: "Password" }), _jsx("input", { type: show ? "text" : "password", name: "password", id: "password", value: values.password, onChange: handleChange, placeholder: "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022", className: `${errors.password && touched.password
                                                    ? "border-red-500"
                                                    : ""} ${styles.input}` }), show ? (_jsx(AiOutlineEye, { className: "absolute right-3 bottom-3 cursor-pointer text-gray-500", onClick: () => setShow(false) })) : (_jsx(AiOutlineEyeInvisible, { className: "absolute right-3 bottom-3 cursor-pointer text-gray-500", onClick: () => setShow(true) })), errors.password && touched.password && (_jsx("p", { className: "text-red-500 text-sm", children: errors.password }))] }), _jsx("button", { type: "submit", className: styles.button, children: "Sign Up" })] })] })), routes === "Verification" && (_jsx(_Fragment, { children: _jsx(Verification, { setRoute: setRoute, emailRef: emailRef, passwordRef: passwordRef }) }))] })), step === 2 && (router.push("/services/selling/component/complete_profile")), step === 3 && (router.push("/services/selling/profile"))] }));
};
export default SignUp;
