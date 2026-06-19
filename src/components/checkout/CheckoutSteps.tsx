// ============================================================
// SHOPNEXT — CheckoutSteps Component
// ============================================================

"use client";

import React from "react";
import { Check, Package, CreditCard, ClipboardList, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { CheckoutStep } from "@/types";

interface CheckoutStepsProps {
  currentStep: CheckoutStep;
}

const STEPS: { id: CheckoutStep; label: string; icon: React.ElementType; description: string }[] = [
  { id: "shipping", label: "Shipping", icon: Package, description: "Delivery address" },
  { id: "payment", label: "Payment", icon: CreditCard, description: "Payment details" },
  { id: "review", label: "Review", icon: ClipboardList, description: "Order summary" },
  { id: "confirmation", label: "Confirmed", icon: CheckCircle2, description: "Order placed!" },
];

const STEP_ORDER: CheckoutStep[] = ["shipping", "payment", "review", "confirmation"];

export function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  const currentIndex = STEP_ORDER.indexOf(currentStep);

  return (
    <nav aria-label="Checkout progress" className="w-full">
      <ol className="flex items-center" role="list">
        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isUpcoming = index > currentIndex;

          return (
            <li key={step.id} className="flex items-center flex-1 last:flex-none" aria-current={isCurrent ? "step" : undefined}>
              <div className="flex flex-col items-center">
                {/* Circle */}
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 shrink-0",
                    isCompleted && "bg-indigo-600 border-indigo-600 text-white",
                    isCurrent && "bg-white border-indigo-600 text-indigo-600 shadow-md shadow-indigo-100",
                    isUpcoming && "bg-white border-neutral-200 text-neutral-300"
                  )}
                  aria-hidden="true"
                >
                  {isCompleted ? (
                    <Check size={16} strokeWidth={3} />
                  ) : (
                    <step.icon size={16} />
                  )}
                </div>
                {/* Label */}
                <div className="mt-2 text-center hidden sm:block">
                  <p className={cn("text-xs font-semibold transition-colors", isCurrent ? "text-indigo-600" : isCompleted ? "text-neutral-700" : "text-neutral-400")}>
                    {step.label}
                  </p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">{step.description}</p>
                </div>
              </div>

              {/* Connector line */}
              {index < STEPS.length - 1 && (
                <div className={cn("flex-1 h-0.5 mx-2 transition-colors duration-300", index < currentIndex ? "bg-indigo-600" : "bg-neutral-200")} aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>

      {/* Mobile current step label */}
      <div className="mt-3 text-center sm:hidden">
        <p className="text-sm font-semibold text-indigo-600">
          Step {currentIndex + 1} of {STEPS.length}: {STEPS[currentIndex]?.label}
        </p>
      </div>
    </nav>
  );
}

export default CheckoutSteps;
