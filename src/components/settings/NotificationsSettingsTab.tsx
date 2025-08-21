"use client";
import { useState } from "react";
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
import { Save } from "lucide-react";

const NotificationItem = ({
  id,
  title,
  description,
  checked,
  onCheckedChange,
}: any) => (
  <div className="flex items-center justify-between p-4 border rounded-lg">
    <div>
      <Label htmlFor={id} className="font-medium text-base">
        {title}
      </Label>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
    <Switch id={id} checked={checked} onCheckedChange={onCheckedChange} />
  </div>
);

export const NotificationsSettingsTab = () => {
  const [notifications, setNotifications] = useState({
    newMatches: true,
    messages: true,
    dealUpdates: true,
    marketingEmails: false,
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
        <CardDescription>
          Choose what, when, and how you want to be notified.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <NotificationItem
            id="newMatches"
            title="New Matches"
            description="When a new party matches your criteria."
            checked={notifications.newMatches}
            onCheckedChange={(c) =>
              setNotifications((p) => ({ ...p, newMatches: c }))
            }
          />
          <NotificationItem
            id="messages"
            title="New Messages"
            description="When you receive a new message in your inbox."
            checked={notifications.messages}
            onCheckedChange={(c) =>
              setNotifications((p) => ({ ...p, messages: c }))
            }
          />
          <NotificationItem
            id="dealUpdates"
            title="Deal Room Updates"
            description="On progress and milestones for your active deals."
            checked={notifications.dealUpdates}
            onCheckedChange={(c) =>
              setNotifications((p) => ({ ...p, dealUpdates: c }))
            }
          />
          <NotificationItem
            id="marketingEmails"
            title="Sphere Insights"
            description="Tips, market insights, and platform updates."
            checked={notifications.marketingEmails}
            onCheckedChange={(c) =>
              setNotifications((p) => ({ ...p, marketingEmails: c }))
            }
          />
        </div>
        <Button>
          <Save className="w-4 h-4 mr-2" />
          Save Preferences
        </Button>
      </CardContent>
    </Card>
  );
};
