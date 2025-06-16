// pages/chat/[receiverId].tsx
"use client";
import { jsx as _jsx } from "react/jsx-runtime";
import { useParams } from "next/navigation";
// import ChatBox from "./components/ChatBox";
import ChatBox from "./ChatBox";
export default function ChatPage() {
    const params = useParams();
    const receiverId = params?.receiverId;
    if (!receiverId)
        return _jsx("p", { children: "Loading..." });
    return _jsx(ChatBox, { receiverId: receiverId });
}
