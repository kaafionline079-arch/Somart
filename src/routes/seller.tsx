import { createFileRoute } from "@tanstack/react-router";
import { LayoutDashboard, Package, PlusSquare, ShoppingCart, BarChart3, CreditCard, Settings } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/seller")({
  component: () => (
    <DashboardShell title="Seller" nav={[
      { to: "/seller", label: "Overview", icon: LayoutDashboard },
      { to: "/seller/products", label: "Products", icon: Package },
      { to: "/seller/add", label: "Add Product", icon: PlusSquare },
      { to: "/seller/orders", label: "Orders", icon: ShoppingCart },
      { to: "/seller/analytics", label: "Analytics", icon: BarChart3 },
      { to: "/seller/subscription", label: "Subscription", icon: CreditCard },
      { to: "/seller/settings", label: "Store Settings", icon: Settings },
    ]} />
  ),
});
