import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Combina classes Tailwind com resolução de conflitos. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Remove o basePath do pathname quando o Next o inclui (deploy em subpath). */
export function stripBasePath(pathname: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
  if (!base || !pathname.startsWith(base)) return pathname
  return pathname.slice(base.length) || '/'
}

/** URL de um ficheiro de /public: em <img> simples o basePath tem de ser aplicado à mão. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ''}${path}`

export const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v))
