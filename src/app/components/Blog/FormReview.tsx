import { FORM_STEPS } from "@/app/constants";
import type { BlogData } from "@/app/types";
import React from "react";

const FormReview = ({ formData }: { formData: BlogData }) => {
  return (
    <>
      {[...FORM_STEPS].slice(0, -1).map((step, index) => {
        return (
          <div
            className="bg-white shadow-xl rounded-lg p-6 border border-indigo-100 mb-4"
            key={index}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b pb-2">
              {step.title}
            </h3>

            <div className="divide-y divide-gray-100">
              {step.fields.map((f) => (
                <div
                  className="py-3 sm:grid sm:grid-cols-3 sm:gap-4 "
                  key={f.name}
                >
                  <p className="text-sm font-medium text-gray-500 capitalize">
                    {f.name}
                  </p>
                  <p className="mt-1 text-sm text-gray-900 sm:col-span-2 sm:mt-0 font-medium">
                    {formData[f.name]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
};

export default FormReview;
