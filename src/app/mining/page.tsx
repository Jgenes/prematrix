import type { Metadata } from "next";
import EnterpriseService from "@/components/EnterpriseServices";
import { services } from "@/components/EnterpriseServices/content";

export const metadata: Metadata = { title: "Mining Technology & Security | PrimeMatrix Tanzania", description: services.mining.intro };

export default function Page() { return <EnterpriseService route="mining" />; }
