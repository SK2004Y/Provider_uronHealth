// context/SocketContext.tsx
"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SocketProvider = exports.useSocket = void 0;
var react_1 = require("react");
var socket_io_client_1 = require("socket.io-client");
var react_redux_1 = require("react-redux");
var SocketContext = (0, react_1.createContext)({
    socket: null,
    isConnected: false,
});
var useSocket = function () { return (0, react_1.useContext)(SocketContext); };
exports.useSocket = useSocket;
var SocketProvider = function (_a) {
    var children = _a.children;
    var _b = (0, react_1.useState)(false), isConnected = _b[0], setIsConnected = _b[1];
    var socketRef = (0, react_1.useRef)(null);
    // 👇 Get the logged-in userId from Redux
    var userId = (0, react_redux_1.useSelector)(function (state) { var _a; return (_a = state.auth.user) === null || _a === void 0 ? void 0 : _a._id; });
    console.log("socketContext id ".concat(userId));
    (0, react_1.useEffect)(function () {
        if (!userId || socketRef.current)
            return;
        var socket = (0, socket_io_client_1.io)("http://localhost:5000", {
            query: { userId: userId },
            transports: ["websocket"],
            withCredentials: true,
        });
        socketRef.current = socket;
        socket.on("connect", function () { return setIsConnected(true); });
        socket.on("disconnect", function () { return setIsConnected(false); });
        return function () {
            socket.disconnect();
            socketRef.current = null;
        };
    }, [userId]);
    return (<SocketContext.Provider value={{ socket: socketRef.current, isConnected: isConnected }}>
      {children}
    </SocketContext.Provider>);
};
exports.SocketProvider = SocketProvider;
