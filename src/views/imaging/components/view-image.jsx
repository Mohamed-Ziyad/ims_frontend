import React, { useEffect, useMemo, useState } from 'react';
import './view-image.css';
import { useUserStore } from '../../dashboard/store/useUserStore';
import { formatSLDateTime } from '../../../global/utils/date';

const isImageUrl = (url = '') => {
  const u = (url || '').toLowerCase();
  return (
    u.includes('.png') ||
    u.includes('.jpg') ||
    u.includes('.jpeg') ||
    u.includes('.webp') ||
    u.includes('.gif') ||
    u.includes('.svg')
  );
};

const getDownloadName = (data) => {
  const pid = data?.patient_id || 'patient';
  const modality = data?.modality || 'image';
  const id = data?.id ?? 'file';
  const key = data?.dicom_object_key || '';
  const ext = key.includes('.') ? key.split('.').pop() : 'bin';
  return `${pid}_${modality}_${id}.${ext}`;
};

/**
 * Props:
 * - data: image record (your JSON)
 * - onUpdate: async ({ validated }) => Promise
 * - isUpdating: boolean
 */
const ViewImage = ({ data, onUpdate, isUpdating = false }) => {
  const { validated, setValidated } = useUserStore();

  useEffect(() => {
    setValidated(Boolean(data?.validated));
  }, [data?.id]);

  const canUpdate = useMemo(() => {
    return Boolean(data) && validated !== Boolean(data?.validated);
  }, [data, validated, data?.validated]);

  const url = data?.dicom_url || '';
  const showImg = url && isImageUrl(url);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('validated', validated ? 'true' : 'false');
    await onUpdate?.(fd); // ✅ only field allowed
  };

  const handleDownload = () => {
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = getDownloadName(data);
    a.target = '_blank';
    a.rel = 'noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  if (!data) {
    return (
      <div className="ims-dashboard-content">
        <div className="ims-view-card">No image selected.</div>
      </div>
    );
  }

  return (
    <div className="ims-dashboard-content">
      <div className="ims-view-card">
        {/* HEADER */}
        <div className="ims-view-header">
          <div className="ims-view-title">Medical Image</div>

          <div className="ims-view-meta">
            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Patient ID</span>
              <span className="ims-view-meta-value">{data.patient_id || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Patient Name</span>
              <span className="ims-view-meta-value">{data.patient_name || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Modality</span>
              <span className="ims-view-meta-value">{data.modality || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Uploaded By</span>
              <span className="ims-view-meta-value">{data.uploaded_by || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Uploaded At</span>
              <span className="ims-view-meta-value">{formatSLDateTime(data.uploaded_at)}</span>
            </div>
          </div>
        </div>

        {/* BODY (NO internal scroll) */}
        <div className="ims-view-body">
          <div className="ims-view-viewer">
            {showImg ? (
              <img className="ims-view-img" src={url} alt="Medical scan" />
            ) : (
              <div className="ims-view-placeholder">
                <div className="ims-view-placeholder-title">Preview not available</div>
                {url ? (
                  <a className="ims-view-link" href={url} target="_blank" rel="noreferrer">
                    Open / Download file
                  </a>
                ) : (
                  <div className="ims-view-muted">No dicom_url available.</div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* FOOTER (flex-end) */}
        <div className="ims-view-footer ims-view-footer-end">
          <label className="ims-check">
            <input
              type="checkbox"
              checked={validated}
              onChange={(e) => setValidated(e.target.checked)}
            />
            <span>Validated</span>
          </label>

          <button
            className="ims-btn ims-btn-secondary"
            onClick={handleDownload}
            disabled={!url}
            title={!url ? 'No download URL available' : undefined}
          >
            Download
          </button>

          <button
            className="ims-btn ims-btn-primary"
            disabled={isUpdating || !canUpdate}
            onClick={handleUpdate}
            title={!canUpdate ? 'No changes to update' : undefined}
          >
            {isUpdating ? 'Updating...' : 'Update'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ViewImage;
