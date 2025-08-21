// src/components/layout/PageHeader.tsx
import Link from "next/link";
import { ChevronRight } from "lucide-react";

// Define the shape of a breadcrumb item
interface BreadcrumbItem {
  label: string;
  href: string;
}

interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumbs: BreadcrumbItem[];
}

// A simple, reusable component for rendering breadcrumbs
const Breadcrumbs = ({ items }: { items: BreadcrumbItem[] }) => (
  <nav className="flex items-center text-sm font-medium text-gray-500">
    {items.map((item, index) => (
      <div key={item.href} className="flex items-center">
        <Link href={item.href} className="hover:text-gray-700">
          {item.label}
        </Link>
        {index < items.length - 1 && <ChevronRight className="w-4 h-4 mx-1" />}
      </div>
    ))}
  </nav>
);

export const PageHeader = ({
  title,
  description,
  breadcrumbs,
}: PageHeaderProps) => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-5">
      <div className="space-y-2">
        {/* Breadcrumbs are now the primary navigation element */}
        <Breadcrumbs items={breadcrumbs} />
        {/* The title and description are the main focus */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
          <p className="text-gray-600 mt-1">{description}</p>
        </div>
      </div>
    </header>
  );
};
