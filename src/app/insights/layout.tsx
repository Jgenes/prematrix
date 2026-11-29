import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Research & Insights | PrimeMatrix Knowledge Hub",
  description: "PDPA explainers, compliance checklists and practical research for banks, MNOs, government and enterprise in Tanzania.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
