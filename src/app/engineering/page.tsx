import type { Metadata } from "next";
import EnterpriseService from "@/components/EnterpriseServices";
import { services } from "@/components/EnterpriseServices/content";

export const metadata: Metadata = { title: "Engineering & Infrastructure | PrimeMatrix Tanzania", description: services.engineering.intro };

export default function Page() { return <EnterpriseService route="engineering" />; }
