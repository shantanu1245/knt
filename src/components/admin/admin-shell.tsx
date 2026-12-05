"use client";

import {
  ChartColumn,
  ClipboardList,
  FileText,
  FolderTree,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutTemplate,
  Mail,
  Menu,
  Package,
  PanelsTopLeft,
  Settings,
  ShoppingCart,
  Users,
  Warehouse,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/layout/brand";
import { Dialog, SheetContent } from "@/components/ui/dialog";

const groups = [
  {
    label: "Overview",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/reports", label: "Reports", icon: ChartColumn },
    ],
  },
  {
    label: "Commerce",
    items: [
      { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/categories", label: "Categories", icon: FolderTree },
      { href: "/admin/inventory", label: "Inventory", icon: Warehouse },
      { href: "/admin/customers", label: "Customers", icon: Users },
    ],
  },
  {
    label: "Sales & enquiries",
    items: [
      { href: "/admin/enquiries", label: "Enquiries", icon: Mail },
      { href: "/admin/quotations", label: "Quotations", icon: FileText },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/projects", label: "Projects", icon: ImageIcon },
      { href: "/admin/banners", label: "Banners", icon: PanelsTopLeft },
      { href: "/admin/content", label: "Homepage content", icon: LayoutTemplate },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];

function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const active = (href: string) => (href === "/admin" ? pathname === href : pathname.startsWith(href));
  return (
    <nav aria-label="Admin" className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label}>
          <p className="px-3 text-[0.65rem] font-semibold tracking-[0.18em] text-ivory/45 uppercase">{group.label}</p>
          <ul className="mt-2 grid gap-0.5">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onNavigate={onNavigate}
                  aria-current={active(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2 text-sm transition",
                    active(item.href) ? "bg-ivory/12 text-ivory" : "text-ivory/70 hover:bg-ivory/6 hover:text-ivory",
                  )}
                >
                  <item.icon className="size-4" /> {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-svh bg-[#f3f1ea] lg:grid lg:grid-cols-[248px_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-svh flex-col gap-8 overflow-y-auto bg-forest px-4 py-6 lg:flex" data-lenis-prevent>
        <div className="px-3">
          <Logo tone="light" />
          <p className="mt-1 text-[0.65rem] tracking-[0.18em] text-ivory/50 uppercase">Admin</p>
        </div>
        <AdminNav />
        <Link href="/" className="mt-auto px-3 text-xs text-ivory/60 hover:text-ivory">
          ← View storefront
        </Link>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border bg-[#f3f1ea]/90 px-5 py-3 backdrop-blur lg:px-10">
          <button type="button" onClick={() => setOpen(true)} className="grid size-10 place-items-center rounded-md hover:bg-white lg:hidden" aria-label="Open admin menu">
            <Menu className="size-5" />
          </button>
          <p className="flex items-center gap-2 text-xs text-charcoal">
            <ClipboardList className="size-4 text-bronze" />
            <span>
              <strong>Admin preview</strong> · sample data · changes are not saved
            </span>
          </p>
          <span className="ml-auto grid size-9 place-items-center rounded-full bg-forest text-xs font-semibold text-ivory" aria-label="Signed in as demo admin">
            DA
          </span>
        </header>
        <main id="main" className="px-5 py-8 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <SheetContent side="left" title="Admin menu" hideHeader className="bg-forest p-6">
          <AdminNav onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Dialog>
    </div>
  );
}
