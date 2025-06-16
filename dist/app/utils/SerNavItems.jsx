"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NavItemsData = void 0;
var link_1 = require("next/link");
var react_1 = require("react");
var navigation_1 = require("next/navigation");
exports.NavItemsData = [
    { name: "Home", url: "/services" },
    { name: "AddServices", url: "/services/component/addservices" },
    { name: "About", url: "/services/component/about" },
    { name: "Policy", url: "/services/component/policy" },
    { name: "FAQ", url: "/services/component/faq" },
];
var NavItems = function (_a) {
    var isMobile = _a.isMobile;
    var pathname = (0, navigation_1.usePathname)(); // ✅ read current route
    // helper to decide if this item is active
    var isActive = function (url) {
        // exact match:
        return pathname === url;
        // or for “starts with” (e.g. child routes):
        // return pathname.startsWith(url);
    };
    var renderDesktop = function () { return (<div className="hidden 800px:flex md:flex lg:flex sm:flex text-black">
      {exports.NavItemsData.map(function (item) { return (<link_1.default href={item.url} key={item.name} passHref>
          <span className={"\n              text-[18px] px-6 font-Poppins font-[400]\n              ".concat(isActive(item.url)
                ? "dark:text-[#37a39a] text-blue-500"
                : "text-black", "\n            ")}>
            {item.name}
          </span>
        </link_1.default>); })}
    </div>); };
    var renderMobile = function () { return (<div className="flex flex-col mt-5 ml-5 my-2 gap-4 800px:hidden sm:hidden lg:hidden md:hidden">
      <div className="w-full text-center py-6">
        <link_1.default href="/" passHref>
          <span className="text-[25px] font-Poppins font-[500] text-black">
            UronHealth
          </span>
        </link_1.default>
      </div>
      {exports.NavItemsData.map(function (item) { return (<link_1.default href={item.url} key={item.name} passHref>
          <span className={"\n              text-[18px] py-2 font-Poppins font-[400]\n              ".concat(isActive(item.url)
                ? "dark:text-[#37a39a] text-blue-500"
                : "text-black", "\n            ")}>
            {item.name}
          </span>
        </link_1.default>); })}
    </div>); };
    return (<>
      {renderDesktop()}
      {isMobile && renderMobile()}
    </>);
};
exports.default = NavItems;
