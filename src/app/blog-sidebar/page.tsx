import TagButton from "@/components/Blog/TagButton";
import Image from "next/image";
import Link from "next/link";

import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CCTV and the PDPA: capturing footage responsibly",
  description:
    "Security footage of identifiable people is personal data. A practical guide to signage, retention, access control and lawful sharing of CCTV recordings in Tanzania.",
};

const BlogSidebarPage = () => {
  return (
    <>
      <section className="overflow-hidden pt-[150px] pb-[120px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4 lg:w-8/12">
              <div>
                <h1 className="mb-8 text-3xl leading-tight font-bold text-black sm:text-4xl sm:leading-tight dark:text-white">
                  CCTV and the PDPA: capturing footage responsibly
                </h1>
                <div className="border-body-color/10 mb-10 flex flex-wrap items-center justify-between gap-4 border-b pb-4 dark:border-white/10">
                  <div className="flex flex-wrap items-center">
                    <div className="mr-10 mb-5 flex items-center">
                      <div className="mr-4">
                        <div className="bg-gray-light relative h-10 w-10 overflow-hidden rounded-full dark:bg-gray-dark">
                          <Image
                            src="/images/blog/author-team.jpg"
                            alt="PrimeMatrix Editorial Team"
                            fill
                          />
                        </div>
                      </div>
                      <div className="w-full">
                        <span className="text-body-color mb-1 text-base font-medium">
                          By <span>PrimeMatrix Editorial Team</span>
                        </span>
                      </div>
                    </div>
                    <div className="mb-5 flex items-center">
                      <p className="text-body-color mr-5 flex items-center text-base font-medium">
                        <span className="mr-3">
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 15 15"
                            className="fill-current"
                          >
                            <path d="M3.89531 8.67529H3.10666C2.96327 8.67529 2.86768 8.77089 2.86768 8.91428V9.67904C2.86768 9.82243 2.96327 9.91802 3.10666 9.91802H3.89531C4.03871 9.91802 4.1343 9.82243 4.1343 9.67904V8.91428C4.1343 8.77089 4.03871 8.67529 3.89531 8.67529Z" />
                            <path d="M6.429 8.67529H5.64035C5.49696 8.67529 5.40137 8.77089 5.40137 8.91428V9.67904C5.40137 9.82243 5.49696 9.91802 5.64035 9.91802H6.429C6.57239 9.91802 6.66799 9.82243 6.66799 9.67904V8.91428C6.66799 8.77089 6.57239 8.67529 6.429 8.67529Z" />
                            <path d="M8.93828 8.67529H8.14963C8.00624 8.67529 7.91064 8.77089 7.91064 8.91428V9.67904C7.91064 9.82243 8.00624 9.91802 8.14963 9.91802H8.93828C9.08167 9.91802 9.17727 9.82243 9.17727 9.67904V8.91428C9.17727 8.77089 9.08167 8.67529 8.93828 8.67529Z" />
                            <path d="M11.4715 8.67529H10.6828C10.5394 8.67529 10.4438 8.77089 10.4438 8.91428V9.67904C10.4438 9.82243 10.5394 9.91802 10.6828 9.91802H11.4715C11.6149 9.91802 11.7105 9.82243 11.7105 9.67904V8.91428C11.7105 8.77089 11.6149 8.67529 11.4715 8.67529Z" />
                            <path d="M3.89531 11.1606H3.10666C2.96327 11.1606 2.86768 11.2562 2.86768 11.3996V12.1644C2.86768 12.3078 2.96327 12.4034 3.10666 12.4034H3.89531C4.03871 12.4034 4.1343 12.4034 4.1343 12.1644V11.3996C4.1343 11.2562 4.03871 11.1606 3.89531 11.1606Z" />
                            <path d="M6.429 11.1606H5.64035C5.49696 11.1606 5.40137 11.2562 5.40137 11.3996V12.1644C5.40137 12.3078 5.49696 12.4034 5.64035 12.4034H6.429C6.57239 12.4034 6.66799 12.3078 6.66799 12.1644V11.3996C6.66799 11.2562 6.57239 11.1606 6.429 11.1606Z" />
                            <path d="M8.93828 11.1606H8.14963C8.00624 11.1606 7.91064 11.2562 7.91064 11.3996V12.1644C7.91064 12.3078 8.00624 12.4034 8.14963 12.4034H8.93828C9.08167 12.4034 9.17727 12.3078 9.17727 12.1644V11.3996C9.17727 11.2562 9.08167 11.1606 8.93828 11.1606Z" />
                            <path d="M11.4715 11.1606H10.6828C10.5394 11.1606 10.4438 11.2562 10.4438 11.3996V12.1644C10.4438 12.3078 10.5394 12.4034 10.6828 12.4034H11.4715C11.6149 12.4034 11.7105 12.3078 11.7105 12.1644V11.3996C11.7105 11.2562 11.6149 11.1606 11.4715 11.1606Z" />
                            <path d="M13.2637 3.3697H7.64754V2.58105C8.19721 2.43765 8.62738 1.91189 8.62738 1.31442C8.62738 0.597464 8.02992 0 7.28906 0C6.54821 0 5.95074 0.597464 5.95074 1.31442C5.95074 1.91189 6.35702 2.41376 6.93058 2.58105V3.3697H1.31442C0.597464 3.3697 0 3.96716 0 4.68412V13.2637C0 13.9807 0.597464 14.5781 1.31442 14.5781H13.2637C13.9807 14.5781 14.5781 13.9807 14.5781 13.2637V4.68412C14.5781 3.96716 13.9807 3.3697 13.2637 3.3697ZM6.6677 1.31442C6.6677 0.979841 6.93058 0.716957 7.28906 0.716957C7.62364 0.716957 7.91042 0.979841 7.91042 1.31442C7.91042 1.649 7.64754 1.91189 7.28906 1.91189C6.95448 1.91189 6.6677 1.6251 6.6677 1.31442ZM1.31442 4.08665H13.2637C13.5983 4.08665 13.8612 4.34954 13.8612 4.68412V6.45261H0.716957V4.68412C0.716957 4.34954 0.979841 4.08665 1.31442 4.08665ZM13.2637 13.8612H1.31442C0.979841 13.8612 0.716957 13.5983 0.716957 13.2637V7.16957H13.8612V13.2637C13.8612 13.5983 13.5983 13.8612 13.2637 13.8612Z" />
                          </svg>
                        </span>
                        2026
                      </p>
                    </div>
                  </div>
                  <div className="mb-5">
                    <TagButton text="Security" href="/blog" />
                  </div>
                </div>
                <div>
                  <p className="text-body-color mb-10 text-base leading-relaxed font-medium sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                    Cameras protect premises, people and evidence — but under
                    the Personal Data Protection Act, 2022, footage that can
                    identify a person is personal data. That means the same
                    principles that govern customer databases also govern your
                    surveillance estate: purpose, transparency, retention and
                    control.
                  </p>
                  <div className="mb-10 w-full overflow-hidden rounded-sm">
                    <div className="relative aspect-97/60 w-full sm:aspect-97/44">
                      <Image
                        src="/images/blog/blog-02.jpg"
                        alt="CCTV cameras at an industrial site entrance"
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                  </div>
                  <h3 className="font-xl mb-8 leading-tight font-bold text-black sm:text-2xl sm:leading-tight lg:text-xl lg:leading-tight xl:text-2xl xl:leading-tight dark:text-white">
                    Four practices that keep CCTV footage lawful
                  </h3>
                  <p className="text-body-color mb-8 text-base leading-relaxed font-medium sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                    Most organisations already capture footage responsibly in
                    spirit — the gaps are usually documentation and discipline.
                    Four practices close almost all of them:
                  </p>
                  <ul className="text-body-color mb-10 list-inside list-disc">
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">
                        Signage:
                      </strong>{" "}
                      place visible notices wherever recording happens, naming
                      the operator and a contact for enquiries.
                    </li>
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">
                        Defined retention:
                      </strong>{" "}
                      write down how long footage is kept (commonly 30–90
                      days), and configure recorders to enforce it
                      automatically.
                    </li>
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">
                        Controlled access:
                      </strong>{" "}
                      restrict live-view and export rights to named roles, with
                      each export logged and justified.
                    </li>
                    <li className="text-body-color mb-2 text-base font-medium sm:text-lg lg:text-base xl:text-lg">
                      <strong className="text-dark dark:text-white">
                        Purpose-bound sharing:
                      </strong>{" "}
                      release footage only to those entitled to it — police,
                      insurers, courts — and record every release.
                    </li>
                  </ul>
                  <div className="bg-primary/10 relative z-10 mb-10 overflow-hidden rounded-md p-8 md:p-9 lg:p-8 xl:p-9">
                    <p className="text-body-color text-center text-base font-medium italic">
                      If a camera&apos;s purpose, retention period and access
                      list cannot be written down in one page, the estate is
                      not ready for an inspection.
                    </p>
                  </div>
                  <h3 className="font-xl mb-8 leading-tight font-bold text-black sm:text-2xl sm:leading-tight lg:text-xl lg:leading-tight xl:text-2xl xl:leading-tight dark:text-white">
                    Getting the estate inspection-ready
                  </h3>
                  <p className="text-body-color mb-10 text-base leading-relaxed font-medium sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                    A sensible review takes a day: walk every camera location,
                    check the notice, confirm the recorder enforces the written
                    retention policy, and audit who can export footage. PrimeMatrix
                    designs CCTV and security-control-room systems with these
                    controls built in — see our{" "}
                    <a
                      href="/mining"
                      className="text-primary underline hover:opacity-80"
                    >
                      mining technology &amp; security services
                    </a>{" "}
                    or the{" "}
                    <a
                      href="/blog-details"
                      className="text-primary underline hover:opacity-80"
                    >
                      introduction to the PDPA
                    </a>{" "}
                    for the wider compliance picture.
                  </p>
                  <div className="items-center justify-between sm:flex">
                    <div className="mb-5">
                      <h4 className="text-body-color mb-3 text-sm font-medium">
                        Topics :
                      </h4>
                      <div className="flex items-center">
                        <TagButton text="CCTV" href="/mining" />
                        <TagButton text="PDPA" href="/blog" />
                        <TagButton text="Security" href="/cyber" />
                      </div>
                    </div>
                    <div className="mb-5">
                      <h5 className="text-body-color mb-3 text-sm font-medium sm:text-right">
                        Want an estate review?
                      </h5>
                      <div className="flex items-center sm:justify-end">
                        <a
                          href="/contact"
                          className="bg-primary hover:bg-primary-dark inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-white"
                        >
                          Request a Readiness Discussion
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full px-4 lg:w-4/12">
              <div className="shadow-three dark:bg-gray-dark mt-12 mb-10 rounded-xs bg-white p-8 lg:mt-0 dark:shadow-none">
                <h3 className="text-dark mb-4 text-lg font-semibold dark:text-white">
                  Related reading
                </h3>
                <ul className="text-body-color space-y-3 text-base font-medium">
                  <li>
                    <Link
                      href="/blog-details"
                      className="hover:text-primary inline-block"
                    >
                      Getting started with Tanzania&apos;s Personal Data
                      Protection Act
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/blog"
                      className="hover:text-primary inline-block"
                    >
                      A practical backup checklist for small institutions
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="shadow-three dark:bg-gray-dark mb-10 rounded-xs bg-white dark:shadow-none">
                <h3 className="border-body-color/10 border-b px-8 py-4 text-lg font-semibold text-black dark:border-white/10 dark:text-white">
                  Explore our services
                </h3>
                <ul className="px-8 py-6">
                  <li>
                    <a
                      href="/data"
                      className="text-body-color hover:text-primary mb-3 inline-block text-base font-medium"
                    >
                      Data Protection &amp; Compliance
                    </a>
                  </li>
                  <li>
                    <a
                      href="/cyber"
                      className="text-body-color hover:text-primary mb-3 inline-block text-base font-medium"
                    >
                      Cybersecurity &amp; Forensics
                    </a>
                  </li>
                  <li>
                    <a
                      href="/mining"
                      className="text-body-color hover:text-primary mb-3 inline-block text-base font-medium"
                    >
                      Mining Technology &amp; Security
                    </a>
                  </li>
                  <li>
                    <a
                      href="/engineering"
                      className="text-body-color hover:text-primary mb-3 inline-block text-base font-medium"
                    >
                      Infrastructure &amp; Networking
                    </a>
                  </li>
                  <li>
                    <a
                      href="/training"
                      className="text-body-color hover:text-primary mb-3 inline-block text-base font-medium"
                    >
                      Training Academy
                    </a>
                  </li>
                </ul>
              </div>
              <div className="shadow-three dark:bg-gray-dark mb-10 rounded-xs bg-white dark:shadow-none">
                <h3 className="border-body-color/10 border-b px-8 py-4 text-lg font-semibold text-black dark:border-white/10 dark:text-white">
                  Popular Topics
                </h3>
                <div className="flex flex-wrap px-8 py-6">
                  <TagButton text="PDPA" href="/blog" />
                  <TagButton text="Security" href="/cyber" />
                  <TagButton text="Compliance" href="/data" />
                  <TagButton text="Infrastructure" href="/engineering" />
                  <TagButton text="Training" href="/training" />
                </div>
              </div>

              <div className="bg-primary shadow-three relative z-10 mb-10 overflow-hidden rounded-xs px-7 py-9 text-center dark:shadow-none">
                <h3 className="mb-4 text-2xl font-bold text-white">
                  Request a readiness discussion
                </h3>
                <p className="mb-6 text-base leading-relaxed text-white/80">
                  A short conversation with our engineers to map where your
                  institution stands.
                </p>
                <a
                  href="/contact"
                  className="hover:bg-gray-dark inline-block rounded-full border border-white bg-white px-7 py-3 text-sm font-semibold text-primary transition"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogSidebarPage;
