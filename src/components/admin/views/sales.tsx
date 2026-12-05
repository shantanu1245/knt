"use client";

import { useState } from "react";
import { sampleEnquiries, sampleQuotations, type EnquiryStatus, type QuoteStatus, type SampleEnquiry, type SampleQuotation } from "@/lib/data/admin-demo";
import { formatDate, formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { AdminPageHeader, DataTable, FilterSelect, type Column } from "../admin-ui";
import { notSaved } from "../demo-save";

const enquiryStatuses: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "in-progress", label: "In progress" },
  { value: "responded", label: "Responded" },
  { value: "closed", label: "Closed" },
];

export function AdminEnquiries() {
  const [filter, setFilter] = useState<EnquiryStatus | "all">("all");
  const [statusById, setStatusById] = useState<Record<string, EnquiryStatus>>({});
  const [open, setOpen] = useState<SampleEnquiry | null>(null);
  const statusOf = (e: SampleEnquiry) => statusById[e.id] ?? e.status;
  const rows = filter === "all" ? sampleEnquiries : sampleEnquiries.filter((e) => statusOf(e) === filter);
  const columns: Column<SampleEnquiry>[] = [
    { key: "id", header: "Ref", cell: (e) => <span className="font-mono text-xs">{e.id}</span>, sortValue: (e) => e.id },
    { key: "subject", header: "Subject", cell: (e) => <button type="button" className="text-left font-semibold text-forest link-underline" onClick={() => setOpen(e)}>{e.subject}</button> },
    { key: "type", header: "Type", cell: (e) => e.type, sortValue: (e) => e.type },
    { key: "from", header: "From", cell: (e) => e.name },
    { key: "date", header: "Received", cell: (e) => formatDate(e.receivedAt), sortValue: (e) => e.receivedAt },
    { key: "status", header: "Status", cell: (e) => <Badge tone={statusOf(e) === "new" ? "bronze" : statusOf(e) === "closed" ? "muted" : "sand"}>{enquiryStatuses.find((s) => s.value === statusOf(e))?.label}</Badge> },
  ];
  return (
    <>
      <AdminPageHeader title="Enquiries" description="Sample enquiries. In Stage 2 these come from the contact, product and custom-project forms." />
      <DataTable
        caption="Enquiries"
        rows={rows}
        columns={columns}
        rowKey={(e) => e.id}
        searchText={(e) => `${e.subject} ${e.name} ${e.email}`}
        searchLabel="Search enquiries"
        toolbar={<FilterSelect label="Filter by status" value={filter} onChange={setFilter} options={[{ value: "all", label: "All statuses" }, ...enquiryStatuses]} />}
      />
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-lg">
          {open ? (
            <>
              <p className="font-mono text-xs text-muted-foreground">{open.id}</p>
              <DialogTitle className="mt-1 font-serif text-3xl text-forest">{open.subject}</DialogTitle>
              <DialogDescription className="mt-2 text-sm text-muted-foreground">
                {open.type} enquiry from {open.name} ({open.email}) · {formatDate(open.receivedAt)}
              </DialogDescription>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <FilterSelect
                  label="Enquiry status"
                  value={statusOf(open)}
                  onChange={(v) => setStatusById((m) => ({ ...m, [open.id]: v }))}
                  options={enquiryStatuses}
                />
                <Button asChild variant="outline" className="text-forest">
                  <a href={`mailto:${open.email}?subject=${encodeURIComponent(`Re: ${open.subject}`)}`}>Reply by email</a>
                </Button>
                <Button onClick={() => { notSaved("Enquiry updated"); setOpen(null); }}>Save</Button>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}

const quoteStatuses: { value: QuoteStatus; label: string }[] = [
  { value: "requested", label: "Requested" },
  { value: "drafted", label: "Drafted" },
  { value: "sent", label: "Sent" },
  { value: "accepted", label: "Accepted" },
  { value: "declined", label: "Declined" },
];

export function AdminQuotations() {
  const [editing, setEditing] = useState<SampleQuotation | null>(null);
  const [amount, setAmount] = useState("");
  const columns: Column<SampleQuotation>[] = [
    { key: "id", header: "Ref", cell: (q) => <span className="font-mono text-xs">{q.id}</span>, sortValue: (q) => q.id },
    { key: "customer", header: "Customer", cell: (q) => q.customer, sortValue: (q) => q.customer },
    { key: "item", header: "Item", cell: (q) => q.item },
    { key: "qty", header: "Qty", cell: (q) => q.quantity, sortValue: (q) => q.quantity },
    { key: "amount", header: "Amount", cell: (q) => (q.amount ? formatPrice(q.amount) : "—"), sortValue: (q) => q.amount ?? 0 },
    { key: "status", header: "Status", cell: (q) => <Badge tone={q.status === "accepted" ? "success" : q.status === "declined" ? "danger" : "sand"}>{quoteStatuses.find((s) => s.value === q.status)?.label}</Badge> },
    {
      key: "action",
      header: "",
      cell: (q) => (
        <Button size="sm" variant="secondary" onClick={() => { setEditing(q); setAmount(q.amount ? String(q.amount) : ""); }}>
          {q.amount ? "Revise" : "Prepare quote"}
        </Button>
      ),
    },
  ];
  return (
    <>
      <AdminPageHeader title="Quotations" description="Sample quote requests from product pages and custom projects." />
      <DataTable caption="Quotations" rows={sampleQuotations} columns={columns} rowKey={(q) => q.id} searchText={(q) => `${q.customer} ${q.item}`} searchLabel="Search quotations" />
      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-w-md">
          <DialogTitle className="font-serif text-3xl text-forest">Quote {editing?.id}</DialogTitle>
          <DialogDescription className="mt-1 text-sm text-muted-foreground">
            {editing?.item} × {editing?.quantity} for {editing?.customer}
          </DialogDescription>
          <form
            className="mt-5 flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              const value = Number(amount);
              if (!Number.isFinite(value) || value <= 0) return;
              notSaved(`Quote of ${formatPrice(value)} prepared`);
              setEditing(null);
            }}
          >
            <label className="text-sm font-semibold">
              Amount (₹, excl. GST)
              <input type="number" min={1} required value={amount} onChange={(e) => setAmount(e.target.value)} className="mt-1.5 h-11 w-full rounded-md border border-border px-3 font-normal" />
            </label>
            <Button type="submit">Save & mark as sent</Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
