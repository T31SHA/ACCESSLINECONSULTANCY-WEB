"use client";

import { MapPin } from "lucide-react";
import { useState } from "react";
import { site } from "@/content/site";

/** Click-to-load map: no third-party requests until the visitor opts in. */
export function MapEmbed() {
  const [load, setLoad] = useState(false);
  const q = encodeURIComponent(`Ecobank Towers, Nairobi, Kenya`);
  return (
    <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
      {load ? (
        <iframe
          title={`Map showing ${site.name} at ${site.address.street}`}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 p-6 text-center text-ink-on-dark">
          <MapPin aria-hidden strokeWidth={1.5} className="size-10 text-ochre" />
          <p className="font-display text-xl font-medium">{site.address.street}</p>
          <button type="button" onClick={() => setLoad(true)} className="btn btn-terracotta">
            Load interactive map
          </button>
          <p className="text-xs text-ink-on-dark-muted">Loads Google Maps, which may set cookies.</p>
        </div>
      )}
    </div>
  );
}
