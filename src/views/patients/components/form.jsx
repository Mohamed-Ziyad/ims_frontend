// src/views/patients/PatientForm.jsx
import React, { useState, useEffect } from 'react';
import moment from 'moment';
import './patient-form.css';
import { useUserStore } from '../../dashboard/store/useUserStore';

const GENDER_OPTIONS = [
  { value: '', label: '---------' },
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
];

const REASON_CATEGORY_OPTIONS = [
  { value: '', label: '---------' },
  { value: 'pain', label: 'Pain' },
  { value: 'trauma', label: 'Injury / Trauma' },
  { value: 'screening', label: 'Screening' },
  { value: 'follow_up', label: 'Follow-up' },
  { value: 'post_op', label: 'Post-operative' },
  { value: 'infection', label: 'Infection / Inflammation' },
  { value: 'tumour', label: 'Tumour / Mass suspected' },
  { value: 'other', label: 'Other' },
];

const VISIT_REASON_OPTIONS = [
  { value: 'both', label: 'Doctor consultation & imaging' },
  { value: 'consult', label: 'Doctor consultation' },
  { value: 'imaging', label: 'Imaging' },
];

const ROOM_OPTIONS = [
  { value: '', label: '---------' },
  { value: 'consult_1', label: 'Consult Room 1' },
  { value: 'consult_2', label: 'Consult Room 2' },
  { value: 'imaging_3', label: 'Imaging Room 3' },
  { value: 'imaging_4', label: 'Imaging Room 4' },
];

const PROCESS_STAGE_OPTIONS = [
  { value: 'reception', label: 'Reception' },
  { value: 'consult', label: 'Consult' },
  { value: 'imaging', label: 'Imaging' },
  { value: 'billing', label: 'Billing' },
  { value: 'completed', label: 'Completed' },
];

// ✅ ADDED: imaging type options (must match Django choices)
const IMAGING_TYPE_OPTIONS = [
  { value: '', label: '---------' },
  { value: 'MRI', label: 'MRI' },
  { value: 'CT', label: 'CT' },
  { value: 'XRAY', label: 'X-RAY' },
  { value: 'OTHER', label: 'Other' },
];

const defaultValues = {
  avatar_url: '',
  full_name: '',
  date_of_birth: '',
  gender: '',
  address: '',
  phone_number: '',
  national_id_or_passport: '',
  reason_category: '',
  primary_condition: '',
  consent_flag: true,
  imaging_required: false, // ✅ new field
  imaging_type: '', // ✅ ADDED
  visit_reason: '',
  room: '',
  process_stage: 'reception',
};

const PatientForm = ({ initialValues, onSubmit, isSubmitting = false }) => {
  const [form, setForm] = useState(defaultValues);
  const { isEdit } = useUserStore();

  useEffect(() => {
    if (initialValues) {
      setForm((prev) => ({
        ...prev,
        ...initialValues,
        consent_flag:
          typeof initialValues.consent_flag === 'boolean' ? initialValues.consent_flag : true,
        imaging_required:
          typeof initialValues.imaging_required === 'boolean'
            ? initialValues.imaging_required
            : false,
        imaging_type: initialValues.imaging_type || '', // ✅ ADDED
        date_of_birth: initialValues.date_of_birth
          ? moment(initialValues.date_of_birth).format('YYYY-MM-DD')
          : '',
      }));
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    const formatted = value ? moment(value).format('YYYY-MM-DD') : '';
    setForm((prev) => ({
      ...prev,
      [name]: formatted,
    }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;

    // ✅ ADDED: if imaging_required is unchecked, clear imaging_type
    if (name === 'imaging_required' && !checked) {
      setForm((prev) => ({ ...prev, imaging_required: false, imaging_type: '' }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
  };

  return (
    <div className="ims-dashboard-content">
      <div className="ims-form-layout">
        {/* LEFT: form (80%) */}
        <form className="ims-form-card ims-form-card-left" onSubmit={handleSubmit}>
          <div className="ims-form-body">
            {/* Avatar URL */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="avatar_url">
                Avatar url
              </label>
              <div className="ims-form-field">
                <input
                  id="avatar_url"
                  name="avatar_url"
                  type="url"
                  value={form.avatar_url}
                  onChange={handleChange}
                  className="ims-input"
                  placeholder="https://example.com/avatar.jpg"
                />
              </div>
            </div>

            {/* Full name */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="full_name">
                Full name <span className="ims-required">*</span>
              </label>
              <div className="ims-form-field">
                <input
                  id="full_name"
                  name="full_name"
                  type="text"
                  required
                  value={form.full_name}
                  onChange={handleChange}
                  className="ims-input"
                />
              </div>
            </div>

            {/* Date of birth */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="date_of_birth">
                Date of birth
              </label>
              <div className="ims-form-field">
                <input
                  id="date_of_birth"
                  name="date_of_birth"
                  type="date"
                  value={form.date_of_birth || ''}
                  onChange={handleDateChange}
                  className="ims-input"
                />
                <p className="ims-help-text">
                  Note: You may be in a different timezone than the server.
                </p>
              </div>
            </div>

            {/* Gender */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="gender">
                Gender
              </label>
              <div className="ims-form-field">
                <select
                  id="gender"
                  name="gender"
                  value={form.gender || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                >
                  {GENDER_OPTIONS.map((opt) => (
                    <option key={opt.value || 'blank'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Address */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="address">
                Address
              </label>
              <div className="ims-form-field">
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  value={form.address}
                  onChange={handleChange}
                  className="ims-textarea"
                />
              </div>
            </div>

            {/* Phone number */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="phone_number">
                Phone number
              </label>
              <div className="ims-form-field">
                <input
                  id="phone_number"
                  name="phone_number"
                  type="tel"
                  value={form.phone_number}
                  onChange={handleChange}
                  className="ims-input"
                  placeholder="+94..."
                />
              </div>
            </div>

            {/* NIC / Passport */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="national_id_or_passport">
                NIC / Passport
              </label>
              <div className="ims-form-field">
                <input
                  id="national_id_or_passport"
                  name="national_id_or_passport"
                  type="text"
                  value={form.national_id_or_passport}
                  onChange={handleChange}
                  className="ims-input"
                />
              </div>
            </div>

            {/* Reason category */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="reason_category">
                Reason category
              </label>
              <div className="ims-form-field">
                <select
                  id="reason_category"
                  name="reason_category"
                  value={form.reason_category || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                >
                  {REASON_CATEGORY_OPTIONS.map((opt) => (
                    <option key={opt.value || 'blank'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="ims-help-text">General reason category (for receptionist).</p>
              </div>
            </div>

            {/* Primary condition */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="primary_condition">
                Primary condition
              </label>
              <div className="ims-form-field">
                <input
                  id="primary_condition"
                  name="primary_condition"
                  type="text"
                  value={form.primary_condition}
                  onChange={handleChange}
                  className="ims-input"
                  placeholder="e.g. Headache – CT brain"
                />
              </div>
            </div>

            {/* Consent flag */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="consent_flag">
                Consent given
              </label>
              <div className="ims-form-field ims-checkbox-field">
                <label className="ims-checkbox-label">
                  <input
                    id="consent_flag"
                    name="consent_flag"
                    type="checkbox"
                    checked={form.consent_flag}
                    onChange={handleCheckboxChange}
                  />
                  <span>Patient has given valid consent</span>
                </label>
              </div>
            </div>

            {/* ✅ Imaging required */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="imaging_required">
                Imaging required
              </label>
              <div className="ims-form-field ims-checkbox-field">
                <label className="ims-checkbox-label">
                  <input
                    id="imaging_required"
                    name="imaging_required"
                    type="checkbox"
                    checked={form.imaging_required}
                    onChange={handleCheckboxChange}
                  />
                  <span>Imaging is required for this visit</span>
                </label>
              </div>
            </div>

            {/* ✅ ADDED: Imaging type (only if required) */}
            {form.imaging_required && (
              <div className="ims-form-row">
                <label className="ims-form-label" htmlFor="imaging_type">
                  Imaging type
                </label>
                <div className="ims-form-field">
                  <select
                    id="imaging_type"
                    name="imaging_type"
                    value={form.imaging_type || ''}
                    onChange={handleChange}
                    className="ims-select ims-select-padded"
                  >
                    {IMAGING_TYPE_OPTIONS.map((opt) => (
                      <option key={opt.value || 'blank'} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* Visit reason */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="visit_reason">
                Visit reason
              </label>
              <div className="ims-form-field">
                <select
                  id="visit_reason"
                  name="visit_reason"
                  value={form.visit_reason || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                >
                  {VISIT_REASON_OPTIONS.map((opt) => (
                    <option key={opt.value || 'blank'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Room */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="room">
                Room
              </label>
              <div className="ims-form-field">
                <select
                  id="room"
                  name="room"
                  value={form.room || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                >
                  {ROOM_OPTIONS.map((opt) => (
                    <option key={opt.value || 'blank'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Process stage */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="process_stage">
                Process stage
              </label>
              <div className="ims-form-field">
                <select
                  id="process_stage"
                  name="process_stage"
                  value={form.process_stage}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                >
                  {PROCESS_STAGE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </form>

        {/* RIGHT: button (20%) */}
        <div className="ims-form-actions-right">
          <button
            type="submit"
            form="__noop__"
            onClick={handleSubmit}
            className="ims-btn ims-btn-primary ims-btn-full"
            disabled={isSubmitting}
          >
            {isEdit ? 'Update' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientForm;
