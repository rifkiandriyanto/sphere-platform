// src/app/onboarding/seller/page.tsx

"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, ChartSpline } from "lucide-react";

// 1. Import all the modular step components
import { BusinessBasicsStep } from "@/components/onboarding/seller/BusinessBasicsStep";
import { FinancialsStep } from "@/components/onboarding/seller/FinancialsStep";
import { DetailsStep } from "@/components/onboarding/seller/DetailsStep";
import { PreferencesStep } from "@/components/onboarding/seller/PreferencesStep";

// 2. Define a type for the form data for type safety
interface SellerOnboardingFormData {
  businessName: string;
  industry: string;
  yearEstablished: string;
  location: string;
  employees: string;
  annualRevenue: string;
  profitMargin: string;
  growthRate: string;
  askingPrice: string;
  businessDescription: string;
  businessModel: string;
  keyAssets: string[];
  reasonForSelling: string;
  preferredBuyerType: string;
  timeline: string;
  dealStructure: string[];
  minimumCash: string;
}

// 3. Centralize the initial state for the entire form
const initialFormData: SellerOnboardingFormData = {
  businessName: "",
  industry: "",
  yearEstablished: "",
  location: "",
  employees: "",
  annualRevenue: "",
  profitMargin: "",
  growthRate: "",
  askingPrice: "",
  businessDescription: "",
  businessModel: "",
  keyAssets: [],
  reasonForSelling: "",
  preferredBuyerType: "",
  timeline: "",
  dealStructure: [],
  minimumCash: "",
};

const TOTAL_STEPS = 4;

// 4. Map step numbers to components for dynamic rendering
const stepComponents = [BusinessBasicsStep, FinancialsStep, DetailsStep, PreferencesStep];
const stepTitles = ["Business Basics", "Financial Performance", "Business Details", "Sale Preferences"];
const stepDescriptions = [
  "Provide essential information about your company.",
  "Share key financial metrics to attract qualified buyers.",
  "Describe the operational aspects of your business.",
  "Outline your preferences for the sale process and ideal buyer.",
];

export default function SellerOnboarding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<SellerOnboardingFormData>(initialFormData);

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    } else {
      console.log("Submitting Onboarding Data:", formData);
      window.location.href = "/dashboard";
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  // FIX 1: Relax the 'name' parameter type to 'string' to match the child prop type.
  const handleSelectChange = useCallback((name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  // FIX 2: Relax the 'name' parameter type and add an internal type guard for safety.
  const handleCheckboxGroupChange = useCallback((name: string, value: string, checked: boolean) => {
    if (name === 'keyAssets' || name === 'dealStructure') {
      setFormData((prev) => {
        const list = prev[name] as string[]; // We can safely assert the type here
        return {
          ...prev,
          [name]: checked
            ? [...list, value]
            : list.filter((item) => item !== value),
        };
      });
    }
  }, []);

  const ActiveStepComponent = stepComponents[currentStep - 1];
  const progress = (currentStep / TOTAL_STEPS) * 100;

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <ChartSpline className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sphere
            </h1>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Seller Profile Setup</h2>
            <p className="text-gray-600">Tell us about your business to attract the right buyers.</p>
          </div>
          <div className="space-y-2">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-gray-500">
              Step {currentStep} of {TOTAL_STEPS}
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{stepTitles[currentStep - 1]}</CardTitle>
            <CardDescription>{stepDescriptions[currentStep - 1]}</CardDescription>
          </CardHeader>
          <CardContent>
            <ActiveStepComponent
              formData={formData}
              handleChange={handleChange}
              handleSelectChange={handleSelectChange}
              handleCheckboxGroupChange={handleCheckboxGroupChange}
            />

            <div className="flex justify-between pt-8 mt-6 border-t">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700"
              >
                {currentStep === TOTAL_STEPS ? "Complete Setup" : "Next"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
