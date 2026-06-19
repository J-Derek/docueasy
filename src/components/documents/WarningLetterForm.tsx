"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { warningLetterSchema } from "@/lib/schemas";

interface WarningLetterFormProps {
  onSubmit: (values: z.infer<typeof warningLetterSchema>) => void;
  isLoading: boolean;
}

export function WarningLetterForm({ onSubmit, isLoading }: WarningLetterFormProps) {
  const form = useForm<z.infer<typeof warningLetterSchema>>({
    resolver: zodResolver(warningLetterSchema),
    defaultValues: {
      employerName: "",
      employeeName: "",
      employeeId: "",
      dateOfIncident: "",
      warningType: "First Warning",
      reasonForWarning: "",
      improvementExpected: "",
      consequences: "Further disciplinary action up to and including termination",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="employerName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Company / Employer Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Acme Tech Kenya" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="employeeName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Employee Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. Peter Ochieng" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField
            control={form.control}
            name="employeeId"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Employee ID / Payroll No (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="e.g. EMP001" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="dateOfIncident"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date of Incident</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="warningType"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Warning Level</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select warning level" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="First Warning">First Warning</SelectItem>
                    <SelectItem value="Second Warning">Second Warning</SelectItem>
                    <SelectItem value="Final Warning">Final Warning</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="reasonForWarning"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Reason for Warning</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe the incident or behavior (e.g., late reporting for 3 consecutive days without communication)"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="improvementExpected"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Expected Improvement</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="What must the employee change? (e.g., must report to work by 8:00 AM daily)"
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="consequences"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Consequences of Non-compliance</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Further disciplinary action including termination" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Generating..." : "Generate Warning Letter"}
        </Button>
      </form>
    </Form>
  );
}
