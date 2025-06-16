"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var material_1 = require("@mui/material");
var CustomModel = function (_a) {
    var open = _a.open, setOpen = _a.setOpen, setRoute = _a.setRoute, Component = _a.component;
    return (<material_1.Modal open={open} onClose={function () { return setOpen(false); }} aria-labelledby="modal-modal-title" aria-describedby="modal-modal-description">
      <material_1.Box className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[450px] bg-white dark:bg-slate-900 rounded-[8px] shadow p-4 outline-none">
        <Component setOpen={setOpen} setRoute={setRoute}/>
      </material_1.Box>
    </material_1.Modal>);
};
exports.default = CustomModel;
