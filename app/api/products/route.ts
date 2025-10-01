import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ProductStatus } from "@prisma/client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, description, price, category, inventory, images } = body;

    if (!name || !description || !price || !category || !inventory || !images?.length) {
      return new NextResponse("Missing required fields", { status: 400 });
    }

    const product = await db.product.create({
      data: {
        name,
        description,
        price: parseFloat(price),
        category,
        inventory: parseInt(inventory),
        images: JSON.stringify(images),
        status: ProductStatus.ACTIVE,
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("[PRODUCTS_POST]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const status = searchParams.get("status") as ProductStatus | null;

    let where = {};
    if (category) {
      where = { ...where, category };
    }
    if (status) {
      where = { ...where, status };
    }

    const products = await db.product.findMany({
      where,
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("[PRODUCTS_GET]", error);
    return new NextResponse("Internal Error", { status: 500 });
  }
}