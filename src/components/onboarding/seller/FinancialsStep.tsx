// src/components/onboarding/FinancialsStep.tsx

import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  revenueRanges,
  profitMarginRanges,
  growthRateRanges,
  askingPriceRanges,
} from "@/lib/data/onboarding-data";

// Define a shared props interface for type safety across all step components
interface OnboardingStepProps {
  formData: any;
  handleSelectChange: (name: string, value: string) => void;
  // Add other handlers as needed by other components
  handleChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
  handleCheckboxGroupChange?: (
    name: string,
    value: string,
    checked: boolean
  ) => void;
}

export function FinancialsStep({
  formData,
  handleSelectChange,
}: OnboardingStepProps) {
  return (
    <div className="space-y-6">
      {/* Annual Revenue */}
      <div className="space-y-2">
        <Label>Annual Revenue</Label>
        <Select
          name="annualRevenue"
          value={formData.annualRevenue}
          onValueChange={(value) => handleSelectChange("annualRevenue", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select revenue range" />
          </SelectTrigger>
          <SelectContent>
            {revenueRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Profit Margin */}
      <div className="space-y-2">
        <Label>Profit Margin</Label>
        <Select
          name="profitMargin"
          value={formData.profitMargin}
          onValueChange={(value) => handleSelectChange("profitMargin", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select profit margin range" />
          </SelectTrigger>
          <SelectContent>
            {profitMarginRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Growth Rate */}
      <div className="space-y-2">
        <Label>Growth Rate (Last 3 Years)</Label>
        <Select
          name="growthRate"
          value={formData.growthRate}
          onValueChange={(value) => handleSelectChange("growthRate", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select growth rate" />
          </SelectTrigger>
          <SelectContent>
            {growthRateRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Asking Price Range */}
      <div className="space-y-2">
        <Label>Asking Price Range</Label>
        <Select
          name="askingPrice"
          value={formData.askingPrice}
          onValueChange={(value) => handleSelectChange("askingPrice", value)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select asking price range" />
          </SelectTrigger>
          <SelectContent>
            {askingPriceRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Security Note - Crucial for building trust with sellers */}
      <div className="bg-amber-50 p-4 rounded-lg">
        <p className="text-sm text-amber-800">
          <strong>Protected:</strong> Financial information is only shared with
          qualified matched buyers during due diligence.
        </p>
      </div>
    </div>
  );
}
