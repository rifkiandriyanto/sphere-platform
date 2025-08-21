// src/lib/onboarding-data.ts

// For Step 1: Business Basics
export const industries = [
  "Technology", "Healthcare", "Manufacturing", "Retail", "Food & Beverage", 
  "Professional Services", "Real Estate", "Construction", "Transportation", 
  "Education", "Entertainment", "Financial Services",
];

export const employeeRanges = ["1-5", "6-10", "11-25", "26-50", "51-100", "100+"];

// For Step 2: Financial Performance
export const revenueRanges = [
  { value: "under-100k", label: "Under $100K" },
  { value: "100k-500k", label: "$100K - $500K" },
  { value: "500k-1m", label: "$500K - $1M" },
  { value: "1m-5m", label: "$1M - $5M" },
  { value: "5m-10m", label: "$5M - $10M" },
  { value: "10m-plus", label: "$10M+" },
];

export const profitMarginRanges = [
  { value: "under-10", label: "Under 10%" },
  { value: "10-20", label: "10% - 20%" },
  { value: "20-30", label: "20% - 30%" },
  { value: "30-40", label: "30% - 40%" },
  { value: "40-plus", label: "40%+" },
];

export const growthRateRanges = [
  { value: "declining", label: "Declining" },
  { value: "stable", label: "Stable (0-5%)" },
  { value: "moderate", label: "Moderate (5-15%)" },
  { value: "strong", label: "Strong (15-30%)" },
  { value: "rapid", label: "Rapid (30%+)" },
];

export const askingPriceRanges = [
  { value: "under-500k", label: "Under $500K" },
  { value: "500k-1m", label: "$500K - $1M" },
  { value: "1m-5m", label: "$1M - $5M" },
  { value: "5m-10m", label: "$5M - $10M" },
  { value: "10m-25m", label: "$10M - $25M" },
  { value: "25m-plus", label: "$25M+" },
];

// For Step 3: Business Details
export const businessModels = [
  { value: "b2b", label: "B2B (Business to Business)" },
  { value: "b2c", label: "B2C (Business to Consumer)" },
  { value: "b2b2c", label: "B2B2C (Business to Business to Consumer)" },
  { value: "marketplace", label: "Marketplace" },
  { value: "subscription", label: "Subscription" },
  { value: "franchise", label: "Franchise" },
  { value: "other", label: "Other" },
];

export const keyAssets = [
  "Real Estate", "Equipment & Machinery", "Inventory", "Intellectual Property", 
  "Customer Database", "Brand & Trademarks", "Contracts & Agreements", "Technology Systems",
];

export const reasonsForSelling = [
  { value: "retirement", label: "Retirement" },
  { value: "new-venture", label: "Starting new venture" },
  { value: "health", label: "Health reasons" },
  { value: "relocation", label: "Relocation" },
  { value: "partnership-issues", label: "Partnership issues" },
  { value: "market-conditions", label: "Market conditions" },
  { value: "growth-capital", label: "Need growth capital" },
  { value: "other", label: "Other" },
];

// For Step 4: Sale Preferences
export const preferredBuyerTypes = [
  { value: "individual", label: "Individual Investor" },
  { value: "strategic", label: "Strategic Buyer (Competitor)" },
  { value: "financial", label: "Financial Buyer (PE/VC)" },
  { value: "management", label: "Management Team" },
  { value: "no-preference", label: "No Preference" },
];

export const saleTimelines = [
  { value: "immediate", label: "Immediately" },
  { value: "3-months", label: "Within 3 months" },
  { value: "6-months", label: "Within 6 months" },
  { value: "12-months", label: "Within 12 months" },
  { value: "flexible", label: "Flexible timing" },
];

export const dealStructures = [
  "Asset Sale", "Stock Sale", "Earnout", "Seller Financing", 
  "Management Retention", "Gradual Transition",
];

export const minimumCashOptions = [
  { value: "100", label: "100% (All cash)" },
  { value: "75", label: "75%" },
  { value: "50", label: "50%" },
  { value: "25", label: "25%" },
  { value: "negotiable", label: "Negotiable" },
];
