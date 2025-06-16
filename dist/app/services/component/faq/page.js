"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
// Example FAQ data
const faqs = [
    {
        question: "What is your refund policy?",
        answer: "We offer a full refund within 14 days of purchase if you're not satisfied. After that, partial refunds may be considered under specific circumstances.",
    },
    {
        question: "How long does delivery take?",
        answer: "Standard delivery usually takes 3–5 business days. Expedited options are available at checkout.",
    },
    {
        question: "Is customer support available 24/7?",
        answer: "Yes, our customer support team is available via chat and email 24/7 to help you with your queries.",
    },
];
const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(null);
    // Toggle function for accordion
    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };
    return (_jsxs("section", { className: "max-w-3xl mx-auto p-6  mt-22", children: [_jsx("h2", { className: "text-3xl font-bold mb-6 text-center", children: "Frequently Asked Questions" }), _jsx("div", { className: "space-y-4", children: faqs.map((faq, index) => (_jsxs("div", { className: "border rounded-lg overflow-hidden", children: [_jsxs("button", { className: "w-full flex justify-between items-center p-4 bg-gray-100 hover:bg-gray-200 transition text-left", onClick: () => toggleFAQ(index), "aria-expanded": openIndex === index, "aria-controls": `faq-answer-${index}`, children: [_jsx("span", { className: "text-lg font-medium", children: faq.question }), _jsx("svg", { className: `w-5 h-5 transform transition-transform ${openIndex === index ? "rotate-180" : ""}`, fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: _jsx("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2", d: "M19 9l-7 7-7-7" }) })] }), openIndex === index && (_jsx("div", { id: `faq-answer-${index}`, className: "px-4 py-3 text-gray-700 bg-white", children: faq.answer }))] }, index))) })] }));
};
export default FAQ;
