import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { io } from "socket.io-client";
import {
  Layout,
  Input,
  Button,
  Typography,
  List,
  Card,
} from "antd";

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;
const { TextArea } = Input;

export const ChatPage = () => {
  const { roomId : room } = useParams();
  const { auth } = useAuth();
  const username = auth?.user?.username || "Guest";

//   console.log("Current Room:", room);

  const [socket, setSocket] = useState(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const newSocket = io("http://localhost:4000", {
      transports: ["websocket"],
    });
    // console.log("Socket Initialized:", newSocket);
    setSocket(newSocket);

    newSocket.on("connect", () => {
    //   console.log("Connected:", newSocket.id);
      newSocket.emit("joinRoom", room);
    });

    newSocket.on("message", (msg) => {
        // console.log("New message received:", msg);  
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      newSocket.disconnect();
    };
  }, [room]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


//   console.log("Messages:", messages);

  const sendMessage = () => {
    if (message.trim()) {
      socket.emit("chatMessage", { room, user: username, message });
      setMessage("");
    }
  };
return (
  <Layout style={{ minHeight: "100vh" }}>
    <Header
      style={{
        background: "#001529",
        color: "#fff",
        textAlign: "center",
        paddingInline: 16,
      }}
    >
      <Title
        level={4}
        style={{
          color: "#fff",
          margin: 0,
          fontSize: "clamp(16px, 2vw, 22px)",
        }}
      >
        Room: {room}
      </Title>
    </Header>

    <Content
      style={{
        padding: "16px",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Card
        style={{
          width: "100%",
          maxWidth: 800,
          borderRadius: 10,
          border: "1px solid #f0f0f0",
          boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
        }}
        variant="borderless"
      >
        <div
          style={{
            height: "60vh",
            overflowY: "auto",
            border: "1px solid #eee",
            borderRadius: 8,
            padding: "12px",
            backgroundColor: "#fafafa",
            marginBottom: 12,
          }}
        >
          <List
            bordered={false}
            dataSource={messages}
            renderItem={(msg, i) => {
              const isMe = msg.user === auth.user?.username;
              return (
                <List.Item
                  key={i}
                  style={{
                    justifyContent: isMe ? "flex-end" : "flex-start",
                    border: "none",
                    padding: "6px 10px",
                  }}
                >
                  <div
                    style={{
                      background: isMe ? "#1677ff" : "#f0f0f0",
                      color: isMe ? "white" : "black",
                      padding: "8px 12px",
                      borderRadius: 12,
                      maxWidth: "75%",
                      wordBreak: "break-word",
                    }}
                  >
                    <div
                      style={{
                        fontWeight: "bold",
                        fontSize: 13,
                        marginBottom: 4,
                      }}
                    >
                      {msg.user}
                    </div>
                    <div style={{ fontSize: 14 }}>{msg.text}</div>
                  </div>
                </List.Item>
              );
            }}
            locale={{
              emptyText: (
                <div
                  style={{
                    textAlign: "center",
                    padding: "80px 0",
                    color: "#999",
                  }}
                >
                    welcome to {room} room <br />
                  💬 No messages yet
                  <br />
                  <span style={{ fontSize: 13 }}>
                    Start the conversation!
                  </span>
                </div>
              ),
            }}
          />
          <div ref={messagesEndRef} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "8px",
          }}
        >
          <TextArea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onPressEnter={sendMessage}
            placeholder="Type your message..."
            autoSize={{ minRows: 1, maxRows: 1 }}
            style={{
              flex: 1,
              fontSize: "clamp(13px, 2vw, 16px)",
            }}
          />
          <Button
            type="primary"
            onClick={sendMessage}
            style={{
              paddingInline: "clamp(12px, 3vw, 20px)",
              fontSize: "clamp(13px, 2vw, 15px)",
              height: "auto",
            }}
          >
            Send
          </Button>
        </div>
      </Card>
    </Content>
  </Layout>
);

};
