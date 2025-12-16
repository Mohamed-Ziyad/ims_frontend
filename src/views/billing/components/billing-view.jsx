import React, { useEffect, useMemo, useState } from 'react';
import './billing-view.css';
import { formatSLDateTime } from '../../../global/utils/date';

/**
 * Props:
 * - data: CostRecordSummary object
 *   {
 *     patient, patient_id, patient_name, patient_id_and_name,
 *     payment_status, tasks, process_stages, total_amount, currency,
 *     records: [...]
 *   }
 *
 * - onPay: async ({ payment_status }) => Promise  (you will call PATCH endpoint)
 * - isPaying: boolean
 */
const PAYMENT_OPTIONS = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'PAID', label: 'Paid' },
  { value: 'FAILED', label: 'Failed' },
  { value: 'CANCELLED', label: 'Cancelled' },
  { value: 'REFUNDED', label: 'Refunded' },
];

const money = (amount, currency = 'LKR') => {
  if (amount === null || amount === undefined || amount === '') return `0.00 ${currency}`;
  return `${Number(amount).toFixed(2)} ${currency}`;
};

const BillingView = ({ data, onPay, isPaying = false }) => {
  const [paymentStatus, setPaymentStatus] = useState('PENDING');

  useEffect(() => {
    setPaymentStatus(data?.payment_status || 'PENDING');
  }, [data?.patient, data?.payment_status]);

  const records = data?.records || [];

  const totalLabel = useMemo(() => {
    return money(data?.total_amount ?? 0, data?.currency || 'LKR');
  }, [data?.total_amount, data?.currency]);

  const canPay = useMemo(() => {
    // allow update only if changed
    return Boolean(data) && paymentStatus !== (data?.payment_status || 'PENDING');
  }, [data, paymentStatus]);

  const handlePrint = () => {
    window.print(); // user can choose "Save as PDF"
  };

  const handlePay = async (e) => {
    e.preventDefault();
    // ✅ JSON only
    await onPay?.({ payment_status: paymentStatus });
  };

  if (!data) {
    return (
      <div className="ims-dashboard-content">
        <div className="ims-view-card">No billing summary selected.</div>
      </div>
    );
  }

  return (
    <div className="ims-dashboard-content">
      <div className="ims-view-card ims-print-area">
        {/* HEADER */}
        <div className="ims-view-header">
          <div className="ims-view-title">Billing Summary</div>

          <div className="ims-view-meta">
            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Patient (PK)</span>
              <span className="ims-view-meta-value">{data.patient ?? '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Patient ID</span>
              <span className="ims-view-meta-value">{data.patient_id || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Patient Name</span>
              <span className="ims-view-meta-value">{data.patient_name || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Patient ID & Name</span>
              <span className="ims-view-meta-value">{data.patient_id_and_name || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Total</span>
              <span className="ims-view-meta-value">{totalLabel}</span>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="ims-view-body">
          <div className="ims-billing-table-wrap">
            <div className="ims-billing-table-head">
              <div>Task</div>
              <div>Stage</div>
              <div>Amount</div>
              <div>Currency</div>
              <div>Status</div>
              <div>Created By</div>
              <div>Created At</div>
              <div>Paid At</div>
            </div>

            {records.length ? (
              records.map((r) => (
                <div key={r.id} className="ims-billing-table-row">
                  <div className="ims-ellipsis">{r.task_type || '-'}</div>
                  <div className="ims-ellipsis">{r.process_stage || '-'}</div>
                  <div className="ims-ellipsis">{Number(r.amount || 0).toFixed(2)}</div>
                  <div className="ims-ellipsis">{r.currency || 'LKR'}</div>
                  <div className="ims-ellipsis">{r.payment_status || '-'}</div>
                  <div className="ims-ellipsis">{r.created_by_name || '-'}</div>
                  <div className="ims-ellipsis">{formatSLDateTime(r.created_at)}</div>
                  <div className="ims-ellipsis">
                    {r.paid_at ? formatSLDateTime(r.paid_at) : '-'}
                  </div>
                </div>
              ))
            ) : (
              <div className="ims-billing-empty">No cost records found.</div>
            )}
          </div>
        </div>

        {/* FOOTER (flex-end) */}
        <div className="ims-view-footer ims-view-footer-end ims-no-print">
          <div className="ims-pay-control">
            <span className="ims-pay-label">Payment Status</span>
            <select
              className="ims-select ims-select-padded"
              value={paymentStatus}
              onChange={(e) => setPaymentStatus(e.target.value)}
            >
              {PAYMENT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <button className="ims-btn ims-btn-secondary" onClick={handlePrint}>
            Print (PDF)
          </button>

          <button
            className="ims-btn ims-btn-primary"
            disabled={isPaying || !canPay}
            onClick={handlePay}
            title={!canPay ? 'No changes to update' : undefined}
          >
            {isPaying ? 'Saving...' : 'Pay'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BillingView;
