import React, { useEffect, useMemo, useState } from 'react';
import './view-image.css';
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

const getDownloadName = (img, diagnosis) => {
  const pid = diagnosis?.patient_id || img?.patient_id || 'patient';
  const modality = diagnosis?.modality || img?.modality || 'image';
  const id = img?.id ?? 'file';
  const key = img?.dicom_object_key || '';
  const ext = key.includes('.') ? key.split('.').pop() : 'bin';
  return `${pid}_${modality}_IMG_${id}.${ext}`;
};

/**
 * Props:
 * - data: diagnosis record (your JSON: includes medical_images array)
 * - onUpdate: async (payloadJSON) => Promise
 * - isSaving: boolean
 */
const MultiImageView = ({ data, onUpdate, isUpdating = false }) => {
  const images = data?.medical_images || [];

  const [activeId, setActiveId] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  // pick first image by default
  useEffect(() => {
    if (!data) return;
    setConfirmed(Boolean(data?.is_confirmed));
    setActiveId((prev) => prev ?? images?.[0]?.id ?? null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data?.id]);

  // if images list changes and activeId disappears, fallback to first
  useEffect(() => {
    if (!images?.length) {
      setActiveId(null);
      return;
    }
    const exists = images.some((i) => i.id === activeId);
    if (!exists) setActiveId(images[0].id);
  }, [images, activeId]);

  const activeImage = useMemo(
    () => images.find((i) => i.id === activeId) || null,
    [images, activeId]
  );

  const url = activeImage?.dicom_url || '';
  const showImg = Boolean(url) && isImageUrl(url);

  const canSave = useMemo(() => {
    return Boolean(data) && confirmed !== Boolean(data?.is_confirmed);
  }, [data, confirmed]);

  const handleDownload = () => {
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = getDownloadName(activeImage, data);
    a.target = '_blank';
    a.rel = 'noreferrer';
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const handleSave = async (e) => {
    e.preventDefault();
    // ✅ JSON only
    const payload = { is_confirmed: confirmed };
    await onUpdate?.(payload);
  };

  if (!data) {
    return (
      <div className="ims-dashboard-content">
        <div className="ims-view-card">No diagnosis selected.</div>
      </div>
    );
  }

  return (
    <div className="ims-dashboard-content">
      <div className="ims-view-card">
        {/* HEADER */}
        <div className="ims-view-header">
          <div className="ims-view-title">Diagnosis</div>

          <div className="ims-view-meta ims-view-meta-6">
            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Patient ID</span>
              <span className="ims-view-meta-value">{data.patient_id || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Patient Name</span>
              <span className="ims-view-meta-value">{data.patient_name || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Created By</span>
              <span className="ims-view-meta-value">{data.created_by_name || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Modality</span>
              <span className="ims-view-meta-value">{data.modality || '-'}</span>
            </div>

            <div className="ims-view-meta-item">
              <span className="ims-view-meta-label">Severity</span>
              <span className="ims-view-meta-value">{data.severity || '-'}</span>
            </div>

            <div className="ims-view-meta-item ims-view-meta-item-wide">
              <span className="ims-view-meta-label">Description</span>
              <span className="ims-view-meta-value ims-view-meta-value-wrap">
                {data.description || '-'}
              </span>
            </div>
          </div>
        </div>

        {/* BODY */}
        <div className="ims-view-body">
          {/* Image "breadcrumbs" / buttons */}
          <div className="ims-img-tabs">
            {images.length ? (
              images.map((img) => {
                const label = `Image #${img.id} • ${formatSLDateTime(img.uploaded_at)}`;
                const active = img.id === activeId;

                return (
                  <button
                    key={img.id}
                    type="button"
                    className={`ims-img-tab ${active ? 'is-active' : ''}`}
                    onClick={() => setActiveId(img.id)}
                    title={img.dicom_object_key || ''}
                  >
                    {label}
                  </button>
                );
              })
            ) : (
              <div className="ims-view-muted">No images found for this diagnosis.</div>
            )}
          </div>

          {/* Active image viewer */}
          <div className="ims-view-viewer">
            {activeImage ? (
              showImg ? (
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
              )
            ) : (
              <div className="ims-view-placeholder">
                <div className="ims-view-placeholder-title">Select an image</div>
                <div className="ims-view-muted">Choose an image from above to preview.</div>
              </div>
            )}
          </div>
        </div>

        {/* FOOTER */}
        <div className="ims-view-footer ims-view-footer-end">
          <label className="ims-check">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
            />
            <span>Confirm</span>
          </label>

          <button
            type="button"
            className="ims-btn ims-btn-secondary"
            onClick={handleDownload}
            disabled={!url}
            title={!url ? 'No download URL available' : undefined}
          >
            Download
          </button>

          <button
            type="button"
            className="ims-btn ims-btn-primary"
            disabled={isUpdating || !canSave}
            onClick={handleSave}
            title={!canSave ? 'No changes to Confirm' : undefined}
          >
            {isUpdating ? 'Confirming...' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MultiImageView;
