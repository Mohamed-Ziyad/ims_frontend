import React from 'react';
import { FiEdit, FiEye, FiTrash2 } from 'react-icons/fi';
import { GoCheckCircleFill } from 'react-icons/go';
import { IoIosCloseCircle } from 'react-icons/io';

const STAGE_LABELS = [
  'reception',
  'consult',
  'imaging',
  'create diagnosis',
  'confirm diagnosis',
  'billing',
  'completed',
];

const splitListLike = (arr) => {
  // accepts: ["A,B", "C"] -> ["A","B","C"]
  const out = [];
  arr.forEach((item) => {
    if (item == null) return;
    const s = String(item).trim();
    if (!s) return;

    // split by comma if present
    if (s.includes(',')) {
      s.split(',').forEach((p) => {
        const t = p.trim();
        if (t) out.push(t);
      });
    } else {
      out.push(s);
    }
  });
  return out;
};

const Normal = ({ text }) => {
  const value = text ?? '-';

  const isBoolean = typeof value === 'boolean';

  // ✅ 1) Array -> render pills (if not empty)
  const isArray = Array.isArray(value);
  if (isArray && value.length > 0) {
    const items = splitListLike(value);

    return (
      <div className="ims-patients-cell ims-pills-wrap">
        {items.length ? (
          items.map((item, idx) => (
            <span key={`${item}-${idx}`} className="ims-patients-stage-pill">
              {item}
            </span>
          ))
        ) : (
          <span>-</span>
        )}
      </div>
    );
  }

  // ✅ 2) Boolean -> icons
  if (isBoolean) {
    return (
      <div className="ims-patients-cell">
        {value ? (
          <GoCheckCircleFill color="#0081a5" fontSize="18px" />
        ) : (
          <IoIosCloseCircle color="#b91c1c" fontSize="18px" />
        )}
      </div>
    );
  }

  // ✅ 3) String stage -> stage pill
  const str = typeof value === 'string' ? value : String(value);
  const normalized = str.trim().toLowerCase();
  const isStagePill = STAGE_LABELS.includes(normalized);

  return (
    <div className="ims-patients-cell">
      {isStagePill ? <span className="ims-patients-stage-pill">{str}</span> : <>{str}</>}
    </div>
  );
};

const Row = ({ item, columns = [], onEdit, onDelete, isImage = false }) => {
  return (
    <div className="ims-patients-row">
      {columns.map((cell, i) => (
        <Normal key={i} text={cell} />
      ))}

      <div className="ims-patients-cell ims-patients-cell-actions">
        <button
          type="button"
          className="ims-icon-button ims-icon-button-edit"
          onClick={() => onEdit?.(item)}
          aria-label="Edit patient"
        >
          {isImage ? <FiEye /> : <FiEdit />}
        </button>

        <button
          type="button"
          className="ims-icon-button ims-icon-button-delete"
          onClick={() => onDelete?.(item)}
          aria-label="Delete patient"
        >
          <FiTrash2 />
        </button>
      </div>
    </div>
  );
};

export default Row;
