export type IdentityErrors = { fullName?: string; className?: string };

/** Friendly validation for the identity form. Returns an empty object when valid. */
export function validateIdentity(fullName: string, className: string): IdentityErrors {
  const errors: IdentityErrors = {};
  const name = fullName.trim();
  const kelas = className.trim();

  if (!name) errors.fullName = "Tulis nama lengkapmu dulu, ya.";
  else if (name.length < 2) errors.fullName = "Nama terlalu pendek. Coba tulis nama lengkapmu.";
  else if (name.length > 80) errors.fullName = "Nama terlalu panjang. Cukup tulis nama lengkapmu saja.";
  else if (!/\p{L}/u.test(name)) errors.fullName = "Nama sebaiknya berisi huruf. Coba periksa lagi.";

  if (!kelas) errors.className = "Tulis kelasmu, misalnya V A.";
  else if (kelas.length > 30) errors.className = "Tulisan kelas terlalu panjang. Contoh: V A.";

  return errors;
}
