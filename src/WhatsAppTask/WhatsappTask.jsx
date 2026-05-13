import React, { useState } from 'react';
import ChatBox from './ChatBox';

// CSS
let mainContainer = {
    display: "flex",
    alignItems: "flex-start"
};

let left = {
    padding: "10px",
    minWidth: "35%",
    borderRight: "1px solid grey",
    height: "100vh",
    overflow: "auto"
};

// Data
const data = [
    { image: "https://picsum.photos/200?random=1", name: "Anand", time: "09:00am" },
    { image: "https://picsum.photos/200?random=2", name: "Ravi", time: "09:05am" },
    { image: "https://picsum.photos/200?random=3", name: "Sita", time: "09:10am" },
    { image: "https://picsum.photos/200?random=4", name: "Kiran", time: "09:15am" },
    { image: "https://picsum.photos/200?random=5", name: "Priya", time: "09:20am" },
    { image: "https://picsum.photos/200?random=6", name: "Arjun", time: "09:25am" },
    { image: "https://picsum.photos/200?random=7", name: "Meena", time: "09:30am" },
    { image: "https://picsum.photos/200?random=8", name: "Vikram", time: "09:35am" },
    { image: "https://picsum.photos/200?random=9", name: "Lakshmi", time: "09:40am" },
    { image: "https://picsum.photos/200?random=10", name: "Rahul", time: "09:45am" }
];

function WhatsappTask() {
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState({});
    const [selectedChat, setSelectedChat] = useState(null);

    let handleInput = (event) => {
        setInput(event.target.value);
    };

    return (
        <div className="main-container" style={mainContainer}>

            {/* LEFT SIDE */}
            <div className="left" style={left}>
                <ChatBox contact={data} chatSelect={setSelectedChat} />
            </div>

            {/* RIGHT SIDE */}
            <div className="right" style={{ padding: "20px", width: "65%" }}>

                {selectedChat ? (
                    <>
                        {/* HEADER */}
                        <img
                            src={selectedChat.image}
                            alt="selected"
                            height="100"
                            style={{ borderRadius: "50%" }}
                        />

                        <h2>{selectedChat.name}</h2>
                        <p>Last seen: {selectedChat.time}</p>

                        {/* MESSAGES */}
                        <div style={{ height: "68vh", overflow: "auto" }}>
                            {messages[selectedChat.name]?.map((msg, i) => (
                                <p
                                    key={i}
                                    style={{
                                        background: "#e6e6e6",
                                        padding: "8px",
                                        borderRadius: "8px",
                                        width: "fit-content",
                                        marginBottom: "6px"
                                    }}
                                >
                                    {msg}
                                </p>
                            ))}
                        </div>

                        {/* ===== WHATSAPP STYLE INPUT ===== */}
                        <div style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            marginTop: "15px",
                            padding: "10px",
                            background: "#f0f0f0",
                            borderRadius: "25px"
                        }}>

                            <input
                                type="text"
                                value={input}
                                onChange={handleInput}
                                placeholder="Type a message..."
                                style={{
                                    flex: 1,
                                    padding: "10px 15px",
                                    borderRadius: "20px",
                                    border: "none",
                                    outline: "none",
                                    fontSize: "14px",
                                    background: "white",
                                    color: "black"
                                }}
                            />

                            <button
                                onClick={() => {
                                    if (!input.trim()) return;

                                    setMessages(prev => ({
                                        ...prev,
                                        [selectedChat.name]: [
                                            ...(prev[selectedChat.name] || []),
                                            input
                                        ]
                                    }));

                                    setInput('');
                                }}
                                style={{
                                    background: "#075e54",
                                    color: "white",
                                    border: "none",
                                    padding: "10px 15px",
                                    borderRadius: "50%",
                                    cursor: "pointer",
                                    fontWeight: "bold"
                                }}
                            >
                                ➤
                            </button>

                        </div>
                        {/* ===== END INPUT ===== */}

                    </>
                ) : (
                    <h2>Select a chat</h2>
                )}
            </div>
        </div>
    );
}

export default WhatsappTask;