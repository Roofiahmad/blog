import React from "react";
import type { BlogData } from "../../types";

const Details = ({ formData }: { formData: BlogData }) => {
  const { title, author, content, summary, category, date } = formData;

  return (
    <article className="max-w-4xl mx-auto py-12 px-4 lg:px-8 bg-white ">
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
          {title}
        </h1>
        <div className="flex justify-between items-center">
          <p className="text-sm text-gray-500 mt-2">
            <span>Published: {new Date(date || "").toLocaleString()} | </span>
            <span>Author: {author}</span>
          </p>
          <span
            className={`text-xs font-semibold text-indigo-600 uppercase tracking-wide bg-indigo-100 px-2 py-1 rounded`}
          >
            {category}
          </span>
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-3xl font-bold text-gray-900 leading-tight">
          Summary
        </h2>
        <div className="prose max-w-none prose-lg prose-blue">
          <p>{summary}</p>
        </div>
      </div>

      <div className="mt-4">
        <h2 className="text-3xl font-bold text-gray-900 leading-tight">
          Content
        </h2>
        <div className="prose max-w-none prose-lg prose-blue">
          <p>{content}</p>
        </div>
      </div>
    </article>
  );
};

export default Details;
