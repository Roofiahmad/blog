import { createContext } from "react";
import type { BlogData } from "../types";

export type BlogState = {
  blogs: BlogData[];
  insertBlog: (blog: BlogData) => void;
};

export const BlogContext = createContext<BlogState | null>(null);
