import React, { useEffect, useState } from 'react';
import moment from 'moment';
import './costrecord-form.css';
import { useUserStore } from '../../dashboard/store/useUserStore';

const TASK_TYPE_OPTIONS = [
  { value: '', label: '---------' },
  { value: 'BOOKING', label: 'Booking' },
  { value: 'IMAGE_UPLOAD', label: 'Image Upload' },
  { value: 'DIAGNOSIS_CONFIRM', label: 'Diagnosis Confirm' },
  { value: 'REPORT_GENERATION', label: 'Report Generation' },
  { value: 'OTHER', label: 'Other' },
];

const CURRENCY_OPTIONS = [
  { value: 'LKR', label: 'LKR' },
  { value: 'USD', label: 'USD' },
  { value: 'GBP', label: 'GBP' },
  { value: 'EUR', label: 'EUR' },
];

const PAYMENT_STATUS_OPTIONS = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'PAID', label: 'Paid' },
  { value: 'FAILED', label: 'Failed' },
  { value: 'CANCELLED', label: 'Cancelled' },
  { value: 'REFUNDED', label: 'Refunded' },
];

const defaultValues = {
  // backend expects IDs for relations
  patient: '',

  // created_by will be set by backend (perform_create)
  // but keep it here if you ever want to show it later
  created_by: null,

  task_type: '',
  amount: '',
  currency: 'LKR',
  payment_status: 'PENDING',
  paid_at: '',
  notes: '',
};

const CostRecordForm = ({
  initialValues,
  onSubmit,
  isSubmitting = false,
  patients = [], // pass patient list [{id, patient_id, full_name}]
}) => {
  const [form, setForm] = useState(defaultValues);
  const { isEdit } = useUserStore();

  useEffect(() => {
    if (initialValues) {
      setForm((prev) => ({
        ...prev,
        ...initialValues,
        patient: initialValues.patient?.id ?? initialValues.patient ?? '',
        amount:
          initialValues.amount !== undefined && initialValues.amount !== null
            ? String(initialValues.amount)
            : '',
        paid_at: initialValues.paid_at
          ? moment(initialValues.paid_at).format('YYYY-MM-DDTHH:mm')
          : '',
      }));
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateTimeChange = (e) => {
    const { name, value } = e.target;
    // keep as HTML datetime-local string; backend can parse ISO if you convert in submit
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ payload to backend (ModelViewSet)
    const payload = {
      id: form?.id,
      patient: form.patient || null,
      task_type: form.task_type,
      amount: form.amount === '' ? null : form.amount,
      currency: form.currency,
      payment_status: form.payment_status,
      paid_at: form.paid_at ? moment(form.paid_at).toISOString() : null,
      notes: form.notes || '',
    };

    onSubmit?.(payload);
  };

  return (
    <div className="ims-dashboard-content">
      <div className="ims-form-layout">
        {/* LEFT: form (80%) */}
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
                <p className="ims-help-text">Select the patient for this billing record.</p>
              </div>
            </div>

            {/* Task type */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="task_type">
                Task type <span className="ims-required">*</span>
              </label>
              <div className="ims-form-field">
                <select
                  id="task_type"
                  name="task_type"
                  value={form.task_type || ''}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                  required
                >
                  {TASK_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value || 'blank'} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Amount */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="amount">
                Amount <span className="ims-required">*</span>
              </label>
              <div className="ims-form-field">
                <input
                  id="amount"
                  name="amount"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  value={form.amount}
                  onChange={handleChange}
                  className="ims-input"
                  placeholder="e.g. 2500.00"
                />
              </div>
            </div>

            {/* Currency */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="currency">
                Currency
              </label>
              <div className="ims-form-field">
                <select
                  id="currency"
                  name="currency"
                  value={form.currency}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                >
                  {CURRENCY_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Payment status */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="payment_status">
                Payment status
              </label>
              <div className="ims-form-field">
                <select
                  id="payment_status"
                  name="payment_status"
                  value={form.payment_status}
                  onChange={handleChange}
                  className="ims-select ims-select-padded"
                >
                  {PAYMENT_STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <p className="ims-help-text">Set to Paid when payment is completed.</p>
              </div>
            </div>

            {/* Paid at */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="paid_at">
                Paid at
              </label>
              <div className="ims-form-field">
                <input
                  id="paid_at"
                  name="paid_at"
                  type="datetime-local"
                  value={form.paid_at || ''}
                  onChange={handleDateTimeChange}
                  className="ims-input"
                />
                <p className="ims-help-text">Optional. Only fill if payment_status is Paid.</p>
              </div>
            </div>

            {/* Notes */}
            <div className="ims-form-row">
              <label className="ims-form-label" htmlFor="notes">
                Notes
              </label>
              <div className="ims-form-field">
                <textarea
                  id="notes"
                  name="notes"
                  rows={5}
                  value={JSON.stringify(form?.notes)}
                  onChange={handleChange}
                  className="ims-textarea"
                  placeholder="Any billing notes..."
                />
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
            {isEdit ? 'Edit' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CostRecordForm;
