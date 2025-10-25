'use client'
import React, { useEffect } from 'react'
import { Modal, Form, Input, InputNumber, message } from 'antd'
import axios from '../lib/axios'

export default function ProductModal({ open, onClose, initialValues }: any) {
  const [form] = Form.useForm()

  useEffect(() => { if (initialValues) form.setFieldsValue(initialValues); else form.resetFields() }, [initialValues, form])

  async function onFinish(values: any) {
    try {
      if (initialValues) {
        await axios.put('/product', { ...initialValues, ...values })
        message.success('Updated')
      } else {
        await axios.post('/product', values)
        message.success('Created')
      }
      onClose()
    } catch (e) { message.error('Save failed') }
  }

  return (
    <Modal open={open} onCancel={onClose} onOk={() => form.submit()} title={initialValues ? 'Edit Product' : 'Create Product'}>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="product_title" label="Title" rules={[{ required: true }]}><Input /></Form.Item>
        <Form.Item name="product_price" label="Price" rules={[{ required: true }]}><InputNumber style={{ width: '100%' }} /></Form.Item>
        <Form.Item name="product_category" label="Category"><Input /></Form.Item>
        <Form.Item name="product_description" label="Description"><Input.TextArea rows={3} /></Form.Item>
        <Form.Item name="product_image" label="Image URL"><Input /></Form.Item>
      </Form>
    </Modal>
  )
}
