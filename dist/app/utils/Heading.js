import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
const Heading = ({ title, description, keywords }) => {
    return (_jsxs(_Fragment, { children: [_jsx("title", { children: title }), _jsx("meta", { name: "viewport", content: "width=device-eidth,initial-scale=1" }), _jsx("meta", { name: "description", content: description }), _jsx("meta", { name: "keywords", content: keywords })] }));
};
export default Heading;
