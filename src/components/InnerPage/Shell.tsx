import type { ReactNode } from "react";
import Related from "./Related";
import "./inner.css";

export default function InnerShell({children, route, type}:{children:ReactNode;route:string;type:string}) {
 return <div className={`inner-shell inner-${type} inner-route-${route}`}>{children}<Related route={route}/></div>;
}
