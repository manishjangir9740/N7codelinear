"use client";

import * as React from "react";
import { Cpu, Server, HardDrive, ArrowUpRight, ShieldCheck } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

const INITIAL_TRAFFIC = [35, 45, 30, 60, 40, 70, 55, 80, 65, 75, 50, 85];

export default function LazyDashboard() {
  const [activeTraffic, setActiveTraffic] = React.useState<number[]>(INITIAL_TRAFFIC);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setActiveTraffic((prev) => {
        const next = [...prev.slice(1)];
        next.push(Math.floor(Math.random() * 80) + 20);
        return next;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const maxValue = Math.max(...activeTraffic);
  const pathData = activeTraffic
    .map((val, idx) => {
      const x = (idx / (activeTraffic.length - 1)) * 360 + 20;
      const y = 100 - (val / maxValue) * 60; // scale to 60px height, inset from bottom
      return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");

  return (
    <div className="space-y-6">
      {/* Upper Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-border bg-card/60">
          <CardContent className="pt-6 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium">Edge CPU Load</span>
              <p className="text-2xl font-bold font-mono">14.8%</p>
            </div>
            <div className="size-10 rounded-lg bg-green-500/10 flex items-center justify-center">
              <Cpu className="size-5 text-green-600 dark:text-green-500 animate-pulse" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card/60">
          <CardContent className="pt-6 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium">Global CDN Pop</span>
              <p className="text-2xl font-bold font-mono">192 Nodes</p>
            </div>
            <div className="size-10 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Server className="size-5 text-indigo-600 dark:text-indigo-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card/60">
          <CardContent className="pt-6 flex items-center justify-between">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground font-medium">SSR Cache Hit Rate</span>
              <p className="text-2xl font-bold font-mono">99.4%</p>
            </div>
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <HardDrive className="size-5 text-primary" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Graph Card */}
      <Card className="border-border bg-card/40 backdrop-blur-xs">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="space-y-1">
            <CardTitle className="text-base font-semibold">Active Server Traffic</CardTitle>
            <CardDescription className="text-xs">Live request density measured across Vercel regions.</CardDescription>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-green-500 font-semibold bg-green-500/10 px-2 py-0.5 rounded-full">
            <ArrowUpRight className="size-3.5" />
            <span>12.4% vs last hour</span>
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="h-[120px] w-full">
            <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
              {/* Grid Lines */}
              <line x1="20" y1="20" x2="380" y2="20" stroke="currentColor" strokeDasharray="4" className="text-border/40" />
              <line x1="20" y1="50" x2="380" y2="50" stroke="currentColor" strokeDasharray="4" className="text-border/40" />
              <line x1="20" y1="80" x2="380" y2="80" stroke="currentColor" strokeDasharray="4" className="text-border/40" />

              {/* Area Under Curve */}
              <path
                d={`${pathData} L 380 95 L 20 95 Z`}
                fill="url(#gradient-purple)"
                className="opacity-20 transition-all duration-500"
              />

              {/* Line Curve */}
              <path
                d={pathData}
                fill="none"
                stroke="var(--color-primary)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="transition-all duration-500"
              />

              {/* Data Points Pulsing */}
              {activeTraffic.map((val, idx) => {
                const x = (idx / (activeTraffic.length - 1)) * 360 + 20;
                const y = 100 - (val / maxValue) * 60;
                if (idx === activeTraffic.length - 1) {
                  return (
                    <g key={idx}>
                      <circle cx={x} cy={y} r="5" fill="var(--color-primary)" />
                      <circle cx={x} cy={y} r="10" fill="none" stroke="var(--color-primary)" className="animate-ping opacity-75" />
                    </g>
                  );
                }
                return null;
              })}

              <defs>
                <linearGradient id="gradient-purple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-primary)" />
                  <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-border/50 text-[10px] sm:text-xs text-muted-foreground font-mono">
            <span>Us-East (Virginia)</span>
            <span>Eu-West (Frankfurt)</span>
            <span>Ap-Southeast (Singapore)</span>
          </div>
        </CardContent>
      </Card>
      
      {/* Security alert indicator */}
      <div className="flex items-center gap-2 p-3 rounded-lg border border-green-500/20 bg-green-500/5 text-xs text-green-600 dark:text-green-400">
        <ShieldCheck className="size-4 shrink-0" />
        <span>Vercel Firewall Active: 100% of packets analyzed, 0 active threat alerts.</span>
      </div>
    </div>
  );
}
