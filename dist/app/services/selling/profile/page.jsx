"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var WelcomeAfterProfile_1 = require("../component/WelcomeAfterProfile");
var react_redux_1 = require("react-redux");
var page = function () {
    var step = (0, react_redux_1.useSelector)(function (state) { return state.onboarding.currentStep; });
    return <div>

    
    {step === 3 && <WelcomeAfterProfile_1.default />}</div>;
};
exports.default = page;
