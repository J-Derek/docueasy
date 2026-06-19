"use client";

import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { z } from "zod";

import { TenancyAgreementForm } from "@/components/documents/TenancyAgreementForm";
import { DocumentPreview } from "@/components/documents/DocumentPreview";
import { Button } from "@/components/ui/button";
import { tenancyAgreementSchema } from "@/lib/schemas";

export default function TenancyAgreementPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string | null>(null);

  const handleSubmit = async (values: z.infer<typeof tenancyAgreementSchema>) => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentType: "Tenancy Agreement",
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
          documentTitle="Tenancy Agreement"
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
        <h1 className="text-3xl font-bold text-neutral-900 mb-2">Generate Tenancy Agreement</h1>
        <p className="text-neutral-600">Fill in the details below to generate a standard Kenyan tenancy agreement.</p>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-xl shadow-sm border">
        <TenancyAgreementForm onSubmit={handleSubmit} isLoading={isLoading} />
      </div>
    </div>
  );
}
