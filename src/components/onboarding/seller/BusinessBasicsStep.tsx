// src/components/onboarding/BusinessBasicsStep.tsx

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { industries, employeeRanges } from "@/lib/data/onboarding-data";

// Define props for type safety
interface BusinessBasicsStepProps {
  formData: any;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  handleSelectChange: (name: string, value: string) => void;
}

export function BusinessBasicsStep({ formData, handleChange, handleSelectChange }: BusinessBasicsStepProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="businessName">Business Name</Label>
        <Input
          id="businessName"
          name="businessName"
          placeholder="Enter your business name"
          value={formData.businessName}
          onChange={handleChange}
        />
      </div>

      <div className="space-y-2">
        <Label>Industry</Label>
        <Select
          name="industry"
          value={formData.industry}
          onValueChange={(value) => handleSelectChange("industry", value)}
        >
          <SelectTrigger><SelectValue placeholder="Select your industry" /></SelectTrigger>
          <SelectContent>
            {industries.map((industry) => (
              <SelectItem key={industry} value={industry}>{industry}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="yearEstablished">Year Established</Label>
          <Input
            id="yearEstablished"
            name="yearEstablished"
            type="number"
            placeholder="e.g., 2015"
            value={formData.yearEstablished}
            onChange={handleChange}
          />
        </div>
        <div className="space-y-2">
          <Label>Number of Employees</Label>
          <Select
            name="employees"
            value={formData.employees}
            onValueChange={(value) => handleSelectChange("employees", value)}
          >
            <SelectTrigger><SelectValue placeholder="Select range" /></SelectTrigger>
            <SelectContent>
              {employeeRanges.map((range) => (
                <SelectItem key={range} value={range}>{range}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
