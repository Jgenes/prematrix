import type { Metadata } from "next";
import EnterpriseService from "@/components/EnterpriseServices";
import { services } from "@/components/EnterpriseServices/content";

export const metadata: Metadata = { title: "Fintech Systems | PrimeMatrix Tanzania", description: services.fintech.intro };

export default function Page() { return <EnterpriseService route="fintech" />; }
