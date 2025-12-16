// src/views/patients/view.jsx

import './style.css';
import Row from './row';
const List = ({
  isLoading,
  error,
  headers,
  data,
  onEdit,
  onDelete,
  title,
  errorMessage,
  notFound,
  Ribbon,
  isImage,
}) => {
  const list_data = Array.isArray(data) ? data : [];
  const count = list_data?.length ?? 0;

  return (
    <div className="ims-dashboard-content">
      <div className="ims-patients-card">
        <Ribbon />
        <div className="ims-patients-card-header">
          <span className="ims-patients-count">{`${count} records`}</span>
        </div>

        <div className="ims-patients-table-wrapper">
          <div className="ims-patients-row ims-patients-row-header">
            {headers.map((header, i) => {
              return (
                <div
                  key={i}
                  className={`ims-patients-cell ${
                    header === 'Actions' ? 'ims-patients-cell-actions' : ''
                  }`}
                >
                  {header}
                </div>
              );
            })}
          </div>

          {/* Body rows */}
          {isLoading && count === 0 && (
            <div className="ims-patients-row">
              <div className="ims-patients-empty">{`Loading ${title}…`}</div>
            </div>
          )}

          {error && (
            <div className="ims-patients-row">
              <div className="ims-patients-empty ims-patients-error">{errorMessage}</div>
            </div>
          )}

          {!isLoading && !error && count === 0 && (
            <div className="ims-patients-row">
              <div className="ims-patients-empty">{notFound}</div>
            </div>
          )}

          {list_data.map((item, i) => (
            <Row
              key={i}
              item={item}
              columns={Object.values(item)}
              onDelete={onDelete}
              onEdit={onEdit}
              isImage={isImage}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default List;
