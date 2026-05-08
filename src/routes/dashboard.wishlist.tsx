import { createFileRoute } from "@tanstack/react-router";
import { PageTitle } from "@/components/dashboard/DashboardShell";
import { ProductCard } from "@/components/marketing/ProductCard";
import { products } from "@/data/mock";

export const Route = createFileRoute("/dashboard/wishlist")({
  component: () => (
    <>
      <PageTitle title="Wishlist" subtitle="Products you're saving for later" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
        {products.slice(0,4).map((p,i)=><ProductCard key={p.id} product={p} index={i} />)}
      </div>
    </>
  ),
});
