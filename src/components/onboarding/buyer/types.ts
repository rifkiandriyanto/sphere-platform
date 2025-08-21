import { BuyerOnboardingFormData } from "@/app/onboarding/buyer/page";

export interface BuyerOnboardingStepProps {
  formData: BuyerOnboardingFormData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSelectChange: (name: string, value: string) => void;
  handleCheckboxGroupChange: (name: string, value: string, checked: boolean) => void;
}
