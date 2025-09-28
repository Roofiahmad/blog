import type { FormStep } from "../types";

export const LIST_CATEGORY = [
  {
    label: "Tech",
    value: "tech",
  },
  {
    label: "Lifestyle",
    value: "lifestyle",
  },
  {
    label: "Business",
    value: "business",
  },
] as const;

export const FORM_STEPS: FormStep[] = [
  {
    title: "Blog title and author",
    fields: [
      { name: "title", placeholder: "Blog title..", inputType: "text" },
      { name: "author", placeholder: "Author name...", inputType: "text" },
    ],
  },
  {
    title: "Blog summary and category",
    fields: [
      {
        name: "category",
        placeholder: "Select category",
        inputType: "dropdown",
      },
      { name: "summary", placeholder: "Blog summary", inputType: "text" },
    ],
  },
  {
    title: "Blog content",
    fields: [
      {
        name: "content",
        placeholder: "Blog content...",
        inputType: "textarea",
      },
    ],
  },
  {
    title: "Review and Submit",
    fields: [],
  },
];
