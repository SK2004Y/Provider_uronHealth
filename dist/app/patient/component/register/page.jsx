// pages/login.tsx
"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var react_redux_1 = require("react-redux");
var page_1 = require("../login/page");
var Verify_1 = require("../login/auth/Verify");
var LoginPage = function () {
    var otpSent = Boolean((0, react_redux_1.useSelector)(function (state) { return state.auth.phone; }));
    return <div>{otpSent ? <Verify_1.default /> : <page_1.default />}</div>;
};
exports.default = LoginPage;
