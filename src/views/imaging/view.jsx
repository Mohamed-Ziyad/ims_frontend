import React, { useCallback, useEffect } from 'react';
import useGetData from '../../global/hooks/useGet';
import { useUserStore } from '../dashboard/store/useUserStore';
import Form from './components/imaging-form';
import useSave from '../../global/hooks/useSave';
import List from '../../global/components/list/list';
import { HEADERS } from './constants/imaging-ui';
import FilterRibbon from './components/filter-ribbon';
import { formatSLDateTime } from '../../global/utils/date';
import ViewImage from './components/view-image';
import useUpdate from '../../global/hooks/useUpdate';
import usePatch from '../../global/hooks/usePatch';
import useDelete from '../../global/hooks/useDelete';
const Imaging = () => {
  const {
    isAdd,
    user,
    isEdit,
    form,
    setIsEdit,
    setIsAdd,
    setForm,
    clearForm,
    search,
    stage,
    room,
    setValidated,
  } = useUserStore();
  const { refetch, data, isLoading, error } = useGetData({
    tag: 'GET_BILLING',
    url: 'imaging/images',
  });

  const { mutate: save, isPending } = useSave();
  const { mutate: update, isPending: isUpdating } = usePatch();
  const { mutate: remove } = useDelete();
  const { refetch: refetchPatients, data: patients } = useGetData({
    tag: 'GET_PATIENTS',
    url: 'patients/',
  });

  useEffect(() => {
    refetch();
    refetchPatients();
  }, [refetch]);
  const reset = (data) => {
    if (!data?.error) {
      refetch();
      setIsAdd(false);
      setIsEdit(false);
      setValidated(false);
      clearForm();
    }
  };

  const onSubmit = useCallback(
    (payload) => {
      const cb = isEdit ? update : save;
      const url = isEdit ? `/imaging/images/${form?.id}/` : '/imaging/images/';
      cb({ payload, url }, { onSuccess: (data) => reset(data) });
    },
    [isEdit, data, form]
  );

  const onEdit = useCallback(
    (item) => {
      const selctedPatient = data?.find((i) => i?.id === item?.id);
      setForm(selctedPatient);
      setIsEdit(true);
    },
    [data]
  );
  const onDelete = useCallback((item) => {
    remove({ url: `/imaging/images/${item?.id}/` }, { onSuccess: (data) => reset(data) });
  }, []);

  if (isEdit) {
    return <ViewImage data={form} onUpdate={onSubmit} isUpdating={isUpdating} />;
  }

  if (isAdd)
    return (
      <Form
        initialValues={form}
        onSubmit={onSubmit}
        isSubmitting={isPending}
        patients={patients?.filter((i) => i?.process_stage !== 'completed') ?? []}
      />
    );

  return (
    <List
      onEdit={onEdit}
      onDelete={onDelete}
      data={
        Array?.isArray(data)
          ? data?.map((i) => ({
              id: i?.id,
              patient_id: i?.patient_id,
              patient_name: i?.patient_name,
              modality: i?.modality,
              validated: i?.validated,
              uploaded_by: i?.uploaded_by,
              uploaded_at: formatSLDateTime(i?.uploaded_at),
            }))
          : []
      }
      headers={HEADERS}
      isLoading={isLoading}
      error={error}
      title={'imaging'}
      errorMessage={'Failed to load Imaging. Please try again.'}
      notFound={'No Imaging found.'}
      Ribbon={FilterRibbon}
      isImage
    />
  );
};

export default Imaging;
