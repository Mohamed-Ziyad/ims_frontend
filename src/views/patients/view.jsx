// src/views/patients/view.jsx
import React, { useCallback, useEffect, useMemo } from 'react';
import useGetData from '../../global/hooks/useGet';
import { useUserStore } from '../dashboard/store/useUserStore';
import List from '../../global/components/list/list.jsx';
import { HEADERS } from './constants/patients-ui.js';
import Form from './components/form.jsx';
import './style.css';
import useSave from '../../global/hooks/useSave.js';
import useUpdate from '../../global/hooks/useUpdate.js';
import useDelete from '../../global/hooks/useDelete.js';
import FilterRibbon from './components/filter-ribbon.jsx';
const Patients = () => {
  const { refetch, data, isLoading, error } = useGetData({
    tag: 'GET_PATIENTS',
    url: 'patients/',
  });
  const { mutate: save, isPending } = useSave();
  const { mutate: update, isPending: isUpdating } = useUpdate();
  const { mutate: remove } = useDelete();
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

  useEffect(() => {
    refetch();
  }, [refetch]);

  const onEdit = useCallback(
    (patient) => {
      const selctedPatient = data?.find((i) => i?.patient_id === patient?.patient_id);
      setForm(selctedPatient);
      setIsEdit(true);
    },
    [data]
  );
  const reset = (data) => {
    if (!data?.error) {
      refetch();
      setIsAdd(false);
      setIsEdit(false);
      clearForm();
    }
  };
  const onDelete = useCallback(
    (payload) => {
      const selctedPatient = data?.find((i) => i?.patient_id === payload?.patient_id);
      remove({ url: `/patients/${selctedPatient.id}/` }, { onSuccess: (data) => reset(data) });
    },
    [data]
  );
  const onSubmit = useCallback(
    (payload) => {
      const selctedPatient = data?.find((i) => i?.patient_id === payload?.patient_id);
      const cb = isEdit ? update : save;
      const url = isEdit ? `/patients/${selctedPatient.id}/` : '/patients/';
      cb({ payload, url }, { onSuccess: (data) => reset(data) });
    },
    [isEdit, data]
  );

  const filteredData = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = Array.isArray(data) ? data : [];

    return list.filter((item) => {
      const matchesName = term ? (item?.full_name || '').toLowerCase().includes(term) : true;
      const matchesStage = stage === 'all' || item?.process_stage === stage;

      const matchesRoom =
        room === 'all' ? (user?.room ? item?.room === user.room : true) : item?.room === room;

      return matchesName && matchesStage && matchesRoom;
    });
  }, [data, search, room, stage, user?.room]);

  if (isAdd || isEdit)
    return <Form initialValues={form} onSubmit={onSubmit} isSubmitting={isPending || isUpdating} />;
  return (
    <List
      onEdit={onEdit}
      onDelete={onDelete}
      data={filteredData?.map((i) => ({
        patient_id: i?.patient_id,
        name: i?.full_name,
        reason_category: i?.reason_category,
        imaging_required: i?.imaging_required,
        process_stage: i?.process_stage,
        visit_reason: i?.visit_reason,
        room: i?.room,
      }))}
      headers={HEADERS}
      isLoading={isLoading}
      error={error}
      title={'patients'}
      errorMessage={'Failed to load patients. Please try again.'}
      notFound={'No patients found.'}
      Ribbon={FilterRibbon}
    />
  );
};

export default Patients;
