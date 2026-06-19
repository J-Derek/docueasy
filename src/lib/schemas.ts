import { z } from "zod";

export const tenancyAgreementSchema = z.object({
  landlordName: z.string().min(2, "Landlord name is required"),
  tenantName: z.string().min(2, "Tenant name is required"),
  propertyAddress: z.string().min(5, "Property address is required"),
  monthlyRent: z.string().min(1, "Monthly rent is required"),
  rentDeposit: z.string().min(1, "Rent deposit is required"),
  paymentPhone: z.string().min(10, "M-Pesa payment phone is required"),
  leaseStartDate: z.string().min(1, "Lease start date is required"),
  leaseDurationMonths: z.string().min(1, "Lease duration is required"),
});

export const warningLetterSchema = z.object({
  employerName: z.string().min(2, "Employer name is required"),
  employeeName: z.string().min(2, "Employee name is required"),
  employeeId: z.string().optional(),
  dateOfIncident: z.string().min(1, "Date of incident is required"),
  warningType: z.enum(["First Warning", "Second Warning", "Final Warning"]),
  reasonForWarning: z.string().min(10, "Please provide a detailed reason"),
  improvementExpected: z.string().min(10, "Please state the expected improvement"),
  consequences: z.string().min(5, "Please state consequences of non-compliance"),
});

export const businessQuotationSchema = z.object({
  businessName: z.string().min(2, "Business name is required"),
  clientName: z.string().min(2, "Client name is required"),
  kraPin: z.string().optional(),
  projectDescription: z.string().min(5, "Project description is required"),
  totalAmount: z.string().min(1, "Total amount is required"),
  validityDays: z.string().min(1, "Validity days is required"),
  paymentTerms: z.string().min(5, "Payment terms are required"),
  mpesaPaybill: z.string().optional(),
});
