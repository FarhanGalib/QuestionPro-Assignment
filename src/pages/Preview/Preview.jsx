import { useState } from "react";
import { useNavigate } from "react-router";
import { useFormBuilder } from "../../hooks/useFormBuilder";
import styles from "./Preview.module.css";
import { toast } from "react-toastify";

export default function Preview() {
  const navigate = useNavigate();
  const { fields, formTitle } = useFormBuilder();
  const [values, setValues] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  function handleChange(field, value) {
    setValues((prev) => ({ ...prev, [field.id]: value }));
    if (errors[field.id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field.id];
        return next;
      });
    }
  }

  function validate() {
    const newErrors = {};
    for (const field of fields) {
      if (field.required) {
        const val = values[field.id];
        // For checkbox groups, check if array is empty
        if (
          field.type === "checkbox" &&
          field.options &&
          field.options.length > 0
        ) {
          if (!Array.isArray(val) || val.length === 0) {
            newErrors[field.id] = `${field.label} is required`;
          }
        } else if (val === undefined || val === "" || val === false) {
          newErrors[field.id] = `${field.label} is required`;
        }
      }
    }
    return newErrors;
  }

  function handleSubmit() {
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      toast.error("Please fill out all required fields.");
      return;
    }

    const output = {};
    for (const field of fields) {
      output[field.label] = values[field.id] ?? "";
    }

    console.log("Submitted Form = ", output);
    // console.log(JSON.stringify(output, null, 2));
    toast.success("Form submitted successfully! Check console for output.");

    setSubmitted(true);
  }

  function handleReset() {
    setValues({});
    setErrors({});
    setSubmitted(false);
  }

  if (fields.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>Form Preview</h1>
        </div>
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>▷</span>
          <p>No form defined yet.</p>
          <button
            className={styles.buildBtn}
            onClick={() => navigate("/form-builder")}
          >
            Go to Form Builder →
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className={styles.page}>
        <div className={styles.pageHeader}>
          <h1 className={styles.title}>Form Preview</h1>
        </div>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>✓</div>
          <h2 className={styles.successTitle}>Submitted!</h2>
          <p className={styles.successText}>
            Your data has been printed to the browser console.
          </p>
          <div className={styles.successActions}>
            <button className={styles.resetBtn} onClick={handleReset}>
              Submit Another Response
            </button>
            <button
              className={styles.buildBtn}
              onClick={() => navigate("/form-builder")}
            >
              Edit Form
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Form Preview</h1>
          <p className={styles.subtitle}>
            {fields.length} field{fields.length !== 1 ? "s" : ""}
          </p>
        </div>
        <button
          className={styles.editBtn}
          onClick={() => navigate("/form-builder")}
        >
          ← Edit Form
        </button>
      </div>

      <div className={styles.formCard}>
        <h2 className={styles.formTitle}>{formTitle || "FORM TITLE"}</h2>
        <p className={styles.formSubtitle}>
          Fill out the form below and submit.
        </p>

        <form
          className={styles.formFields}
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
          }}
        >
          {fields.map((field) => (
            <div key={field.id} className={styles.fieldGroup}>
              <label className={styles.fieldLabel}>
                {field.label}
                {field.required && <span className={styles.required}>*</span>}
              </label>
              <FieldInput
                field={field}
                value={values[field.id]}
                onChange={(v) => handleChange(field, v)}
              />
              {errors[field.id] && (
                <span className={styles.error}>{errors[field.id]}</span>
              )}
            </div>
          ))}

          <div className={styles.formFooter}>
            <button className={styles.submitBtn} type="submit">
              Submit Form
            </button>
            <p className={styles.consoleNote}>
              Data will be printed to console on submit
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

function FieldInput({ field, value, onChange }) {
  const strVal = (value ?? "") + "";
  const boolVal = value ?? false;
  const inputClass = styles.input;

  switch (field.type) {
    case "textarea":
      return (
        <textarea
          className={`${inputClass} ${styles.textarea}`}
          rows={4}
          placeholder={field.placeholder}
          value={strVal}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "select":
      return (
        <select
          className={`${inputClass} ${styles.selectInput}`}
          value={strVal}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value="">Select an option…</option>
          {(field.options ?? []).map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
    case "radio":
      return (
        <div className={styles.radioGroup}>
          {(field.options ?? []).map((opt) => (
            <label key={opt} className={styles.radioLabel}>
              <input
                type="radio"
                name={field.id}
                value={opt}
                checked={strVal === opt}
                onChange={() => onChange(opt)}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      );

    case "checkbox":
      return (
        <div className={styles.checkboxGroup}>
          {field.options.map((opt) => (
            <label key={opt} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={
                  (value && Array.isArray(value) && value.includes(opt)) ||
                  false
                }
                onChange={(e) => {
                  const currentValues =
                    (Array.isArray(value) ? value : []) || [];
                  if (e.target.checked) {
                    onChange([...currentValues, opt]);
                  } else {
                    onChange(currentValues.filter((v) => v !== opt));
                  }
                }}
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
      );

    default:
      return (
        <input
          className={inputClass}
          type={field.type}
          placeholder={field.placeholder}
          value={strVal}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}
