// src/components/auth/HeroSection.tsx

import { ChartSpline, CheckCircle } from "lucide-react";

const FeatureListItem = ({ children }: { children: React.ReactNode }) => (
  <div className="flex items-center space-x-3">
    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
    <span className="text-lg text-gray-700">{children}</span>
  </div>
);

export const HeroSection = () => (
  <div className="space-y-8">
    <div className="space-y-4">
      <div className="flex items-center space-x-3">
        <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
          <ChartSpline className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Sphere
        </h1>
      </div>
      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
        Where Business Dreams Meet Reality
      </h2>
      <p className="text-xl text-gray-600">
        The modern platform connecting ambitious buyers with motivated sellers.
        Streamlined. Secure. Successful.
      </p>
    </div>

    <div className="space-y-4 pt-4">
      <FeatureListItem>AI-powered deal matching</FeatureListItem>
      <FeatureListItem>Streamlined acquisition workflows</FeatureListItem>
      <FeatureListItem>Secure document management</FeatureListItem>
    </div>
  </div>
);
