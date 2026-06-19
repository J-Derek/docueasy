"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { z } from "zod";

import { BusinessQuotationForm } from "@/components/documents/BusinessQuotationForm";
import { DocumentPreview } from "@/components/documents/DocumentPreview";
import { Button } from "@/components/ui/button";
import { businessQuotationSchema } from "@/lib/schemas";

export default function BusinessQuotationPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string | null>(null);

  const handleSubmit = async (values: z.infer<typeof businessQuotationSchema>) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentType: "Business Quotation",
          formData: values,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate document");
      }

      setGeneratedMarkdown(data.markdown);
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (generatedMarkdown) {
    return (
      <div className="max-w-4xl mx-auto py-8">
        <DocumentPreview
          markdown={generatedMarkdown}
          onBack={() => setGeneratedMarkdown(null)}
          documentTitle="Business Quotation"
        />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      <div className="mb-8">
        <Link href="/" className="inline-flex mb-4 -ml-4">
          <Button variant="ghost">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
        </Link>
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Generate Business Quotation</h1>
        <p className="text-neutral-600">Fill in the details below to generate a professional quotation format for contractors, suppliers, and freelancers.</p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border">
        <BusinessQuotationForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}
