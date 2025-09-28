import React from "react";

const Select = (props: {
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  value: string;
  title: string | undefined;
  options: { value: string; label: string }[];
  name: string;
}) => {
  return (
    <>
      <select
        id={props.name}
        name={props.name}
        value={props.value}
        onChange={props.onChange}
        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm rounded-md"
      >
        {props.options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </>
  );
};

export default Select;
