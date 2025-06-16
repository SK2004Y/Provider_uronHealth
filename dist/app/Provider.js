import { jsx as _jsx } from "react/jsx-runtime";
import { Provider } from "react-redux";
import { store } from "../redux/store";
const Providers = ({ children }) => {
    return _jsx(Provider, { store: store, children: children });
};
export default Providers;
