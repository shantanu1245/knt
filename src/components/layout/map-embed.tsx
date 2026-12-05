"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

/**
 * Click-to-load map: Google Maps is only contacted after the visitor asks
 * for it, so no third-party requests are made on page load.
 */
export function MapEmbed({ query, title }: { query: string; title: string }) {
  const [loaded, setLoaded] = useState(false);
  const encoded = encodeURIComponent(query);

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sage/25 sm:aspect-[16/9]">
      {loaded ? (
        <iframe
          title={title}
          src={`https://www.google.com/maps?q=${encoded}&output=embed`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <span className="grid size-14 place-items-center rounded-full bg-forest text-ivory">
            <MapPin className="size-6" />
          </span>
          <p className="max-w-sm text-sm text-charcoal/80">{query}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button onClick={() => setLoaded(true)}>Load interactive map</Button>
            <Button asChild variant="outline" className="text-forest">
              <a href={`https://www.google.com/maps/search/?api=1&query=${encoded}`} target="_blank" rel="noopener noreferrer">
                Open in Google Maps
              </a>
            </Button>
          </div>
          <p className="text-[0.7rem] text-muted-foreground">Loading the map connects to Google Maps.</p>
        </div>
      )}
    </div>
  );
}
