import React from "react";
import type { BlogData } from "../../types";
import { useRouter } from "next/navigation";

const Card = (props: { blog: BlogData }) => {
  const { author, category, date, summary, title, id } = props.blog;
  const router = useRouter();

  return (
    <div
      className="p-4 sm:p-6 0 flex items-center justify-center"
      onClick={() => router.push("/blog/" + id)}
    >
      <div className="group block max-w-sm mx-auto bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 flex flex-col h-80 w-100 p-6">
        <div className="mb-3 flex flex-wrap gap-2">
          <span
            className={`text-xs font-semibold text-indigo-600 uppercase tracking-wide bg-indigo-100 px-2 py-1 rounded`}
          >
            {category}
          </span>
        </div>
        <h3 className="text-xl font-bold text-gray-900 leading-tight mb-2 group-hover:text-indigo-700 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-base text-gray-700 leading-relaxed mb-4 flex-grow overflow-scroll ">
          {summary}
        </p>
        <div className="text-sm text-gray-500 mt-auto pt-2 border-t border-gray-100">
          <span className="font-medium text-gray-600">{author}</span> &bull;
          <span>{new Date(date || "").toLocaleDateString()}</span>
        </div>
      </div>
    </div>
  );
};

export default Card;
