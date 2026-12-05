"use client";

import { Heart, House, LogOut, MapPin, Package, RotateCcw, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { useHydrated } from "@/lib/hooks/use-hydrated";
import { demoAuth, useDemoUser } from "@/lib/stores/session-store";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toaster";

const nav = [
  { href: "/account", label: "Dashboard", icon: House },
  { href: "/account/orders", label: "Orders", icon: Package },
  { href: "/account/returns", label: "Returns & refunds", icon: RotateCcw },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/profile", label: "Profile", icon: User },
];

/** Account frame: demo session guard + section navigation. */
export function AccountShell({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const user = useDemoUser();
  const pathname = usePathname();
  const router = useRouter();

  if (!hydrated) {
    return (
      <div className="container-page grid gap-10 py-12 lg:grid-cols-[240px_minmax(0,1fr)]" aria-busy="true" aria-label="Loading account">
        <Skeleton className="h-72 rounded-xl" />
        <Skeleton className="h-[480px] rounded-xl" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="container-page py-20">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-4 rounded-2xl bg-white px-6 py-14 text-center">
          <span className="grid size-16 place-items-center rounded-full bg-sand/50 text-forest">
            <User className="size-7" />
          </span>
          <h1 className="font-serif text-4xl text-forest">Sign in to your account</h1>
          <p className="text-sm text-muted-foreground">View orders, track deliveries, manage addresses and request returns.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <Link href={`/login?next=${encodeURIComponent(pathname)}`}>Sign in</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-forest">
              <Link href="/register">Create account</Link>
            </Button>
          </div>
          <p className="text-[0.7rem] text-muted-foreground">Demo account — any email works; nothing is stored on a server.</p>
        </div>
      </div>
    );
  }

  const isActive = (href: string) => (href === "/account" ? pathname === href : pathname.startsWith(href));

  return (
    <div className="container-page grid gap-8 py-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14 lg:py-14">
      <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <p className="font-serif text-2xl text-forest">{user.name}</p>
        <p className="truncate text-xs text-muted-foreground">{user.email}</p>
        <nav aria-label="Account" className="no-scrollbar -mx-4 mt-5 flex gap-1 overflow-x-auto px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:px-0">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition",
                isActive(item.href) ? "bg-forest text-ivory" : "text-charcoal hover:bg-white",
              )}
            >
              <item.icon className="size-4" /> {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              demoAuth.signOut();
              toast("Signed out");
              router.push("/");
            }}
            className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-muted-foreground transition hover:bg-white hover:text-danger"
          >
            <LogOut className="size-4" /> Sign out
          </button>
        </nav>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function AccountHeading({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3.25rem)] leading-none text-forest">{title}</h1>
        {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
