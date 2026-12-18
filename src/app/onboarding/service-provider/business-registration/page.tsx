import OnboardingShell from "../components/OnboardingShell";
import { ChoiceGroup, Field, SectionHeading } from "../components/ui";
import { stepHref } from "../components/steps";

export default function BusinessRegistrationPage() {
  return (
    <OnboardingShell
      current={2}
      title="Complete Your Business Profile"
      description="Please provide your business information to help participants understand your services and connect with your organization."
      nextLabel="Continue"
      nextHref={stepHref(3)}
      nextHint="Next: About your business"
    >
      <SectionHeading eyebrow="Section 02" title="Business Registration" />
      <div className="grid gap-6 md:grid-cols-2">
        <ChoiceGroup label="Are you registered for GST? *" name="gst" />
        <ChoiceGroup label="Are you an NDIS Registered Provider? *" name="ndis" />
        <div className="md:col-span-2">
          <Field
            label="NDIS Registration Number"
            placeholder="Enter your NDIS provider registration number, if applicable"
            hint="Required only if you are an NDIS Registered Provider."
          />
        </div>
      </div>
    </OnboardingShell>
  );
}
