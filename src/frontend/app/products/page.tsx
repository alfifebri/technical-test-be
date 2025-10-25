'use client'
import React, { useEffect, useState, useCallback } from 'react'
import { Table, Button, Modal, Form, Input, message, Space, Typography, Pagination } from 'antd'
import { useAuth } from '@/context/AuthContext'
import ProtectedRoute from '@/components/ProtectedRoute'
import axios from 'axios'

const { Title } = Typography
const { Search } = Input

interface Product {
  product_id: string
  product_title: string
  product_price: number
  product_description?: string
  product_image?: string
  product_category?: string
  created_timestamp: string
  updated_timestamp: string
}

export default function ProductsPage() {
  const { getToken, logout } = useAuth()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [form] = Form.useForm()
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(5)
  const [total, setTotal] = useState(0)

  //  Selalu pastikan data yang diterima berupa array
  const fetchProducts = useCallback(async () => {
    setLoading(true)
    try {
      const token = await getToken()
      const resp = await axios.get(`/api/products`, {
        params: { page, limit, search: searchTerm },
        headers: { Authorization: `Bearer ${token}` },
      })

      const result = resp.data
      const list = Array.isArray(result?.data)
        ? result.data
        : Array.isArray(result)
        ? result
        : result?.data?.data || []
      setProducts(list)
      setTotal(result?.total || result?.data?.total || list.length)
    } catch (err) {
      console.error(err)
      message.error('Gagal ambil data produk')
    } finally {
      setLoading(false)
    }
  }, [page, limit, searchTerm, getToken])

  useEffect(() => {
    const debounce = setTimeout(() => {
      fetchProducts()
    }, 300)
    return () => clearTimeout(debounce)
  }, [fetchProducts])

  const handleAddOrEdit = async (values: any) => {
    try {
      const token = await getToken()
      if (editingProduct) {
        await axios.put(`/api/product`, { ...editingProduct, ...values }, {
          headers: { Authorization: `Bearer ${token}` },
        })
        message.success('Produk berhasil diperbarui!')
      } else {
        await axios.post(`/api/product`, values, {
          headers: { Authorization: `Bearer ${token}` },
        })
        message.success('Produk berhasil ditambahkan!')
      }
      setIsModalOpen(false)
      form.resetFields()
      setEditingProduct(null)
      fetchProducts()
    } catch (err) {
      message.error('Gagal menyimpan produk!')
    }
  }

  const handleDelete = async (product_id: string) => {
  try {
    const token = await getToken()
    await axios.delete(`/api/product`, {
      params: { product_id },
      headers: { Authorization: `Bearer ${token}` }
    })
    message.success('Produk dihapus!')
    setTimeout(fetchProducts, 500) // 🔥 biar table auto refresh setelah delete
  } catch (err) {
    console.error(err)
    message.error('Gagal menghapus produk!')
  }
}

  const columns = [
    { title: 'Title', dataIndex: 'product_title', key: 'title' },
    {
      title: 'Price',
      dataIndex: 'product_price',
      render: (price: number) => price.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' }),
    },
    { title: 'Category', dataIndex: 'product_category' },
    {
      title: 'Description',
      dataIndex: 'product_description',
      render: (text: string) => (text ? text.substring(0, 50) + (text.length > 50 ? '...' : '') : '-'),
    },
    {
      title: 'Actions',
      render: (_: any, record: Product) => (
        <Space>
          <Button
            type="link"
            style={{
              color: '#38bdf8',
              fontWeight: 600,
              textShadow: '0 0 6px rgba(56,189,248,0.8)',
            }}
            onClick={() => {
              setEditingProduct(record)
              form.setFieldsValue(record)
              setIsModalOpen(true)
            }}
          >
            Edit
          </Button>
          <Button
            type="link"
            danger
            style={{
              fontWeight: 600,
              textShadow: '0 0 6px rgba(239,68,68,0.9)',
            }}
            onClick={() => handleDelete(record.product_id)}
          >
            Delete
          </Button>
        </Space>
      ),
    },
  ]

  return (
    <ProtectedRoute>
      <div
        style={{
          minHeight: '100vh',
          padding: '60px 80px',
          background: 'linear-gradient(135deg, #0a0f1f, #1b2735)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 1100,
            background: 'rgba(30, 41, 59, 0.6)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 20,
            boxShadow: '0 12px 40px rgba(0,0,0,0.6)',
            padding: 32,
          }}
        >
          <Title
            level={2}
            style={{
              marginBottom: 32,
              fontWeight: 700,
              textAlign: 'center',
              background: 'linear-gradient(90deg, #38bdf8, #3b82f6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
             Product Management
          </Title>

          <Space
            style={{
              marginBottom: 20,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Search
              placeholder="Cari produk..."
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: 300 }}
              allowClear
            />
            <div>
              <Button
                type="primary"
                onClick={() => setIsModalOpen(true)}
                style={{
                  background: '#1a73e8',
                  borderColor: '#1a73e8',
                  fontWeight: 600,
                  boxShadow: '0 0 14px rgba(56,189,248,0.8)',
                  textShadow: '0 0 6px rgba(56,189,248,0.8)',
                  transition: '0.3s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = '0 0 25px rgba(56,189,248,1)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow = '0 0 14px rgba(56,189,248,0.8)')
                }
              >
                + Tambah Produk
              </Button>
              <Button
                danger
                onClick={logout}
                style={{
                  marginLeft: 8,
                  fontWeight: 600,
                  background: '#ef4444',
                  borderColor: '#ef4444',
                  color: '#fff',
                  boxShadow: '0 0 12px rgba(239,68,68,0.8)',
                  textShadow: '0 0 4px rgba(239,68,68,0.9)',
                  transition: '0.3s ease',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.boxShadow = '0 0 25px rgba(239,68,68,1)')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.boxShadow = '0 0 12px rgba(239,68,68,0.8)')
                }
              >
                Logout
              </Button>
            </div>
          </Space>

          <Table
            columns={columns}
            dataSource={products}
            loading={loading}
            rowKey="product_id"
            pagination={false}
            bordered
            style={{
              borderRadius: 12,
              overflow: 'hidden',
              background: 'rgba(255,255,255,0.05)',
              boxShadow: '0 0 20px rgba(0,0,0,0.2)',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Pagination
              current={page}
              pageSize={limit}
              total={total}
              onChange={(p) => setPage(p)}
              style={{ marginTop: 20 }}
            />
          </div>
        </div>

        <Modal
          title={editingProduct ? 'Edit Produk' : 'Tambah Produk'}
          open={isModalOpen}
          onCancel={() => {
            setIsModalOpen(false)
            form.resetFields()
            setEditingProduct(null)
          }}
          onOk={() => form.submit()}
          okText={editingProduct ? 'Update' : 'Simpan'}
        >
          <Form form={form} layout="vertical" onFinish={handleAddOrEdit}>
            <Form.Item
              name="product_title"
              label="Nama Produk"
              rules={[{ required: true, message: 'Nama produk wajib diisi' }]}
            >
              <Input placeholder="Masukkan nama produk" />
            </Form.Item>
            <Form.Item
              name="product_price"
              label="Harga"
              rules={[{ required: true, message: 'Harga wajib diisi' }]}
            >
              <Input type="number" placeholder="Masukkan harga" />
            </Form.Item>
            <Form.Item name="product_category" label="Kategori">
              <Input placeholder="Masukkan kategori" />
            </Form.Item>
            <Form.Item name="product_description" label="Deskripsi">
              <Input.TextArea rows={3} placeholder="Masukkan deskripsi produk" />
            </Form.Item>
            <Form.Item name="product_image" label="URL Gambar">
              <Input placeholder="https://example.com/image.jpg" />
            </Form.Item>
          </Form>
        </Modal>
      </div>
    </ProtectedRoute>
  )
}
