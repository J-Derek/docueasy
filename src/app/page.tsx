import Link from "next/link";
import { FileText, AlertTriangle, FileSpreadsheet, ArrowRight } from "lucide-react";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Home() {
  const documents = [
    {
      id: "tenancy-agreement",
      title: "Tenancy Agreement",
      description: "Standard Kenyan tenancy agreement for landlords and property agents.",
      icon: <FileText className="w-10 h-10 text-blue-600 mb-4" />,
      href: "/documents/tenancy-agreement",
    },
    {
      id: "warning-letter",
      title: "Employee Warning Letter",
      description: "Formal warning letter complying with Kenyan employment standards.",
      icon: <AlertTriangle className="w-10 h-10 text-amber-500 mb-4" />,
      href: "/documents/warning-letter",
    },
    {
      id: "business-quotation",
      title: "Business Quotation",
      description: "Professional quotation format for contractors, suppliers, and freelancers.",
      icon: <FileSpreadsheet className="w-10 h-10 text-emerald-600 mb-4" />,
      href: "/documents/business-quotation",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="text-center mb-16 mt-8">
        <h1 className="text-4xl md:text-5xl font-extrabold text-neutral-900 mb-4 tracking-tight">
          Documents done in seconds.
        </h1>
        <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
          AI-powered document generator built for Kenyan professionals.
          Pick a document, fill a simple form, and get a perfectly formatted PDF.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {documents.map((doc) => (
          <Card key={doc.id} className="flex flex-col hover:border-blue-200 transition-colors">
            <CardHeader>
              {doc.icon}
              <CardTitle className="text-xl">{doc.title}</CardTitle>
              <CardDescription className="text-base">{doc.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto pt-6">
              <Link href={doc.href} className="w-full">
                <Button className="w-full group">
                  Generate Document
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-20 bg-blue-50 rounded-2xl p-8 md:p-12 text-center border border-blue-100">
        <h2 className="text-2xl font-bold text-neutral-900 mb-4">Why use DocuGen Kenya?</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-8 text-left">
          <div>
            <h3 className="font-semibold text-lg mb-2 text-neutral-900">Kenyan Context</h3>
            <p className="text-neutral-600">Built with local legal phrasing, KSh currency, M-Pesa clauses, and Kenyan terminology.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 text-neutral-900">No Templates</h3>
            <p className="text-neutral-600">Stop fighting with broken Word templates. Just fill a form and the AI formats everything perfectly.</p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-2 text-neutral-900">Instant Download</h3>
            <p className="text-neutral-600">Generate and download your professional PDF in under 2 minutes. Ready to print or share.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
