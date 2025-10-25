"use client";

import React, { useEffect } from "react";
import { Form, Input, Button, Typography, Card, message } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import "@/app/login/login.css";
import { useAuth } from "@/context/AuthContext";

const { Title } = Typography;

export default function LoginPage() {
  const router = useRouter();
  const { login, user } = useAuth(); // ⬅ambil user juga dari context

  //  Gunakan useEffect biar redirect otomatis setelah login
  useEffect(() => {
    if (user) {
      router.push("/products");
    }
  }, [user, router]);

  const onFinish = async (values: any) => {
    try {
      await login(values.email, values.password);
      message.success("Login sukses!");
      // router.push("/products"); ⬅️ hapus baris ini
    } catch (error: any) {
      console.error("Login failed:", error);
      message.error("Login gagal! Cek email/password kamu.");
    }
  };

  const onFinishFailed = (errorInfo: any) => {
    console.log("Failed:", errorInfo);
    message.error("Please fill in both fields.");
  };

  return (
    <div className="login-container">
      <Card className="login-card" bordered={false}>
        <Title level={2} style={{ textAlign: "center", marginBottom: 24 }}>
          Login
        </Title>
        <Form
          name="login"
          initialValues={{ remember: true }}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
          layout="vertical"
        >
          <Form.Item
            name="email"
            rules={[{ required: true, message: "Please input your email!" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="Email" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Login
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
