import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Data Protection & PDPA Compliance | Seven-Phase Programme",
  description: "Seven-phase PDPA 2022 compliance programme: assessment, gap analysis, policies, PDPC registration, rollout, training and annual assurance.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
