// components/ChatBox.tsx
"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useSocket } from "../../context/SocketContext";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { CheckCheck } from "lucide-react";
const ChatBox = ({ receiverId }) => {
    const { socket, isConnected } = useSocket();
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    useEffect(() => {
        if (!socket)
            return;
        socket.on("new_message", (message) => {
            setMessages((prev) => [
                { ...message, from: "other", time: dayjs().format("hh:mm A") },
                ...prev,
            ]);
        });
        return () => void socket.off("new_message");
    }, [socket]);
    const sendMessage = () => {
        if (!socket || !input.trim())
            return;
        // 👇 Make sure receiverId is defined!
        console.log("📨 Emitting to:", receiverId);
        socket.emit("send_message", { to: receiverId, text: input });
        setMessages((prev) => [
            { text: input, from: "me", time: dayjs().format("hh:mm A") },
            ...prev,
        ]);
        setInput("");
    };
    return (_jsxs("div", { className: "max-w-md mx-auto p-4 flex flex-col h-[500px] bg-white shadow-lg rounded-lg", children: [_jsxs("header", { className: "mb-4", children: [_jsx("h2", { className: "text-xl font-bold", children: "Chat" }), _jsxs("p", { className: "text-sm text-gray-600", children: ["Status: ", isConnected ? "🟢 Connected" : "🔴 Disconnected"] })] }), _jsx("div", { className: "flex-1 overflow-auto space-y-3 mb-4", children: messages.map((msg, i) => (_jsx("div", { className: `flex ${msg.from === "me" ? "justify-end" : "justify-start"}`, children: _jsxs("div", { className: `p-3 rounded-xl max-w-xs text-sm ${msg.from === "me"
                            ? "bg-blue-500 text-white"
                            : "bg-gray-200 text-black"}`, children: [msg.text, _jsxs("div", { className: "mt-1 flex items-center text-xs opacity-75", children: [msg.time, msg.from === "me" && _jsx(CheckCheck, { className: "ml-1 w-4 h-4" })] })] }) }, i))) }), _jsxs("footer", { className: "flex gap-2", children: [_jsx("input", { value: input, onChange: (e) => setInput(e.target.value), onKeyDown: (e) => e.key === "Enter" && sendMessage(), className: "flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400", placeholder: "Type a message\u2026" }), _jsx("button", { onClick: sendMessage, className: "bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700", children: "Send" })] })] }));
};
export default ChatBox;
