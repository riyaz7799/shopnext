// ============================================================
// SHOPNEXT — ShippingForm Component
// ============================================================

"use client";

import React, { useState } from "react";
import { ShippingAddress } from "@/types";
import { Button } from "@/components/ui/Button";
import { ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShippingFormProps {
  defaultValues?: Partial<ShippingAddress>;
  onSubmit: (data: ShippingAddress) => void;
}

const COUNTRIES = ["United States", "United Kingdom", "Canada", "Australia", "India", "Germany", "France", "Japan", "Singapore", "UAE"];

const US_STATES = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming"];

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, required, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label} {required && <span aria-hidden="true" className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} className="form-error" role="alert">{error}</p>}
    </div>
  );
}

export function ShippingForm({ defaultValues, onSubmit }: ShippingFormProps) {
  const [values, setValues] = useState<ShippingAddress>({
    firstName: defaultValues?.firstName || "",
    lastName: defaultValues?.lastName || "",
    email: defaultValues?.email || "",
    phone: defaultValues?.phone || "",
    address: defaultValues?.address || "",
    apartment: defaultValues?.apartment || "",
    city: defaultValues?.city || "",
    state: defaultValues?.state || "",
    zipCode: defaultValues?.zipCode || "",
    country: defaultValues?.country || "United States",
  });
  const [errors, setErrors] = useState<Partial<ShippingAddress>>({});
  const [loading, setLoading] = useState(false);

  const set = (field: keyof ShippingAddress, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<ShippingAddress> = {};
    if (!values.firstName.trim()) e.firstName = "First name is required";
    if (!values.lastName.trim()) e.lastName = "Last name is required";
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = "Valid email is required";
    if (!values.phone.trim()) e.phone = "Phone number is required";
    if (!values.address.trim()) e.address = "Address is required";
    if (!values.city.trim()) e.city = "City is required";
    if (!values.state.trim()) e.state = "State is required";
    if (!values.zipCode.trim()) e.zipCode = "ZIP code is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    setLoading(false);
    onSubmit(values);
  };

  const inputClass = (field: keyof ShippingAddress) =>
    cn("form-input", errors[field] && "border-red-400 focus:ring-red-400");

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Shipping address form">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
          <MapPin size={16} className="text-indigo-600" aria-hidden="true" />
        </div>
        <h2 className="text-lg font-bold text-neutral-900">Shipping Address</h2>
      </div>

      <div className="space-y-4">
        {/* Name Row */}
        <div className="grid grid-cols-2 gap-4">
          <Field id="firstName" label="First Name" required error={errors.firstName}>
            <input id="firstName" type="text" value={values.firstName} onChange={(e) => set("firstName", e.target.value)}
              placeholder="John" autoComplete="given-name" aria-required="true"
              aria-invalid={!!errors.firstName} aria-describedby={errors.firstName ? "firstName-error" : undefined}
              className={inputClass("firstName")} />
          </Field>
          <Field id="lastName" label="Last Name" required error={errors.lastName}>
            <input id="lastName" type="text" value={values.lastName} onChange={(e) => set("lastName", e.target.value)}
              placeholder="Doe" autoComplete="family-name" aria-required="true"
              aria-invalid={!!errors.lastName} aria-describedby={errors.lastName ? "lastName-error" : undefined}
              className={inputClass("lastName")} />
          </Field>
        </div>

        {/* Email */}
        <Field id="email" label="Email Address" required error={errors.email}>
          <input id="email" type="email" value={values.email} onChange={(e) => set("email", e.target.value)}
            placeholder="john@example.com" autoComplete="email" aria-required="true"
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass("email")} />
        </Field>

        {/* Phone */}
        <Field id="phone" label="Phone Number" required error={errors.phone}>
          <input id="phone" type="tel" value={values.phone} onChange={(e) => set("phone", e.target.value)}
            placeholder="+1 (555) 000-0000" autoComplete="tel" aria-required="true"
            aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass("phone")} />
        </Field>

        {/* Address */}
        <Field id="address" label="Street Address" required error={errors.address}>
          <input id="address" type="text" value={values.address} onChange={(e) => set("address", e.target.value)}
            placeholder="123 Main Street" autoComplete="street-address" aria-required="true"
            aria-invalid={!!errors.address} aria-describedby={errors.address ? "address-error" : undefined}
            className={inputClass("address")} />
        </Field>

        {/* Apartment */}
        <Field id="apartment" label="Apartment, Suite, etc." error={undefined}>
          <input id="apartment" type="text" value={values.apartment} onChange={(e) => set("apartment", e.target.value)}
            placeholder="Apt 4B (optional)" autoComplete="address-line2"
            className="form-input" />
        </Field>

        {/* City / State / ZIP */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <Field id="city" label="City" required error={errors.city}>
            <input id="city" type="text" value={values.city} onChange={(e) => set("city", e.target.value)}
              placeholder="New York" autoComplete="address-level2" aria-required="true"
              aria-invalid={!!errors.city} aria-describedby={errors.city ? "city-error" : undefined}
              className={inputClass("city")} />
          </Field>
          <Field id="state" label="State" required error={errors.state}>
            <select id="state" value={values.state} onChange={(e) => set("state", e.target.value)}
              autoComplete="address-level1" aria-required="true"
              aria-invalid={!!errors.state} aria-describedby={errors.state ? "state-error" : undefined}
              className={cn(inputClass("state"), "cursor-pointer")}>
              <option value="">Select state</option>
              {US_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
          <Field id="zipCode" label="ZIP Code" required error={errors.zipCode}>
            <input id="zipCode" type="text" value={values.zipCode} onChange={(e) => set("zipCode", e.target.value)}
              placeholder="10001" autoComplete="postal-code" aria-required="true" maxLength={10}
              aria-invalid={!!errors.zipCode} aria-describedby={errors.zipCode ? "zipCode-error" : undefined}
              className={inputClass("zipCode")} />
          </Field>
        </div>

        {/* Country */}
        <Field id="country" label="Country" required error={undefined}>
          <select id="country" value={values.country} onChange={(e) => set("country", e.target.value)}
            autoComplete="country-name" className="form-input cursor-pointer">
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
      </div>

      <div className="mt-8">
        <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} rightIcon={<ArrowRight size={16} />}>
          Continue to Payment
        </Button>
      </div>
    </form>
  );
}

export default ShippingForm;
