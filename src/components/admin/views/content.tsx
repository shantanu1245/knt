"use client";

import { ArrowDown, ArrowUp, Plus } from "lucide-react";
import Image from "next/image";
import { useId, useState, type FormEvent } from "react";
import { sampleBanners } from "@/lib/data/admin-demo";
import { company } from "@/lib/data/company";
import { projects, projectTypeLabels } from "@/lib/data/projects";
import { GST_RATE } from "@/lib/services/pricing";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/form-controls";
import { Switch } from "@/components/ui/primitives";
import { AdminPageHeader, Panel } from "../admin-ui";
import { notSaved } from "../demo-save";

export function AdminProjects() {
  const [hidden, setHidden] = useState<Set<string>>(new Set());
  return (
    <>
      <AdminPageHeader title="Projects" description="Portfolio entries shown on the Projects page." action={<Button onClick={() => notSaved("New project draft created")}><Plus /> Add project</Button>} />
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => {
          const visible = !hidden.has(p.slug);
          return (
            <li key={p.slug} className="overflow-hidden rounded-xl bg-white">
              <div className="relative aspect-[16/10] bg-forest">
                <Image src={p.images[0]} alt="" fill sizes="(min-width:1280px) 25vw, 50vw" className={`object-cover transition ${visible ? "" : "opacity-40 grayscale"}`} />
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <span className="min-w-0">
                  <span className="block truncate font-semibold text-forest">{p.title}</span>
                  <span className="text-xs text-muted-foreground">
                    {projectTypeLabels[p.type]} · {p.images.length} photo{p.images.length === 1 ? "" : "s"}
                  </span>
                </span>
                <Switch
                  checked={visible}
                  aria-label={`Show ${p.title} on site`}
                  onCheckedChange={(on) => {
                    setHidden((s) => {
                      const next = new Set(s);
                      if (on) next.delete(p.slug);
                      else next.add(p.slug);
                      return next;
                    });
                    notSaved(on ? `“${p.title}” shown` : `“${p.title}” hidden`);
                  }}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function AdminBanners() {
  const [active, setActive] = useState<Record<string, boolean>>(Object.fromEntries(sampleBanners.map((b) => [b.id, b.active])));
  return (
    <>
      <AdminPageHeader title="Banners" description="Hero slides, announcement bar and collection banners." action={<Button onClick={() => notSaved("New banner draft created")}><Plus /> Add banner</Button>} />
      <ul className="grid gap-4">
        {sampleBanners.map((b) => (
          <li key={b.id} className="flex flex-wrap items-center gap-4 rounded-xl bg-white p-4">
            <span className="relative h-16 w-28 shrink-0 overflow-hidden rounded-md bg-forest">
              {b.image ? <Image src={b.image} alt="" fill sizes="112px" className="object-cover" /> : <span className="grid h-full place-items-center text-[0.6rem] text-ivory/70">Text only</span>}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-semibold text-forest">{b.title}</span>
              <Badge tone="sand" className="mt-1">{b.placement}</Badge>
            </span>
            <label className="flex items-center gap-2 text-sm">
              <Switch
                checked={active[b.id]}
                onCheckedChange={(on) => {
                  setActive((a) => ({ ...a, [b.id]: on }));
                  notSaved(on ? "Banner activated" : "Banner deactivated");
                }}
                aria-label={`Activate banner ${b.title}`}
              />
              {active[b.id] ? "Active" : "Inactive"}
            </label>
          </li>
        ))}
      </ul>
    </>
  );
}

const initialSections = [
  "Hero",
  "Featured collections",
  "Shop by category",
  "Best sellers",
  "Brand story",
  "Craftsmanship",
  "New arrivals",
  "Custom projects",
  "Completed projects",
  "Why choose KNT",
  "Trusted by",
  "Social gallery",
];

export function AdminHomepageContent() {
  const id = useId();
  const [sections, setSections] = useState(initialSections.map((name) => ({ name, visible: true })));
  const [headline, setHeadline] = useState("Crafting Spaces. Inspiring Nature.");
  const [subline, setSubline] = useState<string>(company.intro);
  const move = (index: number, delta: number) =>
    setSections((list) => {
      const next = [...list];
      const [item] = next.splice(index, 1);
      next.splice(index + delta, 0, item);
      return next;
    });

  return (
    <>
      <AdminPageHeader title="Homepage content" description="Hero copy and section order." action={<Button onClick={() => notSaved("Homepage published")}>Publish changes</Button>} />
      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Hero">
          <div className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor={`${id}-headline`}>Headline</Label>
              <Input id={`${id}-headline`} value={headline} onChange={(e) => setHeadline(e.target.value)} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={`${id}-sub`}>Supporting text</Label>
              <Textarea id={`${id}-sub`} value={subline} onChange={(e) => setSubline(e.target.value)} rows={3} />
            </div>
            <div className="rounded-lg bg-forest p-6 text-ivory" aria-label="Hero preview">
              <p className="eyebrow text-sand">Preview</p>
              <p className="mt-2 font-serif text-3xl leading-tight">{headline || "—"}</p>
              <p className="mt-2 text-sm text-ivory/75">{subline}</p>
            </div>
          </div>
        </Panel>
        <Panel title="Sections">
          <ol className="divide-y divide-border">
            {sections.map((s, i) => (
              <li key={s.name} className="flex items-center gap-3 py-2.5 text-sm">
                <span className="w-6 text-xs text-muted-foreground tabular-nums">{i + 1}</span>
                <span className={`flex-1 ${s.visible ? "" : "text-muted-foreground line-through"}`}>{s.name}</span>
                <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className="grid size-8 place-items-center rounded-md hover:bg-ivory disabled:opacity-30" aria-label={`Move ${s.name} up`}>
                  <ArrowUp className="size-4" />
                </button>
                <button type="button" disabled={i === sections.length - 1} onClick={() => move(i, 1)} className="grid size-8 place-items-center rounded-md hover:bg-ivory disabled:opacity-30" aria-label={`Move ${s.name} down`}>
                  <ArrowDown className="size-4" />
                </button>
                <Switch checked={s.visible} onCheckedChange={(on) => setSections((list) => list.map((x) => (x.name === s.name ? { ...x, visible: on } : x)))} aria-label={`Show ${s.name}`} />
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </>
  );
}

export function AdminSettings() {
  const id = useId();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    notSaved("Settings saved");
  };
  return (
    <>
      <AdminPageHeader title="Settings" description="Store configuration. Values shown are taken from the existing site where available." />
      <form onSubmit={submit} className="grid gap-6 xl:grid-cols-2">
        <Panel title="Business">
          <div className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor={`${id}-name`}>Legal name</Label>
              <Input id={`${id}-name`} defaultValue={company.legalName} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={`${id}-email`}>Sales email</Label>
              <Input id={`${id}-email`} type="email" defaultValue={company.emails[1]?.address} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={`${id}-phone`}>Primary phone</Label>
              <Input id={`${id}-phone`} defaultValue={company.phones[0]?.display} />
            </div>
          </div>
        </Panel>
        <Panel title="Tax & shipping">
          <div className="grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor={`${id}-gst`}>GST rate (%)</Label>
              <Input id={`${id}-gst`} type="number" defaultValue={GST_RATE * 100} />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor={`${id}-ship`}>Shipping policy</Label>
              <Input id={`${id}-ship`} defaultValue="Transport charges at actuals" />
            </div>
          </div>
        </Panel>
        <Panel title="Integrations">
          <ul className="grid gap-3 text-sm">
            {["Firebase Authentication", "Cloud Firestore", "Firebase Storage", "Razorpay payments", "Transactional email"].map((name) => (
              <li key={name} className="flex items-center justify-between gap-3">
                {name} <Badge tone="muted">Not connected · Stage 2</Badge>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Notifications">
          <ul className="grid gap-3 text-sm">
            {["Email me for new orders", "Email me for new enquiries", "Daily low-stock summary"].map((label) => (
              <li key={label}>
                <label className="flex items-center justify-between gap-3">
                  {label} <Switch defaultChecked aria-label={label} />
                </label>
              </li>
            ))}
          </ul>
        </Panel>
        <div className="xl:col-span-2">
          <Button type="submit" size="lg">Save settings</Button>
        </div>
      </form>
    </>
  );
}
