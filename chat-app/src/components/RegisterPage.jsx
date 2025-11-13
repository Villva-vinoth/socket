import React from 'react'
import { Form, Input, Button, Card, notification } from "antd";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router";
export const RegisterPage = () => {
    const { register, login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (values) => {
    try {
      const {token ,...data} = await register(values.username, values.email, values.password);
      login(data, token);
      navigate("/join");
    } catch (err) {
      console.error(err);
       notification.error({
        message: "Register Failed", 
        description: err.response?.data?.message || "Something went wrong",
        placement: "topRight", 
    });  
    }
  };    
  return (
    <Card title="Register" style={{ width: 400, margin: "100px auto" }}>
      <Form layout="vertical" onFinish={handleRegister}>
        <Form.Item label="Username" name="username" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Email" name="email" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Password" name="password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit" block>Register</Button>
      </Form>
    </Card>
  )
}


