// src/components/dashboard/BuyerProfileCard.tsx
import { BuyerProfile } from "@/lib/data/buyers";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Star,
  MapPin,
  DollarSign,
  Clock,
  TrendingUp,
  ChartSpline,
  X,
  Heart,
} from "lucide-react";

interface BuyerProfileCardProps {
  profile: BuyerProfile;
  onLike: () => void;
  onPass: () => void;
}

export const BuyerProfileCard = ({
  profile,
  onLike,
  onPass,
}: BuyerProfileCardProps) => (
  <Card className="overflow-hidden shadow-lg mx-auto">
    <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 p-6">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          <Avatar className="w-16 h-16 border-2 border-white">
            <AvatarImage src={profile.avatar as string} />
            <AvatarFallback>
              {profile.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <div>
            <div className="flex items-center space-x-2">
              <CardTitle className="text-xl">{profile.name}</CardTitle>
              {profile.verified && (
                <Badge variant="secondary" className="bg-green-100 text-green-800 border-green-200">
                  <Star className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              )}
            </div>
            <CardDescription className="text-base">
              {profile.title} at {profile.company}
            </CardDescription>
            <div className="flex items-center space-x-1 mt-1 text-gray-600">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">{profile.location}</span>
            </div>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <div className="flex items-center justify-end space-x-1 text-yellow-500">
            <Star className="w-4 h-4" />
            <span className="font-semibold text-lg text-gray-800">{profile.matchScore}%</span>
          </div>
          <p className="text-xs text-gray-500">Match Score</p>
        </div>
      </div>
    </CardHeader>
    <CardContent className="p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
        <InfoItem icon={DollarSign} label="Investment Range" value={profile.investmentRange} />
        <InfoItem icon={TrendingUp} label="Experience" value={profile.experience} />
        <InfoItem icon={Clock} label="Timeline" value={profile.timeline} />
        <InfoItem icon={ChartSpline} label="Liquid Capital" value={profile.liquidCapital} />
      </div>

      <Section title="Preferred Industries">
        <div className="flex flex-wrap gap-2">
          {profile.preferredIndustries.map((industry) => (
            <Badge key={industry} variant="outline">
              {industry}
            </Badge>
          ))}
        </div>
      </Section>

      <Section title="About">
        <p className="text-gray-800">{profile.bio}</p>
      </Section>

      <Section title="Key Strengths">
        <ul className="space-y-1">
          {profile.keyPoints.map((point, index) => (
            <li key={index} className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0" />
              <span className="text-sm text-gray-700">{point}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Deal Preferences">
        <div className="flex flex-wrap gap-2">
          {profile.dealPreferences.map((pref) => (
            <Badge key={pref} variant="secondary">
              {pref}
            </Badge>
          ))}
        </div>
      </Section>

      <div className="flex space-x-4 pt-4">
        <Button
          variant="outline"
          size="lg"
          className="flex-1 border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700"
          onClick={onPass}
        >
          <X className="w-5 h-5 mr-2" /> Pass
        </Button>
        <Button
          size="lg"
          className="flex-1 bg-green-500 hover:bg-green-600"
          onClick={onLike}
        >
          <Heart className="w-5 h-5 mr-2" /> Interested
        </Button>
      </div>
    </CardContent>
  </Card>
);

// Helper sub-components for cleaner structure
const InfoItem = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string }) => (
  <div className="flex items-start space-x-3">
    <Icon className="w-5 h-5 text-gray-500 mt-1 flex-shrink-0" />
    <div>
      <p className="text-sm text-gray-600">{label}</p>
      <p className="font-semibold text-gray-800">{value}</p>
    </div>
  </div>
);

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div>
    <h3 className="text-sm font-semibold text-gray-500 mb-2 tracking-wide uppercase">{title}</h3>
    {children}
  </div>
);
