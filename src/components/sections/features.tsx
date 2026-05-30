import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { FolderGit, Accessibility, Zap, Search, Moon, CloudLightning } from "lucide-react";

const featuresList = [
  {
    icon: FolderGit,
    title: "Scalable Architecture",
    description: "Industry-standard clean folder layouts tailored for large-scale production apps. Seamless separation of layout, business hooks, configuration, and types.",
  },
  {
    icon: Accessibility,
    title: "Strict Accessibility (A11y)",
    description: "Complies with WCAG accessibility patterns. Structured navigation markup, proper focus management, keyboard navigation, and explicit aria labels.",
  },
  {
    icon: Zap,
    title: "Vitals Performance Opts",
    description: "Built for blazing fast page loads. Dynamic imports, lazy-loaded components, Next font loading optimization, and image lazy loading configurations.",
  },
  {
    icon: Search,
    title: "Granular SEO Config",
    description: "Next.js App Router metadata API integration. Dynamic XML sitemaps, robots configurations, meta title templates, OpenGraph images, and JSON-LD schema.",
  },
  {
    icon: Moon,
    title: "Deep Dark/Light Mode",
    description: "System-synchronized UI themes powered by next-themes. Custom HSL/Oklch palette design tokens supporting light and dark variant styling.",
  },
  {
    icon: CloudLightning,
    title: "Vercel Build Ready",
    description: "Pre-configured settings for continuous integrations. Configured lockfiles, lint rules, and build configurations optimized for Next.js cloud platforms.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 bg-muted/40 border-y border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Built for enterprise-grade applications
          </h2>
          <p className="text-muted-foreground sm:text-lg">
            Stop wasting time configuring configurations, setups, styles, and tools. Codeliner coordinates all the industry-standard developer requirements out of the box.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuresList.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card key={idx} className="transition-all duration-200 hover:shadow-md hover:border-primary/30 group">
                <CardHeader>
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg font-bold group-hover:text-primary transition-colors">
                    {feature.title}
                  </CardTitle>
                  <CardDescription className="sr-only">{feature.title}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
