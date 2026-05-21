export function normalizeRussianPhone(value: string): string | null {
  const digits = value.replace(/\D/g, "");

  if (digits.length === 11 && (digits.startsWith("7") || digits.startsWith("8"))) {
    return `+7${digits.slice(1)}`;
  }

  if (digits.length === 10) {
    return `+7${digits}`;
  }

  return null;
}

export function maskRussianPhone(value: string): string {
  const rawDigits = value.replace(/\D/g, "");

  if (!rawDigits) {
    return "";
  }

  const digits = rawDigits.replace(/^8/, "7").replace(/^9/, "79").slice(0, 11);
  const normalizedDigits = digits.startsWith("7") ? digits : `7${digits}`.slice(0, 11);
  const withoutCountry = normalizedDigits.slice(1);
  const parts = [
    withoutCountry.slice(0, 3),
    withoutCountry.slice(3, 6),
    withoutCountry.slice(6, 8),
    withoutCountry.slice(8, 10),
  ];

  let masked = "+7";

  if (parts[0]) masked += ` (${parts[0]}`;
  if (parts[0]?.length === 3) masked += ")";
  if (parts[1]) masked += ` ${parts[1]}`;
  if (parts[2]) masked += `-${parts[2]}`;
  if (parts[3]) masked += `-${parts[3]}`;

  return masked;
}

export function formatPhoneForMessage(value: string): string {
  const normalized = normalizeRussianPhone(value);

  if (!normalized) {
    return value;
  }

  return normalized.replace(/^(\+7)(\d{3})(\d{3})(\d{2})(\d{2})$/, "$1 ($2) $3-$4-$5");
}
