// src/app/settings/page.tsx

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { ProfileSettingsTab } from "@/components/settings/ProfileSettingsTab";
import { BusinessSettingsTab } from "@/components/settings/BusinessSettingsTab";
import { NotificationsSettingsTab } from "@/components/settings/NotificationsSettingsTab";
import { PrivacySettingsTab } from "@/components/settings/PrivacySettingsTab";
import { BillingSettingsTab } from "@/components/settings/BillingSettingsTab";

export default function SettingsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-5">
        <div>
          <Link
            href="/dashboard"
            className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-700"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
        </div>
      </header>

      <main className="p-6 md:p-12 mx-auto">
        {/* TABS CONTAINER: Manages navigation between the different settings sections */}
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="business">Business</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="privacy">Privacy</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>

          {/* 2. Each TabsContent now renders a dedicated, self-contained component */}
          <TabsContent value="profile">
            <ProfileSettingsTab />
          </TabsContent>

          <TabsContent value="business">
            <BusinessSettingsTab />
          </TabsContent>

          <TabsContent value="notifications">
            <NotificationsSettingsTab />
          </TabsContent>

          <TabsContent value="privacy">
            <PrivacySettingsTab />
          </TabsContent>

          <TabsContent value="billing">
            <BillingSettingsTab />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
