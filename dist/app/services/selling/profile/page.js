"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import WelcomeAfterProfile from "../component/WelcomeAfterProfile";
import { useSelector } from "react-redux";
const page = () => {
    const step = useSelector((state) => state.onboarding.currentStep);
    return _jsx("div", { children: step === 3 && _jsx(WelcomeAfterProfile, {}) });
};
export default page;
