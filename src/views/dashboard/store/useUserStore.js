import { create } from 'zustand';

export const useUserStore = create((set) => ({
  user: null, // whole user object
  isAdd: false, // add mode flag
  isEdit: false, // edit mode flag
  form: null,
  search: '',
  stage: 'all',
  room: 'all',
  validated: false,
  setValidated: (value) => set({ validated: value }),
  setRoom: (room) => set({ room }),
  setStage: (stage) => set({ stage }),
  setSearch: (search) => set({ search }),
  setForm: (form) => set({ form }),
  setUser: (user) => set({ user }), // add / update user
  clearUser: () => set({ user: null }), // remove user
  clearForm: () => set({ form: null }),
  setIsAdd: (value) => set({ isAdd: value }),
  setIsEdit: (value) => set({ isEdit: value }),

  // optional helper if you want to switch modes
  startAdd: () => set({ isAdd: true, isEdit: false, user: null }),
  startEdit: (user) => set({ isAdd: false, isEdit: true, user }),
  resetModes: () => set({ isAdd: false, isEdit: false }),
}));
