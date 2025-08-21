import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { BuyerOnboardingStepProps } from "./types";

export const FinancialCapacityStep = ({ formData, handleSelectChange }: BuyerOnboardingStepProps) => (
  <div className="space-y-6">
    <div className="space-y-2">
      <Label>Available Liquid Capital</Label>
      <Select value={formData.liquidCapital} onValueChange={(value) => handleSelectChange("liquidCapital", value)}>
        <SelectTrigger><SelectValue placeholder="How much liquid capital do you have?" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="under-100k">Under $100K</SelectItem>
          <SelectItem value="100k-500k">$100K - $500K</SelectItem>
          <SelectItem value="500k-1m">$500K - $1M</SelectItem>
          <SelectItem value="1m-5m">$1M - $5M</SelectItem>
          <SelectItem value="5m-plus">$5M+</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-2">
      <Label>Financing Needed</Label>
      <Select value={formData.financingNeeded} onValueChange={(value) => handleSelectChange("financingNeeded", value)}>
        <SelectTrigger><SelectValue placeholder="Will you need external financing?" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="no-financing">No, all cash</SelectItem>
          <SelectItem value="some-financing">Some financing (&lt;50%)</SelectItem>
          <SelectItem value="significant-financing">Significant financing (50-80%)</SelectItem>
          <SelectItem value="mostly-financing">Mostly financing (80%+)</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-2">
      <Label>Credit Score Range</Label>
      <Select value={formData.creditScore} onValueChange={(value) => handleSelectChange("creditScore", value)}>
        <SelectTrigger><SelectValue placeholder="Your credit score range" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="excellent">Excellent (750+)</SelectItem>
          <SelectItem value="good">Good (700-749)</SelectItem>
          <SelectItem value="fair">Fair (650-699)</SelectItem>
          <SelectItem value="poor">Poor (&lt;650)</SelectItem>
          <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className="bg-blue-50 p-4 rounded-lg">
      <p className="text-sm text-blue-800">
        <strong>Privacy Note:</strong> Your financial information is encrypted and only shared with matched sellers during the due diligence process with your explicit consent.
      </p>
    </div>
  </div>
);
