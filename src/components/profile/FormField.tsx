import { Label } from "@/components/ui/label";
import React from "react";

interface FormFieldProps {
  isEditing: boolean;
  label: string;
  value: React.ReactNode;
  children: React.ReactNode; // The input element for edit mode
  className?: string;
}

export const FormField = ({ isEditing, label, value, children, className }: FormFieldProps) => {
  if (isEditing) {
    return (
      <div className={`space-y-2 ${className}`}>
        <Label htmlFor={label}>{label}</Label>
        {children}
      </div>
    );
  }
  return (
    <div className={className}>
      <Label className="text-sm text-gray-600">{label}</Label>
      <p className="font-semibold text-gray-800 mt-1">{value}</p>
    </div>
  );
};
