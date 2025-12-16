import React, { useCallback, useEffect } from 'react';
import useGetData from '../../global/hooks/useGet';
import { useUserStore } from '../dashboard/store/useUserStore';
import useSave from '../../global/hooks/useSave';
import useUpdate from '../../global/hooks/useUpdate';
import { HEADERS } from './constants/diagnoses-ui';
import FilterRibbon from '../billing/components/filter-ribbon';
import useDelete from '../../global/hooks/useDelete';
import List from '../../global/components/list/list';
import Form from './components/form';
import MultiImageView from './components/view-multi-image';
import usePatch from '../../global/hooks/usePatch';
const Diagnoses = () => {
  const { refetch, data, isLoading, error } = useGetData({
    tag: 'GET_DIAGNOSES',
    url: 'diagnoses/',
  });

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
  } = useUserStore();
  const { mutate: save, isPending } = useSave();
  const { mutate: update, isPending: isUpdating } = usePatch();
  const { refetch: refetchPatients, data: patients } = useGetData({
    tag: 'GET_PATIENTS',
    url: 'patients/',
  });
  const { mutate: remove } = useDelete();
  useEffect(() => {
    refetch();
    refetchPatients();
  }, [refetch]);
  const reset = (data) => {
    if (!data?.error) {
      refetch();
      setIsAdd(false);
      setIsEdit(false);
      clearForm();
    }
  };
  const onEdit = useCallback(
    (item) => {
      const selctedPatient = data?.find((i) => i?.patient_code === item?.patient_code);
      setForm(selctedPatient);
      setIsEdit(true);
    },
    [data]
  );
  const onDelete = useCallback((item) => {
    remove({ url: `/diagnoses/${item.id}/` }, { onSuccess: (data) => reset(data) });
  }, []);
  const onSubmit = useCallback(
    (payload) => {
      const cb = isEdit ? update : save;
      const url = isEdit ? `/diagnoses/${form?.id}/` : '/diagnoses/';

      cb({ payload, url }, { onSuccess: (data) => reset(data) });
    },
    [isEdit, form]
  );

  if (isEdit) {
    return <MultiImageView data={form} onUpdate={onSubmit} isUpdating={isUpdating} />;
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
              patient: `${i?.patient_id} - ${i?.patient_name} `,
              modality: i?.modality,
              severity: i?.severity,
              is_confirmed: i?.is_confirmed,
              created_by_name: i?.created_by_name,
              confirmed_by_name: i?.confirmed_by_name || '-',
            }))
          : []
      }
      headers={HEADERS}
      isLoading={isLoading}
      error={error}
      title={'diagnoses'}
      errorMessage={'Failed to load Diagnoses. Please try again.'}
      notFound={'No Diagnoses found.'}
      Ribbon={FilterRibbon}
      isImage
    />
  );
};

export default Diagnoses;
