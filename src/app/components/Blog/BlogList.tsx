"use client";
import React from "react";
import { useBlog } from "@/app/hooks/useBlog";
import Card from "./Card";
import Link from "next/link";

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
        <div className="text-center py-16 px-4 bg-white border border-gray-200 rounded-xl shadow-lg">
          <h2 className="text-2xl font-semibold text-gray-700 mb-3">
            No Blog Posts Found 😞
          </h2>
          <p className="text-gray-500 mb-6">
            It looks like you haven&apos;t created any blogs yet. Be the first!
          </p>

          <Link
            href="/create"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500"
          >
            + Create Your First Blog
          </Link>
        </div>
      )}
    </>
  );
};

export default BlogList;
