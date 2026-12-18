import Link from "next/link";
import type { ReactNode } from "react";
import { STEPS, stepHref } from "./steps";

type OnboardingShellProps = {
  children: ReactNode;
  current: number;
  title: string;
  description: string;
  nextLabel: string;
  nextHref?: string;
  nextHint?: string;
  showRequiredNote?: boolean;
};

export default function OnboardingShell({
  children,
  current,
  title,
  description,
  nextLabel,
  nextHref,
  nextHint,
  showRequiredNote = true,
}: OnboardingShellProps) {
  const total = STEPS.length;
  const pad = (value: number) => String(value).padStart(2, "0");

  return (
    <div className="min-h-screen bg-[#f3f6f4] text-[#14301f]">
      <header className="flex items-center justify-between px-6 py-5 lg:px-10">
        <div className="flex items-baseline gap-4">
          <Link href="/Home" className="text-2xl font-bold tracking-tight text-[#14301f]">
            carelink.
          </Link>
          <span className="hidden text-[10px] uppercase tracking-wide text-[#6b7f74] sm:inline">
            Support, simplified
          </span>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <span className="hidden text-[#5f7368] sm:inline">Service provider account</span>
          <button type="button" className="font-medium text-[#1f5f46]">
            Sign out ↗
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1200px] gap-8 px-6 pb-10 lg:grid-cols-[250px_1fr] lg:px-10">
        <aside className="self-start rounded-3xl bg-[#17342a] p-5 text-white">
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#d6ec8a]">
            Service provider onboarding
          </p>
          <h2 className="mt-3 font-serif text-[32px] leading-[1.05] tracking-tight">
            Your business. Better connected.
          </h2>
          <p className="mt-4 text-xs leading-relaxed text-white/70">
            Help participants discover your services and get to know the people behind your business.
          </p>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-wide text-[#d6ec8a]">
            Step {pad(current)} of {pad(total)}
          </p>

          <ol className="mt-3 space-y-1.5">
            {STEPS.map((step) => {
              const isComplete = step.id < current;
              const isCurrent = step.id === current;

              return (
                <li key={step.id}>
                  <Link
                    href={stepHref(step.id)}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${
                      isCurrent ? "bg-[#2a6b50]" : "hover:bg-white/5"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                        isComplete || isCurrent
                          ? "bg-[#d6ec8a] text-[#17342a]"
                          : "bg-[#2a6b50] text-white"
                      }`}
                    >
                      {isComplete ? "✓" : pad(step.id)}
                    </span>
                    <span className="leading-tight">
                      <span className="block text-xs font-semibold">{step.label}</span>
                      <span className="block text-[10px] text-white/60">
                        {isComplete ? "Completed" : isCurrent ? "Current step" : "Up next"}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>

          <div className="mt-5 rounded-2xl bg-[#235443] p-4">
            <p className="font-semibold text-[#d6ec8a]">Make a meaningful first impression.</p>
            <p className="mt-2 text-xs leading-relaxed text-white/75">
              A clear business profile helps participants understand your services and choose support
              with confidence.
            </p>
          </div>

          <p className="mt-6 text-sm font-semibold">A little help along the way?</p>
          <button type="button" className="mt-1 text-xs font-medium text-[#d6ec8a]">
            Contact support ↗
          </button>
        </aside>

        <main>
          <p className="text-[10px] font-semibold uppercase tracking-wide text-[#1f5f46]">
            Account setup / Service provider
          </p>
          <div className="flex items-start justify-between gap-4">
            <h1 className="mt-3 text-3xl font-semibold tracking-tight">{title}</h1>
            <span className="mt-4 shrink-0 text-xs text-[#5f7368]">
              {current} / {total}
            </span>
          </div>
          <p className="mt-3 text-sm text-[#5f7368]">{description}</p>
          {showRequiredNote && <p className="mt-1 text-xs text-[#5f7368]">* Required fields</p>}

          <section className="mt-5 rounded-2xl bg-white/80 p-6 shadow-[0_1px_0_#e1e8e4] ring-1 ring-[#e6ece8] sm:p-8">
            {children}
          </section>

          <div className="mt-5 flex items-center justify-between">
            <Link
              href={current > 1 ? stepHref(current - 1) : "/Home"}
              className="text-sm font-medium text-[#1f5f46] hover:underline"
            >
              ← Back
            </Link>
            <div className="flex items-center gap-5">
              <span className="text-xs text-[#5f7368]">
                Step {current} of {total}
              </span>
              {nextHref ? (
                <Link
                  href={nextHref}
                  className="rounded-xl bg-[#1f5f46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#184d39] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5f46]"
                >
                  {nextLabel} →
                </Link>
              ) : (
                <button
                  type="button"
                  className="rounded-xl bg-[#1f5f46] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#184d39] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f5f46]"
                >
                  {nextLabel} →
                </button>
              )}
            </div>
          </div>
          {nextHint && <p className="mt-3 text-xs text-[#5f7368]">{nextHint}</p>}
        </main>
      </div>

      <footer className="mx-auto flex max-w-[1200px] justify-between px-6 pb-8 text-xs text-[#5f7368] lg:px-10">
        <span>Carelink · Support, simplified</span>
        <span className="flex gap-5">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </span>
      </footer>
    </div>
  );
}
