import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { SignupDialogTrigger } from "@/components/shared/SignupDialog";
import { Check, PenTool, Rocket, GitBranch } from "lucide-react";

function Badge() {
  return (
    <div className="inline-flex items-center rounded-full border border-border/70 bg-secondary/40 px-3 py-1 text-xs font-medium text-muted-foreground">
      TRUSTED BY 500+ BUILDERS
    </div>
  );
}

function Hero() {
  const [prompt, setPrompt] = useState("");
  return (
    <section className="relative">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Badge />
          <h1 className="mt-6 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.1]">
            Generate n8n Workflows & Outsmart Manual Building
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Promptlyfy converts your plain-English prompts into fully humanized, production-ready n8n workflows—ensuring it passes any professional code review.
          </p>

          <div className="mt-10">
            <div className="relative rounded-2xl border border-border/70 bg-background/60 p-4 shadow-[0_0_80px_rgba(0,164,255,0.08)]">
              <div className="rounded-xl border border-border/60 bg-[hsl(0_0%_6%)] p-3 ring-1 ring-primary/10">
                <div className="flex items-center gap-2 px-3 py-2 text-xs text-muted-foreground">
                  <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
                  <span className="h-2 w-2 rounded-full bg-[#f59e0b]" />
                  <span className="h-2 w-2 rounded-full bg-[#ef4444]" />
                  <span className="ml-2">Command</span>
                </div>
                <div className="flex flex-col md:flex-row gap-3 md:gap-4 items-stretch md:items-center">
                  <Input
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe your workflow here..."
                    className="h-14 md:h-12 rounded-lg border-border bg-background/80 text-base md:text-sm placeholder:text-muted-foreground focus-visible:ring-primary/60"
                  />
                  <SignupDialogTrigger>
                    <Button className="h-14 md:h-12 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_40px_rgba(0,164,255,0.35)]">
                      Generate Your Workflow
                    </Button>
                  </SignupDialogTrigger>
                </div>
              </div>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">No credit card required</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const items = [
    {
      icon: PenTool,
      title: "Write Your Prompt",
      desc: "Describe the automation in plain English—no syntax or node-searching required.",
    },
    {
      icon: GitBranch,
      title: "Review Your Workflow",
      desc: "Receive a clean, human-readable flow that meets best practices and linting.",
    },
    {
      icon: Rocket,
      title: "Deploy",
      desc: "Ship to production-ready n8n in a click or export for your stack.",
    },
  ];
  return (
    <section className="border-t border-border/60 bg-[hsl(0_0%_6%)]/60">
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-center text-3xl md:text-4xl font-semibold tracking-tight">
          Generate & Deploy in 3 Simple Steps
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map(({ icon: Icon, title, desc }) => (
            <Card key={title} className="bg-background/60 border-border/70">
              <CardContent className="p-6">
                <div className="h-10 w-10 rounded-md bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  return (
    <section className="border-t border-border/60">
      <div className="container mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <h3 className="text-2xl md:text-3xl font-semibold">Built on Logic, Powered by Precision</h3>
          <p className="mt-4 text-muted-foreground">
            Every workflow is generated with strict validation and structure, ensuring clarity, maintainability, and performance—from input parsing to error handling.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5"/> Human-readable nodes and well-named variables</li>
            <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5"/> Idempotent operations & retry-safe steps</li>
            <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5"/> Inline comments for rapid reviews</li>
          </ul>
        </div>
        <div>
          <div className="relative rounded-xl border border-border/70 bg-gradient-to-br from-[hsl(0_0%_8%)] to-[hsl(0_0%_4%)] p-6 overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
            <pre className="text-[12px] md:text-sm leading-relaxed text-muted-foreground">
{`// Example: Email triage to Slack
if (email.subject.includes('invoice')) {
  route('Finance');
} else if (email.from.includes('vip@')) {
  escalate('Account Management');
}
notify('Slack', { channel: '#ops', mention: 'on-call' });`}
            </pre>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="order-2 lg:order-1">
          <div className="relative rounded-xl border border-border/70 bg-gradient-to-br from-[hsl(0_0%_8%)] to-[hsl(0_0%_4%)] p-6 overflow-hidden">
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
            <div className="grid grid-cols-2 gap-4 text-sm text-muted-foreground">
              <div className="rounded-lg border border-border/60 p-4">HTTP Request</div>
              <div className="rounded-lg border border-border/60 p-4">IF</div>
              <div className="rounded-lg border border-border/60 p-4">Merge</div>
              <div className="rounded-lg border border-border/60 p-4">Slack</div>
            </div>
          </div>
        </div>
        <div className="order-1 lg:order-2">
          <h3 className="text-2xl md:text-3xl font-semibold">Tested and Proven Across All Core Nodes</h3>
          <p className="mt-4 text-muted-foreground">
            Generated flows are stress-tested across commonly used n8n nodes and patterns so you can integrate faster with fewer edge cases.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5"/> HTTP, Slack, Airtable, Gmail, GSheets</li>
            <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5"/> Conditional logic, merges, mapping</li>
            <li className="flex items-start gap-2"><Check className="h-4 w-4 text-primary mt-0.5"/> Deploy with confidence</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const data = [
    {
      quote:
        "We replaced a week of manual n8n tinkering with a single prompt. The output was clean and production-ready.",
      name: "Lena • Head of Ops",
    },
    {
      quote:
        "The best developer UX in automation. It understands intent and produces workflows we can ship.",
      name: "Marco • CTO",
    },
    {
      quote:
        "Promptlyfy turned vague requests into reliable flows. 10/10 for speed and quality.",
      name: "Priya • Product Lead",
    },
  ];
  return (
    <section className="border-t border-border/60 bg-[hsl(0_0%_6%)]/60">
      <div className="container mx-auto px-4 py-20">
        <h2 className="text-center text-3xl md:text-4xl font-semibold tracking-tight">
          What our users say
        </h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.map((t) => (
            <Card key={t.name} className="bg-background/60 border-border/70">
              <CardContent className="p-6">
                <p className="text-sm leading-relaxed text-muted-foreground">“{t.quote}”</p>
                <div className="mt-4 text-sm font-medium">{t.name}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="relative">
      <div className="container mx-auto px-4 py-20 md:py-24 text-center">
        <h3 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Make Your Workflows Human — Instantly
        </h3>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Turn tedious, manual building into a simple, clear prompt. Promptlyfy helps you ship automations 10x faster.
        </p>
        <div className="mt-8 flex items-center justify-center">
          <SignupDialogTrigger>
            <Button className="h-12 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_40px_rgba(0,164,255,0.35)]">
              Start for free
            </Button>
          </SignupDialogTrigger>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          20 generations free. No credit card required.
        </p>
      </div>
    </section>
  );
}

export default function PromptlyfyLandingAppComponent() {
  return (
    <div>
      <Hero />
      <HowItWorks />
      <Pillars />
      <Testimonials />
      <FinalCTA />
    </div>
  );
}
