import React, { memo, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeftCircle } from 'react-icons/fi';
import Button from './button';
import AddButton from './add-button';
import { useUserStore } from '../store/useUserStore';

const Breadcrumb = ({ strip }) => {
  const navigate = useNavigate();
  const { isAdd, isEdit, setIsAdd, setIsEdit, clearForm, setRoom, setStage } = useUserStore();

  const base = useMemo(() => {
    if (!isAdd && !isEdit) return strip?.base;
    const temp = strip?.base?.map((i) => ({ name: i.name, navigate: i.navigate }));
    return [
      ...temp,
      {
        name: ` ${isAdd ? 'Add' : ''} ${isEdit ? 'Edit' : ''} ${strip?.title}`,
        navigate: null,
        isCurrent: true,
      },
    ];
  }, [isAdd, strip?.base, isEdit]);

  const handleGoDashboard = useCallback(() => {
    navigate('/dashboard');
    setIsAdd(false);
    setIsEdit(false);
    clearForm();
    setRoom('all');
    setStage('all');
  }, []);
  return (
    <div className="ims-page-strip">
      <div className="ims-page-strip-left">
        {strip?.title !== 'Dashboard' && (
          <button
            type="button"
            className="ims-page-strip-home-arrow "
            onClick={handleGoDashboard}
            aria-label="Go to dashboard"
          >
            <FiArrowLeftCircle />
          </button>
        )}

        <p className="ims-page-strip-title">{strip?.title}</p>
        <span className="ims-page-strip-divider">|</span>

        <div className="ims-page-strip-breadcrumb">
          {base?.map((item, i) => (
            <Button
              key={i}
              name={item?.name}
              onPress={() => item?.navigate && navigate(item.navigate)}
              isCurrent={item?.isCurrent}
            />
          ))}
        </div>
      </div>

      {strip?.title !== 'Dashboard' && <AddButton label={`Add ${strip?.title}`} />}
    </div>
  );
};

export default memo(Breadcrumb);
