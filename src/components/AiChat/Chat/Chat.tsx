"use client"

import { useState } from "react";
import ChatHeader from "./ChatHeader";
import ChatInput from "./ChatInput";
import Message from "./Message";

const suggestions = [
    "Summarize the latest sales report",
    "Draft an offer letter for a senior engineer",
    "Explain our data retention policy",
    "Compare Q3 vs Q4 marketing spend",
];

const initialMessages = [
    {
        role: "ai" as const,
        content:
            "Hi Alex 👋 I'm your HR Assistant. I have access to your company handbook, benefits docs, and policies. How can I help today?",
    },
    {
        role: "user" as const,
        content: "What's our parental leave policy for new hires after 6 months?",
    },
    {
        role: "ai" as const,
        content:
            "Based on the Acme Employee Handbook (v4.2, §7.3): After 6 months of employment, full-time employees are eligible for **16 weeks** of fully-paid parental leave, plus an optional 8 weeks unpaid. Leave can be taken anytime within the first 12 months of the child's birth or adoption.\n\nWould you like me to draft a request template?",
    },
];

const Chat = () => {
    const [typing, setTyping] = useState(false);
    const [messages, setMessages] = useState(initialMessages);
    const [input, setInput] = useState("");

    const send = async (text: string) => {
        if (!text.trim()) return;
        setMessages((m) => [...m, { role: "user", content: text }]);
        setInput("");
        setTyping(true);
        setTimeout(() => {
            setMessages((m) => [
                ...m,
                {
                    role: "ai",
                    content: "That's a great question. Let me check the relevant documents in your knowledge base…",
                },
            ]);
            setTyping(false);
        }, 1400);
    };

    return (
        <div className="flex-1 flex flex-col min-w-0">
            <ChatHeader />
            <Message
                messages={messages}
                typing={typing} />
            <ChatInput
                suggestions={suggestions}
                send={send}
                input={input}
                setInput={setInput} />
        </div>
    )
}

export default Chat