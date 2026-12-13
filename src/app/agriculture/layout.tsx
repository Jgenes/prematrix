import type { ReactNode } from "react";
import "./agriculture.css";
import InnerShell from "@/components/InnerPage/Shell";

export default function Layout({ children }: { children: ReactNode }) {
  return <InnerShell route="agriculture" type="industry">{children}</InnerShell>;
}
