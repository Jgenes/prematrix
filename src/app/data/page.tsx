import type { Metadata } from "next";
import EnterpriseService from "@/components/EnterpriseServices";
import { services } from "@/components/EnterpriseServices/content";

export const metadata: Metadata = { title: "Data Protection & Compliance | PrimeMatrix Tanzania", description: services.data.intro };

export default function Page() { return <EnterpriseService route="data" />; }
