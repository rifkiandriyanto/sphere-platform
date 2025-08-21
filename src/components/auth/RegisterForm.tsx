// src/components/auth/RegisterForm.tsx

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight } from "lucide-react";

interface RegisterFormProps {
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export const RegisterForm = ({ onSubmit, isLoading }: RegisterFormProps) => (
  <form onSubmit={onSubmit} className="space-y-6 pt-4">
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-2">
        <Label htmlFor="firstName">First Name</Label>
        <Input id="firstName" placeholder="John" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="lastName">Last Name</Label>
        <Input id="lastName" placeholder="Doe" required />
      </div>
    </div>
    <div className="space-y-2">
      <Label htmlFor="email-register">Email</Label>
      <Input
        id="email-register"
        type="email"
        placeholder="you@company.com"
        required
      />
    </div>
    <div className="space-y-2">
      <Label htmlFor="password-register">Password</Label>
      <Input
        id="password-register"
        type="password"
        placeholder="Create a password"
        required
      />
    </div>
    <Button
      type="submit"
      className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
      disabled={isLoading}
    >
      {isLoading ? "Creating Account..." : "Create Account"}
      <ArrowRight className="w-4 h-4 ml-2" />
    </Button>
  </form>
);
