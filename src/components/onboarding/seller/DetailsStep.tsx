// src/components/onboarding/DetailsStep.tsx

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  businessModels, 
  keyAssets, 
  reasonsForSelling 
} from "@/lib/data/onboarding-data";

// Re-using the same props interface for consistency
interface OnboardingStepProps {
  formData: any;
  handleSelectChange: (name: string, value: string) => void;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleCheckboxGroupChange: (name: string, value: string, checked: boolean) => void;
}

export function DetailsStep({ formData, handleChange, handleSelectChange, handleCheckboxGroupChange }: OnboardingStepProps) {
  return (
    <div className="space-y-6">
      {/* Business Description */}
      <div className="space-y-2">
        <Label htmlFor="businessDescription">Business Description</Label>
        <Textarea
          id="businessDescription"
          name="businessDescription"
          placeholder="Describe your business, what you do, your competitive advantages, and what makes it attractive to buyers..."
          value={formData.businessDescription}
          onChange={handleChange}
          rows={4}
        />
      </div>

      {/* Business Model */}
      <div className="space-y-2">
        <Label>Business Model</Label>
        <Select
          name="businessModel"
          value={formData.businessModel}
          onValueChange={(value) => handleSelectChange("businessModel", value)}
        >
          <SelectTrigger><SelectValue placeholder="Select your business model" /></SelectTrigger>
          <SelectContent>
            {businessModels.map((model) => (
              <SelectItem key={model.value} value={model.value}>{model.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Key Business Assets */}
      <div className="space-y-3">
        <Label>Key Business Assets (Select all that apply)</Label>
        <div className="grid grid-cols-2 gap-3">
          {keyAssets.map((asset) => (
            <div key={asset} className="flex items-center space-x-2">
              <Checkbox
                id={asset}
                checked={formData.keyAssets.includes(asset)}
                onCheckedChange={(checked) => handleCheckboxGroupChange("keyAssets", asset, checked as boolean)}
              />
              <Label htmlFor={asset} className="text-sm font-normal cursor-pointer">
                {asset}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Reason for Selling */}
      <div className="space-y-2">
        <Label>Reason for Selling</Label>
        <Select
          name="reasonForSelling"
          value={formData.reasonForSelling}
          onValueChange={(value) => handleSelectChange("reasonForSelling", value)}
        >
          <SelectTrigger><SelectValue placeholder="Select primary reason" /></SelectTrigger>
          <SelectContent>
            {reasonsForSelling.map((reason) => (
              <SelectItem key={reason.value} value={reason.value}>{reason.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
