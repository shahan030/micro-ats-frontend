const today = new Date();
const next = new Date(today.getFullYear(), today.getMonth() + 1, 1);
const y = next.getFullYear();
const m = String(next.getMonth() + 1).padStart(2, '0');

export const defaultVisibleDate = `${y}-${m}-01`;

export const resources = [
  { id: 'r1', title: 'HR Team' },
  { id: 'r2', title: 'Engineering' },
  { id: 'r3', title: 'Design' },
];

export const initialEvents = [
  {
    id: 'e1',
    title: 'Candidate Interview - John Doe',
    start: `${y}-${m}-05T10:00:00`,
    end: `${y}-${m}-05T11:00:00`,
    resourceId: 'r1',
  },
  {
    id: 'e2',
    title: 'Tech Round - Jane Smith',
    start: `${y}-${m}-10T14:00:00`,
    end: `${y}-${m}-10T15:00:00`,
    resourceId: 'r2',
  },
  {
    id: 'e3',
    title: 'Design Review - Alice',
    start: `${y}-${m}-15T09:00:00`,
    end: `${y}-${m}-15T10:00:00`,
    resourceId: 'r3',
  },
];
