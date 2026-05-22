export function isPhone(value: string) {
  return /^1[3-9]\d{9}$/.test(value.trim());
}

export function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isRequired(value: string) {
  return value.trim().length > 0;
}

export function minLength(value: string, length: number) {
  return value.length >= length;
}
