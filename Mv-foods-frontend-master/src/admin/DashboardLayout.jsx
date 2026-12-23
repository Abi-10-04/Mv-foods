import React, { useState } from "react";
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  DashboardOutlined,
  PictureOutlined,
  AppstoreOutlined,
  ShoppingOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  ProfileOutlined,
  UnorderedListOutlined,
} from "@ant-design/icons";
import { Button, Layout, Menu, theme, Dropdown, Avatar, Space } from "antd";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { logOutUser } from "../store/slices/userSlice";
import { useDispatch } from "react-redux";

const { Header, Sider, Content } = Layout;

const DashboardLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { token } = theme.useToken();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    await dispatch(logOutUser());
    navigate("/login");
  };

  const dropdownItems = [
    // {
    //   key: "1",
    //   label: "Profile",
    //   icon: <SettingOutlined />,
    //   onClick: () => navigate("/profile"),
    // },
    { type: "divider" },
    {
      key: "2",
      label: "Logout",
      icon: <LogoutOutlined />,
      danger: true,
      onClick: handleLogout,
    },
  ];

  const getSelectedKey = () => {
    const path = location.pathname;
    if (path.startsWith("/admin/profile")) return "9";
    if (path.startsWith("/admin/delivery")) return "8";
    if (path.startsWith("/admin/user")) return "7";
    if (path.startsWith("/admin/order")) return "6";
    if (path.startsWith("/admin/inventory")) return "5";
    if (path.startsWith("/admin/product")) return "4";
    if (path.startsWith("/admin/category")) return "3";
    if (path.startsWith("/admin/banner")) return "2";
    if (path === "/admin") return "1";
    return "";
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      {/* Sticky Sidebar */}
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        theme="dark"
        style={{
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          overflow: "auto",
        }}
      >
        <div className="h-12 m-4 bg-white/10 rounded" />
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[getSelectedKey()]}
          items={[
            { key: "1", icon: <DashboardOutlined />, label: "Dashboard", onClick: () => navigate("/admin") },
            { key: "2", icon: <PictureOutlined />, label: "Banner", onClick: () => navigate("/admin/banner") },
            { key: "3", icon: <AppstoreOutlined />, label: "Category", onClick: () => navigate("/admin/category") },
            { key: "4", icon: <ShoppingOutlined />, label: "Product", onClick: () => navigate("/admin/product") },
            { key: "5", icon: <UnorderedListOutlined />, label: "Inventory", onClick: () => navigate("/admin/inventory") },
            { key: "6", icon: <ProfileOutlined />, label: "Order Management", onClick: () => navigate("/admin/order") },
            { key: "7", icon: <UserOutlined />, label: "User Management", onClick: () => navigate("/admin/user") },
            { key: "8", icon: <UserOutlined />, label: "Delivery", onClick: () => navigate("/admin/delivery") },
            { key: "9", icon: <UserOutlined />, label: "Profile", onClick: () => navigate("/admin/profile") },
          ]}
        />
      </Sider>

      {/* Main Layout (Header + Content) */}
      <Layout
        style={{
          marginLeft: collapsed ? 80 : 200, // leave space for Sider
          transition: "margin-left 0.2s",
        }}
      >
        {/* Sticky Header */}
        <Header
          style={{
            position: "fixed",
            top: 0,
            left: collapsed ? 80 : 200,
            right: 0,
            zIndex: 100,
            padding: "0 24px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: token.colorBgContainer,
            transition: "left 0.2s",
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            className="text-lg"
          />

          <Dropdown menu={{ items: dropdownItems }} trigger={["click"]}>
            <div className="cursor-pointer">
              <Space>
                <Avatar icon={<UserOutlined />} />
                <span className="font-medium">Admin</span>
              </Space>
            </div>
          </Dropdown>
        </Header>

        {/* Content scroll only */}
        <Content
          style={{
            marginTop: 64, // height of header
            marginLeft: 0,
            padding: 24,
            minHeight: "100vh",
            overflowY: "auto",
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;
