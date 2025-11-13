import { Button, Image, Modal,  Tabs } from "antd";
import { useState } from "react";
import handShake from "../assets/handShake.png";
import { LoginPage } from "./LoginPage";
import { RegisterPage } from "./RegisterPage";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
export const SplashPage = () => {
  const [visible, setVisible] = useState(false);
  const {auth} = useAuth();
  console.log("Current User:", auth);
  const navigate = useNavigate();
   const items = [
    {
      key: "login",
      label: "Login",
      children: <LoginPage onSuccess={() => setVisible(false)} />,
    },
    {
      key: "register",
      label: "Register",
      children: <RegisterPage onSuccess={() => setVisible(false)} />,
    },
  ];

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column"
    }}>
      <h1>Welcome to Chat App</h1>
      <Image src={handShake} alt="logo" width={100} height={100} preview={false} />
      <Button type="primary" onClick={() => {
        if(auth && auth.token){
          console.log("Navigating to join room");
          navigate("/join")
        }
        else{
          setVisible(true)
        }
      }} style={{ marginTop: 20 }}>
        Get Started
      </Button>
      <Modal
        title="Welcome to Chat App"
        open={visible}
        onCancel={() => setVisible(false)}
        footer={null}
      >
       <Tabs defaultActiveKey="login" centered items={items} />
      </Modal>
    </div>
  );
};
