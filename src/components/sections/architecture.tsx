import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Terminal, FileCode, CheckCircle } from "lucide-react";

export function Architecture() {
  return (
    <section id="architecture" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Symmetrical Enterprise Architecture
          </h2>
          <p className="text-muted-foreground sm:text-lg">
            A modular approach designed to isolate side-effects, maintain visual boundaries, and simplify component testing.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Tabs defaultValue="folders" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList className="grid grid-cols-3 w-full max-w-[500px]">
                <TabsTrigger value="folders">Folder Structure</TabsTrigger>
                <TabsTrigger value="components">UI Hierarchy</TabsTrigger>
                <TabsTrigger value="logic">Services & Store</TabsTrigger>
              </TabsList>
            </div>

            {/* Folder Structure Tab */}
            <TabsContent value="folders" className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
                  <Terminal className="size-4 text-primary" />
                  <span className="text-sm font-mono font-semibold">Directory Tree Layout</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <pre className="font-mono text-xs text-muted-foreground bg-muted/30 p-4 rounded-lg overflow-x-auto leading-relaxed">
{`src/
├── app/                  # Route layouts, pages, APIs
│   ├── layout.tsx        # Global SEO/metadata, fonts
│   ├── page.tsx          # Homepage controller
│   ├── robots.ts         # Robot search index directives
│   └── sitemap.ts        # Sitemap crawler definitions
├── components/           # UI and Section modules
│   ├── ui/               # Low-level primitives (Shadcn)
│   ├── common/           # Shared views (Header, Footer)
│   ├── sections/         # Feature components (Hero, CTA)
│   └── providers/        # Context layers (Theme registry)
├── config/               # Navigation lists & SEO constants
├── hooks/                # Custom React hook utilities
├── lib/                  # Shared clients & helpers
├── store/                # State management definitions
└── types/                # Core TypeScript schemas`}
                  </pre>
                  <div className="flex flex-col justify-center space-y-4">
                    <h3 className="text-lg font-semibold text-foreground">Next-Gen App Routing</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      All routing and static generation lives strictly inside the <code>src/app</code> directory. Pages are kept minimal, delegating layouts and visual elements to reusable section components.
                    </p>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="size-4 text-green-500 shrink-0" />
                        <span>Self-contained routing routes</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="size-4 text-green-500 shrink-0" />
                        <span>Separation of layout & content</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="size-4 text-green-500 shrink-0" />
                        <span>Built-in React Server Components integration</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* UI Hierarchy Tab */}
            <TabsContent value="components" className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
                  <FileCode className="size-4 text-primary" />
                  <span className="text-sm font-mono font-semibold">Component Separation Architecture</span>
                </div>
                <div className="space-y-4 text-sm text-muted-foreground">
                  <p className="leading-relaxed">
                    We distinguish strictly between three tiers of layout modules:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-lg bg-muted/40 border border-border/50">
                      <h4 className="font-bold text-foreground mb-1 text-sm">1. UI primitives</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Pure presentation, completely uncoupled from context or API states (e.g. Buttons, Inputs, Dialog sheets).
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/40 border border-border/50">
                      <h4 className="font-bold text-foreground mb-1 text-sm">2. Common Layouts</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Global shared structure elements, like Header headers, Sidebar sidebars, Footer layers.
                      </p>
                    </div>
                    <div className="p-4 rounded-lg bg-muted/40 border border-border/50">
                      <h4 className="font-bold text-foreground mb-1 text-sm">3. Section Panels</h4>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Compound modules rendering structured regions of particular views (e.g. Hero cards, feature grids).
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>

            {/* Services & Store Tab */}
            <TabsContent value="logic" className="space-y-4">
              <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-4 border-b border-border pb-2">
                  <Terminal className="size-4 text-primary" />
                  <span className="text-sm font-mono font-semibold">Isolating Logic & Data Flows</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
                    <p>
                      Business logic rules are isolated from rendering templates to ensure testability and high maintainability:
                    </p>
                    <ul className="space-y-3">
                      <li className="flex gap-2">
                        <span className="font-bold text-primary">Hooks</span>
                        <span>Keep component state lifecycle modular. Manage local stores, local storage state caching, and resize events.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="font-bold text-primary">Lib</span>
                        <span>Third-party integrations like DB setups, Stripe client configurations, and central helpers.</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="font-bold text-primary">Utils</span>
                        <span>Pure functional formulas. Math metrics, date formatting, and input parsing helpers.</span>
                      </li>
                    </ul>
                  </div>
                  <div className="bg-muted/30 p-4 rounded-lg border border-border/50 space-y-4 font-mono text-xs">
                    <p className="text-indigo-400">{"// src/lib/utils.ts"}</p>
                    <pre className="text-muted-foreground">
{`import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}`}
                    </pre>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
