import { jsx as _jsx } from "react/jsx-runtime";
import { Modal, Box } from "@mui/material";
const CustomModel = ({ open, setOpen, setRoute, component: Component, }) => {
    return (_jsx(Modal, { open: open, onClose: () => setOpen(false), "aria-labelledby": "modal-modal-title", "aria-describedby": "modal-modal-description", children: _jsx(Box, { className: "absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-white dark:bg-slate-900 rounded-[8px] shadow p-4 outline-none", children: _jsx(Component, { setOpen: setOpen, setRoute: setRoute }) }) }));
};
export default CustomModel;
