"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { lowStockThreshold, sampleCustomers, type SampleCustomer } from "@/lib/data/admin-demo";
import { categories, getCategory } from "@/lib/data/categories";
import { materialLabels, products } from "@/lib/data/products";
import { simulateLatency } from "@/lib/services/demo-api";
import { startingPrice } from "@/lib/services/catalogue";
import type { Category, Product, ProductVariant } from "@/lib/types";
import { formatDate, formatPrice } from "@/lib/utils";
import { adminProductSchema, type AdminProductInput } from "@/lib/validation/schemas";
import { InputField, SelectField, TextareaField } from "@/components/forms/fields";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/primitives";
import { AdminPageHeader, DataTable, FilterSelect, Panel, type Column } from "../admin-ui";
import { notSaved } from "../demo-save";

const totalStock = (p: Product) => p.variants.reduce((s, v) => s + v.stock, 0);

export function AdminProducts() {
  const [category, setCategory] = useState("all");
  const rows = category === "all" ? products : products.filter((p) => p.category === category);
  const columns: Column<Product>[] = [
    {
      key: "product",
      header: "Product",
      sortValue: (p) => p.name,
      cell: (p) => (
        <span className="flex items-center gap-3">
          <span className="relative size-11 shrink-0 overflow-hidden rounded-md bg-ivory">
            <Image src={p.images[0]} alt="" fill sizes="44px" className="object-contain p-1" />
          </span>
          <Link href={`/admin/products/${p.slug}`} className="font-semibold text-forest link-underline">
            {p.name}
          </Link>
        </span>
      ),
    },
    { key: "sku", header: "SKU", cell: (p) => <span className="font-mono text-xs">{p.sku}</span>, sortValue: (p) => p.sku },
    { key: "category", header: "Category", cell: (p) => getCategory(p.category)?.name, sortValue: (p) => p.category },
    { key: "price", header: "From", cell: (p) => (p.purchaseMode === "quote" ? "On quote" : formatPrice(startingPrice(p))), sortValue: (p) => startingPrice(p) },
    { key: "stock", header: "Stock", cell: (p) => (p.purchaseMode === "quote" ? "—" : totalStock(p)), sortValue: (p) => totalStock(p) },
    { key: "status", header: "Status", cell: () => <Badge tone="success">Active</Badge> },
  ];
  return (
    <>
      <AdminPageHeader
        title="Products"
        description={`${products.length} products from the existing catalogue. Prices, SKUs and stock are sample values.`}
        action={
          <Button asChild>
            <Link href="/admin/products/new">
              <Plus /> Add product
            </Link>
          </Button>
        }
      />
      <DataTable
        caption="Products"
        rows={rows}
        columns={columns}
        rowKey={(p) => p.id}
        searchText={(p) => `${p.name} ${p.sku}`}
        searchLabel="Search name or SKU"
        pageSize={12}
        toolbar={
          <FilterSelect label="Filter by category" value={category} onChange={setCategory} options={[{ value: "all", label: "All categories" }, ...categories.map((c) => ({ value: c.slug, label: c.name }))]} />
        }
      />
    </>
  );
}

export function AdminProductForm({ slug }: { slug?: string }) {
  const id = useId();
  const product = slug ? products.find((p) => p.slug === slug) : undefined;
  const { register, handleSubmit, formState } = useForm<AdminProductInput>({
    resolver: zodResolver(adminProductSchema),
    defaultValues: product
      ? {
          name: product.name,
          sku: product.sku,
          category: product.category,
          price: product.variants[0]?.price ?? 0,
          compareAtPrice: product.variants[0]?.compareAtPrice,
          stock: totalStock(product),
          material: product.material,
          description: product.description,
          status: "active",
        }
      : { status: "draft", price: 0, stock: 0 },
  });
  const { errors, isSubmitting } = formState;

  if (slug && !product) {
    return (
      <>
        <AdminPageHeader title="Product not found" description={slug} />
        <Button asChild variant="outline" className="text-forest">
          <Link href="/admin/products">Back to products</Link>
        </Button>
      </>
    );
  }

  const optionalNumber = (v: unknown) => (v === "" || v === null || Number.isNaN(Number(v)) ? undefined : Number(v));

  return (
    <>
      <Link href="/admin/products" className="mb-4 inline-block text-sm text-forest link-underline">
        ← Products
      </Link>
      <AdminPageHeader title={product ? `Edit ${product.name}` : "Add product"} description="Fields are validated; saving is disabled in the Stage 1 preview." />
      <form
        noValidate
        className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
        onSubmit={handleSubmit(async (values) => {
          await simulateLatency(600);
          notSaved(`“${values.name}” validated`);
        })}
      >
        <div className="grid content-start gap-6">
          <Panel title="Details">
            <div className="grid gap-5 sm:grid-cols-2">
              <InputField id={`${id}-name`} label="Name" required className="sm:col-span-2" registration={register("name")} error={errors.name?.message} />
              <InputField id={`${id}-sku`} label="SKU" required registration={register("sku")} error={errors.sku?.message} hint="Uppercase letters, digits, dashes" />
              <SelectField id={`${id}-cat`} label="Category" required placeholder="Choose" options={categories.map((c) => ({ value: c.slug, label: c.name }))} registration={register("category")} error={errors.category?.message} />
              <SelectField id={`${id}-mat`} label="Material" required placeholder="Choose" options={Object.entries(materialLabels).map(([value, label]) => ({ value, label }))} registration={register("material")} error={errors.material?.message} />
              <TextareaField id={`${id}-desc`} label="Description" required rows={6} className="sm:col-span-2" registration={register("description")} error={errors.description?.message} />
            </div>
          </Panel>
          <Panel title="Media">
            {product ? (
              <ul className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                {product.images.map((src) => (
                  <li key={src} className="relative aspect-square overflow-hidden rounded-md bg-ivory">
                    <Image src={src} alt="" fill sizes="120px" className="object-contain p-2" />
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="mt-3 rounded-md border border-dashed border-forest/25 px-4 py-6 text-center text-xs text-muted-foreground">
              Image upload connects to Firebase Storage in Stage 2.
            </p>
          </Panel>
        </div>
        <div className="grid content-start gap-6">
          <Panel title="Pricing & stock">
            <div className="grid gap-5">
              <InputField id={`${id}-price`} label="Price (₹, excl. GST)" type="number" min={0} required registration={register("price", { valueAsNumber: true })} error={errors.price?.message} />
              <InputField id={`${id}-compare`} label="Compare-at price (₹)" type="number" min={0} registration={register("compareAtPrice", { setValueAs: optionalNumber })} error={errors.compareAtPrice?.message} hint="Optional" />
              <InputField id={`${id}-stock`} label="Stock" type="number" min={0} required registration={register("stock", { valueAsNumber: true })} error={errors.stock?.message} />
            </div>
          </Panel>
          <Panel title="Visibility">
            <SelectField id={`${id}-status`} label="Status" required options={[{ value: "active", label: "Active" }, { value: "draft", label: "Draft" }, { value: "archived", label: "Archived" }]} registration={register("status")} error={errors.status?.message} />
          </Panel>
          <Button type="submit" size="lg" disabled={isSubmitting}>
            {isSubmitting ? <LoaderCircle className="animate-spin" /> : null} Save product
          </Button>
        </div>
      </form>
    </>
  );
}

export function AdminCategories() {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const count = (c: Category) => products.filter((p) => p.category === c.slug).length;
  const columns: Column<Category>[] = [
    { key: "name", header: "Category", cell: (c) => <span className="font-semibold text-forest">{c.name}</span>, sortValue: (c) => c.name },
    { key: "parent", header: "Parent", cell: (c) => (c.parent ? getCategory(c.parent)?.name : "—"), sortValue: (c) => c.parent ?? "" },
    { key: "mode", header: "Sales mode", cell: (c) => (c.purchaseMode === "quote" ? <Badge tone="sand">Quote</Badge> : <Badge tone="success">Shop</Badge>) },
    { key: "count", header: "Products", cell: (c) => count(c), sortValue: (c) => count(c) },
    { key: "view", header: "", cell: (c) => <Link href={`/collections/${c.slug}`} className="text-xs text-forest link-underline">View</Link> },
  ];
  return (
    <>
      <AdminPageHeader title="Categories" description="Category tree from the existing catalogue." action={<Button onClick={() => setAdding(true)}><Plus /> Add category</Button>} />
      <DataTable caption="Categories" rows={categories} columns={columns} rowKey={(c) => c.slug} searchText={(c) => c.name} searchLabel="Search categories" pageSize={20} />
      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent className="max-w-md">
          <DialogTitle className="font-serif text-3xl text-forest">New category</DialogTitle>
          <DialogDescription className="mt-1 text-sm text-muted-foreground">Preview only — not saved.</DialogDescription>
          <form
            className="mt-5 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim().length < 2) return;
              notSaved(`Category “${name.trim()}” added`);
              setName("");
              setAdding(false);
            }}
          >
            <label className="text-sm font-semibold">
              Name
              <input value={name} onChange={(e) => setName(e.target.value)} required minLength={2} className="mt-1.5 h-11 w-full rounded-md border border-border px-3 font-normal" />
            </label>
            <Button type="submit">Add category</Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

interface StockRow {
  product: Product;
  variant: ProductVariant;
}

export function AdminInventory() {
  const [onlyLow, setOnlyLow] = useState(false);
  const [adjust, setAdjust] = useState<Record<string, number>>({});
  const all: StockRow[] = products.filter((p) => p.purchaseMode === "buy").flatMap((p) => p.variants.map((v) => ({ product: p, variant: v })));
  const stockOf = (r: StockRow) => Math.max(0, r.variant.stock + (adjust[r.variant.id] ?? 0));
  const rows = onlyLow ? all.filter((r) => stockOf(r) <= lowStockThreshold) : all;
  const change = (r: StockRow, delta: number) => setAdjust((a) => ({ ...a, [r.variant.id]: (a[r.variant.id] ?? 0) + delta }));
  const columns: Column<StockRow>[] = [
    { key: "product", header: "Product", cell: (r) => r.product.name, sortValue: (r) => r.product.name },
    { key: "variant", header: "Variant", cell: (r) => r.variant.label },
    { key: "sku", header: "SKU", cell: (r) => <span className="font-mono text-xs">{r.product.sku}</span> },
    {
      key: "stock",
      header: "Stock",
      sortValue: stockOf,
      cell: (r) => {
        const s = stockOf(r);
        return (
          <span className="flex items-center gap-2">
            <button type="button" onClick={() => change(r, -1)} disabled={s === 0} className="grid size-7 place-items-center rounded-md border border-border disabled:opacity-40" aria-label={`Decrease stock of ${r.product.name} ${r.variant.label}`}>
              <Minus className="size-3" />
            </button>
            <span className={`w-8 text-center tabular-nums ${s === 0 ? "text-danger" : s <= lowStockThreshold ? "text-warning" : ""}`}>{s}</span>
            <button type="button" onClick={() => change(r, 1)} className="grid size-7 place-items-center rounded-md border border-border" aria-label={`Increase stock of ${r.product.name} ${r.variant.label}`}>
              <Plus className="size-3" />
            </button>
          </span>
        );
      },
    },
  ];
  const pending = Object.values(adjust).some((v) => v !== 0);
  return (
    <>
      <AdminPageHeader
        title="Inventory"
        description="Per-variant stock (sample values)."
        action={
          <Button disabled={!pending} onClick={() => { notSaved("Stock adjustments applied"); setAdjust({}); }}>
            Save adjustments
          </Button>
        }
      />
      <DataTable
        caption="Inventory"
        rows={rows}
        columns={columns}
        rowKey={(r) => r.variant.id}
        searchText={(r) => `${r.product.name} ${r.product.sku}`}
        searchLabel="Search inventory"
        pageSize={15}
        toolbar={
          <label className="flex items-center gap-2 text-sm">
            <Switch checked={onlyLow} onCheckedChange={setOnlyLow} aria-label="Show low stock only" /> Low stock only (≤ {lowStockThreshold})
          </label>
        }
      />
    </>
  );
}

export function AdminCustomers() {
  const columns: Column<SampleCustomer>[] = [
    { key: "name", header: "Customer", cell: (c) => <span className="font-semibold">{c.name}</span>, sortValue: (c) => c.name },
    { key: "email", header: "Email", cell: (c) => c.email },
    { key: "orders", header: "Orders", cell: (c) => c.orders, sortValue: (c) => c.orders },
    { key: "spent", header: "Total spent", cell: (c) => <span className="tabular-nums">{formatPrice(c.spent)}</span>, sortValue: (c) => c.spent },
    { key: "last", header: "Last order", cell: (c) => formatDate(c.lastOrder), sortValue: (c) => c.lastOrder },
  ];
  return (
    <>
      <AdminPageHeader title="Customers" description="Sample customers derived from sample orders." />
      <DataTable caption="Customers" rows={sampleCustomers} columns={columns} rowKey={(c) => c.email} searchText={(c) => `${c.name} ${c.email}`} searchLabel="Search customers" />
    </>
  );
}
