"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { VscWorkspaceTrusted } from "react-icons/vsc";
import { useActivationMutation, useLoginMutation, } from "../../../../../redux/features/auth/authApi";
import { useCheckProfileQuery } from "../../../../../redux/features/services/dprofile/profileApi";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setCurrentStep } from "../../../../../redux/features/onboarding/onboardingSlice";
const Verification = ({ setRoute, emailRef, passwordRef }) => {
    const router = useRouter();
    const { token } = useSelector((state) => state.auth);
    const [activation, { isSuccess: isActivationSucess, error: activationError }] = useActivationMutation();
    const [login, { isSuccess: isLoginSuccess, error: loginError }] = useLoginMutation();
    const inputRefs = useRef([]);
    const [otp, setOtp] = useState(["", "", "", ""]);
    const [invalidError, setInvalidError] = useState(false);
    //update a onboarding state
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth.user);
    console.log(`user_name `, user);
    if (user) {
        const { data, isLoading, isError, refetch } = useCheckProfileQuery({ userId: user?._id, role: user?.role }, { skip: !user?._id || !user?.role });
    }
    useEffect(() => {
        inputRefs.current[0]?.focus(); // auto focus first box
    }, []);
    useEffect(() => {
        if (isActivationSucess) {
            console.log(`activation success`);
        }
        if (activationError) {
            const message = activationError?.data?.message || "Login failed, please try again";
            toast.error(message);
            console.log("Activation error:", activationError);
        }
    }, [isActivationSucess, activationError]);
    useEffect(() => {
        if (isLoginSuccess) {
            emailRef.current = "";
            passwordRef.current = "";
            toast.success("Please Complete your profile");
            dispatch(setCurrentStep(2));
            router.push(`/services/selling/component/complete_profile`);
        }
        if (loginError) {
            toast.error("Login failed, please try again");
        }
    }, [loginError, isLoginSuccess]);
    const handleInputChange = (index, value) => {
        setInvalidError(false);
        // allow only numbers
        if (!/^\d*$/.test(value))
            return;
        const updatedOtp = [...otp];
        updatedOtp[index] = value.slice(-1); // only take the last char
        setOtp(updatedOtp);
        // auto move
        if (value && index < 3) {
            inputRefs.current[index + 1]?.focus();
        }
    };
    const handlePaste = (e) => {
        e.preventDefault();
        const pastedData = e.clipboardData.getData("Text").trim();
        if (/^\d{4}$/.test(pastedData)) {
            const updatedOtp = pastedData.split("");
            setOtp(updatedOtp);
            updatedOtp.forEach((_, i) => {
                inputRefs.current[i]?.focus();
            });
        }
    };
    const verificationHandler = async () => {
        const code = otp.join("");
        if (code.length !== 4) {
            setInvalidError(true);
            return;
        }
        try {
            const resp = await activation({
                activation_token: token,
                activation_code: code,
            }).unwrap();
            console.log(`activation response`, resp);
            // auto-login using refs
            const email = emailRef.current;
            const password = passwordRef.current;
            if (!email || !password) {
                toast.error("Missing credentials. Please sign in.");
                setRoute("Login");
                return;
            }
            const res = await login({ email, password }).unwrap();
            localStorage.setItem("token", res.accessToken);
            // cleanup
            emailRef.current = "";
            passwordRef.current = "";
        }
        catch (err) {
            if (err?.data?.message) {
                // toast.error(err.data.message);
                // setInvalidError(true);
            }
            else {
                console.error("An error occurred during verification:", err);
                // toast.error("Verification failed. Please try again.");
            }
        }
    };
    return (_jsxs("div", { className: "w-full max-w-md mx-auto mt-12 p-6 bg-white dark:bg-[#1e1e1e] shadow-xl rounded-xl", children: [_jsx("h1", { className: "text-2xl font-bold text-center text-gray-800 dark:text-white", children: "Verify Your Account" }), _jsx("div", { className: "mt-6 flex justify-center", children: _jsx("div", { className: "w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-lg", children: _jsx(VscWorkspaceTrusted, { size: 40, className: "text-white" }) }) }), _jsx("div", { className: "mt-8 flex justify-between gap-3 px-4", children: otp.map((digit, index) => (_jsx("input", { ref: (el) => (inputRefs.current[index] = el), type: "text", inputMode: "numeric", maxLength: 1, value: digit, onChange: (e) => handleInputChange(index, e.target.value), onPaste: handlePaste, className: `w-14 h-14 text-center text-2xl font-semibold rounded-lg border-2 ${invalidError
                        ? "border-red-500 shake"
                        : "border-gray-300 dark:border-white"} focus:border-blue-500 outline-none text-gray-900 dark:text-white bg-transparent` }, index))) }), _jsx("div", { className: "mt-6 flex justify-center", children: _jsx("button", { onClick: verificationHandler, className: "w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg transition mb-10", children: "Verify OTP" }) })] }));
};
export default Verification;
