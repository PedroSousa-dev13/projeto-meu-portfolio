import { projects, type Project } from './data'

/** Junta versões da mesma tecnologia (.NET 8, 9 e 10 contam como .NET). */
const FAMILIES: [RegExp, string][] = [
  [/^\.NET\b/, '.NET'],
  [/^CSS3?$/, 'CSS'],
  [/^HTML5?$/, 'HTML'],
]

export function tagFamily(tag: string): string {
  return FAMILIES.find(([pattern]) => pattern.test(tag))?.[1] ?? tag
}

export const usesTech = (project: Project, tech: string) =>
  project.tags.some((tag) => tagFamily(tag) === tech)

export interface TechCount {
  tech: string
  count: number
}

/** Quantos projetos usam cada tecnologia, do mais usado para o menos usado. */
export const techSpectrum: TechCount[] = (() => {
  const counts = new Map<string, number>()
  for (const project of projects) {
    for (const tech of new Set(project.tags.map(tagFamily))) {
      counts.set(tech, (counts.get(tech) ?? 0) + 1)
    }
  }
  return [...counts]
    .map(([tech, count]) => ({ tech, count }))
    .sort((a, b) => b.count - a.count || a.tech.localeCompare(b.tech))
})()
