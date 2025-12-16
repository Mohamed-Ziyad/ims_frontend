export const formatSLDateTime = (iso) => {
  if (!iso) return '-';
  const d = new Date(iso);

  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Colombo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(d);

  const get = (type) => parts.find((p) => p.type === type)?.value;

  return `${get('year')}-${get('month')}-${get('day')} - ${get('hour')}:${get('minute')}:${get(
    'second'
  )}`;
};
