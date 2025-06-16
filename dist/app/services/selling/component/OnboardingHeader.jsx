"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
var steps = [
    { title: "Step 1", description: "Register" },
    { title: "Step 2", description: "Complete Profile" },
    { title: "Step 3", description: "Onboarding Done" },
];
var OnboardingHeader = function (_a) {
    var currentStep = _a.currentStep;
    return (<div className="flex justify-center items-center bg-blue-50 gap-6 py-6 mt-20">
      {steps.map(function (step, index) {
            var stepNumber = index + 1;
            var isCompleted = stepNumber < currentStep;
            var isCurrent = stepNumber === currentStep;
            return (<div key={index} className="flex items-center gap-3">
            <div className="flex flex-col items-center">
              <div className={"text-blue-600"}>
                {isCompleted ? (<lucide_react_1.CheckCircle className="text-green-600 w-7 h-7"/>) : isCurrent ? (<lucide_react_1.CircleDot className="text-blue-600 w-7 h-7"/>) : (<lucide_react_1.Circle className="text-gray-400 w-7 h-7"/>)}
              </div>
              <span className={"text-sm mt-1 font-medium ".concat(isCompleted
                    ? "text-green-600"
                    : isCurrent
                        ? "text-blue-600"
                        : "text-gray-500")}>
                {step.title}
              </span>
              <span className="text-xs text-gray-400">{step.description}</span>
            </div>

            {/* Divider */}
            {stepNumber !== steps.length && (<div className="w-10 h-0.5 bg-gray-300"/>)}
          </div>);
        })}
    </div>);
};
exports.default = OnboardingHeader;
