import type { ReactNode } from "react";
import { buildGuideMetadata } from "@/lib/seo";

export const metadata = buildGuideMetadata({
  title: "Irrigation & Civil Engineering MCQs Quiz",
  description:
    "Test your irrigation engineering, canal cross-section, surveying level book, and earthwork estimation concepts with instant explanations.",
  path: "/mcqs",
  keywords: [
    "irrigation engineering mcqs",
    "civil engineering survey mcqs",
    "canal cross section quiz",
    "level book arithmetic check",
  ],
});

export default function McqsLayout({ children }: { children: ReactNode }) {
  return children;
}
