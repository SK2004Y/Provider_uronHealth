"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var apiSlice_1 = require("../../../redux/features/api/apiSlice"); // update with actual path
var navigation_1 = require("next/navigation");
var Loader_1 = require("./../../component/Loader/Loader");
var ServiceDashboard_1 = require("./pages/ServiceDashboard");
var ProtectedServiceDashboardPage = function () {
    var _a = (0, apiSlice_1.useLoadUserQuery)({}), user = _a.data, isLoading = _a.isLoading;
    var router = (0, navigation_1.useRouter)();
    // useEffect(() => {
    //   if(isLoading){
    //     <h1>Loading..</h1>
    //   }
    //   else if (!isLoading && !user) {
    //     router.push("/services/auth/login");
    //   }
    // }, [isLoading, user, router]);   //
    if (isLoading || !user)
        return <Loader_1.default />;
    return <ServiceDashboard_1.default />;
};
exports.default = ProtectedServiceDashboardPage;
