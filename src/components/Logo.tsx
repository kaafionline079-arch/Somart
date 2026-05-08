import { Link } from "@tanstack/react-router";
import { ShoppingBag } from "lucide-react";

export function Logo({ to = "/" }: { to?: string }) {
  return (
    <Link to={to} className="group flex items-center gap-2.5">
      <div className="relative">
        <div className="absolute inset-0 rounded-xl gradient-primary blur-md opacity-60 group-hover:opacity-100 transition" />
        <div className="relative h-9 w-9 rounded-xl gradient-primary grid place-items-center">
          <ShoppingBag className="h-5 w-5 text-white" strokeWidth={2.4} />
        </div>
      </div>
      <span className="text-xl font-bold tracking-tight">
        So<span className="gradient-text">Mart</span>
      </span>
    </Link>
  );
}
