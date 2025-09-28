"use client";

import Details from "@/app/components/Blog/Details";
import { useBlog } from "@/app/hooks/useBlog";
import { useParams } from "next/navigation";
import React from "react";

const BlogDetail = () => {
  const { blogId } = useParams();
  const { blogs } = useBlog();
  const blog = blogs.find((b) => b.id == blogId);

  return <>{blog && <Details formData={blog} />}</>;
};

export default BlogDetail;
