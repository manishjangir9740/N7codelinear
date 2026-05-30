"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const LazyDashboard = dynamic(() => import("@/components/sections/lazy-dashboard"), {
  loading: () => (
    <div className="space-y-6 animate-pulse" aria-label="Loading telemetry dashboard..." role="status">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-24 rounded-xl bg-muted" />
        ))}
      </div>
      <div className="h-[200px] rounded-xl bg-muted" />
    </div>
  ),
  ssr: false,
});

export function DashboardSection() {
  return (
    <section className="py-20 bg-linear-to-b from-background to-muted/20 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center space-y-4 mb-12">
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">
            Performance Proof
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Optimized Lazy Loaded Modules
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
            Below is a mock telemetry terminal that is loaded asynchronously. It splits the page bundle size, reducing the initial load time to a minimum.
          </p>
        </div>
        <LazyDashboard />
      </div>
    </section>
  );
}
