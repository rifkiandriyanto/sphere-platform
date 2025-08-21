// src/lib/data/buyers.ts
import { StaticImageData } from "next/image";

// Define a reusable type for a Buyer Profile
export interface BuyerProfile {
  id: number;
  name: string;
  title: string;
  company: string;
  avatar: string | StaticImageData;
  location: string;
  investmentRange: string;
  preferredIndustries: string[];
  experience: string;
  liquidCapital: string;
  timeline: string;
  matchScore: number;
  bio: string;
  keyPoints: string[];
  dealPreferences: string[];
  verified: boolean;
}

// Export the mock data, now fully populated
export const buyerProfiles: BuyerProfile[] = [
  {
    id: 1,
    name: "Sarah Chen",
    title: "Serial Entrepreneur",
    company: "Chen Ventures",
    avatar: "https://placehold.co/32x32",
    location: "Jakarta",
    investmentRange: "$1M - $5M",
    preferredIndustries: ["Technology", "Healthcare"],
    experience: "Experienced (3-5 deals)",
    liquidCapital: "$2M+",
    timeline: "Within 3 months",
    matchScore: 95,
    bio: "Experienced tech entrepreneur with successful exits. Looking for SaaS businesses with strong recurring revenue.",
    keyPoints: ["3 successful exits", "SaaS expertise", "Quick decision maker"],
    dealPreferences: ["Asset Purchase", "Earnout Structure"],
    verified: true,
  },
  {
    id: 2,
    name: "Michael Rodriguez",
    title: "Investment Director",
    company: "Growth Capital Partners",
    avatar: "/placeholder.svg", // Normalized path
    location: "Austin, TX",
    investmentRange: "$5M - $10M",
    preferredIndustries: ["Manufacturing", "Professional Services"],
    experience: "Very experienced (5+ deals)",
    liquidCapital: "$10M+",
    timeline: "Within 6 months",
    matchScore: 88,
    bio: "Leading growth capital investments in established businesses. Focus on operational improvements and scaling.",
    keyPoints: ["PE background", "Operational expertise", "Growth focused"],
    dealPreferences: ["Stock Purchase", "Management Retention"],
    verified: true,
  },
  {
    id: 3,
    name: "Jennifer Park",
    title: "Business Owner",
    company: "Park Industries",
    avatar: "/placeholder.svg", // Normalized path
    location: "Chicago, IL",
    investmentRange: "$500K - $1M",
    preferredIndustries: ["Retail", "Food & Beverage"],
    experience: "Some experience (1-2 deals)",
    liquidCapital: "$1M+",
    timeline: "Within 12 months",
    matchScore: 82,
    bio: "Successful retail business owner looking to expand portfolio with complementary businesses.",
    keyPoints: [
      "Retail expertise",
      "Local market knowledge",
      "Strategic buyer",
    ],
    dealPreferences: ["Asset Purchase", "Seller Financing"],
    verified: true,
  },
];
