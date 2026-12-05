"use client";

import { Download } from "lucide-react";
import { sampleMonthlyRevenue } from "@/lib/data/admin-demo";
import { categories } from "@/lib/data/categories";
import { demoAdminOrders } from "@/lib/data/demo-orders";
import { products } from "@/lib/data/products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AdminPageHeader, Panel } from "../admin-ui";
import { RevenueChart } from "../revenue-chart";

function topProducts() {
  const totals = new Map<string, { name: string; units: number; revenue: number }>();
  for (const order of demoAdminOrders) {
    for (const line of order.lines) {
      const t = totals.get(line.productId) ?? { name: line.name, units: 0, revenue: 0 };
      totals.set(line.productId, { ...t, units: t.units + line.quantity, revenue: t.revenue + line.unitPrice * line.quantity });
    }
  }
  return [...totals.values()].sort((a, b) => b.revenue - a.revenue).slice(0, 8);
}

function downloadCsv() {
  const rows = [["Month", "Revenue (sample, INR)"], ...sampleMonthlyRevenue.map((m) => [m.month, String(m.value)])];
  const blob = new Blob([rows.map((r) => r.join(",")).join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "knt-sample-revenue.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export function AdminReports() {
  const top = topProducts();
  const byCategory = categories
    .map((c) => ({ name: c.name, count: products.filter((p) => p.category === c.slug).length }))
    .filter((c) => c.count > 0)
    .sort((a, b) => b.count - a.count);
  return (
    <>
      <AdminPageHeader title="Reports" description="Sample reporting views. Real analytics will be built from Firestore orders in Stage 2." action={<Button variant="outline" className="text-forest" onClick={downloadCsv}><Download /> Export CSV</Button>} />
      <Panel title="Revenue">
        <RevenueChart data={sampleMonthlyRevenue} title="Monthly revenue, Jun–Nov (sample)" />
      </Panel>
      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Panel title="Top products (sample orders)">
          <table className="w-full text-sm">
            <caption className="sr-only">Top products by sample revenue</caption>
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th scope="col" className="py-2">Product</th>
                <th scope="col" className="py-2 text-right">Units</th>
                <th scope="col" className="py-2 text-right">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {top.map((p) => (
                <tr key={p.name}>
                  <td className="py-2">{p.name}</td>
                  <td className="py-2 text-right tabular-nums">{p.units}</td>
                  <td className="py-2 text-right tabular-nums">{formatPrice(p.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <Panel title="Catalogue by category">
          <table className="w-full text-sm">
            <caption className="sr-only">Number of products per category</caption>
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th scope="col" className="py-2">Category</th>
                <th scope="col" className="py-2 text-right">Products</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {byCategory.map((c) => (
                <tr key={c.name}>
                  <td className="py-2">{c.name}</td>
                  <td className="py-2 text-right tabular-nums">{c.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </>
  );
}
