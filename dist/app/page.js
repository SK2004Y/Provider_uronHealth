"use client"; //use because clients in app folder
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Heading from "./utils/Heading";
import HomePage from "./service/home/Hero";
import Footer from "./service/home/Footer";
const Page = () => {
    return (_jsxs("div", { className: "", children: [_jsx(Heading
            // title in header
            , { 
                // title in header
                title: "UronHealth", description: "Elearning is a platform for students to learn and get help from teachers", keywords: "Programming ,MERN, Redux,Machine Learning" }), _jsx(HomePage, {}), _jsx(Footer, {})] }));
};
export default Page;
