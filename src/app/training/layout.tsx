import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Training Academy | Cybersecurity, Privacy & Cloud Training",
  description: "Executive, technical and staff training in cybersecurity, data privacy compliance and cloud engineering, plus actionable research.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
