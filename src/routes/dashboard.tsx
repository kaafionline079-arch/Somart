import { createFileRoute } from "@tanstack/react-router";
import { User, ShoppingBag, Heart, Bell } from "lucide-react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const Route = createFileRoute("/dashboard")({
  component: () => (
    <DashboardShell title="Customer" nav={[
      { to: "/dashboard/profile", label: "Profile", icon: User },
      { to: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
      { to: "/dashboard/wishlist", label: "Wishlist", icon: Heart },
      { to: "/dashboard/notifications", label: "Notifications", icon: Bell },
    ]} />
  ),
});

cat > src/routes/dashboard.index.tsx << 'TSX'
import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/dashboard/")({
  beforeLoad: () => { throw redirect({ to: "/dashboard/profile" }); },
});
