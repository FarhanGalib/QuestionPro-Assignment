import { useNavigate } from "react-router";
import { useState } from "react";
import { useFormBuilder } from "../../hooks/useFormBuilder";
import { toast } from "react-toastify";
import styles from "./FormBuilder.module.css";

const FIELD_TYPES = [
  { value: "text", label: "Text Input" },
  { value: "email", label: "Email" },
  { value: "number", label: "Number" },
  { value: "password", label: "Password" },
  { value: "textarea", label: "Textarea" },
  { value: "select", label: "Select (Dropdown)" },
  { value: "checkbox", label: "Checkbox" },
  { value: "radio", label: "Radio Button" },
  { value: "date", label: "Date" },
];

const NEEDS_OPTIONS = ["select", "radio", "checkbox"];

export default function FormBuilder() {
  const navigate = useNavigate();
  const {
    fields,
    formTitle,
    setFormTitle,
    addField,
    updateField,
    removeField,
    reorderFields,
    clearForm,
    saveForm,
  } = useFormBuilder();

  const [fieldErrors, setFieldErrors] = useState({});

  function validateField(field) {
    const errors = [];

    if (!field.label || field.label.trim() === "") {
      errors.push("Label is required");
    }

    const needsOptions = NEEDS_OPTIONS.includes(field.type);
    if (needsOptions) {
      const validOptions = (field.options || []).filter(
        (opt) => opt && opt.trim() !== "",
      );
      if (validOptions.length === 0) {
        errors.push("At least one option is required");
      }
    }

    return errors;
  }

  function handleOptionChange(fieldId, optIndex, value) {
    const field = fields.find((f) => f.id === fieldId);
    const newOptions = [...(field.options || [])];
    newOptions[optIndex] = value;
    updateField(fieldId, { options: newOptions });
  }

  function handleAddOption(fieldId) {
    const field = fields.find((f) => f.id === fieldId);
    updateField(fieldId, { options: [...(field.options || []), ""] });
  }

  function handleRemoveOption(fieldId, optIndex) {
    const field = fields.find((f) => f.id === fieldId);
    let newOptions = (field.options || []).filter((_, i) => i !== optIndex);
    // If all options were removed, keep at least one empty slot
    if (newOptions.length === 0) {
      newOptions = [""];
    }
    updateField(fieldId, { options: newOptions });
  }

  function handleSaveForm() {
    const newErrors = {};
    let hasErrors = false;
    const cleanedFields = [];

    fields.forEach((field) => {
      const errors = validateField(field);
      if (errors.length > 0) {
        newErrors[field.id] = errors;
        hasErrors = true;
        cleanedFields.push(field);
      } else {
        // Filter out empty options before saving
        const needsOptions = NEEDS_OPTIONS.includes(field.type);
        if (needsOptions) {
          const filteredOptions = (field.options || []).filter(
            (opt) => opt && opt.trim() !== "",
          );
          cleanedFields.push({ ...field, options: filteredOptions });
          updateField(field.id, { options: filteredOptions });
        } else {
          cleanedFields.push(field);
        }
      }
    });

    setFieldErrors(newErrors);

    if (!hasErrors) {
      saveForm({ formTitle, fields: cleanedFields });
      toast.success("Form saved successfully!");
      navigate("/form-preview");
    } else {
      toast.error("Please fix the errors in the form before saving.");
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.title}>Form Builder</h1>
          <p className={styles.subtitle}>
            Design your form structure and click Save Form to save
          </p>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.clearBtn} onClick={clearForm}>
            Clear All
          </button>
          <button className={styles.previewBtn} onClick={handleSaveForm}>
            Save Form
          </button>
        </div>
      </div>

      {/* Form title */}
      <div className={styles.titleField}>
        <label className={styles.globalLabel}>Form Title</label>
        <input
          className={styles.titleInput}
          value={formTitle}
          onChange={(e) => setFormTitle(e.target.value)}
          placeholder="Enter form title…"
        />
      </div>

      {/* Fields */}
      <div className={styles.fields}>
        {fields.length === 0 && (
          <div className={styles.empty}>
            <span className={styles.emptyIcon}>⊞</span>
            <p>No fields yet. Add your first field below.</p>
          </div>
        )}
        {fields.map((field, index) => (
          <div key={field.id} className={styles.fieldCard}>
            <div className={styles.fieldCardHeader}>
              <div className={styles.fieldIndex}>Field {index + 1}</div>
              <div className={styles.fieldActions}>
                <button
                  className={styles.moveBtn}
                  disabled={index === 0}
                  onClick={() => reorderFields(index, index - 1)}
                  title="Move up"
                >
                  ↑
                </button>
                <button
                  className={styles.moveBtn}
                  disabled={index === fields.length - 1}
                  onClick={() => reorderFields(index, index + 1)}
                  title="Move down"
                >
                  ↓
                </button>
                <button
                  className={styles.removeBtn}
                  onClick={() => removeField(field.id)}
                >
                  Remove
                </button>
              </div>
            </div>

            {fieldErrors[field.id] && fieldErrors[field.id].length > 0 && (
              <div className={styles.errorCard}>
                {fieldErrors[field.id].map((error, idx) => (
                  <div key={idx} className={styles.errorText}>
                    • {error}
                  </div>
                ))}
              </div>
            )}

            <div className={styles.fieldRow}>
              <div className={styles.formGroup}>
                <label className={styles.label}>
                  Label / Name
                  <span className={styles.requiredIndicator}>*</span>
                </label>
                <input
                  className={styles.input}
                  value={field.label}
                  onChange={(e) =>
                    updateField(field.id, { label: e.target.value })
                  }
                  placeholder="Enter field label/name (required)"
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.label}>Input Type</label>
                <select
                  className={styles.select}
                  value={field.type}
                  onChange={(e) => {
                    const newType = e.target.value;
                    const newOptions = NEEDS_OPTIONS.includes(newType)
                      ? [""]
                      : [];
                    updateField(field.id, {
                      type: newType,
                      options: newOptions,
                    });
                  }}
                >
                  {FIELD_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
              {!["checkbox", "select", "radio", "date"].includes(
                field.type,
              ) && (
                <div className={styles.formGroup}>
                  <label className={styles.label}>Placeholder</label>
                  <input
                    className={styles.input}
                    value={field.placeholder ?? ""}
                    onChange={(e) =>
                      updateField(field.id, { placeholder: e.target.value })
                    }
                    placeholder="Enter placeholder text (optional)"
                  />
                </div>
              )}
              <div className={styles.formGroupSmall}>
                <label className={styles.label}>Required</label>
                <label className={styles.toggle}>
                  <input
                    type="checkbox"
                    checked={field.required}
                    onChange={(e) =>
                      updateField(field.id, { required: e.target.checked })
                    }
                  />
                  <span className={styles.toggleTrack} />
                </label>
              </div>
            </div>

            {NEEDS_OPTIONS.includes(field.type) && (
              <div className={styles.optionsSection}>
                <label className={styles.label}>
                  Options (
                  {field.type === "select"
                    ? "Select"
                    : field.type === "radio"
                      ? "Radio"
                      : "Checkbox"}
                  )
                </label>
                <div className={styles.optionsList}>
                  {(field.options ?? []).map((opt, optIdx) => (
                    <div key={optIdx} className={styles.optionItem}>
                      {field.type === "radio" && (
                        <input
                          type="radio"
                          disabled
                          className={styles.optionIndicator}
                          aria-label="Radio button indicator"
                        />
                      )}
                      {field.type === "checkbox" && (
                        <input
                          type="checkbox"
                          disabled
                          className={styles.optionIndicator}
                          aria-label="Checkbox indicator"
                        />
                      )}
                      <input
                        className={styles.optionInput}
                        value={opt}
                        onChange={(e) =>
                          handleOptionChange(field.id, optIdx, e.target.value)
                        }
                        placeholder={`Option ${optIdx + 1}`}
                      />
                      {optIdx !== 0 && (
                        <button
                          className={styles.removeOptionBtn}
                          onClick={() => handleRemoveOption(field.id, optIdx)}
                          disabled={(field.options ?? []).length === 1}
                          title={
                            (field.options ?? []).length === 1
                              ? "Cannot remove the only option"
                              : "Remove option"
                          }
                        >
                          ✕
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  className={styles.addOptionBtn}
                  onClick={() => handleAddOption(field.id)}
                >
                  + Add Option
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <button className={styles.addBtn} onClick={addField}>
        <span>+</span> Add Field
      </button>
    </div>
  );
}
