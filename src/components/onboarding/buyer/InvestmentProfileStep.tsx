import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { BuyerOnboardingStepProps } from "./types";

const industries = ["Technology", "Healthcare", "Manufacturing", "Retail", "Food & Beverage", "Professional Services", "Real Estate", "Construction", "Transportation", "Education", "Entertainment", "Financial Services"];

export const InvestmentProfileStep = ({ formData, handleSelectChange, handleCheckboxGroupChange }: BuyerOnboardingStepProps) => (
  <div className="space-y-6">
    <div className="space-y-2">
      <Label>Investment Range</Label>
      <Select value={formData.investmentRange} onValueChange={(value) => handleSelectChange("investmentRange", value)}>
        <SelectTrigger><SelectValue placeholder="Select your investment range" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="under-500k">Under $500K</SelectItem>
          <SelectItem value="500k-1m">$500K - $1M</SelectItem>
          <SelectItem value="1m-5m">$1M - $5M</SelectItem>
          <SelectItem value="5m-10m">$5M - $10M</SelectItem>
          <SelectItem value="10m-25m">$10M - $25M</SelectItem>
          <SelectItem value="25m-plus">$25M+</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-3">
      <Label>Preferred Industries</Label>
      <div className="grid grid-cols-2 gap-3">
        {industries.map((industry) => (
          <div key={industry} className="flex items-center space-x-2">
            <Checkbox id={industry} checked={formData.preferredIndustries.includes(industry)} onCheckedChange={(checked) => handleCheckboxGroupChange("preferredIndustries", industry, !!checked)} />
            <Label htmlFor={industry} className="text-sm font-normal">{industry}</Label>
          </div>
        ))}
      </div>
    </div>
    <div className="space-y-2">
        <Label>Geographic Preference</Label>
        <Select value={formData.geographicPreference} onValueChange={(value) => handleSelectChange("geographicPreference", value)}>
            <SelectTrigger><SelectValue placeholder="Where are you looking to invest?" /></SelectTrigger>
            <SelectContent>
                <SelectItem value="local">Local/Regional</SelectItem>
                <SelectItem value="national">National</SelectItem>
                <SelectItem value="international">International</SelectItem>
                <SelectItem value="no-preference">No Preference</SelectItem>
            </SelectContent>
        </Select>
    </div>
    <div className="space-y-2">
        <Label>Investment Timeframe</Label>
        <Select value={formData.timeframe} onValueChange={(value) => handleSelectChange("timeframe", value)}>
            <SelectTrigger><SelectValue placeholder="When are you looking to invest?" /></SelectTrigger>
            <SelectContent>
                <SelectItem value="immediate">Immediately</SelectItem>
                <SelectItem value="3-months">Within 3 months</SelectItem>
                <SelectItem value="6-months">Within 6 months</SelectItem>
                <SelectItem value="12-months">Within 12 months</SelectItem>
                <SelectItem value="exploring">Just exploring</SelectItem>
            </SelectContent>
        </Select>
    </div>
  </div>
);
