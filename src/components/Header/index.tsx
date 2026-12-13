"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [submenu, setSubmenu] = useState<number | null>(null);
  const pathname = usePathname();
  useEffect(() => { setOpen(false); setSubmenu(null); }, [pathname]);

  return <header className="site-header">
    <div className="site-header-inner">
      <Link href="/" className="site-logo" aria-label="PrimeMatrix home"><Image src="/images/logo/logo.png" alt="PrimeMatrix Tanzania" width={145} height={42} priority /></Link>
      <nav id="main-navigation" className={`site-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
        <ul>{menuData.map((item, index) => <li className="site-nav-item" key={item.id}>
          {item.path ? <Link className={pathname === item.path ? "active" : ""} href={item.path} onClick={() => setOpen(false)}>{item.title}</Link> : <>
            <button type="button" aria-expanded={submenu === index} onClick={() => setSubmenu(submenu === index ? null : index)}>{item.title}<span aria-hidden="true">⌄</span></button>
            <div className={`site-submenu ${submenu === index ? "is-open" : ""}`}>{item.submenu?.map(child => <Link href={child.path || "#"} key={child.id} onClick={() => { setOpen(false); setSubmenu(null); }}>{child.title}<span aria-hidden="true">↗</span></Link>)}</div>
          </>}
        </li>)}</ul>
        <Link href="/contact" className="site-nav-mobile-cta" onClick={() => setOpen(false)}>Start a conversation ↗</Link>
      </nav>
      <div className="site-header-actions"><ThemeToggler /><Link href="/contact" className="site-header-cta">Let’s talk <span aria-hidden="true">↗</span></Link><button type="button" className="site-menu-toggle" aria-controls="main-navigation" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}><span></span><span></span></button></div>
    </div>
  </header>;
}
