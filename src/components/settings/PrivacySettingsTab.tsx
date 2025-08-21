"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const PrivacyItem = ({ id, title, description }: any) => (
  <div className="flex items-center justify-between p-4 border rounded-lg">
    <div>
      <Label htmlFor={id} className="font-medium text-base">
        {title}
      </Label>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
    <Switch id={id} defaultChecked />
  </div>
);

export const PrivacySettingsTab = () => (
  <Card>
    <CardHeader>
      <CardTitle>Privacy & Data</CardTitle>
      <CardDescription>
        Control how your information is used and shared on Sphere.
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="space-y-4">
        <PrivacyItem
          id="profileVisibility"
          title="Profile Visibility"
          description="Allow your anonymized profile to be discoverable by matches."
        />
        <PrivacyItem
          id="contactSharing"
          title="Contact Info Sharing"
          description="Automatically share contact info upon mutual interest."
        />
        <PrivacyItem
          id="analytics"
          title="Usage Analytics"
          description="Help us improve Sphere by allowing usage tracking."
        />
      </div>
      <div className="pt-6 border-t">
        <h4 className="font-medium mb-4 text-lg">Data Management</h4>
        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start">
            Download My Data Archive
          </Button>
          <Button variant="destructive" className="w-full justify-start">
            Delete My Account
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
);
