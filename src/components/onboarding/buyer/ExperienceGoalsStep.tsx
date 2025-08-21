import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BuyerOnboardingStepProps } from "./types";

const dealStructures = ["Asset Purchase", "Stock Purchase", "Merger", "Management Buyout", "Leveraged Buyout", "Earnout Structure"];

export const ExperienceGoalsStep = ({ formData, handleChange, handleSelectChange, handleCheckboxGroupChange }: BuyerOnboardingStepProps) => (
  <div className="space-y-6">
    <div className="space-y-2">
      <Label>Acquisition Experience</Label>
      <Select value={formData.acquisitionExperience} onValueChange={(value) => handleSelectChange("acquisitionExperience", value)}>
        <SelectTrigger><SelectValue placeholder="Your experience with business acquisitions" /></SelectTrigger>
        <SelectContent>
          <SelectItem value="first-time">First-time buyer</SelectItem>
          <SelectItem value="some-experience">Some experience (1-2 deals)</SelectItem>
          <SelectItem value="experienced">Experienced (3-5 deals)</SelectItem>
          <SelectItem value="very-experienced">Very experienced (5+ deals)</SelectItem>
        </SelectContent>
      </Select>
    </div>
    <div className="space-y-2">
      <Label htmlFor="businessGoals">Business Goals & Strategy</Label>
      <Textarea id="businessGoals" name="businessGoals" placeholder="What are you hoping to achieve..." value={formData.businessGoals} onChange={handleChange} rows={4} />
    </div>
    <div className="space-y-3">
      <Label>Preferred Deal Structure</Label>
      <div className="grid grid-cols-2 gap-3">
        {dealStructures.map((structure) => (
          <div key={structure} className="flex items-center space-x-2">
            <Checkbox id={structure} checked={formData.dealStructure.includes(structure)} onCheckedChange={(checked) => handleCheckboxGroupChange("dealStructure", structure, !!checked)} />
            <Label htmlFor={structure} className="text-sm font-normal">{structure}</Label>
          </div>
        ))}
      </div>
    </div>
  </div>
);
