import axios from 'axios'
import { NextResponse } from 'next/server'

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_BASE || 'http://localhost:8001'

export async function GET(req: Request) {
  try {
    const url = new URL(req.url)
    const qs = url.search

    // Coba endpoint plural dulu
    let resp
    try {
      resp = await axios.get(`${BACKEND}/api/web/v1/products${qs}`)
    } catch {
      // fallback ke singular kalau plural gak ada
      resp = await axios.get(`${BACKEND}/api/web/v1/product${qs}`)
    }

    return NextResponse.json(resp.data)
  } catch (err: any) {
    console.error(' Proxy error /api/products:', err.message)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}
