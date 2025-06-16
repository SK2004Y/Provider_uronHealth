"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { CheckCircle, CircleDot, Circle } from "lucide-react";
const steps = [
    { title: "Step 1", description: "Register" },
    { title: "Step 2", description: "Complete Profile" },
    { title: "Step 3", description: "Onboarding Done" },
];
const OnboardingHeader = ({ currentStep }) => {
    return (_jsx("div", { className: "flex justify-center items-center bg-blue-50 gap-6 py-6 mt-20", children: steps.map((step, index) => {
            const stepNumber = index + 1;
            const isCompleted = stepNumber < currentStep;
            const isCurrent = stepNumber === currentStep;
            return (_jsxs("div", { className: "flex items-center gap-3", children: [_jsxs("div", { className: "flex flex-col items-center", children: [_jsx("div", { className: `text-blue-600`, children: isCompleted ? (_jsx(CheckCircle, { className: "text-green-600 w-7 h-7" })) : isCurrent ? (_jsx(CircleDot, { className: "text-blue-600 w-7 h-7" })) : (_jsx(Circle, { className: "text-gray-400 w-7 h-7" })) }), _jsx("span", { className: `text-sm mt-1 font-medium ${isCompleted
                                    ? "text-green-600"
                                    : isCurrent
                                        ? "text-blue-600"
                                        : "text-gray-500"}`, children: step.title }), _jsx("span", { className: "text-xs text-gray-400", children: step.description })] }), stepNumber !== steps.length && (_jsx("div", { className: "w-10 h-0.5 bg-gray-300" }))] }, index));
        }) }));
};
export default OnboardingHeader;
