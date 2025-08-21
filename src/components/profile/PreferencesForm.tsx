import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { FormField } from "./FormField";
import { dealStructures } from "@/lib/data/profile-options"; // Assuming you created this file

type PreferencesData = {
  preferredBuyerType: string;
  timeline: string;
  dealStructure: string[];
  minimumCash: string;
  reasonForSelling: string;
};

interface PreferencesFormProps {
  isEditing: boolean;
  data: PreferencesData;
  handleInputChange: (field: keyof PreferencesData, value: string) => void;
  handleArrayChange: (
    field: "dealStructure",
    item: string,
    checked: boolean
  ) => void;
}

export const PreferencesForm = ({
  isEditing,
  data,
  handleInputChange,
  handleArrayChange,
}: PreferencesFormProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Sale Preferences</CardTitle>
        <CardDescription>Your preferences for the sale process</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {isEditing ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <FormField
                isEditing
                label="Preferred Buyer Type"
                value={data.preferredBuyerType}
              >
                <Select
                  value={data.preferredBuyerType}
                  onValueChange={(value) =>
                    handleInputChange("preferredBuyerType", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Strategic Buyer">
                      Strategic Buyer
                    </SelectItem>
                    <SelectItem value="Financial Buyer">
                      Financial Buyer
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
              <FormField isEditing label="Sale Timeline" value={data.timeline}>
                <Select
                  value={data.timeline}
                  onValueChange={(value) =>
                    handleInputChange("timeline", value)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Within 6 months">
                      Within 6 months
                    </SelectItem>
                    <SelectItem value="Within 12 months">
                      Within 12 months
                    </SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
            </div>
            <div className="space-y-3">
              <Label>Acceptable Deal Structures</Label>
              <div className="grid grid-cols-2 gap-3">
                {dealStructures.map((structure) => (
                  <div key={structure} className="flex items-center space-x-2">
                    <Checkbox
                      id={structure}
                      checked={data.dealStructure.includes(structure)}
                      onCheckedChange={(checked) =>
                        handleArrayChange(
                          "dealStructure",
                          structure,
                          checked as boolean
                        )
                      }
                    />
                    <Label htmlFor={structure} className="text-sm font-normal">
                      {structure}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            <FormField
              isEditing
              label="Minimum Cash at Closing"
              value={data.minimumCash}
            >
              <Select
                value={data.minimumCash}
                onValueChange={(value) =>
                  handleInputChange("minimumCash", value)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="75%">75%</SelectItem>
                  <SelectItem value="50%">50%</SelectItem>
                </SelectContent>
              </Select>
            </FormField>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-6">
              <FormField
                isEditing={false}
                label="Preferred Buyer Type"
                value={data.preferredBuyerType}
              >
                <></>
              </FormField>
              <FormField
                isEditing={false}
                label="Sale Timeline"
                value={data.timeline}
              >
                <></>
              </FormField>
            </div>
            <div>
              <Label className="text-sm text-gray-600">
                Deal Structure Preferences
              </Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.dealStructure.map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
            <FormField
              isEditing={false}
              label="Minimum Cash at Closing"
              value={data.minimumCash}
            >
              <></>
            </FormField>
            <FormField
              isEditing={false}
              label="Reason for Selling"
              value={data.reasonForSelling}
            >
              <></>
            </FormField>
          </>
        )}
      </CardContent>
    </Card>
  );
};
