"use client";

import { useRef, useState } from "react";
import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

const inputCls =
  "w-full rounded-xl border border-[#dbe4df] bg-white px-4 py-3 text-sm text-[#14301f] placeholder:text-[#93a39a] focus:border-[#1f5f46] focus:outline-none focus:ring-2 focus:ring-[#1f5f46]/20";

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-5">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#1f5f46]">{eyebrow}</p>
      <h2 className="mt-1 text-xl font-semibold">{title}</h2>
    </div>
  );
}

export function Field({
  label,
  hint,
  ...props
}: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold">{label}</span>
      <input className={inputCls} {...props} />
      {hint && <span className="mt-2 block text-xs text-[#6b7f74]">{hint}</span>}
    </label>
  );
}

export function ChoiceGroup({ label, name }: { label: string; name: string }) {
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-semibold">{label}</legend>
      <div className="grid grid-cols-2 gap-3">
        {["Yes", "No"].map((choice) => (
          <label
            key={choice}
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#dbe4df] bg-white px-4 py-3 text-sm transition hover:border-[#b9cbc1] has-[:checked]:border-[#1f5f46] has-[:checked]:bg-[#eaf3ee]"
          >
            <input
              type="radio"
              name={name}
              value={choice}
              className="h-4 w-4 accent-[#1f5f46]"
            />
            {choice}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function TextArea({
  label,
  ...props
}: { label: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold">{label}</span>
      <textarea
        className={`${inputCls} min-h-[130px] resize-y`}
        {...props}
      />
    </label>
  );
}

export function UploadBox({ label = "Upload Document" }: { label?: string }) {
  const ref = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  return (
    <>
      <input
        ref={ref}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png"
        className="hidden"
        onChange={(event) => setFileName(event.target.files?.[0]?.name ?? null)}
      />
      <button
        type="button"
        onClick={() => ref.current?.click()}
        className="flex w-full flex-col items-center gap-1 rounded-xl border border-dashed border-[#b9cbc1] bg-[#f6f9f7] px-4 py-6 text-center transition hover:bg-[#eef4f0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1f5f46]"
      >
        <span className="text-lg text-[#1f5f46]" aria-hidden="true">↑</span>
        <span className="text-sm font-semibold text-[#1f5f46]">{fileName ?? label}</span>
        <span className="text-[11px] text-[#6b7f74]">PDF, JPG or PNG</span>
      </button>
    </>
  );
}

export function DateField({ label }: { label: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold">{label}</span>
      <input type="date" className={inputCls} />
    </label>
  );
}
