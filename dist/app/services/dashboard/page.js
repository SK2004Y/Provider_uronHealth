"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useLoadUserQuery } from "../../../redux/features/api/apiSlice"; // update with actual path
import { useRouter } from "next/navigation";
import Loader from "./../../component/Loader/Loader";
import ServiceDashboard from "./pages/ServiceDashboard";
const ProtectedServiceDashboardPage = () => {
    const { data: user, isLoading } = useLoadUserQuery({});
    const router = useRouter();
    // useEffect(() => {
    //   if(isLoading){
    //     <h1>Loading..</h1>
    //   }
    //   else if (!isLoading && !user) {
    //     router.push("/services/auth/login");
    //   }
    // }, [isLoading, user, router]);   //
    if (isLoading || !user)
        return _jsx(Loader, {});
    return _jsx(ServiceDashboard, {});
};
export default ProtectedServiceDashboardPage;
