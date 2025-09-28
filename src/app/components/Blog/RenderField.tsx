import React from "react";
import dynamic from "next/dynamic";

import { LIST_CATEGORY } from "../../constants";
import type { BlogData, FormField } from "../../types";

const TextArea = dynamic(() => import("../TextArea"));
const Select = dynamic(() => import("../Select"));

const RenderField = (props: {
  field: FormField;
  formData: BlogData;
  onChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => void;
}) => {
  const { field, formData, onChange } = props;

  const fieldValue = formData[field.name as keyof Omit<BlogData, "date">];
  const commonProps = {
    value: fieldValue,
    name: field.name,
    placeholder: field.placeholder,
    onChange: onChange,
  };

  if (field.inputType == "text") {
    return (
      <input
        {...commonProps}
        id={field.name}
        type={"text"}
        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
      />
    );
  }

  if (field.inputType == "dropdown") {
    return (
      <Select
        {...commonProps}
        title={field.placeholder}
        options={[...LIST_CATEGORY]}
      />
    );
  }

  if (field.inputType == "textarea") {
    return <TextArea {...commonProps} />;
  }

  return <></>;
};

export default RenderField;
