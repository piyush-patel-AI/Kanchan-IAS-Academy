"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { COURSE_OPTIONS } from "@/lib/site";
import { scrollToTarget } from "@/components/SmoothScroll";

interface EnquiryContextValue {
  selectedCourse: string;
  setSelectedCourse: (course: string) => void;
  scrollToEnquiry: (course?: string) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [selectedCourse, setSelectedCourse] = useState<string>(COURSE_OPTIONS[0]);

  const scrollToEnquiry = useCallback((course?: string) => {
    if (course) setSelectedCourse(course);
    const target = document.getElementById("enquire");
    if (!target) return;
    if (scrollToTarget(target)) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
  }, []);

  const value = useMemo(
    () => ({ selectedCourse, setSelectedCourse, scrollToEnquiry }),
    [selectedCourse, scrollToEnquiry],
  );

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
}

export function useEnquiry(): EnquiryContextValue {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return ctx;
}
