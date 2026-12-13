import type { Metadata } from "next";
import EnterpriseService from "@/components/EnterpriseServices";
import { services } from "@/components/EnterpriseServices/content";

export const metadata: Metadata = { title: "Platform & Managed Services | PrimeMatrix Tanzania", description: services.platform.intro };

export default function Page() { return <EnterpriseService route="platform" />; }
