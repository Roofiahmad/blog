import { LIST_CATEGORY } from "../constants";

export type FormField = {
  name: keyof Omit<BlogData, "date, id">;
  placeholder?: string;
  inputType: HTMLInputElement["type"];
};

export type FormStep = {
  title: string;
  fields: FormField[];
};

export type ListCategoryValue = (typeof LIST_CATEGORY)[number]["value"];

export type BlogData = {
  title: string;
  author: string;
  category: ListCategoryValue;
  summary: string;
  content: string;
  date: string;
  id: string;
};
