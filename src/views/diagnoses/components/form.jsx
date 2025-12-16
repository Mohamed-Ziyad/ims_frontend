import React, { useEffect, useMemo, useState } from 'react';
import './form.css';
import { useUserStore } from '../../dashboard/store/useUserStore';

const MODALITY_OPTIONS = [
  { value: '', label: '---------' },
  { value: 'MRI', label: 'MRI' },
  { value: 'CT', label: 'CT' },
  { value: 'XRAY', label: 'X-RAY' },
  { value: 'OTHER', label: 'Other' },
];

const SEVERITY_OPTIONS = [
  { value: '', label: '---------' },
  { value: 'LOW', label: 'Low' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HIGH', label: 'High' },
];

const defaultValues = {
  patient: '',
  modality: '',
  severity: '',
  description: '',
};

const DiagnosisForm = ({ initialValues, onSubmit, isSubmitting = false, patients = [] }) => {
  const { isEdit } = useUserStore();
  const [form, setForm] = useState(defaultValues);

  useEffect(() => {
    if (initialValues) {
      setForm((prev) => ({
        ...prev,
        ...initialValues,
        patient: initialValues.patient?.id ?? initialValues.patient ?? '',
        modality: initialValues.modality ?? '',
        severity: initialValues.severity ?? '',
        description: initialValues.description ?? '',
      }));
    } else {
      setForm(defaultValues);
    }
  }, [initialValues]);

  const isValid = useMemo(() => {
    return Boolean(form.patient && form.severity && String(form.description || '').trim());
  }, [form.patient, form.severity, form.description]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Diagnosis API expects JSON (not FormData)
    const payload = {
      patient: form.patient,
      modality: form.modality || '',
      severity: form.severity,
      description: form.description?.trim() || '',
    };

    onSubmit?.(payload);
  };

  return (
    <div className="ims-dashboard-content">
      <div className="ims-form-layout">
        {/* LEFT: form */}
        <form className="ims-form-card ims-form-card-left" onSubmit={handleSubmit}>
          <div className="ims-form-body">
            {/* Patient */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="patient">
                Patient <span className="ims-required">*</span>
              </label>
              <div className="ims-form-field">
                <select
                  id="patient"
                  name="patient"
                  value={form.patient || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                  required
                >
                  <option value="">---------</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.patient_id ? `${p.patient_id} - ` : ''}
                      {p.full_name || `Patient #${p.id}`}
                    </option>
                  ))}
                </select>
                <p className="ims-help-text">Select the patient for this diagnosis.</p>
              </div>
            </div>

            {/* Modality (optional) */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="modality">
                Modality
              </label>
              <div className="ims-form-field">
                <select
                  id="modality"
                  name="modality"
                  value={form.modality || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                >
                  {MODALITY_OPTIONS.map((opt) => (
                    <option key={opt.value || 'blank'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="ims-help-text">
                  Optional. If selected, the API can filter the patient’s images by this modality.
                </p>
              </div>
            </div>

            {/* Severity */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="severity">
                Severity <span className="ims-required">*</span>
              </label>
              <div className="ims-form-field">
                <select
                  id="severity"
                  name="severity"
                  value={form.severity || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                  required
                >
                  {SEVERITY_OPTIONS.map((opt) => (
                    <option key={opt.value || 'blank'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="ims-help-text">Choose LOW, MEDIUM, or HIGH.</p>
              </div>
            </div>

            {/* Description */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="description">
                Description <span className="ims-required">*</span>
              </label>
              <div className="ims-form-field">
                <textarea
                  id="description"
                  name="description"
                  rows={5}
                  value={form.description || ''}
                  onChange={handleChange}
                  className="ims-textarea"
                  placeholder="Write the diagnosis details..."
                  required
                />
                <p className="ims-help-text">Enter clinical notes / findings.</p>
              </div>
            </div>
          </div>
        </form>

        {/* RIGHT: Save button */}
        <div className="ims-form-actions-right">
          <button
            type="submit"
            onClick={handleSubmit}
            className="ims-btn ims-btn-primary ims-btn-full"
            disabled={isSubmitting || !isValid}
            title={!isValid ? 'Select patient, severity, and enter description' : undefined}
          >
            {isEdit ? 'Update' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiagnosisForm;
