const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escapeMarkup = (value: unknown): string => String(value ?? '').replace(/[&<>"']/g, c => ENTITIES[c]);
export const csvCell = (value: unknown): string => {
  const s = String(value ?? '');
  const isNumber = /^-?\d+([.,]\d+)?$/.test(s);
  const unsafe = /^[\s\uFEFF]*[=+\-@]/.test(s) || /^[\t\r\n]/.test(s);
  const safe = !isNumber && unsafe ? "'" + s : s;
  return '"' + safe.replace(/"/g, '""') + '"';
};
export const fecField = (value: unknown): string => String(value ?? '').replace(/[|\r\n\t]+/g, ' ').trim();
