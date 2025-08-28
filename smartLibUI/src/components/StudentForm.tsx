import React, { useState } from "react";
import formSchemaJson from "./studentFormSchema.json";
import styles from "./StudentForm.module.css";
import type { Field, FormSchema } from "./types";
import API_BASE_URL from "../config";

const formSchema: FormSchema = formSchemaJson as FormSchema;

const StudentForm: React.FC = () => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [photo, setPhoto] = useState<any>();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const disableSubmit = formSchema.steps[step].fields
    .filter((field) => field.required)
    .some((field) => !formData[field.name]);

  const currentStep = formSchema.steps[step];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, type, value } = e.target;

    if (e.target instanceof HTMLInputElement && type === "checkbox") {
      setFormData({ ...formData, [name]: e.target.checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const validateStep = () => {
    for (const field of currentStep.fields) {
      if (field.required) {
      if (field.type === "file") {
        if (!formData[field.name]) {
          alert(`${field.label} is required`);
          return false;
        }
      } else if (!formData[field.name]) {
        alert(`${field.label} is required`);
        return false;
      }
    }
      if (field.type === "email" && formData[field.name]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData[field.name])) {
          alert("Invalid email format");
          return false;
        }
      }
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    setStep((prev) => prev - 1);
  };

const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      setFormData((prev) => ({
        ...prev,
        photo: base64String, // send to backend in JSON
      }));
      setPhoto(base64String); // preview
    };
    reader.readAsDataURL(file); // converts file → base64
  }
};

 const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const res = await fetch(`${API_BASE_URL}/students/create`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(formData),
  });

  if (res.ok) {
    alert("Student created successfully!");
    setSubmitted(true);
    setFormData({});
    setStep(0);
  } else {
    const err = await res.json();
    alert("Error: " + err.message);
    setError(err.message || "Submission failed");
  }
};

  return (
    <div className={styles["form-container"]}>
      {/* Stepper */}
      <ul className={styles.stepper}>
        {formSchema.steps.map((s, idx) => (
          <li key={s.title} className={idx === step ? styles.active : ""}>
            {s.title}
          </li>
        ))}
      </ul>

      {/* Success / Error Message */}
      {submitted ? (
        <div className={styles["success-message"]}>
          ✅ Form submitted successfully!
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <h2 className={styles["form-title"]}>{currentStep.title}</h2>

          {error && <p className={styles["error-message"]}>❌ {error}</p>}

          {/* Regular Fields */}
          <div className={styles["form-grid"]}>
            {currentStep.fields.map((field: Field) => {
              if (field.type === "checkbox") {
                return (
                  <div key={field.name} className={styles["terms-checkbox"]}>
                    <input
                      id={field.name}
                      type="checkbox"
                      name={field.name}
                      checked={formData[field.name] || false}
                      onChange={handleChange}
                      required={field.required}
                    />
                    <label htmlFor={field.name}>{field.label}</label>
                  </div>
                );
              } else if (field.type === "select") {
                return (
                  <div key={field.name} className={styles["form-field"]}>
                    <label htmlFor={field.name}>{field.label}</label>
                    <select
                      id={field.name}
                      name={field.name}
                      value={formData[field.name] || ""}
                      onChange={handleChange}
                      required={field.required}
                    >
                      <option value="">-- Select --</option>
                      {field.options.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              } else if (field.type === "file") {
                return (
                        <div key={field.name} className={styles["form-field"]}>
                          <label htmlFor={field.name}>{field.label}</label>
                          <input
                            id={field.name}
                            type="file"
                            name={field.name}
                            onChange={handleFileChange}
                            accept=".jpg, .jpeg, .png"
                          />
                        </div>
                      );
              } else {
                return (
                  <div key={field.name} className={styles["form-field"]}>
                    <label htmlFor={field.name}>{field.label}</label>
                    <input
                      id={field.name}
                      type={field.type}
                      name={field.name}
                      value={formData[field.name] || ""}
                      maxLength={field.maxLength}
                      minLength={field.minLength}
                      pattern={field.pattern}
                      required={field.required}
                      onChange={handleChange}
                    />
                  </div>
                );
              }
            })}
          </div>
          {photo && step === 0 && (
            <div className={styles["photo-preview"]}>
              <img src={photo} alt="Preview" />
            </div>
          )}

          {/* Navigation Buttons */}
          <div className={styles["nav-buttons"]}>
            {step > 0 && (
              <button
                type="button"
                className={styles.btn}
                onClick={prevStep}
              >
                Previous
              </button>
            )}
            {step < formSchema.steps.length - 1 ? (
              <button
                type="button"
                className={styles.btn}
                onClick={nextStep}
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className={styles.btn}
                disabled={disableSubmit}
              >
                Submit
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
};

export default StudentForm;
