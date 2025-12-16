import React from 'react';

const Button = ({ name, onPress, isCurrent = false }) => {
  return (
    <>
      <button
        type="button"
        className={
          isCurrent
            ? 'ims-breadcrumb-current ims-page-strip-current'
            : 'ims-breadcrumb-link ims-page-strip-home'
        }
        onClick={onPress}
      >
        {name}
      </button>
      {!isCurrent && <span className="ims-page-strip-arrow">{'>'}</span>}
    </>
  );
};

export default Button;
