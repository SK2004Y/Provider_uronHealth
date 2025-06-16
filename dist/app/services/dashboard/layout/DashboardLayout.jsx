"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var DashboardLayout = function (_a) {
    var sidebar = _a.sidebar, children = _a.children;
    return (<div className="flex  overflow-hidden container mx-auto mt-20" style={{ height: "calc(100vh - 80px)" }}>
      <div className="flex-shrink-0">{sidebar}</div>
      <main className="flex-1 custom-scrollbar  overflow-auto bg-blue-10 p-4 ">
        {children}
      </main>


    </div>);
};
exports.default = DashboardLayout;
