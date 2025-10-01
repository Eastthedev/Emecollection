"use client";

import { ProductForm } from "@/components/admin/product-form"

export default function NewProductPage() {
  const handleSubmit = async (data: any) => {
    // TODO: Implement product creation logic
    console.log("Creating product:", data)
  }

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Add New Product</h1>
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm">
        <ProductForm onSubmit={handleSubmit} />
      </div>
    </div>
  )
}