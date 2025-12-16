import React, { useEffect, useMemo, useState } from 'react';
import './imaging-form.css';
import { useUserStore } from '../../dashboard/store/useUserStore';

// match your backend choices
const MODALITY_OPTIONS = [
  { value: '', label: '---------' },
  { value: 'MRI', label: 'MRI' },
  { value: 'CT', label: 'CT' },
  { value: 'XRAY', label: 'X-RAY' },
  { value: 'OTHER', label: 'Other' },
];

const defaultValues = {
  patient: '',
  modality: '',
  file: null, // File object
  notes: '', // optional (if you later add on backend)
};

const ImagingForm = ({ initialValues, onSubmit, isSubmitting = false, patients = [] }) => {
  const { isEdit } = useUserStore();
  const [form, setForm] = useState(defaultValues);
  const [fileName, setFileName] = useState('');

  useEffect(() => {
    if (initialValues) {
      setForm((prev) => ({
        ...prev,
        ...initialValues,
        patient: initialValues.patient?.id ?? initialValues.patient ?? '',
        modality: initialValues.modality ?? '',
        file: null, // don't preload file
      }));
      setFileName('');
    }
  }, [initialValues]);

  const isValid = useMemo(() => {
    return Boolean(form.patient && form.modality && form.file);
  }, [form.patient, form.modality, form.file]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const f = e.target.files?.[0] || null;
    setForm((prev) => ({ ...prev, file: f }));
    setFileName(f ? f.name : '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ send multipart/form-data
    const fd = new FormData();
    fd.append('patient', form.patient);
    fd.append('modality', form.modality);
    fd.append('file', form.file); // IMPORTANT: backend serializer expects "file"

    // If you add notes field in backend later:
    // if (form.notes) fd.append('notes', form.notes);

    onSubmit?.(fd);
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
                <p className="ims-help-text">Select the patient for this medical image.</p>
              </div>
            </div>

            {/* Modality */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="modality">
                Modality <span className="ims-required">*</span>
              </label>
              <div className="ims-form-field">
                <select
                  id="modality"
                  name="modality"
                  value={form.modality || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                  required
                >
                  {MODALITY_OPTIONS.map((opt) => (
                    <option key={opt.value || 'blank'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="ims-help-text">Choose the scan type (CT, MRI, X-RAY, etc.).</p>
              </div>
            </div>

            {/* File */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="file">
                File <span className="ims-required">*</span>
              </label>
              <div className="ims-form-field">
                <input
                  id="file"
                  name="file"
                  type="file"
                  onChange={handleFileChange}
                  className="ims-input"
                  accept=".dcm,.dicom,application/dicom,image/*"
                  required
                />
                <p className="ims-help-text">
                  Upload a DICOM file (.dcm) (or image if you allow it).{' '}
                  {fileName ? `Selected: ${fileName}` : ''}
                </p>
              </div>
            </div>

            {/* Optional notes (safe even if backend ignores; but don’t append unless backend supports) */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="notes">
                Notes
              </label>
              <div className="ims-form-field">
                <textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  value={form.notes || ''}
                  onChange={handleChange}
                  className="ims-textarea"
                  placeholder="Optional notes..."
                />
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
            title={!isValid ? 'Select patient, modality and file' : undefined}
          >
            {isEdit ? 'Update' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImagingForm;
