export function formatDateTime(value: string) {
  if (!value) return '';
  return value.replace('T', ' ');
}