// ============================================================
// SHOPNEXT — PaymentForm Component
// ============================================================

"use client";

import React, { useState } from "react";
import { CreditCard, Lock, ArrowLeft, ArrowRight, Shield } from "lucide-react";
import { cn, formatCardNumber, formatExpiryDate, getCardType } from "@/lib/utils";
import { PaymentInfo } from "@/types";
import { Button } from "@/components/ui/Button";

interface PaymentFormProps {
  onSubmit: (data: PaymentInfo) => void;
  onBack: () => void;
}

export function PaymentForm({ onSubmit, onBack }: PaymentFormProps) {
  const [values, setValues] = useState<PaymentInfo>({ cardNumber: "", cardHolder: "", expiryDate: "", cvv: "", saveCard: false });
  const [errors, setErrors] = useState<Partial<Record<keyof PaymentInfo, string>>>({});
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const set = (field: keyof PaymentInfo, value: string | boolean) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof PaymentInfo, string>> = {};
    if (!values.cardNumber || values.cardNumber.replace(/\s/g, "").length < 16) e.cardNumber = "Valid 16-digit card number required";
    if (!values.cardHolder.trim()) e.cardHolder = "Cardholder name is required";
    if (!values.expiryDate || values.expiryDate.length < 5) e.expiryDate = "Valid expiry date required";
    if (!values.cvv || values.cvv.length < 3) e.cvv = "Valid CVV required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    onSubmit(values);
  };

  const cardType = getCardType(values.cardNumber);
  const inputClass = (field: keyof PaymentInfo) =>
    cn("form-input", errors[field] && "border-red-400 focus:ring-red-400", focused === field && "ring-2 ring-indigo-500 border-transparent");

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Payment information form">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
          <CreditCard size={16} className="text-indigo-600" aria-hidden="true" />
        </div>
        <h2 className="text-lg font-bold text-neutral-900">Payment Information</h2>
      </div>

      {/* Security Badge */}
      <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3 mb-6">
        <Shield size={16} className="text-emerald-600 shrink-0" aria-hidden="true" />
        <p className="text-xs text-emerald-700 font-medium">Your payment information is encrypted with 256-bit SSL security</p>
      </div>

      {/* Visual Card Preview */}
      <div
        className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 p-6 mb-6 overflow-hidden shadow-xl shadow-indigo-200"
        aria-label="Card preview"
        aria-hidden="true"
      >
        {/* Decorative circles */}
        <div className="absolute -top-8 -right-8 w-36 h-36 rounded-full bg-white/10" />
        <div className="absolute -bottom-12 -left-8 w-48 h-48 rounded-full bg-white/5" />

        <div className="relative z-10 h-full flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div className="w-10 h-7 bg-amber-400 rounded-md opacity-90" />
            <span className="text-white/70 text-sm font-medium">{cardType}</span>
          </div>
          <div>
            <p className="text-white text-xl font-mono tracking-widest mb-2">
              {values.cardNumber
                ? values.cardNumber.padEnd(19, " ").replace(/(.{4})/g, "$1 ").trim()
                : "•••• •••• •••• ••••"}
            </p>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/50 text-[10px] uppercase tracking-wider">Card Holder</p>
                <p className="text-white text-sm font-medium">{values.cardHolder || "YOUR NAME"}</p>
              </div>
              <div className="text-right">
                <p className="text-white/50 text-[10px] uppercase tracking-wider">Expires</p>
                <p className="text-white text-sm font-medium">{values.expiryDate || "MM/YY"}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {/* Card Number */}
        <div>
          <label htmlFor="cardNumber" className="form-label">
            Card Number <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <div className="relative">
            <input
              id="cardNumber" type="text" inputMode="numeric"
              value={values.cardNumber}
              onChange={(e) => set("cardNumber", formatCardNumber(e.target.value))}
              onFocus={() => setFocused("cardNumber")} onBlur={() => setFocused(null)}
              placeholder="1234 5678 9012 3456" maxLength={19}
              autoComplete="cc-number" aria-required="true"
              aria-invalid={!!errors.cardNumber} aria-describedby={errors.cardNumber ? "cardNumber-error" : undefined}
              className={cn(inputClass("cardNumber"), "pr-12 font-mono tracking-wider")}
            />
            <CreditCard size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true" />
          </div>
          {errors.cardNumber && <p id="cardNumber-error" className="form-error" role="alert">{errors.cardNumber}</p>}
        </div>

        {/* Cardholder */}
        <div>
          <label htmlFor="cardHolder" className="form-label">
            Cardholder Name <span aria-hidden="true" className="text-red-500">*</span>
          </label>
          <input
            id="cardHolder" type="text"
            value={values.cardHolder}
            onChange={(e) => set("cardHolder", e.target.value.toUpperCase())}
            onFocus={() => setFocused("cardHolder")} onBlur={() => setFocused(null)}
            placeholder="JOHN DOE" autoComplete="cc-name" aria-required="true"
            aria-invalid={!!errors.cardHolder} aria-describedby={errors.cardHolder ? "cardHolder-error" : undefined}
            className={cn(inputClass("cardHolder"), "uppercase tracking-wider")}
          />
          {errors.cardHolder && <p id="cardHolder-error" className="form-error" role="alert">{errors.cardHolder}</p>}
        </div>

        {/* Expiry + CVV */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="expiryDate" className="form-label">
              Expiry Date <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="expiryDate" type="text" inputMode="numeric"
              value={values.expiryDate}
              onChange={(e) => set("expiryDate", formatExpiryDate(e.target.value))}
              onFocus={() => setFocused("expiryDate")} onBlur={() => setFocused(null)}
              placeholder="MM/YY" maxLength={5} autoComplete="cc-exp" aria-required="true"
              aria-invalid={!!errors.expiryDate} aria-describedby={errors.expiryDate ? "expiryDate-error" : undefined}
              className={cn(inputClass("expiryDate"), "font-mono")}
            />
            {errors.expiryDate && <p id="expiryDate-error" className="form-error" role="alert">{errors.expiryDate}</p>}
          </div>
          <div>
            <label htmlFor="cvv" className="form-label">
              CVV <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id="cvv" type="password" inputMode="numeric"
                value={values.cvv}
                onChange={(e) => set("cvv", e.target.value.replace(/\D/g, "").slice(0, 4))}
                onFocus={() => setFocused("cvv")} onBlur={() => setFocused(null)}
                placeholder="•••" maxLength={4} autoComplete="cc-csc" aria-required="true"
                aria-invalid={!!errors.cvv} aria-describedby={errors.cvv ? "cvv-error" : "cvv-hint"}
                className={cn(inputClass("cvv"), "font-mono pr-10")}
              />
              <Lock size={14} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400" aria-hidden="true" />
            </div>
            <p id="cvv-hint" className="text-xs text-neutral-400 mt-1">3-4 digits on back of card</p>
            {errors.cvv && <p id="cvv-error" className="form-error" role="alert">{errors.cvv}</p>}
          </div>
        </div>

        {/* Save Card */}
        <label className="flex items-center gap-3 cursor-pointer group">
          <input
            type="checkbox" checked={values.saveCard}
            onChange={(e) => set("saveCard", e.target.checked)}
            className="w-4 h-4 rounded text-indigo-600 border-neutral-300 focus:ring-indigo-500"
            aria-describedby="save-card-desc"
          />
          <span className="text-sm text-neutral-700 group-hover:text-neutral-900 transition-colors" id="save-card-desc">
            Save card for future purchases
          </span>
        </label>
      </div>

      <div className="flex gap-3 mt-8">
        <Button type="button" variant="secondary" size="lg" onClick={onBack} leftIcon={<ArrowLeft size={16} />}>
          Back
        </Button>
        <Button type="submit" variant="primary" size="lg" fullWidth loading={loading} rightIcon={<ArrowRight size={16} />}>
          Review Order
        </Button>
      </div>
    </form>
  );
}

export default PaymentForm;
