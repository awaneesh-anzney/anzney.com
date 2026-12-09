"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters)."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid business email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(24, "Phone number is too long."),
  company: z
    .string()
    .trim()
    .min(2, "Please enter your company or organization name."),
  service: z.string().min(1, "Please select a service."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a brief summary of your project (at least 15 characters).")
    .max(2000, "Message must be under 2000 characters."),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const SERVICE_OPTIONS = [
  "Web Development",
  "Dedicated Developers",
  "DevOps & Cloud Engineering",
  "Digital Marketing",
  "AI & Automation",
  "Product Consultation",
];

interface ContactFormProps {
  defaultService?: string;
}

export function ContactForm({ defaultService = "" }: ContactFormProps) {
  const searchParams = useSearchParams();
  const queryService = searchParams.get("service");
  const initialService =
    queryService && SERVICE_OPTIONS.includes(queryService)
      ? queryService
      : defaultService || "Web Development";

  const [submitted, setSubmitted] = React.useState(false);
  const [submittedData, setSubmittedData] =
    React.useState<ContactFormValues | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      service: initialService,
      message: "",
    },
  });

  React.useEffect(() => {
    if (queryService && SERVICE_OPTIONS.includes(queryService)) {
      setValue("service", queryService);
    }
  }, [queryService, setValue]);

  const onSubmit = async (values: ContactFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmittedData(values);
    setSubmitted(true);
    reset();
  };

  if (submitted && submittedData) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="brand-card flex flex-col items-start gap-4 p-6 sm:p-8 lg:p-10"
      >
        <div className="inline-flex size-12 items-center justify-center rounded-full bg-brand-light text-brand-dark">
          <CheckCircle2 className="size-6" aria-hidden="true" />
        </div>
        <h3 className="font-heading text-xl font-bold text-heading sm:text-2xl">
          Thank you, {submittedData.name}
        </h3>
        <p className="break-words text-base leading-relaxed text-body">
          We have received your inquiry regarding{" "}
          <span className="font-semibold text-heading">
            {submittedData.service}
          </span>{" "}
          for{" "}
          <span className="font-semibold text-heading">
            {submittedData.company}
          </span>
          . A solution architect from our team will respond to{" "}
          <span className="break-all font-semibold text-heading">
            {submittedData.email}
          </span>{" "}
          within one business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-2 inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border px-6 py-3 font-heading text-sm font-semibold text-heading transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:w-auto"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="brand-card space-y-5 p-5 sm:p-8 lg:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-heading text-sm font-semibold text-heading"
          >
            Full Name <span className="text-brand">*</span>
          </label>
          <Input
            id="contact-name"
            placeholder="Your full name"
            className="min-h-[44px]"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            {...register("name")}
          />
          {errors.name && (
            <p
              id="contact-name-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-heading text-sm font-semibold text-heading"
          >
            Work Email <span className="text-brand">*</span>
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder="name@company.com"
            className="min-h-[44px]"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            {...register("email")}
          />
          {errors.email && (
            <p
              id="contact-email-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block font-heading text-sm font-semibold text-heading"
          >
            Phone / WhatsApp <span className="text-brand">*</span>
          </label>
          <Input
            id="contact-phone"
            type="tel"
            placeholder="+971 / +966 / +91 ..."
            className="min-h-[44px]"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "contact-phone-error" : undefined}
            {...register("phone")}
          />
          {errors.phone && (
            <p
              id="contact-phone-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-company"
            className="mb-1.5 block font-heading text-sm font-semibold text-heading"
          >
            Company Name <span className="text-brand">*</span>
          </label>
          <Input
            id="contact-company"
            placeholder="Your organization"
            className="min-h-[44px]"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={
              errors.company ? "contact-company-error" : undefined
            }
            {...register("company")}
          />
          {errors.company && (
            <p
              id="contact-company-error"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {errors.company.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-service"
          className="mb-1.5 block font-heading text-sm font-semibold text-heading"
        >
          Service Needed <span className="text-brand">*</span>
        </label>
        <select
          id="contact-service"
          aria-invalid={Boolean(errors.service)}
          aria-describedby={
            errors.service ? "contact-service-error" : undefined
          }
          className={cn(
            "flex min-h-[44px] w-full rounded-xl border border-border bg-background px-4 py-2 text-sm text-heading transition-colors focus-visible:border-brand focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-brand/20"
          )}
          {...register("service")}
        >
          {SERVICE_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {errors.service && (
          <p
            id="contact-service-error"
            className="mt-1.5 text-xs font-medium text-destructive"
          >
            {errors.service.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-heading text-sm font-semibold text-heading"
        >
          Project Details <span className="text-brand">*</span>
        </label>
        <Textarea
          id="contact-message"
          placeholder="Tell us about your goals, timeline, target region (India, UAE, Saudi Arabia, or global), and team needs..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={
            errors.message ? "contact-message-error" : undefined
          }
          {...register("message")}
        />
        {errors.message && (
          <p
            id="contact-message-error"
            className="mt-1.5 text-xs font-medium text-destructive"
          >
            {errors.message.message}
          </p>
        )}
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary-pill min-h-[48px] w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Submit Inquiry</span>
              <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
