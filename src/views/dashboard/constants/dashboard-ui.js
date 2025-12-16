import { FiUsers, FiActivity, FiClipboard, FiImage, FiUser, FiDollarSign } from 'react-icons/fi';

export const DASHBOARD = [
  {
    title: 'Dashboard',
    base: [
      { name: 'Home', navigate: '/dashboard' },
      { name: 'Dashboard', navigate: '/dashboard', isCurrent: true },
    ],
    cards: [
      // {
      //   title: 'Accounts',
      //   icon: FiUsers,
      //   items: [{ name: 'Users', path: '/dashboard/users' }],
      //   path: '/dashboard/users',
      // },
      {
        title: 'Diagnoses',
        icon: FiActivity,
        items: [{ name: 'Diagnosis', path: '/dashboard/diagnoses' }],
        path: '/dashboard/diagnoses',
      },
      // {
      //   title: 'Audit',
      //   icon: FiClipboard,
      //   items: [{ name: 'Audit logs', path: '/dashboard/logs' }],
      //   path: '/dashboard/logs',
      // },
      {
        title: 'Imaging',
        icon: FiImage,
        items: [{ name: 'Medical images', path: '/dashboard/imaging' }],
        path: '/dashboard/imaging',
      },
      {
        title: 'Patients',
        icon: FiUser,
        items: [{ name: 'Patients', path: '/dashboard/patients' }],
        path: '/dashboard/patients',
      },
      {
        title: 'Billing',
        icon: FiDollarSign,
        items: [{ name: 'Cost records', path: '/dashboard/billing' }],
        path: '/dashboard/billing',
      },
    ],
  },
  {
    title: 'Accounts',
    base: [
      {
        name: 'Dashboard',
        navigate: '/dashboard',
      },
      {
        name: 'Accounts',
        navigate: null,
        isCurrent: true,
      },
    ],
  },
  {
    title: 'Diagnoses',
    base: [
      {
        name: 'Dashboard',
        navigate: '/dashboard',
      },
      {
        name: 'Diagnoses',
        navigate: null,
        isCurrent: true,
      },
    ],
  },
  {
    title: 'Audit',
    base: [
      {
        name: 'Dashboard',
        navigate: '/dashboard',
      },
      {
        name: 'Audit',
        navigate: null,
        isCurrent: true,
      },
    ],
  },
  {
    title: 'Imaging',
    base: [
      {
        name: 'Dashboard',
        navigate: '/dashboard',
      },
      {
        name: 'Imaging',
        navigate: null,
        isCurrent: true,
      },
    ],
  },
  {
    title: 'Billing',
    base: [
      {
        name: 'Dashboard',
        navigate: '/dashboard',
      },
      {
        name: 'Billing',
        navigate: null,
        isCurrent: true,
      },
    ],
  },
  {
    title: 'Patients',
    base: [
      {
        name: 'Dashboard',
        navigate: '/dashboard',
      },
      {
        name: 'Patients',
        navigate: null,
        isCurrent: true,
      },
    ],
  },
];
