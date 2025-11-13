import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, Select, Button, Typography } from "antd";
import { useAuth } from "../context/AuthContext";

const { Title, Text } = Typography;
const { Option } = Select;

export const JoinRoomPage = () => {
  const navigate = useNavigate();
  const { auth } = useAuth();
  const username = auth?.user?.username || "Guest";

  const [room, setRoom] = useState("");

  const handleJoin = () => {
    console.log("Joining room:", room);
    if (room) {
      navigate(`/chat/${room}`);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f0f2f5",
      }}
    >
      <Card
        title={<Title level={4}>Join a Chat Room</Title>}
        style={{ width: 400, borderRadius: 10 }}
        variant="borderless"
      >
        <Text strong>Welcome {username} 👋</Text>
        <div style={{ marginTop: 20 }}>
          <Select
            placeholder="Select a room"
            style={{ width: "100%" }}
            onChange={(value) => setRoom(value)}
            value={room || undefined}
          >
            <Option value="tech">Tech</Option>
            <Option value="random">Random</Option>
          </Select>
        </div>
        <Button
          type="primary"
          block
          style={{ marginTop: 20 }}
          disabled={!room}
          onClick={handleJoin}
        >
          Join Room
        </Button>
      </Card>
    </div>
  );
};
