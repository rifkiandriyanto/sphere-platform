"use client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { CreditCard } from "lucide-react";

export const BillingSettingsTab = () => (
  <Card>
    <CardHeader>
      <CardTitle>Subscription & Billing</CardTitle>
      <CardDescription>
        Manage your plan, payment methods, and view invoices.
      </CardDescription>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-lg">Professional Plan</h4>
            <p className="text-sm text-gray-600">Renews on Jan 1, 2026</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">
              $99
              <span className="text-base font-normal text-gray-600">/mo</span>
            </p>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <h4 className="font-medium text-lg">Payment Method</h4>
        <div className="flex items-center justify-between p-4 border rounded-lg">
          <div className="flex items-center space-x-3">
            <CreditCard className="w-6 h-6 text-gray-500" />
            <div>
              <p className="font-medium">Visa ending in 4242</p>
              <p className="text-sm text-gray-600">Expires 12/2025</p>
            </div>
          </div>
          <Button variant="outline" size="sm">
            Update
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        <h4 className="font-medium text-lg">Billing History</h4>
        <div className="border rounded-lg">
          <div className="flex items-center justify-between p-4">
            <p className="font-medium">Jan 20, 2025</p>
            <p className="text-gray-600">$99.00</p>
            <Button variant="link" size="sm">
              Download
            </Button>
          </div>
        </div>
      </div>
      <div className="pt-6 border-t">
        <Button variant="destructive" className="bg-transparent">
          Cancel Subscription
        </Button>
      </div>
    </CardContent>
  </Card>
);
