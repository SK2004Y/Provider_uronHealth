"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
const About = () => {
    return (_jsx("section", { className: "w-full py-12 px-6 md:px-20 bg-gray-50 text-gray-800  mt-22", children: _jsxs("div", { className: "max-w-6xl mx-auto space-y-12", children: [_jsxs("div", { className: "text-center", children: [_jsx("h1", { className: "text-3xl md:text-4xl font-bold mb-4", children: "About Us" }), _jsx("p", { className: "text-gray-600 max-w-2xl mx-auto", children: "We are dedicated to delivering reliable, compassionate, and innovative healthcare solutions that empower communities to live healthier lives." })] }), _jsxs("div", { className: "grid md:grid-cols-2 gap-8", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-xl font-semibold mb-2", children: "Our Mission" }), _jsx("p", { className: "text-gray-700", children: "To provide comprehensive and accessible healthcare through expert medical services, cutting-edge technology, and a focus on patient wellness." })] }), _jsxs("div", { children: [_jsx("h2", { className: "text-xl font-semibold mb-2", children: "Our Vision" }), _jsx("p", { className: "text-gray-700", children: "To be the leading healthcare provider, promoting well-being and quality of life for every individual we serve." })] })] }), _jsxs("div", { className: "space-y-6", children: [_jsx("h2", { className: "text-xl font-semibold mb-2 text-center", children: "What We Offer" }), _jsx("div", { className: "grid sm:grid-cols-2 md:grid-cols-3 gap-6", children: [
                                {
                                    title: "Doctor Services",
                                    desc: "Expert consultations from experienced specialists.",
                                },
                                {
                                    title: "Diagnosis",
                                    desc: "Accurate and fast medical diagnostics.",
                                },
                                { title: "Ambulance", desc: "24/7 emergency ambulance support." },
                                {
                                    title: "Radiology",
                                    desc: "Advanced imaging for better treatment planning.",
                                },
                                {
                                    title: "Gym & Rehab",
                                    desc: "Facilities for recovery and fitness.",
                                },
                                {
                                    title: "Wellness Programs",
                                    desc: "Holistic care for long-term health.",
                                },
                            ].map((item, idx) => (_jsxs("div", { className: "bg-white p-5 rounded-xl shadow hover:shadow-md transition", children: [_jsx("h3", { className: "text-lg font-medium mb-2", children: item.title }), _jsx("p", { className: "text-sm text-gray-600", children: item.desc })] }, idx))) })] })] }) }));
};
export default About;
