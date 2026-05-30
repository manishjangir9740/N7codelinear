import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "$0",
    description: "Ideal for solo developers building personal portfolios.",
    features: [
      "Access to core Next.js components",
      "Tailwind CSS v4 layouts",
      "Basic SEO integration configs",
      "Community forum access",
    ],
    buttonText: "Get Started",
    popular: false,
  },
  {
    name: "Professional",
    price: "$49",
    description: "Perfect for scaling business teams and freelance agencies.",
    features: [
      "Access to all Shadcn UI components",
      "Dynamic Sitemap & robots configs",
      "Custom React hooks & store modules",
      "Granular JSON-LD schema injections",
      "Email support within 12 hours",
      "Deployment integrations (Vercel, AWS)",
    ],
    buttonText: "Upgrade to Pro",
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Designed for massive corporations needing strict safety rules.",
    features: [
      "Unlimited project instances",
      "Dedicated developer support channel",
      "SLA guarantee (99.9% uptime uptime)",
      "Strict compliance audit validations",
      "Custom build-step configs (SSG, ISR)",
    ],
    buttonText: "Contact Enterprise",
    popular: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-muted/40 border-y border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Clear, Transparent Pricing
          </h2>
          <p className="text-muted-foreground sm:text-lg">
            Choose a boilerplate structure that matches the size and security requirements of your team.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
          {plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative flex flex-col justify-between transition-all duration-200 hover:shadow-lg ${
                plan.popular
                  ? "border-primary shadow-md scale-102 z-10"
                  : "border-border hover:border-primary/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                  Most Popular
                </div>
              )}
              <div>
                <CardHeader className="text-center pt-8">
                  <CardTitle className="text-2xl font-bold text-foreground">
                    {plan.name}
                  </CardTitle>
                  <CardDescription className="text-sm mt-2">{plan.description}</CardDescription>
                  <div className="mt-4 flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                    {plan.price !== "Custom" && (
                      <span className="text-sm text-muted-foreground">/month</span>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="px-6 py-4">
                  <ul className="space-y-3 text-sm text-muted-foreground">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2">
                        <Check className="size-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>
              <CardFooter className="px-6 pb-8 pt-4 mt-auto">
                <a
                  href="#contact"
                  className={cn(
                    buttonVariants({ variant: plan.popular ? "default" : "outline" }),
                    "w-full h-11 justify-center inline-flex items-center"
                  )}
                >
                  {plan.buttonText}
                </a>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
