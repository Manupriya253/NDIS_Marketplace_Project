export const STEPS = [
  { id: 1, label: "Business information", slug: "business-information" },
  { id: 2, label: "Business registration", slug: "business-registration" },
  { id: 3, label: "About your business", slug: "about-your-business" },
  { id: 4, label: "Verification documents", slug: "business-verification" },
] as const;

export function stepHref(step: number): string {
  const selectedStep = STEPS.find(({ id }) => id === step);
  if (!selectedStep) {
    throw new RangeError(`Unknown service-provider onboarding step: ${step}`);
  }

  return `/onboarding/service-provider/${selectedStep.slug}`;
}
