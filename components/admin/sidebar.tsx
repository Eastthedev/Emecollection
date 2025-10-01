"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  FileText,
  Settings,
  Users,
} from "lucide-react";

const menuItems = [
  {
    href: "/admin",
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/products",
    title: "Products",
    icon: Package,
  },
  {
    href: "/admin/orders",
    title: "Orders",
    icon: ShoppingCart,
  },
  {
    href: "/admin/content",
    title: "Content",
    icon: FileText,
  },
  {
    href: "/admin/customers",
    title: "Customers",
    icon: Users,
  },
  {
    href: "/admin/settings",
    title: "Settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:w-64 md:flex-col">
      <div className="flex flex-col flex-grow pt-5 overflow-y-auto bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800">
        <div className="flex items-center flex-shrink-0 px-4">
          <span className="text-xl font-bold">Admin Panel</span>
        </div>
        <div className="mt-5 flex-1 flex flex-col">
          <nav className="flex-1 px-2 pb-4 space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md ${
                    isActive
                      ? "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white"
                      : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                  }`}
                >
                  <item.icon className="mr-3 flex-shrink-0 h-6 w-6" />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
}