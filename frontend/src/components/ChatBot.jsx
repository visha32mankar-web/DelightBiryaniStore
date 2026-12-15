
import React, { useState } from "react";
import axios from "axios";

const ChatBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const [messages, setMessages] = useState([
        {
            sender: "bot",
            text: "Hello! Welcome to Delight Biryani Store. How can I help you today?"
        }
    ]);

    const sendMessage = async () => {
        if (!message.trim() || loading) return;

        const customerMessage = message.trim();

        setMessages((prev) => [
            ...prev,
            { sender: "user", text: customerMessage }
        ]);

        setMessage("");
        setLoading(true);

        try {
            const response = await axios.post(
                "http://localhost:5000/api/chat/message",
                { message: customerMessage }
            );

            setMessages((prev) => [
                ...prev,
                { sender: "bot", text: response.data.reply }
            ]);
        } catch (error) {
            console.error("Chatbot error:", error);

            setMessages((prev) => [
                ...prev,
                {
                    sender: "bot",
                    text: "Sorry! Something went wrong. Please try again."
                }
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed bottom-5 right-5 z-50">

            <button
                onClick={() => setIsOpen(!isOpen)}
                className="bg-orange-600 text-white rounded-full w-14 h-14 shadow-lg text-2xl"
            >
                💬
            </button>

            {isOpen && (
                <div className="absolute bottom-16 right-0 w-80 sm:w-96 bg-white shadow-2xl rounded-xl border overflow-hidden">

                    <div className="bg-orange-600 text-white p-4 flex items-center justify-between">

                        {/* Logo and Title */}
                        <div className="flex items-center gap-3">
                            <img
                                src="/images/logo.png"
                                alt="Delight Biryani Logo"
                                className="w-10 h-10 rounded-full object-contain bg-white p-1"
                            />

                            <h3 className="font-bold text-xl">
                                Delight AI Assistant
                            </h3>
                        </div>

                        {/* Close Button */}
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white text-xl"
                        >
                            ✕
                        </button>

                    </div>

                    <div className="h-80 overflow-y-auto p-3 space-y-3">
                        {messages.map((item, index) => (
                            <div
                                key={index}
                                className={`flex ${item.sender === "user"
                                    ? "justify-end"
                                    : "justify-start"
                                    }`}
                            >
                                <div
                                    className={`p-3 rounded-xl max-w-[85%] text-sm whitespace-pre-wrap ${item.sender === "user"
                                        ? "bg-orange-600 text-white"
                                        : "bg-gray-100 text-gray-800"
                                        }`}
                                >
                                    {item.text}
                                </div>
                            </div>
                        ))}

                        {loading && (
                            <p className="text-gray-500 text-sm">
                                AI is typing...
                            </p>
                        )}
                    </div>

                    <div className="p-3 border-t flex gap-2">
                        <input
                            type="text"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") sendMessage();
                            }}
                            placeholder="Ask about our food..."
                            className="flex-1 border rounded-lg px-3 py-2 outline-none"
                        />

                        <button
                            onClick={sendMessage}
                            disabled={loading || !message.trim()}
                            className="bg-orange-600 text-white px-4 rounded-lg disabled:opacity-50"
                        >
                            Send
                        </button>
                    </div>

                </div>
            )}
        </div>
    );
};

export default ChatBot;
