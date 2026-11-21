import { compare, truncates } from "bcryptjs";
export async function checkBcrypt(
  password: string,
  hash: string,
): Promise<boolean> {
  if (!/^\$2[aby]\$(0[4-9]|1[0-4])\$[./A-Za-z0-9]{53}$/.test(hash))
    throw new Error("Ingresá un hash bcrypt válido con costo entre 4 y 14.");
  if (truncates(password))
    throw new Error("La contraseña supera el límite de 72 bytes de bcrypt.");
  return compare(password, hash);
}
