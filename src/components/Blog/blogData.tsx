import { Blog } from "@/types/blog";

const blogData: Blog[] = [
  {
    id: 1,
    title: "Getting started with Tanzania's Personal Data Protection Act",
    paragraph:
      "The PDPA 2022 introduced registration duties, data-controller obligations and enforcement powers. Here is a plain-language map of the law's main requirements and where most organisations should begin.",
    image: "/images/blog/blog-01.jpg",
    author: {
      name: "PrimeMatrix Editorial Team",
      image: "/images/blog/author-team.jpg",
      designation: "Data Protection & Compliance",
    },
    tags: ["Data Privacy"],
    publishDate: "2026",
  },
  {
    id: 2,
    title: "CCTV and the PDPA: capturing footage responsibly",
    paragraph:
      "Security cameras are everywhere — but footage of identifiable people is personal data. A practical look at signage, retention periods, access control and lawful sharing of CCTV recordings.",
    image: "/images/blog/blog-02.jpg",
    author: {
      name: "PrimeMatrix Editorial Team",
      image: "/images/blog/author-team.jpg",
      designation: "Security Operations",
    },
    tags: ["Security"],
    publishDate: "2026",
  },
  {
    id: 3,
    title: "A practical backup checklist for small institutions",
    paragraph:
      "Ransomware, power events and human error remain the everyday threats. Seven questions that tell you within an hour whether your backups would actually survive a bad week.",
    image: "/images/blog/blog-03.jpg",
    author: {
      name: "PrimeMatrix Editorial Team",
      image: "/images/blog/author-team.jpg",
      designation: "Infrastructure & Networking",
    },
    tags: ["Infrastructure"],
    publishDate: "2026",
  },
];
export default blogData;
