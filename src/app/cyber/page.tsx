import type { Metadata } from "next";
import EnterpriseService from "@/components/EnterpriseServices";
import { services } from "@/components/EnterpriseServices/content";

export const metadata: Metadata = { title: "Cybersecurity & Digital Forensics | PrimeMatrix Tanzania", description: services.cyber.intro };

export default function Page() { return <EnterpriseService route="cyber" />; }
