'use client'
import React from 'react'
import { Layout, Menu, Button } from 'antd'
import {
  ShoppingOutlined,
  LogoutOutlined,
  HomeOutlined,
} from '@ant-design/icons'
import { useAuth } from '@/context/AuthContext'
import { useRouter } from 'next/navigation'

const { Header, Sider, Content } = Layout

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { logout } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push('/login')
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
      <Sider
        collapsible
        theme="dark"
        style={{ background: '#001529' }}
        width={220}
      >
        <div
          style={{
            height: 60,
            margin: 16,
            color: 'white',
            textAlign: 'center',
            fontWeight: 600,
            fontSize: 18,
          }}
        >
          🛍️ MyDashboard
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={['1']}
          items={[
            {
              key: '1',
              icon: <HomeOutlined />,
              label: 'Dashboard',
              onClick: () => router.push('/products'),
            },
            {
              key: '2',
              icon: <ShoppingOutlined />,
              label: 'Products',
              onClick: () => router.push('/products'),
            },
          ]}
        />
      </Sider>

      {/* Main Content */}
      <Layout>
        <Header
          style={{
            background: '#fff',
            padding: '0 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <h2 style={{ margin: 0 }}>Products Dashboard</h2>
          <Button type="primary" danger icon={<LogoutOutlined />} onClick={handleLogout}>
            Logout
          </Button>
        </Header>

        <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}
