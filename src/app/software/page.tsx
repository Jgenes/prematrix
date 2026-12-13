import type { Metadata } from "next";
import EnterpriseService from "@/components/EnterpriseServices";
import { services } from "@/components/EnterpriseServices/content";

export const metadata: Metadata = { title: "Software Engineering & Digital Banking | PrimeMatrix Tanzania", description: services.software.intro };

export default function Page() { return <EnterpriseService route="software" />; }
