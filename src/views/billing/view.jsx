import React, { useCallback, useEffect } from 'react';
import useGetData from '../../global/hooks/useGet';
import List from '../../global/components/list/list';
import { useUserStore } from '../dashboard/store/useUserStore';
import { HEADERS } from './constants/billing-ui';
import FilterRibbon from './components/filter-ribbon';
import Form from './components/costrecord-form';
import useSave from '../../global/hooks/useSave';
import usePatch from '../../global/hooks/usePatch';
import useDelete from '../../global/hooks/useDelete';
import BillingView from './components/billing-view';
const Billing = () => {
  const { refetch, data, isLoading, error } = useGetData({
    tag: 'GET_BILLING',
    url: 'cost-records/summary/',
  });
  const { mutate: remove } = useDelete();
  const reset = (data) => {
    if (!data?.error) {
      refetch();
      setIsAdd(false);
      setIsEdit(false);
      clearForm();
    }
  };
  const { mutate: save, isPending } = useSave();
  const { mutate: update, isPending: isUpdating } = usePatch();
  const { refetch: refetchPatients, data: patients } = useGetData({
    tag: 'GET_PATIENTS',
    url: 'patients/',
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
  const onEdit = useCallback(
    (item) => {
      const selctedPatient = data?.find((i) => i?.patient_id === item?.patient_id);
      setForm(selctedPatient);
      setIsEdit(true);
    },
    [data]
  );
  const onDelete = useCallback(
    (item) => {
      const selctedPatient = data?.find((i) => i?.patient_id === item?.patient_id);
      remove({ url: `/cost-records/${selctedPatient.id}/` }, { onSuccess: (data) => reset(data) });
    },
    [data]
  );
  const onSubmit = useCallback(
    (payload) => {
      const selctedPatient = data?.find((i) => i?.patient_id === form?.patient_id);
      const cb = isEdit ? update : save;
      const url = isEdit
        ? `/cost-records/patient/${selctedPatient?.patient}/pay/`
        : '/cost-records/';

      cb({ payload, url }, { onSuccess: (data) => reset(data) });
    },
    [isEdit, data, form]
  );
  useEffect(() => {
    refetch();
    refetchPatients();
  }, [refetch]);
  if (isEdit) {
    return <BillingView data={form} onPay={onSubmit} isPaying={isUpdating} />;
  }
  if (isAdd)
    return (
      <Form
        initialValues={form}
        onSubmit={onSubmit}
        isSubmitting={isPending}
        patients={patients ?? []}
      />
    );

  return (
    <List
      onEdit={onEdit}
      onDelete={onDelete}
      data={
        Array?.isArray(data)
          ? data?.map((i) => ({
              patient_id: i?.patient_id,
              patient_name: i?.patient_name,
              tasks: i?.tasks,
              process_stages: i?.process_stages,
              payment_status: i?.payment_status,
              currency: i?.currency,
              total_amount: i?.total_amount,
            }))
          : []
      }
      headers={HEADERS}
      isLoading={isLoading}
      error={error}
      title={'billing'}
      errorMessage={'Failed to load Billing. Please try again.'}
      notFound={'No Billing found.'}
      Ribbon={FilterRibbon}
      isImage
    />
  );
};

export default Billing;
