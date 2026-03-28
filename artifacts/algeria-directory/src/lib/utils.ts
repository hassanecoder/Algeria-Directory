import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCode(code: number | undefined): string {
  if (code === undefined) return "00";
  return code.toString().padStart(2, '0');
}
