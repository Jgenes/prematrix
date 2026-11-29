import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Infrastructure & Networking | Data Centres, LAN/WAN & Cloud",
  description: "Tier II/III data centres, structured cabling, LAN/WAN/SD-WAN, enterprise Wi-Fi, servers, storage, cloud landing zones and 3-2-1 backup.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
