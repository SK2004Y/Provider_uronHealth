// pages/chat/[receiverId].tsx
"use client";
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ChatPage;
var navigation_1 = require("next/navigation");
// import ChatBox from "./components/ChatBox";
var ChatBox_1 = require("./ChatBox");
function ChatPage() {
    var params = (0, navigation_1.useParams)();
    var receiverId = params === null || params === void 0 ? void 0 : params.receiverId;
    if (!receiverId)
        return <p>Loading...</p>;
    return <ChatBox_1.default receiverId={receiverId}/>;
}
