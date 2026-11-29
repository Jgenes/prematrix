import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About PrimeMatrix | Corporate Profile & Standing",
  description: "PrimeMatrix Tanzania Company Limited — incorporated, licensed ICT company: mission, vision, core values, corporate standing and licences.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
