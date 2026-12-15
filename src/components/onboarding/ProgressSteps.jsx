import { Fragment } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const steps = [
  { id: 1, name: "Amount" },
  { id: 2, name: "Credit" },
  { id: 3, name: "Procedure" },
  { id: 4, name: "Details" },
];

// Connectors stretch to fill the row, so the four steps always fit the screen width (no sideways scroll on phones).
export default function ProgressSteps({ currentStep }) {
  return (
    <div className="w-full max-w-md mx-auto mb-6 sm:mb-8">
      <div className="flex items-start">
        {steps.map((step, index) => (
          <Fragment key={step.id}>
            <div className="flex flex-col items-center w-16 shrink-0">
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{
                  scale: currentStep >= step.id ? 1 : 0.8,
                  backgroundColor: currentStep >= step.id ? "hsl(var(--primary))" : "hsl(var(--muted))"
                }}
                className={cn(
                  "w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-all duration-300",
                  currentStep >= step.id
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {currentStep > step.id ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-semibold">{step.id}</span>
                )}
              </motion.div>
              <span className={cn(
                "mt-2 text-xs font-medium transition-colors",
                currentStep >= step.id ? "text-primary" : "text-muted-foreground"
              )}>
                {step.name}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={cn(
                "flex-1 h-0.5 mt-[18px] sm:mt-5 transition-colors duration-300",
                currentStep > step.id ? "bg-primary" : "bg-muted"
              )} />
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
