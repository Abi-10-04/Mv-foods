import React, { useState } from "react";
import {
  Card,
  Table,
  Tag,
  Button,
  Input,
  Modal,
  Badge,
  Space,
  message,
  Popconfirm,
} from "antd";
import {
  SearchOutlined,
  TruckOutlined,
  DropboxOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  StopOutlined,
  ReloadOutlined,
  GlobalOutlined,
  ShoppingOutlined,
  RocketOutlined,
} from "@ant-design/icons";
import ShiprocketModal from "./ShiprocketModal";
import { shiprocketOrdersMock } from "./mockShiprocketOrderData";
import OrderDetailsSidebar from "./OrderDetailsSidebar";
import TrackingView from "./TrackingView";
import SummaryCard from "./SummaryCard";
const statusConfig = {
  DELIVERED: {
    color: "success",
    icon: <CheckCircleOutlined />,
    text: "Delivered",
  },
  IN_TRANSIT: {
    color: "processing",
    icon: <TruckOutlined />,
    text: "In Transit",
  },
  PICKUP_SCHEDULED: {
    color: "warning",
    icon: <ClockCircleOutlined />,
    text: "Pickup Scheduled",
  },
  OUT_FOR_DELIVERY: {
    color: "cyan",
    icon: <DropboxOutlined />,
    text: "Out for Delivery",
  },
  CANCELLED: { color: "error", icon: <StopOutlined />, text: "Cancelled" },
  RTO: { color: "error", icon: <ReloadOutlined />, text: "Return to Origin" },
};

export default function ShiprocketOrderManagement() {
  const [orders, setOrders] = useState(shiprocketOrdersMock);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [shippingOrder, setShippingOrder] = useState(null);
  const [trackingModalVisible, setTrackingModalVisible] = useState(false);
  const [trackingOrder, setTrackingOrder] = useState(null);
  const [searchText, setSearchText] = useState("");

  // Filter orders based on search
  const filteredOrders = orders.filter(
    (order) =>
      order.orderId.toLowerCase().includes(searchText.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchText.toLowerCase()) ||
      order.awb.toLowerCase().includes(searchText.toLowerCase())
  );

  // Calculate summary
  const summary = {
    total: orders.length,
    delivered: orders.filter((o) => o.status === "DELIVERED").length,
    inTransit: orders.filter((o) => o.status === "IN_TRANSIT").length,
    scheduled: orders.filter((o) => o.status === "PICKUP_SCHEDULED").length,
    cancelled: orders.filter((o) => o.status === "CANCELLED").length,
    revenue: orders.reduce((sum, o) => sum + o.amount, 0),
  };

  // Handle cancel order
  const handleCancelOrder = (orderId) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId
          ? {
              ...order,
              status: "CANCELLED",
              shiprocketStatus: "CANCELLED",
              canCancel: false,
            }
          : order
      )
    );
    message.success("Order cancelled successfully in Shiprocket!");
  };

  // Open tracking modal
  const openTracking = (order) => {
    setTrackingOrder(order);
    setTrackingModalVisible(true);
  };

  // Table columns
  const columns = [
    {
      title: <span className="font-semibold">SHIPROCKET ID</span>,
      dataIndex: "id",
      render: (text) => (
        <span className="font-mono text-blue-600 font-medium">{text}</span>
      ),
    },
    {
      title: <span className="font-semibold">ORDER ID</span>,
      dataIndex: "orderId",
      render: (text) => <span className="font-medium">{text}</span>,
    },
    {
      title: <span className="font-semibold">AWB NUMBER</span>,
      dataIndex: "awb",
      render: (text) => (
        <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
          {text}
        </span>
      ),
    },
    {
      title: <span className="font-semibold">CUSTOMER</span>,
      dataIndex: "customer",
    },
    {
      title: <span className="font-semibold">COURIER</span>,
      dataIndex: "courier",
      render: (text) => (
        <div className="flex items-center gap-2">
          <TruckOutlined className="text-orange-500" />
          <span className="text-sm">{text}</span>
        </div>
      ),
    },
    {
      title: <span className="font-semibold">AMOUNT</span>,
      dataIndex: "amount",
      render: (amount) => (
        <span className="font-semibold">₹{amount.toFixed(2)}</span>
      ),
    },
    {
      title: <span className="font-semibold">STATUS</span>,
      dataIndex: "status",
      render: (status) => {
        const config = statusConfig[status];
        return (
          <Tag color={config.color} icon={config.icon}>
            {config.text}
          </Tag>
        );
      },
    },
    {
      title: <span className="font-semibold">ACTIONS</span>,
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<TruckOutlined />}
            onClick={() => setShippingOrder(record)}
            className="!text-orange-500 transition-transform duration-300 ease-out hover:translate-x-2"
          >
            Ship
          </Button>

          <Button
            type="link"
            icon={<RocketOutlined />}
            onClick={() => openTracking(record)}
            className="!text-[#06064d] transition-transform duration-300 ease-out hover:-translate-y-2"
          >
            Track
          </Button>

          <Button type="link" onClick={() => setSelectedOrder(record)}>
            View
          </Button>
          {record.canCancel && (
            <Popconfirm
              title="Cancel Order"
              description="Are you sure you want to cancel this shipment?"
              onConfirm={() => handleCancelOrder(record.id)}
              okText="Yes, Cancel"
              cancelText="No"
            >
              <Button type="link" danger>
                Cancel
              </Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br p-6">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <TruckOutlined className="text-orange-500" />
                Shiprocket Order Management
              </h1>
              <p className="text-gray-600 mt-1">
                Manage all your shipments in one place
              </p>
            </div>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <SummaryCard
            title="Total Shipments"
            value={summary.total}
            icon={<ShoppingOutlined />}
            gradient="from-blue-500 to-blue-600"
          />
          <SummaryCard
            title="Delivered"
            value={summary.delivered}
            icon={<CheckCircleOutlined />}
            gradient="from-green-500 to-green-600"
          />
          <SummaryCard
            title="In Transit"
            value={summary.inTransit}
            icon={<TruckOutlined />}
            gradient="from-purple-500 to-purple-600"
          />
          <SummaryCard
            title="Scheduled"
            value={summary.scheduled}
            icon={<ClockCircleOutlined />}
            gradient="from-orange-500 to-orange-600"
          />
          <SummaryCard
            title="Cancelled"
            value={summary.cancelled}
            icon={<StopOutlined />}
            gradient="from-red-500 to-red-600"
          />
          <SummaryCard
            title="Total Revenue"
            value={`₹${summary.revenue.toFixed(0)}`}
            icon={<DropboxOutlined />}
            gradient="from-emerald-500 to-emerald-600"
          />
        </div>

        {/* Orders Table */}
        <Card
          className="shadow-xl rounded-xl border-0"
          title={
            <div className="flex items-center gap-2">
              <DropboxOutlined className="text-lg" />
              <span className="text-lg font-semibold">
                All Shiprocket Orders
              </span>
              <Badge count={filteredOrders.length} className="ml-2" />
            </div>
          }
          extra={
            <Input
              prefix={<SearchOutlined />}
              placeholder="Search by Order ID, AWB, Customer..."
              className="w-80 rounded-lg"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              allowClear
            />
          }
        >
          <Table
            columns={columns}
            dataSource={filteredOrders}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        </Card>

        {/* Order Details Sidebar */}
        {selectedOrder && (
          <OrderDetailsSidebar
            order={selectedOrder}
            statusConfig={statusConfig}
            onClose={() => setSelectedOrder(null)}
            onCancel={handleCancelOrder}
          />
        )}

        {/* Tracking Modal */}
        <Modal
          title={
            <div className="flex items-center gap-2">
              <GlobalOutlined />
              Live Shipment Tracking
            </div>
          }
          centered
          open={trackingModalVisible}
          onCancel={() => setTrackingModalVisible(false)}
          footer={null}
          width={800}
        >
          {trackingOrder && (
            <TrackingView order={trackingOrder} statusConfig={statusConfig} />
          )}
        </Modal>
      </div>
      <ShiprocketModal
        order={shippingOrder}
        visible={!!shippingOrder}
        onClose={() => setShippingOrder(null)}
      />
    </>
  );
}
