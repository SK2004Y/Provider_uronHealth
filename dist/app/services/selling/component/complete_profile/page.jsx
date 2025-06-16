"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var react_redux_1 = require("react-redux");
var profileApi_1 = require("../../../../../redux/features/services/dprofile/profileApi");
var navigation_1 = require("next/navigation");
var DoctorProfile_1 = require("./component/DoctorProfile");
var GymProfile_1 = require("./component/GymProfile");
var DiagnosisProfile_1 = require("./component/DiagnosisProfile");
var HospitalProfile_1 = require("./component/HospitalProfile");
var RadiologyProfile_1 = require("./component/RadiologyProfile");
var ResortProfile_1 = require("./component/ResortProfile");
var PatientProfile_1 = require("./component/PatientProfile");
var AmbulanceProfile_1 = require("./component/AmbulanceProfile");
var MedicineProfile_1 = require("./component/MedicineProfile");
// ... other imports
var Page = function () {
    var user = (0, react_redux_1.useSelector)(function (state) { return state.auth.user; });
    var router = (0, navigation_1.useRouter)();
    //checking profile completed or not 
    var _a = (0, profileApi_1.useCheckProfileQuery)({ userId: user === null || user === void 0 ? void 0 : user._id, role: user === null || user === void 0 ? void 0 : user.role }, { skip: !(user === null || user === void 0 ? void 0 : user._id) || !(user === null || user === void 0 ? void 0 : user.role) } // ✅ wait until user ID and role are present
    ), data = _a.data, isLoading = _a.isLoading, isError = _a.isError, refetch = _a.refetch;
    console.log("data is ", data);
    (0, react_1.useEffect)(function () {
        if (data === null || data === void 0 ? void 0 : data.profileCompleted) {
            router.push("/services");
        }
    }, [data]);
    if (isLoading)
        return <div>Loading...</div>;
    if (isError)
        return <div>Something went wrong...</div>;
    console.log("user is  error", isError);
    console.log(user === null || user === void 0 ? void 0 : user.role, "user role check");
    var renderProfileComponent = function () {
        switch (user === null || user === void 0 ? void 0 : user.role) {
            case "doctor":
                return <DoctorProfile_1.default />;
            // ... add other role-based forms
            case "gym":
                return <GymProfile_1.default />;
            case "ambulance":
                return <AmbulanceProfile_1.default />;
            case "pharmacy":
                return <MedicineProfile_1.default />;
            case "diagnosis":
                return <DiagnosisProfile_1.default />;
            case "hospital":
                return <HospitalProfile_1.default />;
            case "radiology":
                return <RadiologyProfile_1.default />;
            case "resort":
                return <ResortProfile_1.default />;
            case "patient":
                return (<>
            <h1>patient profile</h1>
            <br /> <PatientProfile_1.default />
          </>);
            default:
                if ((user === null || user === void 0 ? void 0 : user.role) === "patient") {
                    router.push("/");
                }
                else {
                    router.push("/services");
                }
        }
    };
    return (<div className="min-h-screen px-4 py-8 bg-gray-50">
      {renderProfileComponent()}
    </div>);
};
exports.default = Page;
