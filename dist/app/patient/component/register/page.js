// pages/login.tsx
"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useSelector } from "react-redux";
import SendOtpForm from "../login/page";
import VerifyOtpForm from "../login/auth/Verify";
const LoginPage = () => {
    const otpSent = Boolean(useSelector((state) => state.auth.phone));
    return _jsx("div", { children: otpSent ? _jsx(VerifyOtpForm, {}) : _jsx(SendOtpForm, {}) });
};
export default LoginPage;
