import type { ReactNode } from "react";
import InnerShell from "@/components/InnerPage/Shell";
export default function Layout({ children }: { children: ReactNode }) {
  return <InnerShell route="blog-details" type="editorial">{children}</InnerShell>;
}
