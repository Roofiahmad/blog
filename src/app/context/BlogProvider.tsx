"use client";

import React, {
  useState,
  useCallback,
  useMemo,
  ReactNode,
  useEffect,
} from "react";
import { BlogContext, BlogState } from "./BlogContext";
import type { BlogData } from "../types";

type BlogProviderProps = {
  children: ReactNode;
};

export const BlogProvider: React.FC<BlogProviderProps> = ({ children }) => {
  const [blogs, setBlogs] = useState<BlogData[]>([]);

  const insertBlog = useCallback((blog: BlogData) => {
    setBlogs((prevState) => {
      localStorage.setItem("blog", JSON.stringify([...prevState, blog]));
      return [...prevState, blog];
    });
  }, []);

  useEffect(() => {
    const storedBlog = JSON.parse(localStorage?.getItem("blog") || "[]");
    setBlogs(storedBlog);
  }, []);

  const contextValue: BlogState = useMemo(
    () => ({
      blogs,
      insertBlog,
    }),
    [blogs, insertBlog]
  );

  return (
    <BlogContext.Provider value={contextValue}>{children}</BlogContext.Provider>
  );
};
