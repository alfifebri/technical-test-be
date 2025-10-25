import axios from "axios";
import { NextResponse } from "next/server";

const BACKEND = process.env.NEXT_PUBLIC_BACKEND_BASE || "http://localhost:8001";

/**
 * GET /api/product?product_id=123
 */
export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const productId = url.searchParams.get("product_id");

    if (!productId) {
      return NextResponse.json({ error: "Missing product_id" }, { status: 400 });
    }

    const resp = await axios.get(`${BACKEND}/api/web/v1/product`, {
      params: { product_id: productId },
    });

    return NextResponse.json(resp.data);
  } catch (error: any) {
    console.error(" [GET Product Error]:", error.message);
    return NextResponse.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}

/**
 * POST /api/product
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const resp = await axios.post(`${BACKEND}/api/web/v1/product`, body);
    return NextResponse.json(resp.data);
  } catch (error: any) {
    console.error(" [POST Product Error]:", error.message);
    return NextResponse.json({ error: "Create failed" }, { status: 500 });
  }
}

/**
 * PUT /api/product
 */
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const resp = await axios.put(`${BACKEND}/api/web/v1/product`, body);
    return NextResponse.json(resp.data);
  } catch (error: any) {
    console.error(" [PUT Product Error]:", error.message);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}

/**
 * DELETE /api/product?product_id=123
 */
export async function DELETE(req: Request) {
  try {
    const url = new URL(req.url);
    const productId = url.searchParams.get("product_id");

    if (!productId) {
      return NextResponse.json({ error: "Missing product_id" }, { status: 400 });
    }

    const resp = await axios.delete(`${BACKEND}/api/web/v1/product`, {
      params: { product_id: productId },
    });

    return NextResponse.json(resp.data);
  } catch (error: any) {
    console.error(" [DELETE Product Error]:", error.message);
    return NextResponse.json({ error: "Delete failed" }, { status: 500 });
  }
}
