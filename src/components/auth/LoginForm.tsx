// src/components/auth/LoginForm.tsx

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowRight } from "lucide-react";

interface LoginFormProps {
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
}

export const LoginForm = ({ onSubmit, isLoading }: LoginFormProps) => (
  <form onSubmit={onSubmit} className="space-y-6 pt-4">
    <div className="space-y-2">
      <Label htmlFor="email-login">Email</Label>
      <Input
        id="email-login"
        type="email"
        placeholder="you@company.com"
        required
      />
    </div>
    <div className="space-y-2">
      <Label htmlFor="password-login">Password</Label>
      <Input
        id="password-login"
        type="password"
        placeholder="Enter your password"
        required
      />
    </div>
    <Button
      type="submit"
      className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
      disabled={isLoading}
    >
      {isLoading ? "Signing In..." : "Sign In"}
      <ArrowRight className="w-4 h-4 ml-2" />
    </Button>
  </form>
);
