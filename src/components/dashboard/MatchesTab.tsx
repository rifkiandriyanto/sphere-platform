// src/components/dashboard/MatchesTab.tsx
import { BuyerProfile } from "@/lib/data/buyers";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Heart, MessageCircle } from "lucide-react";

export const MatchesTab = ({ matches }: { matches: BuyerProfile[] }) => {
  if (matches.length === 0) {
    return (
      <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-lg">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Heart className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No matches yet
        </h3>
        <p className="text-gray-600">
          Your interested buyers will appear here once you start matching.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {matches.map((profile) => (
        <Card
          key={profile.id}
          className="p-4 flex items-center justify-between hover:shadow-md hover:border-blue-200 transition-shadow"
        >
          <div className="flex items-center space-x-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src={profile.avatar as string} />
              <AvatarFallback>
                {profile.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-gray-800">{profile.name}</h3>
              <p className="text-sm text-gray-600">{profile.title}</p>
              <p className="text-sm text-gray-500">{profile.investmentRange}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button size="sm" variant="ghost">
              <MessageCircle className="w-4 h-4 mr-2" />
              Message
            </Button>
            <Link href={`/deals/${profile.id}`}>
              <Button size="sm">
                Start Deal
              </Button>
            </Link>
          </div>
        </Card>
      ))}
    </div>
  );
};
