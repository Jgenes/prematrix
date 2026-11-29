import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Platform & Managed Services | Monitoring, Patching & SLAs",
  description: "Hosting administration, version control, security patching, access control and SLA-backed managed services for ICT estates.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
