"use client";

import { DataTable } from "@/components/admin/data-table"
import { columns } from "./columns"

// Dummy data for demonstration
const orders = [
  {
    id: "1",
    customerName: "John Doe",
    orderDate: "2025-10-01",
    total: 245000,
    status: "processing",
    items: 3,
  },
  // Add more orders as needed
]

export default function OrdersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Orders</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
        <DataTable columns={columns} data={orders} />
      </div>
    </div>
  )
}