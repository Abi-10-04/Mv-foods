import React, { useState, useEffect } from "react";
import { Modal, Rate, Input, Button, Form, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { addReview, resetReviewSuccess } from "../../store/slices/review.slice";

const ReviewModal = ({ isOpen, onClose, productId }) => {
  const dispatch = useDispatch();
 const {
  loading = false,
  success = false,
  error = null
} = useSelector((state) => state.reviews || {});

  const [form] = Form.useForm();

  useEffect(() => {
    if (success) {
      message.success("Review submitted successfully!");
      form.resetFields();
      dispatch(resetReviewSuccess());
      onClose();
    }
  }, [success, dispatch, onClose, form]);

  useEffect(() => {
    if (error) {
    }
  }, [error]);

  const onFinish = (values) => {
    const payload = {
      productId: productId,
      rating: values.rating,
      comment: values.comment,
      title: values.title,
    };

    dispatch(addReview(payload));
  };

  return (
    <Modal
      title={<div className="text-xl font-bold">Write a Review</div>}
      open={isOpen}
      onCancel={onClose}
      footer={null}
      centered
      className="review-modal"
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={onFinish}
        initialValues={{ rating: 5 }}
      >
        <Form.Item name="name" label="Name">
          <Input placeholder="Enter your name (optional)" disabled />
          <p className="text-xs text-gray-500 mt-1">Logged in as user</p>
        </Form.Item>

        <Form.Item
          name="rating"
          label="Rating"
          rules={[{ required: true, message: "Please give a rating" }]}
        >
          <Rate allowHalf style={{ color: "#000" }} />
          {/* Image shows black stars */}
        </Form.Item>

        <Form.Item
          name="title"
          label="Title"
          required
          rules={[{ required: true, message: "Please enter a review title" }]}
        >
          <Input placeholder="Review title" />
        </Form.Item>

        <Form.Item
          name="comment"
          label="Review"
          required
          rules={[{ required: true, message: "Please write your review" }]}
        >
          <Input.TextArea
            rows={4}
            placeholder="Write your review..."
            maxLength={500}
            showCount
          />
        </Form.Item>

        <div className="flex justify-end gap-3 mt-4">
          <Button onClick={onClose}>Cancel</Button>
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="!bg-[#2E8B57]"
          >
            Submit
          </Button>
        </div>
      </Form>
    </Modal>
  );
};

export default ReviewModal;
