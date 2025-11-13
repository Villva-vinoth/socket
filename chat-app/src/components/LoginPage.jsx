import React from 'react'
import { Form, Input, Button, Card, message, notification } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
export const LoginPage = () => {
    const { logging, login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (values) => {
    try {
      const {token ,...data} = await logging(values.email, values.password);
      login(data, token);
      navigate("/join");
    } catch (err) {
      console.error(err.response.data.message);
    notification.error({
        message: "Login Failed", 
        description: err.response?.data?.message || "Something went wrong",
        placement: "topRight", 
    });  
  }
  };
  return (
    <Card title="Login" style={{ width: 400, margin: "100px auto" }}>
      <Form layout="vertical" onFinish={handleLogin}>
        <Form.Item label="Email" name="email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Password" name="password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>Login</Button>
      </Form>
    </Card>
  )
}


