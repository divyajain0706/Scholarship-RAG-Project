
import type { Scheme } from "@/components/schemes/scheme-card";

export const demoSchemes: Scheme[] = [
  {
    id: "national-scholarship-demo",
    name: "National Scholarship Scheme",
    description:
      "A sample scholarship record for demonstrating how students can explore educational financial assistance through the navigator.",
    provider: "Demo Government Provider",
    category: "Merit-Based",
    award: "Demo award amount",
    eligibility:
      "Illustrative eligibility criteria; verify the official scheme rules.",
    deadline: "Not verified",
    tags: ["Merit", "Higher Education", "Demo"],
  },
  {
    id: "post-matric-demo",
    name: "Post-Matric Scholarship",
    description:
      "A sample post-matric scholarship entry for students pursuing education beyond secondary school.",
    provider: "Demo Scholarship Provider",
    category: "Category-Based",
    award: "Depends on the actual scheme",
    eligibility:
      "Illustrative criteria only. Actual requirements depend on the official scheme.",
    deadline: "Not verified",
    tags: ["Post-Matric", "College Students", "Demo"],
  },
  {
    id: "financial-aid-demo",
    name: "Higher Education Financial Assistance",
    description:
      "A sample record showing how need-based financial assistance can be presented to college students.",
    provider: "Demo Education Provider",
    category: "Need-Based",
    award: "To be confirmed",
    eligibility:
      "Illustrative financial-need criteria; official requirements are not connected yet.",
    deadline: "Not verified",
    tags: ["Financial Need", "Undergraduate", "Demo"],
  },
  {
    id: "research-support-demo",
    name: "Student Research Support",
    description:
      "A sample entry for demonstrating research grants and educational support opportunities.",
    provider: "Demo Research Provider",
    category: "Research",
    award: "To be confirmed",
    eligibility:
      "Illustrative criteria for students interested in academic research.",
    deadline: "Not verified",
    tags: ["Research", "Innovation", "Demo"],
  },
  {
    id: "technical-education-demo",
    name: "Technical Education Scholarship",
    description:
      "A sample scholarship record designed to demonstrate assistance for students pursuing technical education.",
    provider: "Demo Technical Education Provider",
    category: "Technical Education",
    award: "To be confirmed",
    eligibility:
      "Illustrative criteria for students in technical courses; verify actual requirements.",
    deadline: "Not verified",
    tags: ["Engineering", "Diploma", "Degree", "Demo"],
  },
  {
    id: "girls-education-demo",
    name: "Girls' Higher Education Support",
    description:
      "A sample entry showing how education-support opportunities can be organized for discovery.",
    provider: "Demo Education Provider",
    category: "Special Support",
    award: "To be confirmed",
    eligibility:
      "Illustrative information only; this is not a verified government scheme.",
    deadline: "Not verified",
    tags: ["Higher Education", "Demo"],
  },
];

export const schemeCategories = [
  "All",
  ...new Set(demoSchemes.map((scheme) => scheme.category)),
];
