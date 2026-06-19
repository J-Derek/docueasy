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
import { tenancyAgreementSchema } from "@/lib/schemas";

interface TenancyAgreementFormProps {
  onSubmit: (values: z.infer<typeof tenancyAgreementSchema>) => void;
  isLoading: boolean;
}

export function TenancyAgreementForm({ onSubmit, isLoading }: TenancyAgreementFormProps) {
  const form = useForm<z.infer<typeof tenancyAgreementSchema>>({
    resolver: zodResolver(tenancyAgreementSchema),
    defaultValues: {
      landlordName: "",
      tenantName: "",
      propertyAddress: "",
      monthlyRent: "",
      rentDeposit: "",
      paymentPhone: "",
      leaseStartDate: "",
      leaseDurationMonths: "12",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="landlordName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Landlord Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="tenantName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tenant Full Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Jane Smith" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="propertyAddress"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Property Location / Address</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Apartment B4, Sunset Ridge, Kilimani, Nairobi" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="monthlyRent"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Monthly Rent (KSh)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g. 45000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="rentDeposit"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Rent Deposit (KSh)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g. 45000" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="leaseStartDate"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Lease Start Date</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="leaseDurationMonths"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Lease Duration (Months)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g. 12" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="paymentPhone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>M-Pesa Payment Number</FormLabel>
              <FormControl>
                <Input placeholder="e.g. 0712345678" {...field} />
              </FormControl>
              <FormDescription>Number to receive rent payments via M-Pesa</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Generating..." : "Generate Tenancy Agreement"}
        </Button>
      </form>
    </Form>
  );
}
