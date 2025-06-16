"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = BookServicePage;
var navigation_1 = require("next/navigation");
var react_1 = require("react");
var RazorpayButton_1 = require("../components/RazorpayButton"); // Adjust the import path as necessary
var axios_1 = require("axios");
function BookServicePage() {
    var params = (0, navigation_1.useSearchParams)();
    var serviceId = params.get("serviceId");
    var _a = (0, react_1.useState)(null), service = _a[0], setService = _a[1];
    (0, react_1.useEffect)(function () {
        // Fetch service details
        axios_1.default.get("/api/services/".concat(serviceId)).then(function (res) {
            setService(res.data);
        });
    }, [serviceId]);
    if (!service)
        return <p>Loading service...</p>;
    return (<div className="max-w-lg mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">{service.name}</h1>
      <p className="mb-6">Fee: ₹{service.fee}</p>
      {/* Razorpay payment button */}
      <RazorpayButton_1.default serviceId={serviceId} amount={service.fee} name={service.name}/>
    </div>);
}
