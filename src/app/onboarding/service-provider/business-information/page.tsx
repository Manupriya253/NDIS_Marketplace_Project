import OnboardingShell from "../components/OnboardingShell";
import { Field, SectionHeading } from "../components/ui";
import { stepHref } from "../components/steps";

export default function BusinessInformationPage() {
  return (
    <OnboardingShell
      current={1}
      title="Complete Your Business Profile"
      description="Please provide your business information to help participants understand your services and connect with your organization."
      nextLabel="Continue"
      nextHref={stepHref(2)}
      nextHint="Next: Business registration"
    >
      <SectionHeading eyebrow="Section 01" title="Business Information" />
      <div className="grid gap-6 md:grid-cols-2">
        <Field
          label="Legal Business Name *"
          placeholder="Enter your registered legal business name"
          hint="This should match the business name associated with your ABN."
        />
        <Field
          label="Trading Name"
          placeholder="Enter your trading name"
          hint="Enter the name your business operates under, if different from the legal business name. Leave blank if not applicable."
        />
        <div className="md:col-span-2">
          <Field
            label="Australian Business Number (ABN) *"
            placeholder="Enter your 11-digit Australian Business Number"
            inputMode="numeric"
            maxLength={14}
            hint="Your ABN will be verified against the Australian Business Register."
          />
        </div>
      </div>
    </OnboardingShell>
  );
}
