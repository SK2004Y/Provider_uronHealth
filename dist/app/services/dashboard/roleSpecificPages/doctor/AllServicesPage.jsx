"use client";
"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = require("react");
var ServiceApi_1 = require("../../../../../redux/features/services/dprofile/ServiceApi");
var link_1 = require("next/link");
var button_1 = require("@/components/ui/button");
var lucide_react_1 = require("lucide-react");
var navigation_1 = require("next/navigation");
var react_hot_toast_1 = require("react-hot-toast");
var AddService_1 = require("./AddService");
var lucide_react_2 = require("lucide-react");
var lucide_react_3 = require("lucide-react");
var Loader_1 = require("../../../../component/Loader/Loader");
// Simple AddService component placeholder
var AddServices = function (_a) {
    var onCancel = _a.onCancel;
    // Here add your form logic for adding a new service
    return (<div>
      <button_1.Button onClick={onCancel} variant="outline" className="flex items-center gap-2">
        <lucide_react_2.ArrowLeft className="w-4 h-4"/>
        
      </button_1.Button>
      {/* Your add service form elements here */}
      <AddService_1.default onCancel={function () {
            throw new Error("Function not implemented.");
        }}/>
    </div>);
};
var ServicesPage = function () {
    var _a;
    var router = (0, navigation_1.useRouter)();
    var _b = (0, react_1.useState)(false), showFiltersMobile = _b[0], setShowFiltersMobile = _b[1];
    // Pagination state
    var _c = (0, react_1.useState)(1), page = _c[0], setPage = _c[1];
    // Show Add Service form or service list
    var _d = (0, react_1.useState)(false), showAddService = _d[0], setShowAddService = _d[1];
    // Search and sort state
    var _e = (0, react_1.useState)(""), searchTerm = _e[0], setSearchTerm = _e[1];
    var _f = (0, react_1.useState)("createdAt"), sortBy = _f[0], setSortBy = _f[1];
    var _g = (0, react_1.useState)("desc"), sortOrder = _g[0], setSortOrder = _g[1];
    // Fetch services with page, search, and sort parameters
    // Adjust your API hook to accept these params if not already
    var _h = (0, ServiceApi_1.useGetAllDoctorServicesQuery)({
        page: page,
        search: searchTerm,
        sortBy: sortBy,
        order: sortOrder,
    }, // optional
    {
        refetchOnMountOrArgChange: true,
    }), data = _h.data, isError = _h.isError, isLoading = _h.isLoading, isFetching = _h.isFetching, refetch = _h.refetch;
    console.log("isError and data ".concat(isError.message, " and data is ").concat(data, " "), isError, data);
    var deleteService = (0, ServiceApi_1.useDeleteDoctorServiceMutation)()[0];
    // Handle delete with confirmation and refetch
    var handleDelete = function (id) { return __awaiter(void 0, void 0, void 0, function () {
        var error_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!confirm("Are you sure you want to delete this service?")) return [3 /*break*/, 4];
                    _a.label = 1;
                case 1:
                    _a.trys.push([1, 3, , 4]);
                    return [4 /*yield*/, deleteService(id).unwrap()];
                case 2:
                    _a.sent();
                    react_hot_toast_1.default.success("Deleted Successfully");
                    refetch(); // Refresh list
                    return [3 /*break*/, 4];
                case 3:
                    error_1 = _a.sent();
                    react_hot_toast_1.default.error("Failed to delete");
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    }); };
    // Handle "Add New Service" click to toggle UI
    var handleAddNewClick = function () {
        setShowAddService(true);
    };
    // Handle cancel from AddService component
    var handleCancelAddService = function () {
        setShowAddService(false);
        refetch();
    };
    // Handle search input change
    var handleSearchChange = function (e) {
        setSearchTerm(e.target.value);
        setPage(1); // Reset page when searching
    };
    // Handle sort order change
    var handleSortChange = function (e) {
        setSortOrder(e.target.value);
        setPage(1); // Reset page when sorting
    };
    if (isLoading)
        return <p className="text-center"><Loader_1.default /></p>;
    return (<div className="max-w-6xl mx-auto p-6">
      {/* Toggle showing AddService or service list */}
      {showAddService ? (<AddServices onCancel={handleCancelAddService}/>) : (<>
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold">All Services</h1>
            <button_1.Button onClick={handleAddNewClick}>Add New Service</button_1.Button>
          </div>
        {/* search and sort by  */}
          {/* // Toggle button (visible only on mobile) */}
          <div className="md:hidden mb-4">
            <button onClick={function () { return setShowFiltersMobile(!showFiltersMobile); }} className="flex items-center gap-2 border px-3 py-2 rounded">
              <lucide_react_3.SlidersHorizontal className="w-4 h-4"/>
              <span className="text-sm">Filters</span>
            </button>
          </div>
          {/* // Filters Section */}
          <div className={"flex flex-col md:flex-row gap-4 mb-6 transition-all duration-300 ".concat(showFiltersMobile ? "block" : "hidden", " md:flex")}>
            <input type="text" placeholder="Search services..." value={searchTerm} onChange={handleSearchChange} className="border rounded px-3 py-2 w-full md:w-64"/>

            <select value={sortBy} onChange={function (e) { return setSortBy(e.target.value); }} className="border rounded px-3 py-2 w-full md:w-48">
              <option value="serviceName">Sort by Name</option>
              <option value="createdAt">Sort by Date Created</option>
              <option value="professional">Sort by Professional</option>
              <option value="month">Sort by Month</option>
              <option value="year">Sort by Year</option>
            </select>

            <select value={sortOrder} onChange={function (e) { return setSortOrder(e.target.value); }} className="border rounded px-3 py-2 w-full md:w-48">
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
          {/* List of services */}
          <div className="grid gap-4">
            {((_a = data === null || data === void 0 ? void 0 : data.services) === null || _a === void 0 ? void 0 : _a.length) ? (data.services.map(function (service) { return (<div key={service._id} className="border rounded-xl p-4 shadow-sm hover:shadow-md transition">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-xl font-semibold">
                        {service.serviceName}
                      </h2>
                      <p className="text-gray-500">{service.description}</p>
                    </div>
                    <div className="flex gap-3">
                      <link_1.default href={"/services/component/AllServices/".concat(service._id)}>
                        <button_1.Button variant="ghost" size="icon">
                          <lucide_react_1.Eye className="w-5 h-5"/>
                        </button_1.Button>
                      </link_1.default>
                      <link_1.default href={"/services/component/AllServices/edit/".concat(service._id)}>
                        <button_1.Button variant="ghost" size="icon">
                          <lucide_react_1.Pencil className="w-5 h-5 cursor-pointer"/>
                        </button_1.Button>
                      </link_1.default>
                      <button_1.Button onClick={function () { return handleDelete(service._id); }} variant="ghost" size="icon">
                        <lucide_react_1.Trash2 className="w-5 h-5 text-red-500 cursor-pointer"/>
                      </button_1.Button>
                    </div>
                  </div>
                </div>); })) : (<p>No services found.</p>)}
          </div>
          {/* Pagination Controls - simplified here */}
          {/* ✅ Mobile Pagination - shows only key pages & current page */}
          <div className="flex justify-center mt-6 sm:hidden">
            <div className="flex items-center gap-1">
              <button_1.Button onClick={function () { return setPage(function (p) { return Math.max(1, p - 1); }); }} disabled={page === 1}>
                &lt;
              </button_1.Button>

              {(function () {
                var total = (data === null || data === void 0 ? void 0 : data.totalPages) || 1;
                var buttons = [];
                buttons.push(1);
                if (page > 2 && page < total - 1) {
                    buttons.push("...", page, "...");
                }
                else if (page === 3) {
                    buttons.push(2, 3, "...");
                }
                else if (page === total - 2) {
                    buttons.push("...", total - 2, total - 1);
                }
                else {
                    if (total > 1)
                        buttons.push("...", total);
                }
                if (!buttons.includes(total) && total !== 1) {
                    buttons.push(total);
                }
                return buttons.map(function (p, i) {
                    return p === "..." ? (<span key={"mobile-ellipsis-".concat(i)} className="px-1 text-gray-400">
                      ...
                    </span>) : (<button_1.Button key={"mobile-page-".concat(p)} onClick={function () { return setPage(p); }} className={"px-3 py-1 ".concat(p === page ? "bg-green-600 text-white" : "")} variant={p === page ? "default" : "outline"}>
                      {p}
                    </button_1.Button>);
                });
            })()}

              <button_1.Button onClick={function () {
                return setPage(function (p) { return Math.min((data === null || data === void 0 ? void 0 : data.totalPages) || 1, p + 1); });
            }} disabled={page === (data === null || data === void 0 ? void 0 : data.totalPages)}>
                &gt;
              </button_1.Button>
            </div>
          </div>
          {/* ✅ Desktop Pagination */}
          <div className="justify-center mt-6 hidden sm:flex">
            <div className="flex items-center gap-1">
              <button_1.Button onClick={function () { return setPage(function (p) { return Math.max(1, p - 1); }); }} disabled={page === 1}>
                &lt;
              </button_1.Button>

              {(function () {
                var total = (data === null || data === void 0 ? void 0 : data.totalPages) || 1;
                var buttons = [];
                if (total <= 7) {
                    for (var i = 1; i <= total; i++)
                        buttons.push(i);
                }
                else {
                    if (page <= 3) {
                        buttons.push(1, 2, 3, 4, "...", total);
                    }
                    else if (page >= total - 2) {
                        buttons.push(1, "...", total - 3, total - 2, total - 1, total);
                    }
                    else {
                        buttons.push(1, "...", page - 1, page, page + 1, "...", total);
                    }
                }
                return buttons.map(function (p, i) {
                    return p === "..." ? (<span key={"desktop-ellipsis-".concat(i)} className="px-2 text-gray-400">
                      ...
                    </span>) : (<button_1.Button key={"desktop-page-".concat(p)} onClick={function () { return setPage(p); }} className={"px-3 py-1 ".concat(p === page ? "bg-green-600 text-white" : "")} variant={p === page ? "default" : "outline"}>
                      {p}
                    </button_1.Button>);
                });
            })()}

              <button_1.Button onClick={function () {
                return setPage(function (p) { return Math.min((data === null || data === void 0 ? void 0 : data.totalPages) || 1, p + 1); });
            }} disabled={page === (data === null || data === void 0 ? void 0 : data.totalPages)}>
                &gt;
              </button_1.Button>
            </div>
          </div>
        </>)}
    </div>);
};
exports.default = ServicesPage;
