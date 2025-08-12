// hooks/useOnboardingGuard.ts
"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

export default function useOnboardingGuard(requiredStep: number) {
  const step = useSelector((state: any) => state.onboarding.currentStep);
  const router = useRouter();

  useEffect(() => {
    if (step < requiredStep) {
      router.replace("/services/selling/component/complete_profile");
    }
  }, [step, requiredStep, router]);

  return step;
}
