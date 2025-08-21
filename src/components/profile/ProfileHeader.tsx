import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Building2, Camera, MapPin, Verified } from "lucide-react";

type ProfileHeaderData = {
  firstName: string;
  lastName: string;
  title: string;
  company: string;
  location: string;
};

interface ProfileHeaderProps {
  isEditing: boolean;
  data: ProfileHeaderData;
  stats: {
    views: number;
    matches: number;
    rating: number;
  };
}

export const ProfileHeader = ({
  isEditing,
  data,
  stats,
}: ProfileHeaderProps) => {
  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-32"></div>
      <CardContent className="relative pt-0 pb-6">
        <div className="flex flex-col md:flex-row md:items-end md:space-x-6 -mt-16">
          <div className="relative">
            <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
              <AvatarImage src="/placeholder.svg?height=128&width=128" />
              <AvatarFallback className="text-2xl">
                {data.firstName?.[0]}
                {data.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            {isEditing && (
              <Button
                size="icon"
                className="absolute bottom-2 right-2 rounded-full w-8 h-8 p-0"
              >
                <Camera className="w-4 h-4" />
              </Button>
            )}
          </div>

          <div className="flex-1 mt-4 md:mt-0">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {data.firstName} {data.lastName}
                  </h2>
                  <Badge
                    variant="secondary"
                    className="bg-green-100 text-green-800"
                  >
                    <Verified className="w-3 h-3 mr-1" />
                    Verified
                  </Badge>
                </div>
                <p className="text-lg text-gray-600">{data.title}</p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Building2 className="w-4 h-4" />
                    <span>{data.company}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{data.location}</span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-6 mt-4 md:mt-0">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {stats.views}
                  </div>
                  <div className="text-xs text-gray-500">Profile Views</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {stats.matches}
                  </div>
                  <div className="text-xs text-gray-500">Matches</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {stats.rating}
                  </div>
                  <div className="text-xs text-gray-500">Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
