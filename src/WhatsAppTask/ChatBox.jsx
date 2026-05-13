import React from 'react';
import './chatbox.css'
function ChatBox(props) {
    return (<>
        {props.contact.map((cv, i) => {
            return <div key={i} className="chat-container" onClick={() => { props.chatSelect(cv) }}>
                <div className="logo">
                    <img src={cv.image} alt={`pic${i + 1}`} height="70px" width="70px" style={{ borderRadius: "50%" }} />
                </div>
                <div className="info">
                    <h3>{cv.name}</h3>
                </div>
                <h3>{cv.time}</h3>
            </div>
        })}
    </>)
}

export default ChatBox;