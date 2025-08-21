import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BuyerOnboardingStepProps } from "./types";

export const PersonalInfoStep = ({ formData, handleChange }: BuyerOnboardingStepProps) => (
  <div className="space-y-4">
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="firstName">First Name</Label>
        <Input id="firstName" name="firstName" placeholder="e.g., John" value={formData.firstName} onChange={handleChange} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="lastName">Last Name</Label>
        <Input id="lastName" name="lastName" placeholder="e.g., Doe" value={formData.lastName} onChange={handleChange} />
      </div>
    </div>
    <div className="space-y-2">
      <Label htmlFor="title">Professional Title</Label>
      <Input id="title" name="title" placeholder="e.g., CEO, Investor" value={formData.title} onChange={handleChange} />
    </div>
    <div className="space-y-2">
      <Label htmlFor="company">Current Company (Optional)</Label>
      <Input id="company" name="company" placeholder="e.g., Your Company Name" value={formData.company} onChange={handleChange} />
    </div>
    <div className="space-y-2">
      <Label htmlFor="phone">Phone Number</Label>
      <Input id="phone" name="phone" placeholder="e.g., +91 987-123-4567" type="tel" value={formData.phone} onChange={handleChange} />
    </div>
  </div>
);
