import React from 'react';

const Card = ({ onPress, section }) => {
  const Icon = section.icon;
  return (
    <section key={section.title} className="ims-module-card">
      <div className="ims-module-header">
        <div className="ims-module-header-left">
          {Icon && (
            <span className="ims-module-icon">
              <Icon />
            </span>
          )}
          <h2 className="ims-module-title">{section.title}</h2>
        </div>
      </div>

      <div className="ims-module-body">
        {section.items.map((item, i) => (
          <div className="ims-module-row" key={i}>
            <button type="button" className="ims-card-link" onClick={onPress}>
              {item.name}
            </button>

            <div className="ims-card-actions">
              <button type="button" className="ims-card-btn ims-card-btn-add" onClick={onPress}>
                Add
              </button>
              <button type="button" className="ims-card-btn ims-card-btn-change" onClick={onPress}>
                Change
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Card;
