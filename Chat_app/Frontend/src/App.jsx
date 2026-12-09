import { useEffect, useRef, useState } from "react";
import { io } from "socket.io-client";
import "./App.css";

function App() {
    const socketRef = useRef(null);
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const socketUrl =
            import.meta.env.VITE_SOCKET_URL || "http://localhost:2000";
        const socket = io(socketUrl);
        socketRef.current = socket;

        socket.on("connect", () => {
            setIsConnected(true);
        });

        socket.on("disconnect", () => {
            setIsConnected(false);
        });

        socket.on("connect_error", (error) => {
            console.error("Socket connection error:", error.message);
        });

        socket.on("receive-message", (msg) => {
            setMessages((prev) => [...prev, msg]);
        });

        return () => {
            socket.off("connect");
            socket.off("disconnect");
            socket.disconnect();
            socketRef.current = null;
        };
    }, []);

    const sendMessage = () => {
        const trimmedMessage = message.trim();
        const socket = socketRef.current;

        if (!trimmedMessage || !socket?.connected) {
            return;
        }

        socket.emit("message", trimmedMessage);
        setMessage("");
    };

    return (
        <main className="chat-page">
            <h1>Socket Chat</h1>
            <p className={isConnected ? "status connected" : "status disconnected"}>
                {isConnected ? "Connected" : "Connecting to server..."}
            </p>

            <section className="messages" aria-live="polite">
                {messages.length === 0 ? (
                    <p className="empty-message">No messages yet.</p>
                ) : (
                    messages.map((msg, index) => (
                        <p key={`${msg}-${index}`} className="message">
                            {msg}
                        </p>
                    ))
                )}
            </section>

            <form
                className="message-form"
                onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                }}
            >
                <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Type a message"
                    aria-label="Message"
                />
                <button type="submit" disabled={!isConnected || !message.trim()}>
                    Send
                </button>
            </form>
        </main>
    );
}

export default App;