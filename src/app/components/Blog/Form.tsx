"use client";
import React, { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import dynamic from "next/dynamic";

import { FORM_STEPS } from "../../constants";
import { useBlog } from "../../hooks/useBlog";
import type { BlogData, FormField } from "../../types";

import RenderField from "./RenderField";
const FormReview = dynamic(() => import("./FormReview"));

const Form = () => {
  const { insertBlog } = useBlog();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  const [formData, setFormData] = useState<BlogData>({
    title: "",
    author: "",
    category: "lifestyle",
    summary: "",
    content: "",
    date: "",
    id: "",
  });

  const handleInputChange = useCallback(
    (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const { name, value } = event.target;
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    },
    []
  );

  const validateStepFields = useCallback(
    (currentFields: FormField["name"][]): boolean => {
      return currentFields.every((f) => {
        const isValid = !!formData[f].trim();
        if (!isValid) {
          toast.error("field " + f + " is empty");
        }
        return isValid;
      });
    },
    [formData]
  );

  const submitForm = useCallback(() => {
    insertBlog({
      ...formData,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
    });

    toast.success("Your blog post has been successfully submitted.");

    setTimeout(() => {
      router.push("/");
    }, 1000);
  }, [formData, insertBlog, router]);

  const handleNavigation = useCallback(
    (n: 1 | -1) => {
      let newStep = currentStep + n;

      if (newStep > currentStep) {
        const fieldsToValidate = FORM_STEPS[currentStep].fields.map(
          (f) => f.name
        );
        if (!validateStepFields(fieldsToValidate)) return;
      }

      if (newStep >= FORM_STEPS.length) {
        submitForm();
        return;
      }

      if (newStep < 0) {
        newStep = 0;
      }
      setCurrentStep(newStep);
    },
    [currentStep, validateStepFields, submitForm]
  );

  const renderStep = useCallback(
    (currentStep: number) => {
      const step = FORM_STEPS[currentStep];
      return (
        <div className="tab">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center ">
            {step.title}
          </h2>

          {step.fields.length > 0 &&
            step.fields.map((field, index) => (
              <div key={field.name} className={index > 0 ? "mt-4" : ""}>
                <label
                  htmlFor={field.name}
                  className="block text-sm font-medium text-gray-700 mb-1 capitalize"
                >
                  {field.name}
                </label>
                <RenderField
                  onChange={handleInputChange}
                  formData={formData}
                  field={field}
                />
              </div>
            ))}
          {currentStep == FORM_STEPS.length - 1 && (
            <FormReview formData={formData} />
          )}
        </div>
      );
    },
    [formData, handleInputChange]
  );

  return (
    <div className="form-container bg-white rounded-xl shadow-md">
      <form id="regForm" onSubmit={(e) => e.preventDefault()}>
        {renderStep(currentStep)}
        <div style={{ overflow: "auto" }}>
          <div style={{ float: "right", marginTop: "10px" }}>
            {currentStep > 0 && (
              <button
                type="button"
                id="prevBtn"
                onClick={() => handleNavigation(-1)}
                style={{ marginRight: "10px" }}
              >
                Previous
              </button>
            )}
            <button
              type="button"
              id="nextBtn"
              onClick={() => handleNavigation(1)}
            >
              {currentStep === FORM_STEPS.length - 1 ? "Submit" : "Next"}
            </button>
          </div>
        </div>
      </form>

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        {FORM_STEPS.map((_, index) => (
          <span
            key={index}
            className={`step ${index === currentStep ? "active" : ""} ${
              index < currentStep ? "finish" : ""
            }`}
          ></span>
        ))}
      </div>
      <ToastContainer />
    </div>
  );
};

export default Form;
