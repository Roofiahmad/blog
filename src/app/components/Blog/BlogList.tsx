"use client";
import React from "react";
import { useBlog } from "@/app/hooks/useBlog";
import dynamic from "next/dynamic";

const Card = dynamic(() => import("./Card"));
const NoBlogFound = dynamic(() => import("./NoBlogFound"));

const BlogList = () => {
  const { blogs } = useBlog();

  return (
    <>
      {blogs.length != 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2">
          {blogs.map((b, index) => (
            <Card blog={b} key={index} />
          ))}
        </div>
      ) : (
        <NoBlogFound />
      )}
    </>
  );
};

export default BlogList;
