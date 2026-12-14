import { useState } from "react";
import { Check, ChevronRight } from "lucide-react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const DEFAULT_STEPS = [
  {
    id: 1,
    value: "personal",
    title: "User Details",
    description: "User data",
    content:
      "User Details Step: Please provide your first name, last name, and contact details.",
  },
  {
    id: 2,
    value: "workspace",
    title: "Workspace",
    description: "Workspace setup",
    content:
      "Workspace Step: Configure your organization settings and team workspace directories.",
  },
  {
    id: 3,
    value: "network",
    title: "Network",
    description: "Network setup",
    content:
      "Network Step: Setup access rules, database credentials, and network configuration.",
  },
];

const STEP_EASE = [0.16, 1, 0.3, 1];

export default function Stepper02({
  steps = DEFAULT_STEPS,
  activeStep,
  onStepChange,
  maxReachableStep,
  onNext,
  onBack,
  onReset,
  onSubmit,
  renderStep,
  isComplete = false,
  completeContent = null,
  nextLabel = "Continue",
  submitLabel = "Prepare report",
  backLabel = "Back",
  resetLabel = "Reset",
  embedded = false,
  className,
  headerClassName,
  bodyClassName,
  footerClassName,
}) {
  const [internalIdx, setInternalIdx] = useState(0);
  const isControlled = typeof activeStep === "number";
  const activeIdx = isControlled ? activeStep : internalIdx;
  const highestAllowed =
    typeof maxReachableStep === "number" ? maxReachableStep : steps.length - 1;
  const isLastStep = activeIdx === steps.length - 1;

  const goToStep = (index) => {
    if (index < 0 || index >= steps.length) return;
    if (onStepChange) {
      onStepChange(index);
    } else {
      setInternalIdx(index);
    }
  };

  const handleNext = () => {
    if (onNext) {
      onNext();
      return;
    }
    if (activeIdx < steps.length - 1) {
      goToStep(activeIdx + 1);
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
      return;
    }
    if (activeIdx > 0) {
      goToStep(activeIdx - 1);
    }
  };

  const handleReset = () => {
    if (onReset) {
      onReset();
      return;
    }
    goToStep(0);
  };

  const currentStep = steps[activeIdx] || steps[0];

  const innerContent = (
    <MotionConfig reducedMotion="user">
      <div className={cn("flex flex-col", className)}>
        {/* Stepper Header */}
        <nav
          aria-label="Form progress"
          className={cn(
            "stepper-header-bar border-b border-[#d9dcde] bg-[#f7f7f5] px-5 py-3.5 sm:px-8 sm:py-5",
            headerClassName,
          )}
        >
          <ol className="grid w-full grid-cols-3 gap-2 sm:flex sm:items-center sm:justify-between sm:gap-2">
            {steps.map((step, index) => {
              const isActive = !isComplete && activeIdx === index;
              const isPast = isComplete || activeIdx > index;
              const canJump =
                !isComplete && (index <= highestAllowed || index < activeIdx);

              return (
                <li
                  key={step.value}
                  className="flex min-w-0 items-center sm:flex-1 sm:gap-2.5 sm:last:flex-none"
                >
                  <button
                    type="button"
                    disabled={!canJump}
                    onClick={() => canJump && goToStep(index)}
                    aria-current={isActive ? "step" : undefined}
                    className={cn(
                      "group flex min-h-[44px] w-full flex-col items-center justify-center gap-1.5 rounded-lg px-1.5 py-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#23272c] sm:w-auto sm:flex-row sm:justify-start sm:gap-3 sm:px-2 sm:text-left",
                      index === 0 && "sm:pl-0",
                      canJump
                        ? "cursor-pointer hover:bg-[#eceeea]/80"
                        : "cursor-default opacity-85",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-bold tabular-nums transition-colors duration-200 sm:size-9 sm:text-sm",
                        isPast
                          ? "bg-[#23272c] text-white"
                          : isActive
                            ? "bg-[#c4241d] text-white"
                            : "border border-[#c7cccf] bg-[#edf0f0] text-[#464c52]",
                      )}
                    >
                      {isPast ? (
                        <Check className="size-3.5 sm:size-4" strokeWidth={2.5} aria-hidden="true" />
                      ) : (
                        step.id
                      )}
                    </span>
                    <span className="flex min-w-0 flex-col">
                      <span
                        className={cn(
                          "truncate text-xs font-semibold leading-tight transition-colors sm:text-sm",
                          isActive || isPast
                            ? "text-[#23272c]"
                            : "text-[#555d64]",
                        )}
                      >
                        {step.shortTitle ? (
                          <>
                            <span className="sm:hidden">{step.shortTitle}</span>
                            <span className="hidden sm:inline">{step.title}</span>
                          </>
                        ) : (
                          step.title
                        )}
                      </span>
                      {step.description && (
                        <span className="hidden truncate text-xs font-normal leading-snug text-[#5c6168] sm:block">
                          {step.description}
                        </span>
                      )}
                    </span>
                  </button>

                  {index < steps.length - 1 && (
                    <ChevronRight
                      className="mx-auto hidden size-4 shrink-0 text-[#8d959a] sm:block"
                      aria-hidden="true"
                    />
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Stepper Content Area */}
        <div className={cn("px-5 py-6 sm:px-8 sm:py-8", bodyClassName)}>
          <AnimatePresence mode="wait" initial={false}>
            {isComplete && completeContent ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: STEP_EASE }}
              >
                {completeContent}
              </motion.div>
            ) : (
              <motion.div
                key={currentStep.value || activeIdx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: STEP_EASE }}
              >
                {renderStep ? (
                  renderStep(currentStep, activeIdx)
                ) : (
                  <div className="mx-auto max-w-md space-y-3 py-6 text-center">
                    <h3 className="text-lg font-semibold text-[#23272c]">
                      {currentStep.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#5c6168]">
                      {currentStep.content}
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stepper Footer */}
        {!isComplete && (
          <div
            className={cn(
              "flex items-center justify-between gap-3 border-t border-[#d9dcde] px-5 py-5 sm:px-8",
              footerClassName,
            )}
          >
            <Button
              type="button"
              variant="outline"
              className="min-h-[44px] rounded-full border-[#23272c]/35 bg-transparent px-4 text-sm font-semibold text-[#23272c] shadow-none hover:border-[#23272c] hover:bg-[#edf0f0] disabled:border-[#d2d6d8] disabled:bg-[#f6f6f4] disabled:text-[#686f76] disabled:opacity-100 sm:px-5"
              onClick={handleBack}
              disabled={activeIdx === 0}
            >
              {backLabel}
            </Button>

            <div className="ml-auto flex items-center gap-3">
              <span className="hidden text-xs font-medium tabular-nums text-[#5c6168] sm:inline">
                Step {activeIdx + 1} of {steps.length}
              </span>
              {isLastStep ? (
                onSubmit ? (
                  <Button
                    key="step-submit"
                    type="button"
                    onClick={onSubmit}
                    className="min-h-[46px] rounded-full bg-[#c4241d] px-5 text-[15px] font-semibold text-white shadow-none hover:bg-[#a91c17] sm:px-6"
                  >
                    {submitLabel}
                  </Button>
                ) : (
                  <Button
                    key="step-reset"
                    type="button"
                    variant="outline"
                    className="min-h-[44px] rounded-full border-[#23272c] px-5 text-sm font-semibold text-[#23272c] shadow-none hover:bg-[#23272c] hover:text-white"
                    onClick={handleReset}
                  >
                    {resetLabel}
                  </Button>
                )
              ) : (
                <Button
                  key="step-next"
                  type="button"
                  onClick={handleNext}
                  className="min-h-[46px] rounded-full bg-[#c4241d] px-6 text-[15px] font-semibold text-white shadow-none hover:bg-[#a91c17]"
                >
                  {nextLabel}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );

  if (embedded) {
    return innerContent;
  }

  return (
    <section className="w-full py-6 sm:py-10">
      <div className="mx-auto w-full max-w-4xl px-4">
        <Card className="overflow-hidden border border-[#d2d6d8] bg-[#fffdfa] py-0 shadow-none">
          <CardContent className="p-0">{innerContent}</CardContent>
        </Card>
      </div>
    </section>
  );
}
