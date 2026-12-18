import OnboardingShell from "../components/OnboardingShell";
import { SectionHeading, TextArea } from "../components/ui";
import { stepHref } from "../components/steps";

export default function AboutYourBusinessPage() {
  return (
    <OnboardingShell
      current={3}
      title="Complete Your Business Profile"
      description="Please provide your business information to help participants understand your services and connect with your organization."
      nextLabel="Save Business Profile"
      nextHref={stepHref(4)}
      nextHint="Next: Verification documents"
    >
      <SectionHeading eyebrow="Section 03" title="About Your Business" />
      <TextArea
        label="Business Description"
        placeholder="Tell participants about your business and the support services you provide..."
      />
      <p className="mt-3 text-xs text-[#5f7368]">
        Tell participants about your business, the services you offer, your experience, and how you support
        people with disabilities.
      </p>
      <p className="mt-1 text-xs text-[#5f7368]">
        Provide a clear and informative description to help participants understand what makes your services
        suitable for their needs.
      </p>
    </OnboardingShell>
  );
}
