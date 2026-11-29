import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mining Technology & Security | Drones, CCTV & Power",
  description: "Underground inspection drones, surface UAV surveys, site CCTV, rugged networks, solar-hybrid power and Tanzanian manpower for mining operations.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
