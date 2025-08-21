// src/app/dashboard/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { buyerProfiles, BuyerProfile } from "@/lib/data/buyers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ChartSpline, Users, Settings, User, Filter, Menu } from "lucide-react";

// We are using the components we created
import { BuyerProfileCard } from "@/components/dashboard/BuyerProfileCard";
import { MatchesTab } from "@/components/dashboard/MatchesTab";

// Main Dashboard Component - The "Container"
export default function Dashboard() {
  // State management remains here, at the highest level
  const [likedProfiles, setLikedProfiles] = useState<number[]>([]);
  const [passedProfiles, setPassedProfiles] = useState<number[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Derived state: these calculations determine what to show
  const matchedProfiles = buyerProfiles.filter((p) =>
    likedProfiles.includes(p.id)
  );

  const availableProfiles = buyerProfiles.filter(
    (p) => !likedProfiles.includes(p.id) && !passedProfiles.includes(p.id)
  );
  const currentProfile = availableProfiles[0];

  const handleLike = () => {
    if (currentProfile) {
      setLikedProfiles([...likedProfiles, currentProfile.id]);
    }
  };

  const handlePass = () => {
    if (currentProfile) {
      setPassedProfiles([...passedProfiles, currentProfile.id]);
    }
  };

  // The Navigation component remains unchanged
  const Navigation = () => (
    <div className="bg-white border-r border-gray-200 w-64 min-h-screen p-4 flex flex-col">
      <div>
        <div className="flex items-center space-x-2 mb-6">
          <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <ChartSpline className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Sphere
          </h1>
        </div>
        <nav className="space-y-2">
          <Link
            href="/dashboard"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 font-semibold"
          >
            <Users className="w-5 h-5" />
            <span>Discover Buyers</span>
          </Link>
          <Link
            href="/profile"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50"
          >
            <User className="w-5 h-5" />
            <span>My Business</span>
          </Link>
          <Link
            href="/settings"
            className="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-50"
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </Link>
        </nav>
      </div>
      <div className="mt-auto">
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">
            This Week's Stats
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Profile Views</span>
              <span className="font-medium text-gray-800">24</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">New Matches</span>
              <span className="font-medium text-gray-800">
                {matchedProfiles.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="hidden lg:block">
        <Navigation />
      </div>

      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black opacity-50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="relative bg-white">
            <Navigation />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col h-screen">
        <header className="bg-white border-b border-gray-200 px-6 py-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Discover Buyers
                </h1>
                <p className="text-gray-600">
                  Find the perfect buyer for your business
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/profile">
                <Avatar className="cursor-pointer">
                  <AvatarImage src={"https://placehold.co/32x32"} />
                  <AvatarFallback>Biz</AvatarFallback>
                </Avatar>
              </Link>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          <Tabs defaultValue="discover" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6 max-w-md mx-auto">
              <TabsTrigger value="discover">Discover</TabsTrigger>
              <TabsTrigger value="matches">
                Matches ({matchedProfiles.length})
              </TabsTrigger>
            </TabsList>

            {/* DISCOVER TAB: Contains Filters + Buyer Profile Card */}
            <TabsContent value="discover" className="space-y-6">
              {/* FILTERS ARE RESTORED HERE */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Filter className="w-5 h-5" />
                    <span>Filters</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Investment Range
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Any range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any range</SelectItem>
                          <SelectItem value="under-1m">Under $1M</SelectItem>
                          <SelectItem value="1m-5m">$1M - $5M</SelectItem>
                          <SelectItem value="5m-plus">$5M+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">
                        Experience Level
                      </label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Any experience" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any experience</SelectItem>
                          <SelectItem value="first-time">First-time</SelectItem>
                          <SelectItem value="experienced">
                            Experienced
                          </SelectItem>
                          <SelectItem value="very-experienced">
                            Very experienced
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Timeline</label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Any timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="any">Any timeline</SelectItem>
                          <SelectItem value="immediate">Immediate</SelectItem>
                          <SelectItem value="3-months">3 months</SelectItem>
                          <SelectItem value="6-months">6 months</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Location</label>
                      <Input placeholder="Enter location" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* BUYER PROFILE CARD IS USED HERE */}
              {currentProfile ? (
                <BuyerProfileCard
                  profile={currentProfile}
                  onLike={handleLike}
                  onPass={handlePass}
                />
              ) : (
                <Card className="text-center py-12 border-2 border-dashed border-gray-200 rounded-lg">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    No more profiles
                  </h3>
                  <p className="text-gray-600 mb-4">
                    You've reviewed all available buyer profiles. Check back
                    later for new matches!
                  </p>
                </Card>
              )}
            </TabsContent>

            {/* MATCHES TAB: Uses the dedicated MatchesTab component */}
            <TabsContent value="matches">
              <MatchesTab matches={matchedProfiles} />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
