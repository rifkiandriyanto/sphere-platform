import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { FormField } from "./FormField";
import { industries, keyAssets } from "@/lib/data/profile-options";

type BusinessData = {
  businessName: string;
  industry: string;
  yearEstablished: string;
  employees: string;
  businessModel: string;
  annualRevenue: string;
  profitMargin: string;
  growthRate: string;
  askingPrice: string;
  keyAssets: string[];
};

interface BusinessInfoFormProps {
  isEditing: boolean;
  data: BusinessData;
  handleInputChange: (field: keyof BusinessData, value: any) => void;
  handleArrayChange: (field: "keyAssets", item: string, checked: boolean) => void;
}

export const BusinessInfoForm = ({ isEditing, data, handleInputChange, handleArrayChange }: BusinessInfoFormProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Business Information</CardTitle>
        <CardDescription>Detailed information about your business</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {isEditing ? (
          <>
            <div className="grid grid-cols-2 gap-4">
              <FormField isEditing label="Business Name" value={data.businessName}>
                <Input value={data.businessName} onChange={(e) => handleInputChange("businessName", e.target.value)} />
              </FormField>
              <FormField isEditing label="Industry" value={data.industry}>
                <Select value={data.industry} onValueChange={(value) => handleInputChange("industry", value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{industries.map(i => <SelectItem key={i} value={i}>{i}</SelectItem>)}</SelectContent>
                </Select>
              </FormField>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <FormField isEditing label="Year Established" value={data.yearEstablished}>
                <Input value={data.yearEstablished} onChange={(e) => handleInputChange("yearEstablished", e.target.value)} />
              </FormField>
              <FormField isEditing label="Employees" value={data.employees}>
                <Select value={data.employees} onValueChange={(value) => handleInputChange("employees", value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-5">1-5</SelectItem>
                    <SelectItem value="6-10">6-10</SelectItem>
                    <SelectItem value="11-25">11-25</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
              <FormField isEditing label="Business Model" value={data.businessModel}>
                <Select value={data.businessModel} onValueChange={(value) => handleInputChange("businessModel", value)}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="B2B SaaS">B2B SaaS</SelectItem>
                    <SelectItem value="B2C">B2C</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FormField isEditing label="Annual Revenue" value={data.annualRevenue}>
                <Input value={data.annualRevenue} onChange={(e) => handleInputChange("annualRevenue", e.target.value)} />
              </FormField>
              <FormField isEditing label="Asking Price" value={data.askingPrice}>
                <Input value={data.askingPrice} onChange={(e) => handleInputChange("askingPrice", e.target.value)} />
              </FormField>
            </div>
            <div className="space-y-3">
              <Label>Key Business Assets</Label>
              <div className="grid grid-cols-2 gap-3">
                {keyAssets.map((asset) => (
                  <div key={asset} className="flex items-center space-x-2">
                    <Checkbox id={asset} checked={data.keyAssets.includes(asset)} onCheckedChange={(checked) => handleArrayChange("keyAssets", asset, checked as boolean)} />
                    <Label htmlFor={asset} className="text-sm font-normal">{asset}</Label>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <FormField isEditing={false} label="Business Name" value={data.businessName}><></></FormField>
              <FormField isEditing={false} label="Industry" value={data.industry}><></></FormField>
              <FormField isEditing={false} label="Established" value={data.yearEstablished}><></></FormField>
              <FormField isEditing={false} label="Employees" value={data.employees}><></></FormField>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <FormField isEditing={false} label="Annual Revenue" value={<span className="text-green-600">{data.annualRevenue}</span>}><></></FormField>
              <FormField isEditing={false} label="Profit Margin" value={data.profitMargin}><></></FormField>
              <FormField isEditing={false} label="Growth Rate" value={<span className="text-blue-600">{data.growthRate}</span>}><></></FormField>
              <FormField isEditing={false} label="Asking Price" value={<span className="text-purple-600">{data.askingPrice}</span>}><></></FormField>
            </div>
            <div>
              <Label className="text-sm text-gray-600">Key Business Assets</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {data.keyAssets.map((asset) => <Badge key={asset} variant="outline">{asset}</Badge>)}
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};
