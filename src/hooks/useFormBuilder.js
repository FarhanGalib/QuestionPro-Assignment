import { useState } from "react";

const FORM_STORAGE_KEY = "form-config";

const DEFAULT_CONFIG = { formTitle: "", fields: [] };

function readFromStorage() {
  try {
    const stored = localStorage.getItem(FORM_STORAGE_KEY);
    return stored ? JSON.parse(stored) : DEFAULT_CONFIG;
  } catch {
    return DEFAULT_CONFIG;
  }
}

function writeToStorage(config) {
  try {
    localStorage.setItem(FORM_STORAGE_KEY, JSON.stringify(config));
  } catch {}
}

export function useFormBuilder() {
  const [formConfig, setFormConfig] = useState(() => readFromStorage());

  const setFormTitle = (title) => {
    setFormConfig((prev) => ({
      ...prev,
      formTitle: title,
    }));
  };

  const addField = () => {
    setFormConfig((prev) => ({
      ...prev,
      fields: [
        ...prev.fields,
        {
          id: Date.now(),
          label: "",
          type: "text",
          required: false,
          placeholder: "",
          options: [],
        },
      ],
    }));
  };

  const updateField = (fieldId, updatedField) => {
    setFormConfig((prev) => ({
      ...prev,
      fields: prev.fields.map((f) =>
        f.id === fieldId ? { ...f, ...updatedField } : f,
      ),
    }));
  };

  const removeField = (fieldId) => {
    setFormConfig((prev) => ({
      ...prev,
      fields: prev.fields.filter((f) => f.id !== fieldId),
    }));
  };

  const reorderFields = (fromIndex, toIndex) => {
    setFormConfig((prev) => {
      const newFields = [...prev.fields];
      const [movedField] = newFields.splice(fromIndex, 1);
      newFields.splice(toIndex, 0, movedField);
      return {
        ...prev,
        fields: newFields,
      };
    });
  };

  const clearForm = () => {
    const empty = { formTitle: "", fields: [] };
    setFormConfig(empty);
    writeToStorage(empty);
  };

  const saveForm = (configOverride) => {
    const toSave = configOverride ?? formConfig;
    writeToStorage(toSave);
  };

  return {
    formConfig,
    fields: formConfig.fields,
    formTitle: formConfig.formTitle,
    setFormTitle,
    addField,
    updateField,
    removeField,
    reorderFields,
    clearForm,
    saveForm,
  };
}
