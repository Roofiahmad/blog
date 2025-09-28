import React from "react";

function TextArea(props: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string | undefined;
  rows?: number;
  cols?: number;
  name: string;
}) {
  return (
    <textarea
      id={props.name}
      name={props.name}
      value={props.value}
      onChange={props.onChange}
      placeholder={props.placeholder}
      rows={props.rows || 5}
      cols={props.cols || 50}
      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm resize-y"
    />
  );
}

export default TextArea;
