import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, Users, Store, Package, ShoppingCart, FolderTree, BarChart3, DollarSign, Settings } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/admin")({
  component: () => (
    <DashboardShell title="Admin" nav={[
      { to: "/admin", label: "Overview", icon: LayoutDashboard },
      { to: "/admin/users", label: "Users", icon: Users },
      { to: "/admin/sellers", label: "Sellers", icon: Store },
      { to: "/admin/products", label: "Products", icon: Package },
      { to: "/admin/orders", label: "Orders", icon: ShoppingCart },
      { to: "/admin/categories", label: "Categories", icon: FolderTree },
      { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
      { to: "/admin/revenue", label: "Revenue", icon: DollarSign },
      { to: "/admin/settings", label: "Settings", icon: Settings },
    ]} />
  ),
});
