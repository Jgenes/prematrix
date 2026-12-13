import type { Metadata } from "next";
import ContactPage from "./ContactPage";
import "./contact.css";

export const metadata: Metadata = { title: "Contact & Support | PrimeMatrix Tanzania", description: "Discuss technology projects, professional services and institutional enquiries with PrimeMatrix Tanzania." };
export default function Page() { return <ContactPage />; }
