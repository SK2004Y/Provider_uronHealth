"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var formik_1 = require("formik");
var Yup = require("yup");
var validationSchema = Yup.object({
    services: Yup.array()
        .of(Yup.string().required("Service is required"))
        .min(1, "At least one service must be provided"),
});
var initialValues = {
    services: [""],
};
var ServicesProvided = function () {
    var handleSubmit = function (values) {
        console.log("Submitted Services:", values.services);
        // You can make an API call here with the values
    };
    return (<div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-md rounded">
      <h1 className="text-2xl font-bold mb-4 text-center">Services Provided</h1>

      <formik_1.Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
        {function (_a) {
            var values = _a.values;
            return (<formik_1.Form className="space-y-4">
            <formik_1.FieldArray name="services">
              {function (_a) {
                    var push = _a.push, remove = _a.remove;
                    return (<div className="space-y-3">
                  {values.services.map(function (_, index) { return (<div key={index} className="flex items-center gap-2">
                      <formik_1.Field name={"services.".concat(index)} placeholder="Enter service (e.g., ICU Ambulance)" className="w-full p-2 border border-gray-300 rounded"/>
                      {values.services.length > 1 && (<button type="button" onClick={function () { return remove(index); }} className="text-red-500 text-sm">
                          Remove
                        </button>)}
                    </div>); })}
                  <formik_1.ErrorMessage name="services" component="div" className="text-red-500 text-sm"/>
                  <button type="button" onClick={function () { return push(""); }} className="text-blue-600 text-sm">
                    + Add another service
                  </button>
                </div>);
                }}
            </formik_1.FieldArray>

            <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Submit
            </button>
          </formik_1.Form>);
        }}
      </formik_1.Formik>
    </div>);
};
exports.default = ServicesProvided;
