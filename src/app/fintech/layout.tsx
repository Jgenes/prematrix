import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fintech Systems | Mobile Money, Wallets & Agent Banking",
  description: "Mobile money and bank-to-wallet integrations, agent-banking connectivity and regulator-aware fintech delivery for banks and MNOs.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
