import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software & Digital Banking | Core Banking & API Integration",
  description: "Core banking integration, API gateways, mobile money and bank-to-wallet integrations, agent-banking POS connectivity, ERP and custom development.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
