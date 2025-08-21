// src/app/onboarding/buyer/page.tsx

"use client";

import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, ArrowLeft, ChartSpline } from "lucide-react";

// 1. Import the new modular step components (we will create these next)
import { PersonalInfoStep } from "@/components/onboarding/buyer/PersonalInfoStep";
import { InvestmentProfileStep } from "@/components/onboarding/buyer/InvestmentProfileStep";
import { ExperienceGoalsStep } from "@/components/onboarding/buyer/ExperienceGoalsStep";
import { FinancialCapacityStep } from "@/components/onboarding/buyer/FinancialCapacityStep";

// 2. Define a clear type for the buyer's form data
export interface BuyerOnboardingFormData {
  firstName: string;
  lastName: string;
  title: string;
  company: string;
  phone: string;
  investmentRange: string;
  preferredIndustries: string[];
  geographicPreference: string;
  timeframe: string;
  acquisitionExperience: string;
  businessGoals: string;
  dealStructure: string[];
  liquidCapital: string;
  financingNeeded: string;
  creditScore: string;
}

// 3. Centralize the initial state
const initialFormData: BuyerOnboardingFormData = {
  firstName: "",
  lastName: "",
  title: "",
  company: "",
  phone: "",
  investmentRange: "",
  preferredIndustries: [],
  geographicPreference: "",
  timeframe: "",
  acquisitionExperience: "",
  businessGoals: "",
  dealStructure: [],
  liquidCapital: "",
  financingNeeded: "",
  creditScore: "",
};

const TOTAL_STEPS = 4;

// 4. Use data-driven arrays to manage steps, titles, and components
const stepComponents = [PersonalInfoStep, InvestmentProfileStep, ExperienceGoalsStep, FinancialCapacityStep];
const stepTitles = ["Personal Information", "Investment Profile", "Experience & Goals", "Financial Capacity"];
const stepDescriptions = [
  "Tell us about yourself.",
  "What type of businesses interest you?",
  "Your acquisition experience and objectives.",
  "Your financial readiness for acquisitions.",
];

export default function BuyerOnboarding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<BuyerOnboardingFormData>(initialFormData);

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(currentStep + 1);
    } else {
      console.log("Submitting Buyer Onboarding Data:", formData);
      window.location.href = "/dashboard";
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // 5. Create centralized, reusable handlers
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleSelectChange = useCallback((name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleCheckboxGroupChange = useCallback((name: string, value: string, checked: boolean) => {
    if (name === 'preferredIndustries' || name === 'dealStructure') {
      setFormData((prev) => {
        const list = prev[name as keyof typeof prev] as string[];
        return {
          ...prev,
          [name]: checked ? [...list, value] : list.filter((item) => item !== value),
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
            <h2 className="text-2xl font-bold text-gray-900">Buyer Profile Setup</h2>
            <p className="text-gray-600">Help us understand your investment preferences</p>
          </div>
          <div className="space-y-2">
            <Progress value={progress} className="w-full" />
            <p className="text-sm text-gray-500">Step {currentStep} of {TOTAL_STEPS}</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>{stepTitles[currentStep - 1]}</CardTitle>
            <CardDescription>{stepDescriptions[currentStep - 1]}</CardDescription>
          </CardHeader>
          <CardContent>
            {/* 6. Render the active step, passing all necessary props */}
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
