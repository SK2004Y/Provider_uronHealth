"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var AddServices_1 = require("@/app/services/dashboard/roleSpecificPages/diagnosis/AddServices");
var AddServices_2 = require("../../dashboard/roleSpecificPages/diagnosis/AddServices");
var react_redux_1 = require("react-redux");
var AddService = function () {
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    switch (user.role) {
        case "doctor":
            return (<>
          <br />
          <br />
          <br />
          <br />
          <br />
          <AddServices_1.default /> <br />
        </>);
        case "hospital":
            return <AddServices_2.default />;
        default:
            return (<>
          <h1 className="text-red-500 text-center h-full mt-30">
           Please login to add services
          </h1>
          {/* <button
                  onClick={() => {
                    toast.error("You are not authorized to add services");
                    router.push("/services");
                  }}
                  className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                  Go Back
                </button> */}
        </>);
    }
};
exports.default = AddService;
