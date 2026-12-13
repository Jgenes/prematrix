"use client";
import BrandLockup from "@/components/BrandLockup";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <footer className="relative z-10 bg-white pt-16 dark:bg-gray-dark md:pt-20 lg:pt-24 font-sans antialiased border-t border-gray-100 dark:border-gray-800">
        <div className="container footer-intro">
          <div><span>LET’S BUILD WHAT’S NEXT</span><h2>Ready to move forward<br />with confidence?</h2></div>
          <Link href="/contact">Start a conversation <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            {/* Branding & Socials */}
            <div className="w-full px-4 md:w-1/2 lg:w-4/12 xl:w-4/12">
              <div className="mb-12 max-w-[360px] lg:mb-16">
                <div className="footer-brand"><BrandLockup /></div>
                <p className="mb-4 text-[13px] leading-relaxed text-body-color dark:text-body-color-dark">
                  PrimeMatrix Tanzania Company Limited delivers integrated ICT infrastructure, 
                  cybersecurity, data-protection compliance, fintech software, and mining 
                  technology for banks, mobile network operators, government, and enterprise.
                </p>
                <div className="text-[11px] font-medium text-body-color dark:text-body-color-dark space-y-1 mb-6">
                  <p><span className="font-bold text-black dark:text-white">BRELA Reg:</span> 193286410</p>
                  <p><span className="font-bold text-black dark:text-white">TRA TIN:</span> 193-286-410</p>
                  <p><span className="font-bold text-black dark:text-white">Incorporated:</span> 27 January 2026</p>
                </div>
                

              </div>
            </div>

            {/* Core Capability Pillars */}
            <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-3/12 xl:w-3/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-black dark:text-white">
                  Capability Pillars
                </h2>
                <ul className="space-y-3">
                  {[
                    { name: "Smart Agriculture IoT", href: "/agriculture" },
                    { name: "Mining Tech & Drones", href: "/mining" },
                    { name: "Infrastructure & Networks", href: "/engineering" },
                    { name: "Cybersecurity & Forensics", href: "/cyber" },
                    { name: "PDPA Compliance 2022", href: "/data" },
                    { name: "Software & Digital Banking", href: "/software" },
                    { name: "Platform & Managed SLAs", href: "/platform" },
                    { name: "Fintech Systems", href: "/fintech" },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-[12px] font-medium text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Quick Links & Corporate */}
            <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12 xl:w-2/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-black dark:text-white">
                  Corporate
                </h2>
                <ul className="space-y-3">
                  {[
                    { name: "About PrimeMatrix", href: "/about" },
                    { name: "Corporate Standing", href: "/about#corporate-standing" },
                    { name: "Training Academy", href: "/training" },
                    { name: "Research & Insights", href: "/insights" },
                    { name: "Contact & Support", href: "/contact" },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-[12px] font-medium text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Contact Details */}
            <div className="w-full px-4 md:w-1/2 lg:w-3/12 xl:w-3/12">
              <div className="mb-12 lg:mb-16">
                <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-black dark:text-white">
                  Head Office
                </h2>
                <div className="space-y-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-dark dark:text-white mb-1">Location</p>
                    <p className="text-[12px] text-body-color dark:text-body-color-dark leading-relaxed">
                      Morogoro Road, Kibamba Ward,<br />
                      Ubungo Municipal Council,<br />
                      P. O. Box 22678, Dar es Salaam, Tanzania
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-dark dark:text-white mb-1">Telephone</p>
                    <p className="text-[12px] text-body-color dark:text-body-color-dark">
                      <a href="tel:+255783700007" className="hover:text-primary transition-colors">+255 783 700 007</a><br />
                      <a href="tel:+255767159898" className="hover:text-primary transition-colors">+255 767 159 898</a>
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-dark dark:text-white mb-1">Email</p>
                    <p className="text-[12px] text-body-color dark:text-body-color-dark">
                      <a href="mailto:info@primematrix.co.tz" className="hover:text-primary transition-colors">info@primematrix.co.tz</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px w-full bg-gradient-to-r from-transparent via-[#D2D8E183] to-transparent dark:via-[#959CB183]"></div>
          
          <div className="py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-center sm:text-left text-[11px] font-medium tracking-wide text-body-color dark:text-white/80">
              © 2026 PrimeMatrix Tanzania Company Limited. All rights reserved. | TIN 193-286-410 | BRELA 193286410
            </p>
            <p className="text-center sm:text-right text-[11px] font-semibold text-primary tracking-widest uppercase">
              Secure. Compliant. Scalable.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;