"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { businessQuotationSchema } from "@/lib/schemas";

interface BusinessQuotationFormProps {
  onSubmit: (values: z.infer<typeof businessQuotationSchema>) => void;
  isLoading: boolean;
}

export function BusinessQuotationForm({ onSubmit, isLoading }: BusinessQuotationFormProps) {
  const form = useForm<z.infer<typeof businessQuotationSchema>>({
    resolver: zodResolver(businessQuotationSchema),
    defaultValues: {
      businessName: "",
      clientName: "",
      kraPin: "",
      projectDescription: "",
      totalAmount: "",
      validityDays: "30",
      paymentTerms: "50% deposit, 50% on completion",
      mpesaPaybill: "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="businessName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your Business Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Creative Web Agency" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="clientName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Client / Company Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Safaricom PLC" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="kraPin"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Your KRA PIN (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. P051234567Z" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="validityDays"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Quotation Validity (Days)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g. 30" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="projectDescription"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project / Service Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe the items, services, or project deliverables"
                  className="resize-none h-24"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="totalAmount"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Total Amount (KSh)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g. 150000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="mpesaPaybill"
            render={({ field }) => (
              <FormItem>
                <FormLabel>M-Pesa Paybill / Till Number (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Paybill 123456" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="paymentTerms"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Payment Terms</FormLabel>
              <FormControl>
                <Input placeholder="e.g. 50% deposit, 50% on completion" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Generating..." : "Generate Business Quotation"}
        </Button>
      </form>
    </Form>
  );
}
