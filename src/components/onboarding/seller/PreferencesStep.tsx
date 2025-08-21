// src/components/onboarding/PreferencesStep.tsx

import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  preferredBuyerTypes, 
  saleTimelines, 
  dealStructures, 
  minimumCashOptions 
} from "@/lib/data/onboarding-data";

// Re-using the same props interface for consistency
interface OnboardingStepProps {
  formData: any;
  handleSelectChange: (name: string, value: string) => void;
  handleCheckboxGroupChange: (name: string, value: string, checked: boolean) => void;
}

export function PreferencesStep({ formData, handleSelectChange, handleCheckboxGroupChange }: OnboardingStepProps) {
  return (
    <div className="space-y-6">
      {/* Preferred Buyer Type */}
      <div className="space-y-2">
        <Label>Preferred Buyer Type</Label>
        <Select
          name="preferredBuyerType"
          value={formData.preferredBuyerType}
          onValueChange={(value) => handleSelectChange("preferredBuyerType", value)}
        >
          <SelectTrigger><SelectValue placeholder="What type of buyer do you prefer?" /></SelectTrigger>
          <SelectContent>
            {preferredBuyerTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>{type.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Sale Timeline */}
      <div className="space-y-2">
        <Label>Sale Timeline</Label>
        <Select
          name="timeline"
          value={formData.timeline}
          onValueChange={(value) => handleSelectChange("timeline", value)}
        >
          <SelectTrigger><SelectValue placeholder="When do you want to sell?" /></SelectTrigger>
          <SelectContent>
            {saleTimelines.map((timeline) => (
              <SelectItem key={timeline.value} value={timeline.value}>{timeline.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Acceptable Deal Structures */}
      <div className="space-y-3">
        <Label>Acceptable Deal Structures (Select all that apply)</Label>
        <div className="grid grid-cols-2 gap-3">
          {dealStructures.map((structure) => (
            <div key={structure} className="flex items-center space-x-2">
              <Checkbox
                id={structure}
                checked={formData.dealStructure.includes(structure)}
                onCheckedChange={(checked) => handleCheckboxGroupChange("dealStructure", structure, checked as boolean)}
              />
              <Label htmlFor={structure} className="text-sm font-normal cursor-pointer">
                {structure}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Minimum Cash at Closing */}
      <div className="space-y-2">
        <Label>Minimum Cash at Closing</Label>
        <Select
          name="minimumCash"
          value={formData.minimumCash}
          onValueChange={(value) => handleSelectChange("minimumCash", value)}
        >
          <SelectTrigger><SelectValue placeholder="Minimum cash percentage required" /></SelectTrigger>
          <SelectContent>
            {minimumCashOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
