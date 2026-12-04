export const metadata = {
  title: "Nahmaa | Automation & Integrations",
  description:
    "Practical automation and integrations that connect your tools, reduce manual work, and keep your operations moving.",
};

const services = [
  {
    number: "01",
    title: "Workflow automation",
    description:
      "Remove repetitive admin from the workday. We connect the steps between your tools so routine processes happen reliably in the background.",
    tags: ["Lead handling", "Operations", "Reporting"],
  },
  {
    number: "02",
    title: "Systems integration",
    description:
      "Make your existing software work together. Move information between your CRM, forms, inbox, spreadsheets, and the platforms your team already uses.",
    tags: ["CRM sync", "APIs", "Data flow"],
  },
  {
    number: "03",
    title: "AI-assisted workflows",
    description:
      "Bring AI into the right parts of your process: classify incoming requests, extract useful information, prepare responses, and support your team.",
    tags: ["AI agents", "Enrichment", "Human review"],
  },
];

const steps = [
  {
    number: "01",
    title: "Understand the process",
    description:
      "We map how the work happens today, where it gets stuck, and what a better outcome should look like.",
  },
  {
    number: "02",
    title: "Build around your tools",
    description:
      "We design a focused workflow around the systems you already use, with clear logic and sensible safeguards.",
  },
  {
    number: "03",
    title: "Test, launch, improve",
    description:
      "We test real scenarios, put the workflow into use, and refine it as your operation evolves.",
  },
];

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FlowNode({
  label,
  detail,
  accent = false,
}: {
  label: string;
  detail: string;
  accent?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 rounded-xl border px-4 py-3 ${accent ? "border-blue-400/30 bg-blue-400/[0.09]" : "border-white/10 bg-white/[0.035]"}`}>
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-semibold ${accent ? "bg-blue-400/15 text-blue-200" : "bg-white/[0.07] text-slate-300"}`}>
        {accent ? "AI" : "↗"}
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-white">{label}</span>
        <span className="mt-0.5 block text-xs text-slate-400">{detail}</span>
      </span>
      <span className="ml-auto h-2 w-2 rounded-full bg-emerald-400" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 -top-48 h-[34rem] w-[34rem] rounded-full bg-blue-600/15 blur-[120px]" />
          <div className="absolute left-[-12rem] top-72 h-80 w-80 rounded-full bg-indigo-500/10 blur-[100px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
        </div>

        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-24 pt-20 sm:px-6 sm:pt-28 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:pb-32 lg:pt-32">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/[0.07] px-3 py-1.5 text-xs font-medium tracking-wide text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
              AUTOMATION &amp; INTEGRATIONS
            </div>
            <h1 className="text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-white sm:text-6xl lg:text-[4.35rem]">
              Less busywork.
              <span className="mt-2 block bg-gradient-to-r from-blue-200 via-blue-400 to-indigo-300 bg-clip-text text-transparent">
                More room to grow.
              </span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
              We connect the tools your business relies on and automate the work
              that slows your team down — so good people can focus on work that
              moves things forward.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="mailto:hello@nahmaa.com?subject=Let's%20talk%20about%20automation"
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-950/30 transition hover:bg-blue-400"
              >
                Discuss a workflow <ArrowUpRight />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.04]"
              >
                Explore what we do
              </a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Built around your existing tools</span>
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Designed for real operations</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[510px]">
            <div className="absolute -inset-6 rounded-[2rem] bg-blue-500/10 blur-3xl" />
            <div className="relative rounded-2xl border border-white/10 bg-[#0b1425]/95 p-5 shadow-2xl shadow-black/40 sm:p-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <p className="text-xs font-medium text-slate-400">WORKFLOW OVERVIEW</p>
                  <p className="mt-1 text-sm font-semibold text-white">Lead response pipeline</p>
                </div>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-emerald-300">Active flow</span>
              </div>
              <div className="py-5">
                <div className="mb-3 flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-400/10 text-sm text-orange-200">↳</span>
                  <span><span className="block text-sm font-medium text-white">New enquiry received</span><span className="mt-0.5 block text-xs text-slate-400">Website form · Incoming lead</span></span>
                  <span className="ml-auto text-[10px] text-slate-500">TRIGGER</span>
                </div>
                <div className="ml-8 h-6 border-l border-dashed border-blue-300/40" />
                <FlowNode label="Validate & enrich details" detail="Check fields · Find contact record" />
                <div className="ml-8 h-6 border-l border-dashed border-blue-300/40" />
                <FlowNode label="AI-assisted classification" detail="Understand intent · Route request" accent />
                <div className="ml-8 h-6 border-l border-dashed border-blue-300/40" />
                <FlowNode label="Update CRM & notify team" detail="Save context · Send internal alert" />
                <div className="mt-5 flex items-center justify-between rounded-lg bg-white/[0.035] px-3 py-2.5">
                  <span className="text-xs text-slate-400">Workflow status</span>
                  <span className="flex items-center gap-2 text-xs font-medium text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Ready to run</span>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-4 text-[11px] text-slate-500">
                <span>Illustrative workflow</span>
                <span>Connected systems · One process</span>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/10 bg-[#111d31] px-4 py-3 shadow-xl sm:block">
              <p className="text-[10px] uppercase tracking-wider text-slate-500">The outcome</p>
              <p className="mt-1 text-sm font-medium text-white">A smoother handoff.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="border-t border-white/[0.07] bg-[#0a1220] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">WHAT WE DO</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Make your systems work as one.</h2>
            <p className="mt-4 text-base leading-7 text-slate-400">Practical automation for the everyday processes behind a growing business. Start with one bottleneck; build from there.</p>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {services.map((service) => (
              <article key={service.number} className="group rounded-2xl border border-white/10 bg-white/[0.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-300/30 hover:bg-white/[0.045]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-widest text-blue-300">{service.number}</span>
                  <span className="text-slate-600 transition group-hover:text-blue-300"><ArrowUpRight /></span>
                </div>
                <h3 className="mt-10 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 min-h-[112px] text-sm leading-6 text-slate-400">{service.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {service.tags.map((tag) => <span key={tag} className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-400">{tag}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">A CLEARER WAY FORWARD</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Thoughtful automation. Without the complexity.</h2>
            <p className="mt-5 text-base leading-7 text-slate-400">The best automation is not more technology for its own sake. It is a process your team understands, trusts, and can rely on.</p>
            <a href="mailto:hello@nahmaa.com?subject=Tell%20me%20about%20Nahmaa" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-blue-300 transition hover:text-blue-200">Talk through an idea <ArrowUpRight /></a>
          </div>
          <div className="space-y-0">
            {steps.map((step) => (
              <div key={step.number} className="grid grid-cols-[52px_1fr] gap-5 border-b border-white/10 py-6 first:pt-0 last:border-0">
                <span className="pt-1 text-xs font-semibold tracking-widest text-blue-300">{step.number}</span>
                <div><h3 className="text-lg font-semibold text-white">{step.title}</h3><p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">{step.description}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#0a1220] py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-8 rounded-2xl border border-blue-300/15 bg-gradient-to-br from-blue-500/[0.12] via-[#111d31] to-indigo-500/[0.08] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-blue-300">START WITH THE BOTTLENECK</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">What could your team stop doing manually?</h2>
              <p className="mt-4 text-sm leading-6 text-slate-300">Tell us about a repetitive task, a disconnected tool, or a process that keeps getting in the way. We’ll help you think through what can be improved.</p>
            </div>
            <a href="mailto:hello@nahmaa.com?subject=I%20have%20an%20automation%20idea" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-blue-100">Start a conversation <ArrowUpRight /></a>
          </div>
        </div>
      </section>
    </>
  );
}
