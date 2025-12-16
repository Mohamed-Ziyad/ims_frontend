import { memo } from 'react';
import { IoIosAddCircleOutline, IoIosCloseCircleOutline } from 'react-icons/io';
import { useUserStore } from '../store/useUserStore';

const AddButton = ({ label = 'Add' }) => {
  const { setIsAdd, isAdd, isEdit, setIsEdit, setValidated, clearForm } = useUserStore();

  const hasFormOpen = isAdd || isEdit;

  const handleClick = () => {
    if (hasFormOpen) {
      setIsAdd(false);
      setIsEdit(false);
      setValidated(false);
      clearForm();
    } else {
      setIsAdd(true);
      setIsEdit(false);
    }
  };

  return (
    <button
      type="button"
      className={hasFormOpen ? 'ims-close-btn' : 'ims-add-btn'}
      onClick={handleClick}
    >
      {hasFormOpen ? (
        <IoIosCloseCircleOutline className="ims-add-btn-icon" />
      ) : (
        <IoIosAddCircleOutline className="ims-add-btn-icon" />
      )}

      <span>{hasFormOpen ? 'Close form' : label}</span>
    </button>
  );
};

export default memo(AddButton);
