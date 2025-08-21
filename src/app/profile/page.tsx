"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Edit3, Save, Eye, EyeOff } from "lucide-react";

// Import all the new, focused components
import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { PersonalInfoForm } from "@/components/profile/PersonalInfoForm";
import { BusinessInfoForm } from "@/components/profile/BusinessInfoForm";
import { PreferencesForm } from "@/components/profile/PreferencesForm";
import { ActivityTab } from "@/components/profile/ActivityTab";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileVisibility, setProfileVisibility] = useState(true);

  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Doe",
    title: "CEO & Founder",
    company: "TechFlow Solutions",
    email: "john@techflow.com",
    phone: "+62 821187212",
    location: "Jakarta",
    bio: "Experienced tech entrepreneur with 15+ years building and scaling SaaS companies. Successfully exited two previous ventures and now looking to sell TechFlow Solutions to focus on new opportunities in AI/ML space.",
    businessName: "TechFlow Solutions",
    industry: "Technology",
    yearEstablished: "2018",
    employees: "11-25",
    businessModel: "B2B SaaS",
    annualRevenue: "$1.8M",
    profitMargin: "25%",
    growthRate: "23% YoY",
    askingPrice: "$2.5M",
    preferredBuyerType: "Strategic Buyer",
    timeline: "Within 6 months",
    dealStructure: ["Asset Sale", "Earnout"],
    minimumCash: "75%",
    keyAssets: ["Technology Platform", "Customer Database", "Brand & IP"],
    reasonForSelling: "New venture opportunity",
  });

  const profileCompleteness = 85;
  const profileStats = {
    views: 127,
    matches: 8,
    rating: 4.9,
    responseRate: 92,
  };
  const recentActivity = [
    {
      title: "New buyer match: Sarah Chen",
      description: "Investment range matches your asking price",
      time: "2 hours ago",
      color: "blue",
    },
    {
      title: "Profile viewed by Michael Rodriguez",
      description: "Growth Capital Partners - PE firm",
      time: "5 hours ago",
      color: "green",
    },
    {
      title: "Message received from Jennifer Park",
      description: "Interested in learning more about your business",
      time: "1 day ago",
      color: "purple",
    },
  ];

  const handleSave = () => {
    setIsEditing(false);
    console.log("Profile saved:", profileData);
  };

  const handleInputChange = (field: string, value: any) => {
    setProfileData((prev) => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: string, item: string, checked: boolean) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), item]
        : (prev[field as keyof typeof prev] as string[]).filter(
            (i) => i !== item
          ),
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => setProfileVisibility(!profileVisibility)}
            >
              <div className="flex items-center">
                {profileVisibility ? (
                  <Eye className="w-4 h-4" />
                ) : (
                  <EyeOff className="w-4 h-4" />
                )}
                <span className="ml-2">
                  {profileVisibility ? "Public" : "Private"}
                </span>
              </div>
            </Button>
            {isEditing ? (
              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              </div>
            ) : (
              <Button onClick={() => setIsEditing(true)}>
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="p-6 max-w-6xl mx-auto space-y-6">
        <ProfileHeader
          isEditing={isEditing}
          data={profileData}
          stats={profileStats}
        />

        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Profile Completeness</h3>
              <p className="text-sm text-gray-600">
                Complete your profile to attract more buyers
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <Progress value={profileCompleteness} className="w-32" />
              <span className="text-sm font-medium">
                {profileCompleteness}%
              </span>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="business">Business Details</TabsTrigger>
            <TabsTrigger value="preferences">Sale Preferences</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <PersonalInfoForm
              isEditing={isEditing}
              data={profileData}
              handleInputChange={handleInputChange as any}
            />
          </TabsContent>
          <TabsContent value="business" className="space-y-6">
            <BusinessInfoForm
              isEditing={isEditing}
              data={profileData}
              handleInputChange={handleInputChange as any}
              handleArrayChange={handleArrayChange as any}
            />
          </TabsContent>
          <TabsContent value="preferences" className="space-y-6">
            <PreferencesForm
              isEditing={isEditing}
              data={profileData}
              handleInputChange={handleInputChange as any}
              handleArrayChange={handleArrayChange as any}
            />
          </TabsContent>
          <TabsContent value="activity" className="space-y-6">
            <ActivityTab stats={profileStats} recentActivity={recentActivity} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
