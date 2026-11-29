import MDNote from "@/components/About/MDNote";
import WhyUs from "@/components/About/WhyUs";
import Brands from "@/components/Brands";
import ScrollUp from "@/components/Common/ScrollUp";
import CtaBand from "@/components/Home/CtaBand";
import DeliveryInFocus from "@/components/Home/DeliveryInFocus";
import Flagship from "@/components/Home/Flagship";
import MethodDiagram from "@/components/Home/MethodDiagram";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PrimeMatrix Tanzania | Engineering Secure Digital Systems",
  description:
    "Integrated ICT infrastructure, cybersecurity, data-protection compliance, fintech software, project delivery and mining technology for banks, MNOs, government, and enterprise.",
};

export default function Home() {
  return (
    <>
      <ScrollUp />
      <Hero />
      <Brands />
      <Flagship />
      <Features />
      <MethodDiagram />
      <WhyUs />
      <DeliveryInFocus />
      <MDNote />
      <CtaBand />
    </>
  );
}
