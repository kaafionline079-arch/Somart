import { createFileRoute } from "@tanstack/react-router";
import { CategoryGrid } from "@/components/marketing/CategoryGrid";
import { SectionHeader } from "@/components/marketing/SectionHeader";

export const Route = createFileRoute("/_marketing/categories")({
  head: () => ({ meta: [{ title: "Categories — SoMart" }] }),
  component: () => (
    <div className="mx-auto max-w-7xl px-4 py-16">
      <SectionHeader eyebrow="Browse" title="All Categories" description="Explore every category on SoMart." />
      <CategoryGrid />
    </div>
  ),
});
