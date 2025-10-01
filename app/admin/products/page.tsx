"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import Link from "next/link";
import { DataTable } from "@/components/admin/data-table";
import { columns } from "./columns";

import { products as sourceProducts } from "@/lib/products";

// Transform products data to match the admin table format
const products = sourceProducts.map(product => ({
  id: product.id.toString(),
  name: product.name,
  price: product.price * 1200, // Convert to Naira
  category: product.category,
  status: "active",
  inventory: 25, // Default inventory, you can modify this as needed
  createdAt: "2025-01-15", // You can modify this or add actual dates to your products data
}));

export default function ProductsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Products</h1>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
        <DataTable columns={columns} data={products} />
      </div>
    </div>
  );
}