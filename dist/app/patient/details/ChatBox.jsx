// components/ChatBox.tsx
"use client";
"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var SocketContext_1 = require("../../context/SocketContext");
var react_1 = require("react");
var dayjs_1 = require("dayjs");
var lucide_react_1 = require("lucide-react");
var ChatBox = function (_a) {
    var receiverId = _a.receiverId;
    var _b = (0, SocketContext_1.useSocket)(), socket = _b.socket, isConnected = _b.isConnected;
    var _c = (0, react_1.useState)([]), messages = _c[0], setMessages = _c[1];
    var _d = (0, react_1.useState)(""), input = _d[0], setInput = _d[1];
    (0, react_1.useEffect)(function () {
        if (!socket)
            return;
        socket.on("new_message", function (message) {
            setMessages(function (prev) { return __spreadArray([
                __assign(__assign({}, message), { from: "other", time: (0, dayjs_1.default)().format("hh:mm A") })
            ], prev, true); });
        });
        return function () { return void socket.off("new_message"); };
    }, [socket]);
    var sendMessage = function () {
        if (!socket || !input.trim())
            return;
        // 👇 Make sure receiverId is defined!
        console.log("📨 Emitting to:", receiverId);
        socket.emit("send_message", { to: receiverId, text: input });
        setMessages(function (prev) { return __spreadArray([
            { text: input, from: "me", time: (0, dayjs_1.default)().format("hh:mm A") }
        ], prev, true); });
        setInput("");
    };
    return (<div className="max-w-md mx-auto p-4 flex flex-col h-[500px] bg-white shadow-lg rounded-lg">
      <header className="mb-4">
        <h2 className="text-xl font-bold">Chat</h2>
        <p className="text-sm text-gray-600">
          Status: {isConnected ? "🟢 Connected" : "🔴 Disconnected"}
        </p>
      </header>
      <div className="flex-1 overflow-auto space-y-3 mb-4">
        {messages.map(function (msg, i) { return (<div key={i} className={"flex ".concat(msg.from === "me" ? "justify-end" : "justify-start")}>
            <div className={"p-3 rounded-xl max-w-xs text-sm ".concat(msg.from === "me"
                ? "bg-blue-500 text-white"
                : "bg-gray-200 text-black")}>
              {msg.text}
              <div className="mt-1 flex items-center text-xs opacity-75">
                {msg.time}
                {msg.from === "me" && <lucide_react_1.CheckCheck className="ml-1 w-4 h-4"/>}
              </div>
            </div>
          </div>); })}
      </div>
      <footer className="flex gap-2">
        <input value={input} onChange={function (e) { return setInput(e.target.value); }} onKeyDown={function (e) { return e.key === "Enter" && sendMessage(); }} className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400" placeholder="Type a message…"/>
        <button onClick={sendMessage} className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
          Send
        </button>
      </footer>
    </div>);
};
exports.default = ChatBox;
