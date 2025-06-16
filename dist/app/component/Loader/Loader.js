import { jsx as _jsx } from "react/jsx-runtime";
import "./Loader.css";
// type Props = {};
const Loader = () => {
    return (_jsx("div", { className: "flex justify-center items-center h-screen", children: _jsx("div", { className: "loader" }) }));
};
export default Loader;
