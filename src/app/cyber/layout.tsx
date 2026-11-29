import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cybersecurity & Forensics | SOC, Pen Testing & Incident Response",
  description: "24/7 SOC and MDR, penetration testing, threat hunting, digital forensics with chain of custody, IAM/PAM and rapid incident response.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
