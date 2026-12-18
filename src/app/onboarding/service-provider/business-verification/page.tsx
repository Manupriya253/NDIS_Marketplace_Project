import OnboardingShell from "../components/OnboardingShell";
import { DateField, SectionHeading, UploadBox } from "../components/ui";

function DocCard({ title, subtitle, withExpiry = true }: { title: string; subtitle: string; withExpiry?: boolean }) {
  return (
    <div className="rounded-2xl border border-[#e1e8e4] bg-white p-5">
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mb-3 text-xs text-[#6b7f74]">{subtitle}</p>
      <UploadBox />
      {withExpiry && (
        <div className="mt-4">
          <DateField label="Expiry Date" />
        </div>
      )}
    </div>
  );
}

export default function BusinessVerificationPage() {
  return (
    <OnboardingShell
      current={4}
      title="Complete Your Business Profile"
      description="Please provide your business information to help participants understand your services and connect with your organization."
      showRequiredNote={false}
      nextLabel="Submit for Verification"
      nextHint="Review your business documents before submitting for verification."
    >
      <SectionHeading eyebrow="Section 04" title="Business Verification Documents" />
      <p className="-mt-3 mb-5 text-xs text-[#5f7368]">Upload the documents required to verify your business.</p>
      <div className="grid gap-5 md:grid-cols-2">
        <DocCard title="Public Liability Insurance" subtitle="Business insurance document" />
        <DocCard title="Professional Indemnity Insurance" subtitle="Professional insurance document" />
        <div className="md:col-span-2">
          <DocCard title="Other Business Certificates" subtitle="Additional supporting documents" withExpiry={false} />
        </div>
      </div>
    </OnboardingShell>
  );
}
